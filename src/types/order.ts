export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface DeliveryDetails {
  name: string;
  address: string;
  phone: string;
}

export type OrderStatus = 
  | 'Order Received'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered';

export interface Order {
  id: string;
  items: CartItem[];
  deliveryDetails: DeliveryDetails;
  status: OrderStatus;
  total: number;
  createdAt: Date;
}
