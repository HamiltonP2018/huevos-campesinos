import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: number;
  showCount?: boolean;
}

export function StarRating({ rating, reviewCount, size = 14, showCount = true }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      <Star
        size={size}
        className="text-[#f9bd14] fill-[#f9bd14]"
        strokeWidth={0}
      />
      <span className="text-sm font-semibold text-[#1b1c1a]">{rating.toFixed(1)}</span>
      {showCount && reviewCount !== undefined && (
        <span className="text-xs text-[#717a6b]">({reviewCount})</span>
      )}
    </div>
  );
}
