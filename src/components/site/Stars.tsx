import { Star } from "lucide-react";

export function Stars({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label="5 trên 5 sao">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className="fill-gold text-gold" strokeWidth={1} />
      ))}
    </span>
  );
}
