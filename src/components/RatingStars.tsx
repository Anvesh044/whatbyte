interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: number;
}

function FullStar({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill="#FBBF24"
        stroke="#FBBF24"
        strokeWidth="1"
      />
    </svg>
  );
}

function HalfStar({ size, index }: { size: number; index: number }) {
  // Use a deterministic id based on rating position to avoid gradient collisions
  const id = `half-star-${index}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset="50%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#D1D5DB" />
        </linearGradient>
      </defs>
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill={`url(#${id})`}
        stroke="#FBBF24"
        strokeWidth="1"
      />
    </svg>
  );
}

function EmptyStar({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill="#D1D5DB"
        stroke="#D1D5DB"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function RatingStars({
  rating,
  reviewCount,
  size = 15,
}: RatingStarsProps) {
  const stars: Array<"full" | "half" | "empty"> = Array.from(
    { length: 5 },
    (_, i) => {
      if (rating >= i + 1) return "full";
      if (rating >= i + 0.5) return "half";
      return "empty";
    }
  );

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5${reviewCount !== undefined ? `, ${reviewCount} reviews` : ""}`}
    >
      <div className="flex items-center gap-0.5">
        {stars.map((s, i) => {
          if (s === "full") return <FullStar key={i} size={size} />;
          if (s === "half") return <HalfStar key={i} size={size} index={i} />;
          return <EmptyStar key={i} size={size} />;
        })}
      </div>
      <span className="text-xs text-gray-500">
        {rating.toFixed(1)}
        {reviewCount !== undefined && (
          <span className="ml-1 text-gray-400">({reviewCount})</span>
        )}
      </span>
    </div>
  );
}
