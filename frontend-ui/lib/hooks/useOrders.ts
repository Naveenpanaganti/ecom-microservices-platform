import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderService } from '@/lib/services/order-service';
import { OrderRequest } from '@/app/types/order';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export const ORDER_KEYS = {
  all: ['orders'] as const,
  my: ['orders', 'my'] as const,
  detail: (id: number) => ['orders', id] as const,
};

export function useMyOrders() {
  return useQuery({
    queryKey: ORDER_KEYS.my,
    queryFn: orderService.getMyOrders,
  });
}

export function useAllOrders() {
  return useQuery({
    queryKey: ORDER_KEYS.all,
    queryFn: orderService.getAllOrders,
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (data: OrderRequest) => orderService.placeOrder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORDER_KEYS.my });
      toast.success('Order placed successfully!');
      router.push('/orders');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to place order.');
    },
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      orderService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORDER_KEYS.all });
      toast.success('Order status updated.');
    },
    onError: () => {
      toast.error('Failed to update order status.');
    },
  });
}
