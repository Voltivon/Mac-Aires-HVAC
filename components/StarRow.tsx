import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRow({ rating = 5, size = 16, className }: { rating?: number; size?: number; className?: string }) {
  const filled = Math.round(rating);
  return (
    <span
      className={cn("star-row", className)}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i < filled ? "fill-rating text-rating" : "text-rating/25"}
          aria-hidden
        />
      ))}
    </span>
  );
}
