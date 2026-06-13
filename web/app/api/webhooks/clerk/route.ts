import { Webhook } from "svix";
import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import type { WebhookEvent } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const headerPayload = await headers();
  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return new Response("Missing svix headers", { status: 400 });
  }

  const payload = await req.text();
  const body = JSON.parse(payload);

  let evt: WebhookEvent;

  try {
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET!);
    evt = wh.verify(payload, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as WebhookEvent;
  } catch {
    return new Response("Invalid webhook signature", { status: 400 });
  }

  const { id } = evt.data;

  if (!id) {
    return new Response("Missing user ID", { status: 400 });
  }

  switch (evt.type) {
    case "user.created": {
      const { email_addresses, first_name, last_name, image_url } = evt.data;
      const primaryEmail = email_addresses?.[0]?.email_address;

      const email = primaryEmail || "";
      await prisma.user.upsert({
        where: { clerkId: id },
        update: {
          email,
          name: `${first_name || ""} ${last_name || ""}`.trim(),
          avatarUrl: image_url,
        },
        create: {
          clerkId: id,
          email,
          name: `${first_name || ""} ${last_name || ""}`.trim() || "User",
          avatarUrl: image_url,
        },
      });
      break;
    }

    case "user.updated": {
      const { email_addresses, first_name, last_name, image_url } = evt.data;
      const email = email_addresses?.[0]?.email_address || "";

      await prisma.user.update({
        where: { clerkId: id },
        data: {
          email,
          name: `${first_name || ""} ${last_name || ""}`.trim(),
          avatarUrl: image_url,
        },
      });
      break;
    }

    case "user.deleted": {
      await prisma.user.delete({ where: { clerkId: id } }).catch(() => {});
      break;
    }
  }

  return new Response("OK", { status: 200 });
}
