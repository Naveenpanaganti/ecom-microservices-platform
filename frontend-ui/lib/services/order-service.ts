import { apiClient } from '@/lib/api-client';
import { Order, OrderRequest } from '@/app/types/order';

export const orderService = {
  placeOrder: (data: OrderRequest): Promise<Order> =>
    apiClient.post<Order>('/api/order', data),

  getMyOrders: (): Promise<Order[]> =>
    apiClient.get<Order[]>('/api/order/my-orders'),

  getById: (id: number): Promise<Order> =>
    apiClient.get<Order>(`/api/order/${id}`),

  getAllOrders: (): Promise<Order[]> =>
    apiClient.get<Order[]>('/api/order/all'),

  updateStatus: (id: number, status: string): Promise<Order> =>
    apiClient.put<Order>(`/api/order/${id}/status`, { status }),
};
