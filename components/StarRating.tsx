

import React from 'react';
import { StarIcon } from './icons/index.js';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  maxRating?: number;
  className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, reviewCount, maxRating = 5, className = '' }) => {
  const hasReviews = reviewCount === undefined || reviewCount > 0;
  
  return (
    <div className={`flex items-center ${className}`}>
      {[...Array(maxRating)].map((_, index) => {
        const starValue = index + 1;

        // If there are no reviews, all stars are a muted gray.
        // Otherwise, use yellow for rated stars and a different gray for unrated ones.
        const colorClass = !hasReviews
          ? 'text-gray-500'
          : (starValue <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-600');

        return (
          <StarIcon
            key={index}
            className={`w-4 h-4 ${colorClass}`}
          />
        );
      })}
    </div>
  );
};

export default StarRating;