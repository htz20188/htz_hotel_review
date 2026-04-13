'use client';

import { StarRating } from './StarRating';
import { formatDate } from '@/lib/utils';
import type { Comment } from '@/lib/types';

interface CommentHeaderProps {
  comment: Comment;
}

/**
 * 评论头部信息组件
 */
export function CommentHeader({ comment }: CommentHeaderProps) {
  return (
    <div className="space-y-3 border-b border-gray-200 pb-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">评论详情</h1>
          <p className="text-sm text-gray-500">
            {formatDate(comment.publish_date)}
          </p>
        </div>
        <StarRating rating={comment.star} showValue={true} />
      </div>

      <div className="flex flex-wrap gap-2">
        {comment.room_type && (
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
            {comment.room_type}
          </span>
        )}
        {comment.travel_type && (
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
            {comment.travel_type}
          </span>
        )}
        {comment.useful_count > 0 && (
          <span className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
            {comment.useful_count} 人觉得有用
          </span>
        )}
      </div>
    </div>
  );
}
