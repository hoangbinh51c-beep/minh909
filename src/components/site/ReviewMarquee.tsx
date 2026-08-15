import { reviews, type Review } from "@/data/reviews";
import { Stars } from "./Stars";

function ReviewCard({ review }: { review: Review }) {
  const initial = review.name.trim().slice(-1).toUpperCase();
  return (
    <figure className="card-gold mx-3 flex w-[300px] shrink-0 flex-col justify-between rounded-xl bg-card p-5 sm:w-[340px]">
      <Stars size={15} />
      <blockquote className="mt-3 text-sm leading-relaxed text-foreground/85">
        “{review.text}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm text-primary-foreground">
          {initial}
        </span>
        <span>
          <span className="block text-sm font-semibold text-primary">{review.name}</span>
          <span className="block text-xs text-muted-foreground">{review.location}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: Review[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden py-3">
      <div
        className={`flex w-max ${reverse ? "marquee-track-reverse" : "marquee-track"} group-hover:[animation-play-state:paused]`}
        style={{ ["--marquee-duration" as string]: reverse ? "95s" : "80s" }}
      >
        {[...items, ...items].map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
        ))}
      </div>
    </div>
  );
}

export function ReviewMarquee() {
  const half = Math.ceil(reviews.length / 2);
  return (
    <div className="space-y-1">
      <Row items={reviews.slice(0, half)} />
      <Row items={reviews.slice(half)} reverse />
    </div>
  );
}
