import { useState, useEffect, useCallback } from 'react';
import { carService } from '../services/carService';
import type { Car, CarFilter, PagedResult } from '../types/car';

const DEFAULT_FILTER: CarFilter = { page: 1, pageSize: 10 };

export function useCars() {
  const [result, setResult] = useState<PagedResult<Car>>({
    data: [], totalRecords: 0, page: 1, pageSize: 10, totalPages: 0,
  });
  const [filter, setFilter] = useState<CarFilter>(DEFAULT_FILTER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCars = useCallback(async (f: CarFilter) => {
    setLoading(true);
    setError(null);
    try {
      const data = await carService.getAll(f);
      setResult(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars(filter);
  }, [filter, fetchCars]);

  const applyFilter = (partial: Partial<CarFilter>) => {
    setFilter(prev => ({ ...prev, ...partial, page: 1 }));
  };

  const goToPage = (page: number) => {
    setFilter(prev => ({ ...prev, page }));
  };

  const refresh = () => fetchCars(filter);

  return { result, filter, loading, error, applyFilter, goToPage, refresh };
}
