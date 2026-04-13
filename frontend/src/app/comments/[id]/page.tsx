'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CommentDetail } from '@/components/CommentDetail';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { useCommentDetail } from '@/hooks/useComments';

/**
 * 评论详情页
 */
export default function CommentDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { comment, status, error, isLoading, isError } = useCommentDetail(id);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <LoadingSpinner size="lg" />
        <span className="ml-2 text-gray-500">加载中...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          ← 返回
        </Link>
        <EmptyState
          icon="default"
          title="加载失败"
          description={error?.message || '无法加载评论详情'}
        />
      </div>
    );
  }

  if (!comment) {
    return (
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          ← 返回
        </Link>
        <EmptyState
          icon="search"
          title="评论不存在"
          description="您查找的评论可能已被删除"
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Link
        href="/"
        className="inline-flex items-center text-gray-600 hover:text-gray-900"
      >
        ← 返回列表
      </Link>
      <CommentDetail comment={comment} />
    </div>
  );
}
