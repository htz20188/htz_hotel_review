'use client';

import { CommentCard } from './CommentCard';
import type { Comment } from '@/lib/types';

interface CommentListProps {
  comments: Comment[];
  isLoading?: boolean;
}

/**
 * 评论列表组件
 */
export function CommentList({ comments, isLoading = false }: CommentListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-48 animate-pulse rounded-lg bg-gray-200"
          />
        ))}
      </div>
    );
  }

  if (comments.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <CommentCard key={comment.id} comment={comment} />
      ))}
    </div>
  );
}
