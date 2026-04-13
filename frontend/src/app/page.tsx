'use client';

import { useState } from 'react';
import { CommentList } from '@/components/CommentList';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { Pagination } from '@/components/Pagination';
import { useComments } from '@/hooks/useComments';
import { PAGE_SIZE } from '@/lib/constants';

/**
 * 评论列表主页
 */
export default function HomePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const {
    comments,
    status,
    error,
    total,
    isLoading,
    isError,
    isSuccess,
  } = useComments({ page: currentPage, pageSize: PAGE_SIZE });

  const totalPages = Math.ceil(total / PAGE_SIZE) || 1;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading && comments.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center gap-2">
        <LoadingSpinner size="lg" />
        <span className="text-gray-500">加载中...</span>
      </div>
    );
  }

  if (isError && comments.length === 0) {
    return (
      <EmptyState
        icon="default"
        title="加载失败"
        description={error?.message || '无法加载评论数据，请稍后重试'}
      />
    );
  }

  if (isSuccess && comments.length === 0) {
    return <EmptyState icon="search" title="暂无评论" description="还没有评论数据" />;
  }

  return (
    <div className="space-y-6">
      {/* 评论列表 */}
      <CommentList comments={comments} isLoading={isLoading} />

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="border-t border-gray-200 pt-6">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* 错误提示（部分加载失败） */}
      {isError && comments.length > 0 && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error?.message || '加载部分评论时出错，请刷新页面重试'}
        </div>
      )}
    </div>
  );
}
