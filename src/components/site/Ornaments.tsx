/** Hoạ tiết trang trí mờ, thuần trình bày (không bắt sự kiện chuột). */

export function PatternOverlay({
  variant = "scales",
  className = "",
  opacity = 0.06,
}: {
  variant?: "scales" | "diamond" | "grid";
  className?: string;
  opacity?: number;
}) {
  const cls =
    variant === "scales" ? "pattern-scales" : variant === "diamond" ? "pattern-diamond" : "pattern-grid-gold";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${cls} ${className}`}
      style={{ opacity }}
    />
  );
}

export function GoldGlow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`glow-gold pointer-events-none absolute rounded-full blur-2xl ${className}`}
    />
  );
}

/** Hoa văn góc kiểu triện, đặt ở 4 góc khối nội dung. */
export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute size-10 text-gold opacity-50 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 22 L2 2 L22 2" />
      <path d="M8 30 C8 16 16 8 30 8" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Dải hoa văn ngăn cách giữa các phần. */
export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="gold-rule h-px w-16 sm:w-28" />
      <svg viewBox="0 0 24 24" className="size-4 text-gold" fill="currentColor">
        <path d="M12 2l2.6 6.5L21 11l-6.4 2.5L12 20l-2.6-6.5L3 11l6.4-2.5z" />
      </svg>
      <span className="gold-rule h-px w-16 sm:w-28" />
    </div>
  );
}
