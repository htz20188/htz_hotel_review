'use client';

import Link from 'next/link';
import { StarRating } from './StarRating';
import { formatDate, truncateText } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { Comment } from '@/lib/types';

interface CommentCardProps {
  comment: Comment;
  className?: string;
}

/**
 * 评论卡片组件
 */
export function CommentCard({ comment, className }: CommentCardProps) {
  const hasImages = comment.images && comment.images.length > 0;

  return (
    <Link
      href={`/comments/${comment.id}`}
      className={cn(
        'block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200',
        className
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="flex-1">
          <StarRating rating={comment.star} showValue={true} />
        </div>
        <span className="text-sm text-gray-500 shrink-0">
          {formatDate(comment.publish_date)}
        </span>
      </div>

      <p className="mb-4 text-gray-700 line-clamp-3">
        {truncateText(comment.comment, 100)}
      </p>

      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
        {comment.room_type && (
          <span className="rounded-full bg-gray-100 px-2 py-1">
            {comment.room_type}
          </span>
        )}
        {comment.travel_type && (
          <span className="rounded-full bg-gray-100 px-2 py-1">
            {comment.travel_type}
          </span>
        )}
        {hasImages && (
          <span className="flex items-center gap-1 text-blue-600">
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {comment.images.length} 张图片
          </span>
        )}
      </div>
    </Link>
  );
}
