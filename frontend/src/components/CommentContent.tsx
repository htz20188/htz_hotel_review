'use client';

import type { Comment } from '@/lib/types';

interface CommentContentProps {
  comment: Comment;
}

/**
 * 评论内容组件
 */
export function CommentContent({ comment }: CommentContentProps) {
  return (
    <div className="prose prose-gray max-w-none">
      <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
        {comment.comment}
      </p>

      {comment.categories && comment.categories.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-500">相关分类</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {comment.categories.map((category, index) => (
              <span
                key={index}
                className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
