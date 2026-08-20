export type ProductCategory = 'pizzas' | 'combos' | 'snacks' | 'drinks' | 'desserts' | 'sauces';

export interface PizzaSizeOption {
  id: 's' | 'm' | 'l';
  label: string; // '25 см', '30 см', '35 см'
  weight: string; // '390 г'
  priceOffset: number; // e.g. 0, +170, +320
  diameter: number; // 25, 30, 35
  slices: number; // 6, 8, 10
}

export interface DoughOption {
  id: 'traditional' | 'thin';
  label: string; // 'Традиционное', 'Тонкое'
}

export interface ExtraIngredient {
  id: string;
  name: string;
  price: number;
  icon?: string;
  category?: 'cheese' | 'meat' | 'veg' | 'sauce';
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number; // Base price for pizzas (small), or fixed price for other items
  image: string;
  badge?: 'hit' | 'new' | 'spicy' | 'veg' | 'cheese' | 'special';
  badgeLabel?: string;
  ingredients: string[];
  weight: string;
  calories: number; // per 100g or serving
  proteins: number;
  fats: number;
  carbs: number;
  isPizza?: boolean;
  availableSizes?: PizzaSizeOption[];
  availableDoughs?: DoughOption[];
  removableIngredients?: string[];
  extraIngredients?: ExtraIngredient[];
}

export interface CartItem {
  id: string; // unique UUID based on product + selected options
  productId: string;
  productName: string;
  image: string;
  category: ProductCategory;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  size?: 's' | 'm' | 'l';
  sizeLabel?: string;
  dough?: 'traditional' | 'thin';
  doughLabel?: string;
  selectedExtras: ExtraIngredient[];
  removedIngredients: string[];
}

export interface SavedAddress {
  id: string;
  title: string; // 'Дом', 'Работа', 'Дача'
  city: string;
  street: string;
  house: string;
  apartment?: string;
  entrance?: string;
  floor?: string;
  intercom?: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  addresses: SavedAddress[];
  bonusCoins: number; // 1 coin = 1 ₽
  favorites: string[]; // product IDs
  registeredAt: string;
}

export type OrderStatus = 'created' | 'cooking' | 'delivering' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  bonusUsed: number;
  deliveryFee: number;
  total: number;
  deliveryType: 'delivery' | 'pickup';
  address?: string;
  pickupBranch?: string;
  deliveryTime: string;
  paymentMethod: 'card_online' | 'card_courier' | 'cash' | 'sbp';
  customerName: string;
  customerPhone: string;
  comment?: string;
  status: OrderStatus;
  estimatedDeliveryMinutes: number;
}

export interface PromoCode {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  minOrderTotal?: number;
  freeDelivery?: boolean;
  description: string;
}
