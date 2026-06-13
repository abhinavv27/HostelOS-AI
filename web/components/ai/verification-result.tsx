import { Check, X } from "lucide-react";

interface VerificationResultProps {
  allowed: boolean;
  name: string;
  reason: string;
  expiresAt?: string;
}

export function VerificationResult({
  allowed,
  name,
  reason,
  expiresAt,
}: VerificationResultProps) {
  if (allowed) {
    return (
      <div className="text-center p-8">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
          <Check className="h-10 w-10 text-success" />
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-primary">ALLOWED</h2>
        <p className="mt-2 text-secondary">{reason}</p>
        <p className="mt-1 text-xs text-tertiary">
          Valid leave pass for {name}
          {expiresAt ? ` \u2022 Expires: ${expiresAt}` : ""}
        </p>
      </div>
    );
  }

  return (
    <div className="text-center p-8">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-danger/10">
        <X className="h-10 w-10 text-danger" />
      </div>
      <h2 className="mt-4 text-2xl font-semibold text-primary">DENIED</h2>
      <p className="mt-2 text-secondary">{reason}</p>
      <p className="mt-1 text-xs text-tertiary">Contact warden for assistance</p>
    </div>
  );
}
