import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, Order, PromoCode, SavedAddress, OrderStatus } from '../types';
import { PROMO_CODES, PRODUCTS } from '../data/products';
import confetti from 'canvas-confetti';

interface ToastNotification {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

interface AppContextType {
  // User & Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (emailOrPhone: string, name?: string) => void;
  register: (name: string, phone: string, email: string) => void;
  logout: () => void;
  updateUserProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<SavedAddress, 'id'>) => void;
  deleteAddress: (id: string) => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;

  // Cart
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  freeDeliveryRemaining: number;
  discountAmount: number;
  finalCartTotal: number;
  useBonusCoins: boolean;
  setUseBonusCoins: (use: boolean) => void;
  bonusCoinsDiscount: number;

  // Promo
  appliedPromo: PromoCode | null;
  promoError: string | null;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: {
    deliveryType: 'delivery' | 'pickup';
    address?: string;
    pickupBranch?: string;
    deliveryTime: string;
    paymentMethod: 'card_online' | 'card_courier' | 'cash' | 'sbp';
    customerName: string;
    customerPhone: string;
    comment?: string;
  }) => Order;
  activeOrder: Order | null;
  trackingOrderId: string | null;
  setTrackingOrderId: (id: string | null) => void;
  repeatOrder: (order: Order) => void;
  cancelOrder: (orderId: string) => void;

  // Modals & Navigation
  activeView: 'catalog' | 'profile' | 'orders' | 'favorites' | 'tracking';
  setActiveView: (view: 'catalog' | 'profile' | 'orders' | 'favorites' | 'tracking') => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register';
  setAuthModalMode: (mode: 'login' | 'register') => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  productModalItem: Product | null;
  setProductModalItem: (product: Product | null) => void;

  // Search & Filtering
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedTagFilter: string | null;
  setSelectedTagFilter: (tag: string | null) => void;
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'calories';
  setSortBy: (sort: 'popular' | 'price-asc' | 'price-desc' | 'calories') => void;

  // Toast
  toasts: ToastNotification[];
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const DEFAULT_USER: User = {
  id: 'usr_demo_1',
  name: 'Александр Смирнов',
  phone: '+7 (999) 123-45-67',
  email: 'alex.smirnov@example.com',
  bonusCoins: 350,
  favorites: ['pizza-pepperoni-fresh', 'pizza-four-cheese', 'snack-cheese-sticks'],
  registeredAt: '12 мая 2024',
  addresses: [
    {
      id: 'addr_1',
      title: 'Дом',
      city: 'Москва',
      street: 'ул. Тверская',
      house: '12к2',
      apartment: '45',
      entrance: '2',
      floor: '6',
      intercom: '45K',
      isDefault: true,
    },
    {
      id: 'addr_2',
      title: 'Офис',
      city: 'Москва',
      street: 'Пресненская наб.',
      house: '10',
      apartment: 'Офис 302',
      entrance: 'Северный',
      floor: '3',
      isDefault: false,
    },
  ],
};

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_demo_1',
    orderNumber: 'PH-8842',
    createdAt: 'Вчера, 19:40',
    items: [
      {
        id: 'ci_1',
        productId: 'pizza-pepperoni-fresh',
        productName: 'Пепперони Фреш',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&auto=format&fit=crop&q=80',
        category: 'pizzas',
        basePrice: 499,
        unitPrice: 679,
        quantity: 1,
        size: 'm',
        sizeLabel: '30 см',
        dough: 'traditional',
        doughLabel: 'Традиционное',
        selectedExtras: [{ id: 'cheese-crust', name: 'Сырный бортик', price: 169 }],
        removedIngredients: [],
      },
      {
        id: 'ci_2',
        productId: 'drink-craft-cola',
        productName: 'PizzaHub Craft Cola 0.5л',
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&auto=format&fit=crop&q=80',
        category: 'drinks',
        basePrice: 149,
        unitPrice: 149,
        quantity: 2,
        selectedExtras: [],
        removedIngredients: [],
      },
    ],
    subtotal: 977,
    discount: 98,
    bonusUsed: 0,
    deliveryFee: 0,
    total: 879,
    deliveryType: 'delivery',
    address: 'ул. Тверская, 12к2, кв. 45',
    deliveryTime: 'Доставлен за 28 мин',
    paymentMethod: 'card_online',
    customerName: 'Александр Смирнов',
    customerPhone: '+7 (999) 123-45-67',
    status: 'delivered',
    estimatedDeliveryMinutes: 0,
  },
];

