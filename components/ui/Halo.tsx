import { cn } from "@/lib/utils";

/** Soft gold radial glow for dark grounds. Place inside a relative container. */
export function Halo({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        background:
          "radial-gradient(circle at 50% 40%, rgba(176,137,79,0.20) 0%, rgba(176,137,79,0.05) 36%, rgba(176,137,79,0) 60%)",
      }}
    />
  );
}
