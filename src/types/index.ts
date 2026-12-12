export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  brand: string;
  inStock: boolean;
}

export type Category = "Electronics" | "Clothing" | "Home" | "Sports" | "Accessories";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextValue {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export interface FilterState {
  search: string;
  category: string;
  maxPrice: number;
}
