export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type View = 'shop' | 'checkout';
