export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'donat' | 'minuman' | 'paket';
  image: string;
  isPopular?: boolean;
  isNew?: boolean;
  tags?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderType = 'pickup' | 'delivery';

export interface OrderForm {
  name: string;
  phone: string;
  type: OrderType;
  address: string;
  notes: string;
}
