import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}

/**
 * 星级评分显示组件
 */
export function StarRating({
  rating,
  max = 5,
  size = 16,
  className,
  showValue = false,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = max - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {/* 完整的星星 */}
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            size={size}
            className="fill-yellow-400 text-yellow-400"
            strokeWidth={1.5}
          />
        ))}

        {/* 半颗星星 */}
        {hasHalfStar && (
          <div className="relative" style={{ width: size, height: size }}>
            <Star
              size={size}
              className="absolute text-gray-300"
              strokeWidth={1.5}
            />
            <div
              className="overflow-hidden"
              style={{
                width: '50%',
                height: size,
                position: 'absolute',
                left: 0,
                top: 0,
              }}
            >
              <Star
                size={size}
                className="fill-yellow-400 text-yellow-400"
                strokeWidth={1.5}
              />
            </div>
          </div>
        )}

        {/* 空星星 */}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            size={size}
            className="text-gray-300"
            strokeWidth={1.5}
          />
        ))}
      </div>

      {showValue && (
        <span className="ml-1 text-sm font-medium text-gray-700">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
