"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export const RatingCard = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleRating = (value: number) => {
    setRating(value);
    // Handle rating submission logic here
    console.log("Rating submitted:", value);
  };

  return (
    <div className="bg-card border rounded-2xl p-8 space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold">Rate This Episode</h2>
        <p className="text-muted-foreground text-lg">
          Help us improve with your feedback
        </p>
      </div>

      <div className="flex items-center justify-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRating(star)}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`h-12 w-12 transition-colors ${
                star <= (hoveredRating || rating)
                  ? "fill-primary stroke-primary"
                  : "fill-none stroke-muted-foreground"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
