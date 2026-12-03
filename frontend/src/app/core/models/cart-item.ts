import { Product } from './product';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
}

export function toCartItem(product: Product, size?: string, price?: number): CartItem {
  return {
    id: `${product.id}-${size ?? 'default'}`,
    productId: product.id,
    name: product.name,
    price: price ?? product.prix,
    quantity: 1,
    image: product.image,
    size,
  };
}