const FREE_DELIVERY_THRESHOLD = 890;
const STANDARD_DELIVERY_FEE = 149;

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // User & Auth State
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('pizzahub_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('pizzahub_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [useBonusCoins, setUseBonusCoins] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('pizzahub_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  // Navigation & Modals
  const [activeView, setActiveView] = useState<'catalog' | 'profile' | 'orders' | 'favorites' | 'tracking'>('catalog');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [productModalItem, setProductModalItem] = useState<Product | null>(null);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('pizzas');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'calories'>('popular');

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('pizzahub_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('pizzahub_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('pizzahub_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('pizzahub_orders', JSON.stringify(orders));
  }, [orders]);

  // Order status live simulator for active order
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prevOrders) =>
        prevOrders.map((ord) => {
          if (ord.status === 'created') {
            return { ...ord, status: 'cooking' as OrderStatus };
          }
          if (ord.status === 'cooking') {
            return { ...ord, status: 'delivering' as OrderStatus };
          }
          return ord;
        })
      );
    }, 24000); // Progress every 24 seconds for realistic demo tracking
    return () => clearInterval(interval);
  }, []);

  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth methods
  const login = (emailOrPhone: string, name?: string) => {
    const isEmail = emailOrPhone.includes('@');
    const newUser: User = {
      id: 'usr_' + Date.now(),
      name: name || (isEmail ? emailOrPhone.split('@')[0] : 'Клиент PizzaHub'),
      phone: !isEmail ? emailOrPhone : '+7 (999) 555-01-23',
      email: isEmail ? emailOrPhone : 'client@pizzahub.ru',
      bonusCoins: 200,
      favorites: ['pizza-pepperoni-fresh'],
      registeredAt: 'Сегодня',
      addresses: [
        {
          id: 'addr_new_1',
          title: 'Дом',
          city: 'Москва',
          street: 'ул. Арбат',
          house: '24',
          apartment: '12',
          isDefault: true,
        },
      ],
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
    addToast(`Добро пожаловать, ${newUser.name}! Вам начислено 200 приветственных бонусов! 🍕`, 'success');
  };

  const register = (name: string, phone: string, email: string) => {
    const newUser: User = {
      id: 'usr_' + Date.now(),
      name: name.trim() || 'Пользователь',
      phone: phone.trim() || '+7 (999) 000-00-00',
      email: email.trim() || 'user@pizzahub.ru',
      bonusCoins: 300,
      favorites: [],
      registeredAt: 'Сегодня',
      addresses: [],
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
    addToast(`Регистрация успешна! Начислено 300 бонусов на первый заказ!`, 'success');
  };

  const logout = () => {
    setUser(null);
    addToast('Вы вышли из учетной записи', 'info');
  };

  const updateUserProfile = (data: Partial<User>) => {
    if (!user) return;
    setUser({ ...user, ...data });
    addToast('Профиль успешно обновлен', 'success');
  };

  const addAddress = (addrData: Omit<SavedAddress, 'id'>) => {
    if (!user) return;
    const newAddr: SavedAddress = {
      id: 'addr_' + Date.now(),
      ...addrData,
    };
    const updated = addrData.isDefault
      ? user.addresses.map((a) => ({ ...a, isDefault: false }))
      : [...user.addresses];
    setUser({
      ...user,
      addresses: [newAddr, ...updated],
    });
    addToast('Адрес доставки сохранен', 'success');
  };

  const deleteAddress = (id: string) => {
    if (!user) return;
    setUser({
      ...user,
      addresses: user.addresses.filter((a) => a.id !== id),
    });
    addToast('Адрес удален', 'info');
  };

  const toggleFavorite = (productId: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      addToast('Войдите, чтобы сохранять любимые блюда', 'info');
      return;
    }
    const exists = user.favorites.includes(productId);
    const updatedFavs = exists
      ? user.favorites.filter((id) => id !== productId)
      : [...user.favorites, productId];
    setUser({ ...user, favorites: updatedFavs });
    addToast(exists ? 'Удалено из избранного' : 'Добавлено в избранное! ❤️', 'success');
  };

  const isFavorite = (productId: string) => {
    return !!user?.favorites.includes(productId);
  };

  // Cart operations
  const addToCart = (item: Omit<CartItem, 'id'>) => {
    // Generate unique composite key based on options
    const extrasKey = (item.selectedExtras || []).map((e) => e.id).sort().join('-');
    const removedKey = (item.removedIngredients || []).sort().join('-');
    const uniqueId = `${item.productId}_${item.size || 'std'}_${item.dough || 'std'}_${extrasKey}_${removedKey}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((ci) => ci.id === uniqueId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + (item.quantity || 1),
        };
        return updated;
      } else {
        return [...prevCart, { ...item, id: uniqueId, quantity: item.quantity || 1 }];
      }
    });

    addToast(`"${item.productName}" добавлено в корзину`, 'success');
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
    addToast('Товар удален из корзины', 'info');
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
    setUseBonusCoins(false);
    addToast('Корзина очищена', 'info');
  };

  // Cart Calculations
  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  // Delivery Fee Calculation
  const isFreeDelivery = cartSubtotal >= FREE_DELIVERY_THRESHOLD || (appliedPromo && appliedPromo.freeDelivery);
  const deliveryFee = cartSubtotal === 0 ? 0 : isFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const freeDeliveryRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  // Promo calculation
  let promoDiscount = 0;
  if (appliedPromo && cartSubtotal > 0) {
    if (appliedPromo.discountPercent) {
      promoDiscount = Math.round((cartSubtotal * appliedPromo.discountPercent) / 100);
    } else if (appliedPromo.discountAmount) {
      promoDiscount = Math.min(appliedPromo.discountAmount, cartSubtotal);
    }
  }

  // Bonus calculation
  const maxBonusUsable = user ? Math.min(user.bonusCoins, Math.floor((cartSubtotal - promoDiscount) * 0.5)) : 0;
  const bonusCoinsDiscount = useBonusCoins ? maxBonusUsable : 0;

  const discountAmount = promoDiscount;
  const finalCartTotal = Math.max(0, cartSubtotal - discountAmount - bonusCoinsDiscount + deliveryFee);

  const applyPromoCode = (codeText: string): boolean => {
    setPromoError(null);
    const clean = codeText.trim().toUpperCase();
    const found = PROMO_CODES.find((p) => p.code === clean);
    if (!found) {
      setPromoError('Промокод не найден или устарел');
      return false;
    }
    if (found.minOrderTotal && cartSubtotal < found.minOrderTotal) {
      setPromoError(`Минимальная сумма заказа для этого промокода: ${found.minOrderTotal} ₽`);
      return false;
    }
    setAppliedPromo(found);
    addToast(`Промокод ${found.code} активирован! 🎉`, 'success');
    return true;
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    setPromoError(null);
    addToast('Промокод удален', 'info');
  };

  // Order Placement
  const createOrder = (orderData: {
    deliveryType: 'delivery' | 'pickup';
    address?: string;
    pickupBranch?: string;
    deliveryTime: string;
    paymentMethod: 'card_online' | 'card_courier' | 'cash' | 'sbp';
    customerName: string;
    customerPhone: string;
    comment?: string;
  }): Order => {
    const orderNumber = `PH-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: 'ord_' + Date.now(),
      orderNumber,
      createdAt: 'Только что',
      items: [...cart],
      subtotal: cartSubtotal,
      discount: discountAmount,
      bonusUsed: bonusCoinsDiscount,
      deliveryFee,
      total: finalCartTotal,
      deliveryType: orderData.deliveryType,
      address: orderData.address,
      pickupBranch: orderData.pickupBranch,
      deliveryTime: orderData.deliveryTime,
      paymentMethod: orderData.paymentMethod,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      comment: orderData.comment,
      status: 'created',
      estimatedDeliveryMinutes: orderData.deliveryType === 'pickup' ? 15 : 32,
    };

    // Update user bonus points (cashback 5% earned, subtract used)
    if (user) {
      const earnedCoins = Math.round(finalCartTotal * 0.05);
      const remainingCoins = user.bonusCoins - bonusCoinsDiscount + earnedCoins;
      setUser({ ...user, bonusCoins: Math.max(0, remainingCoins) });
    }

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedPromo(null);
    setUseBonusCoins(false);
    setIsCheckoutOpen(false);
    setIsCartDrawerOpen(false);
    setTrackingOrderId(newOrder.id);
    setActiveView('tracking');

    // Confetti effect
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF5E1E', '#FFAE1A', '#22C55E', '#FFFFFF'],
      });
    } catch {
      // ignore
    }

    addToast(`Заказ № ${orderNumber} успешно оформлен! 🚀 Готовим для вас!`, 'success');
    return newOrder;
  };

  const repeatOrder = (order: Order) => {
    setCart([...order.items]);
    setIsCartDrawerOpen(true);
    addToast(`Товары из заказа №${order.orderNumber} добавлены в корзину!`, 'success');
  };

  const cancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' as OrderStatus } : o))
    );
    addToast('Заказ отменен', 'info');
  };

  const activeOrder = trackingOrderId ? orders.find((o) => o.id === trackingOrderId) || null : null;

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUserProfile,
        addAddress,
        deleteAddress,
        toggleFavorite,
        isFavorite,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartTotalCount,
        cartSubtotal,
        deliveryFee,
        freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
        freeDeliveryRemaining,
        discountAmount,
        finalCartTotal,
        useBonusCoins,
        setUseBonusCoins,
        bonusCoinsDiscount,
        appliedPromo,
        promoError,
        applyPromoCode,
        removePromoCode,
        orders,
        createOrder,
        activeOrder,
        trackingOrderId,
        setTrackingOrderId,
        repeatOrder,
        cancelOrder,
        activeView,
        setActiveView,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        productModalItem,
        setProductModalItem,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedTagFilter,
        setSelectedTagFilter,
        sortBy,
        setSortBy,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
