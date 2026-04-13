import { useState, useCallback } from 'react';
import type { PaginationInfo } from '@/lib/types';
import { PAGE_SIZE } from '@/lib/constants';

/**
 * 分页状态管理 Hook
 */
export function usePagination(totalItems: number = 0, pageSize: number = PAGE_SIZE) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(totalItems / pageSize) || 1;

  const goToPage = useCallback((page: number) => {
    const targetPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(targetPage);
  }, [totalPages]);

  const nextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const prevPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const firstPage = useCallback(() => {
    goToPage(1);
  }, [goToPage]);

  const lastPage = useCallback(() => {
    goToPage(totalPages);
  }, [goToPage, totalPages]);

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const paginationInfo: PaginationInfo = {
    currentPage,
    totalPages,
    totalItems,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1,
  };

  return {
    currentPage,
    totalPages,
    paginationInfo,
    goToPage,
    nextPage,
    prevPage,
    firstPage,
    lastPage,
    resetPage,
  };
}
