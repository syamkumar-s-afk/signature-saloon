import type { ReactNode } from "react";

export function StatusPill({
  tone,
  children,
}: {
  tone: "paid" | "partial" | "active" | "danger";
  children: ReactNode;
}) {
  const className =
    tone === "paid"
      ? "bg-[rgba(55,95,74,0.12)] text-[var(--success)]"
      : tone === "partial"
        ? "bg-[rgba(177,122,36,0.12)] text-[var(--warning)]"
        : tone === "danger"
          ? "bg-[rgba(138,64,64,0.12)] text-[var(--danger)]"
          : "bg-[rgba(140,94,60,0.12)] text-[var(--accent-deep)]";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}
