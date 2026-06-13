import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        className={cn(
          "flex h-9 w-full rounded-lg border bg-base px-3 py-2 text-sm text-primary placeholder:text-tertiary transition-colors duration-150",
          "focus:outline-none focus:ring-2 focus:border-accent",
          "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50",
          error
            ? "border-danger focus:ring-danger/20"
            : "border-border focus:ring-accent/20",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
export type { InputProps };
