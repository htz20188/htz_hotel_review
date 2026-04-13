import { useState, useCallback, useEffect } from 'react';
import type { Comment, GetCommentsParams, ApiStatus } from '@/lib/types';
import { insforgeClient } from '@/lib/insforge-client';
import { PAGE_SIZE, CACHE_DURATION } from '@/lib/constants';
import { usePagination } from './usePagination';

interface UseCommentsOptions {
  autoLoad?: boolean;
}

interface UseCommentsReturn {
  comments: Comment[];
  status: ApiStatus;
  error: Error | null;
  total: number;
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  refetch: () => Promise<void>;
  loadPage: (page: number) => Promise<void>;
}

// 简单的内存缓存
const cache = new Map<string, { data: any; timestamp: number }>();

function getCacheKey(params: GetCommentsParams): string {
  return JSON.stringify(params);
}

function getFromCache(key: string, duration: number): any | null {
  const cached = cache.get(key);
  if (!cached) return null;

  if (Date.now() - cached.timestamp > duration) {
    cache.delete(key);
    return null;
  }

  return cached.data;
}

function setCache(key: string, data: any): void {
  cache.set(key, { data, timestamp: Date.now() });
}

/**
 * 评论数据获取 Hook
 */
export function useComments(
  params: Partial<GetCommentsParams> = {},
  options: UseCommentsOptions = {}
): UseCommentsReturn {
  const { autoLoad = true } = options;

  const [comments, setComments] = useState<Comment[]>([]);
  const [status, setStatus] = useState<ApiStatus>('idle');
  const [error, setError] = useState<Error | null>(null);
  const [total, setTotal] = useState(0);

  const { currentPage, totalPages, resetPage } = usePagination(total, PAGE_SIZE);

  const fetchComments = useCallback(async () => {
    setStatus('loading');
    setError(null);

    const requestParams: GetCommentsParams = {
      page: currentPage,
      pageSize: PAGE_SIZE,
      sortBy: params.sortBy || 'publish_date',
      sortOrder: params.sortOrder || 'desc',
      star: params.star,
      roomType: params.roomType,
      travelType: params.travelType,
      category1: params.category1,
      keyword: params.keyword,
    };

    try {
      const cacheKey = getCacheKey(requestParams);
      const cachedData = getFromCache(cacheKey, CACHE_DURATION.LIST);

      let response;
      if (cachedData) {
        response = cachedData;
      } else {
        response = await insforgeClient.getComments(requestParams);
        setCache(cacheKey, response);
      }

      setComments(response.data);
      setTotal(response.total);
      setStatus('success');
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Failed to fetch comments');
      setError(errorObj);
      setStatus('error');
      setComments([]);
      setTotal(0);
    }
  }, [currentPage, params]);

  const loadPage = useCallback(
    async (page: number) => {
      // 更新 currentPage 后，useEffect 会自动触发重新获取
      // 这里需要通过某种方式更新 currentPage
      // 由于 usePagination 不在此 Hook 内部，我们需要外部控制
    },
    []
  );

  const refetch = useCallback(async () => {
    // 清除缓存
    const cacheKey = getCacheKey({
      page: currentPage,
      pageSize: PAGE_SIZE,
      sortBy: params.sortBy || 'publish_date',
      sortOrder: params.sortOrder || 'desc',
      star: params.star,
      roomType: params.roomType,
      travelType: params.travelType,
      category1: params.category1,
      keyword: params.keyword,
    });
    cache.delete(cacheKey);
    await fetchComments();
  }, [currentPage, params, fetchComments]);

  // 当参数变化时，重置页码并重新获取
  useEffect(() => {
    resetPage();
  }, [params.star, params.roomType, params.travelType, params.category1, params.keyword, resetPage]);

  // 自动加载数据
  useEffect(() => {
    if (autoLoad) {
      fetchComments();
    }
  }, [autoLoad, fetchComments]);

  return {
    comments,
    status,
    error,
    total,
    isLoading: status === 'loading',
    isError: status === 'error',
    isSuccess: status === 'success',
    refetch,
    loadPage: fetchComments,
  };
}

/**
 * 评论详情 Hook
 */
export function useCommentDetail(id: string | undefined) {
  const [comment, setComment] = useState<Comment | null>(null);
  const [status, setStatus] = useState<ApiStatus>('idle');
  const [error, setError] = useState<Error | null>(null);

  const fetchComment = useCallback(async () => {
    if (!id) {
      setComment(null);
      setStatus('idle');
      return;
    }

    setStatus('loading');
    setError(null);

    try {
      const cacheKey = `comment-${id}`;
      const cachedData = getFromCache(cacheKey, CACHE_DURATION.DETAIL);

      let data;
      if (cachedData) {
        data = cachedData;
      } else {
        data = await insforgeClient.getCommentDetail({ id });
        setCache(cacheKey, data);
      }

      setComment(data);
      setStatus(data ? 'success' : 'error');
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Failed to fetch comment');
      setError(errorObj);
      setStatus('error');
      setComment(null);
    }
  }, [id]);

  useEffect(() => {
    fetchComment();
  }, [fetchComment]);

  const refetch = useCallback(() => {
    if (id) {
      const cacheKey = `comment-${id}`;
      cache.delete(cacheKey);
      fetchComment();
    }
  }, [id, fetchComment]);

  return {
    comment,
    status,
    error,
    isLoading: status === 'loading',
    isError: status === 'error',
    isSuccess: status === 'success',
    refetch,
  };
}
