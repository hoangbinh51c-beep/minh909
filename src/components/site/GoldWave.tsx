export function GoldWave({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`pointer-events-none w-full ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-16 w-full sm:h-24">
        <path
          d="M0,72 C240,18 420,110 720,64 C1020,18 1200,104 1440,50 L1440,120 L0,120 Z"
          fill="var(--green-deep)"
        />
        <path
          d="M0,72 C240,18 420,110 720,64 C1020,18 1200,104 1440,50"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="3"
        />
        <path
          d="M0,88 C260,36 440,124 720,80 C1000,36 1200,118 1440,68"
          fill="none"
          stroke="var(--gold-light)"
          strokeWidth="1.5"
          opacity="0.8"
        />
      </svg>
    </div>
  );
}
