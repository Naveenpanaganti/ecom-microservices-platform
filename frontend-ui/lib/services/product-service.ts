import { apiClient } from '@/lib/api-client';
import { Product, ProductRequest } from '@/app/types/product';

export const productService = {
  getAll: (): Promise<Product[]> =>
    apiClient.get<Product[]>('/api/product'),

  getById: (id: number): Promise<Product> =>
    apiClient.get<Product>(`/api/product/${id}`),

  create: (data: ProductRequest): Promise<Product> =>
    apiClient.post<Product>('/api/product', data),

  update: (id: number, data: ProductRequest): Promise<Product> =>
    apiClient.put<Product>(`/api/product/${id}`, data),

  delete: (id: number): Promise<void> =>
    apiClient.delete<void>(`/api/product/${id}`),
};
