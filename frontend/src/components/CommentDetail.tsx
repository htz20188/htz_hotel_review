'use client';

import { CommentHeader } from './CommentHeader';
import { CommentContent } from './CommentContent';
import { ImageGallery } from './ImageGallery';
import type { Comment } from '@/lib/types';

interface CommentDetailProps {
  comment: Comment;
}

/**
 * 评论详情组件
 */
export function CommentDetail({ comment }: CommentDetailProps) {
  return (
    <article className="space-y-6">
      <CommentHeader comment={comment} />
      <CommentContent comment={comment} />
      {comment.images && comment.images.length > 0 && (
        <ImageGallery images={comment.images} />
      )}
    </article>
  );
}
