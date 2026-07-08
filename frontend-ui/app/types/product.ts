export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: string;
  stockQuantity?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ProductRequest = {
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: string;
  stockQuantity?: number;
};
