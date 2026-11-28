export default function Stars({ rating = 5, reviews, size = 14, className = "" }) {
  const numericRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const fullStars = Math.round(numericRating);

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center gap-0.5" aria-label={`Rating: ${numericRating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, index) => {
          const filled = index < fullStars;
          return (
            <span
              key={index}
              style={{ fontSize: `${size}px`, lineHeight: 1 }}
              className={filled ? "text-gold" : "text-beige/80"}
            >
              ★
            </span>
          );
        })}
      </div>
      {reviews != null && (
        <span className="text-[11px] text-burgundy/60">({reviews})</span>
      )}
    </div>
  );
}
