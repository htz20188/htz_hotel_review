import { useState, useCallback } from 'react';
import type { FilterParams } from '@/lib/types';

/**
 * 筛选状态管理 Hook
 */
export function useFilters() {
  const [filters, setFilters] = useState<FilterParams>({});

  const setStar = useCallback((star: number | undefined) => {
    setFilters((prev) => ({ ...prev, star }));
  }, []);

  const setRoomType = useCallback((roomType: string | undefined) => {
    setFilters((prev) => ({ ...prev, roomType }));
  }, []);

  const setTravelType = useCallback((travelType: string | undefined) => {
    setFilters((prev) => ({ ...prev, travelType }));
  }, []);

  const setCategory1 = useCallback((category1: string | undefined) => {
    setFilters((prev) => ({ ...prev, category1 }));
  }, []);

  const setKeyword = useCallback((keyword: string | undefined) => {
    setFilters((prev) => ({ ...prev, keyword }));
  }, []);

  const setFiltersParams = useCallback((newFilters: Partial<FilterParams>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({});
  }, []);

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== undefined && value !== '' && value !== null
  );

  return {
    filters,
    setStar,
    setRoomType,
    setTravelType,
    setCategory1,
    setKeyword,
    setFiltersParams,
    resetFilters,
    hasActiveFilters,
  };
}
