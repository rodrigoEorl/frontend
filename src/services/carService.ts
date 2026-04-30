import axios from 'axios';
import type { Car, CarFormData, CarFilter, PagedResult } from '../types/car';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://localhost:59124',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg = error.response?.data?.message ?? error.message ?? 'Error desconocido';
    return Promise.reject(new Error(msg));
  }
);

export const carService = {
  getAll: async (filter: CarFilter): Promise<PagedResult<Car>> => {
    const params = Object.fromEntries(
      Object.entries(filter).filter(([, v]) => v !== undefined && v !== '' && v !== null)
    );
    const { data } = await api.get<PagedResult<Car>>('/api/cars', { params });
    return data;
  },

  getById: async (id: number): Promise<Car> => {
    const { data } = await api.get<Car>(`/api/cars/${id}`);
    return data;
  },

  create: async (car: CarFormData): Promise<Car> => {
    const { data } = await api.post<Car>('/api/cars', car);
    return data;
  },

  update: async (id: number, car: CarFormData): Promise<Car> => {
    const { data } = await api.put<Car>(`/api/cars/${id}`, car);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/cars/${id}`);
  },

  getMarcas: async (): Promise<string[]> => {
    const { data } = await api.get<string[]>('/api/cars/marcas');
    return data;
  },

  getTipos: async (): Promise<string[]> => {
    const { data } = await api.get<string[]>('/api/cars/tipos');
    return data;
  },
};
