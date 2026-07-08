import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '@/lib/services/product-service';
import { ProductRequest } from '@/app/types/product';
import { toast } from 'sonner';

export const PRODUCT_KEYS = {
  all: ['products'] as const,
  detail: (id: number) => ['products', id] as const,
};

export function useProducts() {
  return useQuery({
    queryKey: PRODUCT_KEYS.all,
    queryFn: productService.getAll,
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: PRODUCT_KEYS.detail(id),
    queryFn: () => productService.getById(id),
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ProductRequest) => productService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_KEYS.all });
      toast.success('Product created successfully!');
    },
    onError: () => {
      toast.error('Failed to create product. Please try again.');
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProductRequest }) =>
      productService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_KEYS.all });
      queryClient.invalidateQueries({ queryKey: PRODUCT_KEYS.detail(variables.id) });
      toast.success('Product updated successfully!');
    },
    onError: () => {
      toast.error('Failed to update product.');
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => productService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_KEYS.all });
      toast.success('Product deleted.');
    },
    onError: () => {
      toast.error('Failed to delete product.');
    },
  });
}
