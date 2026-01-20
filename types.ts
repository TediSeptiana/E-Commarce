
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  links?: { title: string; uri: string }[];
}

export enum AppView {
  HOME = 'home',
  SHOP = 'shop',
  CART = 'cart',
  PRODUCT_DETAIL = 'product_detail'
}
