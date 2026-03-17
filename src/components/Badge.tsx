import { cn } from "../lib/cn";

export function Badge({
  children,
  variant = "neutral"
}: {
  children: React.ReactNode;
  variant?: "neutral" | "primary" | "success";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs",
        "bg-white/5 text-white/80 border-white/10",
        variant === "primary" &&
          "border-fuchsia-400/20 bg-fuchsia-500/10 text-fuchsia-100",
        variant === "success" &&
          "border-emerald-400/20 bg-emerald-500/10 text-emerald-100"
      )}
    >
      {children}
    </span>
  );
}

