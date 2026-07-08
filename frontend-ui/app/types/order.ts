export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export type OrderItem = {
  id?: number;
  productName: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: number;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerEmail?: string;
  phoneNumber: string;
  shippingAddress: string;
  totalAmount: number;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: string;
  updatedAt?: string;
};

export type OrderRequest = {
  customerName: string;
  customerEmail?: string;
  phoneNumber: string;
  shippingAddress: string;
  totalAmount: number;
  items: {
    name: string;
    price: number;
    quantity: number;
  }[];
};
