import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

export default function RatingStars({ rating = 0, onRate }) {
  const [hover, setHover] = useState(null);
  const [currentRating, setCurrentRating] = useState(rating);

  useEffect(() => {
    setCurrentRating(rating);
  }, [rating]);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => {
            setCurrentRating(star);
            if (onRate) onRate(star);
          }}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(null)}
          className="focus:outline-none"
        >
          <FaStar
            size={20}
            color={
              star <= (hover || currentRating) ? "#fbbf24" : "#d1d5db"
            }
          />
        </button>
      ))}
    </div>
  );
}
