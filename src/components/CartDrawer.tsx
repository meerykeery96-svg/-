import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Sparkles, 
  Check, 
  ArrowRight, 
  Coins, 
  Tag, 
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartTotalCount,
    cartSubtotal,
    deliveryFee,
    freeDeliveryThreshold,
    freeDeliveryRemaining,
    discountAmount,
    finalCartTotal,
    appliedPromo,
    promoError,
    applyPromoCode,
    removePromoCode,
    user,
    useBonusCoins,
    setUseBonusCoins,
    bonusCoinsDiscount,
    setIsCheckoutOpen,
    addToCart,
  } = useApp();

  const [promoInput, setPromoInput] = useState('');

  if (!isCartDrawerOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = applyPromoCode(promoInput);
    if (success) setPromoInput('');
  };

  // Upsell products (sauces & drinks)
  const upsellProducts = PRODUCTS.filter(
    (p) =>
      (p.category === 'sauces' || p.category === 'drinks') &&
      !cart.some((ci) => ci.productId === p.id)
  ).slice(0, 4);

  const freeDeliveryProgress = Math.min(
    100,
    Math.round((cartSubtotal / freeDeliveryThreshold) * 100)
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartDrawerOpen(false)}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="w-screen max-w-md bg-[#0a0a0a] border-l border-[#222222] shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-[#1f1f1f] flex items-center justify-between bg-[#070707]">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FF6B01]/15 border border-[#FF6B01]/30 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#FF6B01]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white font-heading">
                    Корзина
                  </h2>
                  <span className="text-xs text-neutral-400 font-medium">
                    {cartTotalCount > 0
                      ? `${cartTotalCount} ${
                          cartTotalCount === 1
                            ? 'товар'
                            : cartTotalCount < 5
                            ? 'товара'
                            : 'товаров'
                        }`
                      : 'Пока пуста'}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {cart.length > 0 && (
                  <button
                    id="clear-cart-btn"
                    onClick={clearCart}
                    className="p-2 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-[#141414] transition-colors text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                    title="Очистить всю корзину"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Очистить</span>
                  </button>
                )}
                <button
                  id="close-cart-btn"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#141414] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Free Delivery Bar */}
            {cart.length > 0 && (
              <div className="bg-[#111111] px-5 py-3 border-b border-[#1f1f1f]">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-neutral-300 font-semibold flex items-center space-x-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#FF6B01]" />
                    {freeDeliveryRemaining === 0 || (appliedPromo && appliedPromo.freeDelivery) ? (
                      <span className="text-[#22C55E] font-bold">Бесплатная доставка активна! 🎉</span>
                    ) : (
                      <span>
                        До бесплатной доставки: <strong className="text-white">{freeDeliveryRemaining} ₽</strong>
                      </span>
                    )}
                  </span>
                  <span className="text-neutral-400 font-bold">{freeDeliveryProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#1f1f1f] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#FF6B01] to-[#22C55E] transition-all duration-500 rounded-full"
                    style={{ width: `${appliedPromo?.freeDelivery ? 100 : freeDeliveryProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Scrollable Cart Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <div className="w-24 h-24 rounded-3xl bg-[#111111] border border-[#222222] flex items-center justify-center text-4xl shadow-inner">
                    🍕
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white font-heading">
                      Ваша корзина пуста
                    </h3>
                    <p className="text-xs text-neutral-400 max-w-xs">
                      Выберите аппетитную пиццу, хрустящие закуски или напитки из нашего каталога.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="bg-[#FF6B01] hover:bg-[#ff7d1a] text-white text-xs font-bold px-6 py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-[#FF6B01]/25 border border-[#FF6B01]/30"
                  >
                    Перейти в меню
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {/* Cart Items List */}
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#111111] border border-[#222222] rounded-2xl p-3.5 flex gap-3 items-start transition-all hover:border-[#333333]"
                    >
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-16 h-16 rounded-xl object-cover bg-[#070707] shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-sm font-bold text-white truncate font-heading">
                            {item.productName}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-neutral-400 hover:text-red-400 p-1 -mr-1 cursor-pointer"
                            title="Удалить"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Options snippet */}
                        {(item.sizeLabel || item.doughLabel) && (
                          <div className="text-[11px] text-neutral-400 font-medium mt-0.5">
                            {item.sizeLabel} • {item.doughLabel} тесто
                          </div>
                        )}

                        {/* Extras snippet */}
                        {item.selectedExtras && item.selectedExtras.length > 0 && (
                          <div className="text-[10px] text-[#FFAE1A] font-semibold mt-1">
                            +{item.selectedExtras.map((e) => e.name).join(', ')}
                          </div>
                        )}

                        {/* Removed items snippet */}
                        {item.removedIngredients && item.removedIngredients.length > 0 && (
                          <div className="text-[10px] text-red-400/80 font-medium line-through mt-0.5">
                            без: {item.removedIngredients.join(', ')}
                          </div>
                        )}

                        {/* Bottom Row: Price & +/- Stepper */}
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-sm font-extrabold text-white font-heading">
                            {(item.unitPrice * item.quantity).toLocaleString('ru-RU')} ₽
                          </span>

                          <div className="flex items-center bg-[#070707] border border-[#1f1f1f] rounded-xl p-0.5">
                            <button
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="w-6 h-6 rounded-lg bg-[#141414] hover:bg-[#FF6B01] text-neutral-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="w-6 h-6 rounded-lg bg-[#141414] hover:bg-[#FF6B01] text-neutral-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Upsell mini items */}
                  {upsellProducts.length > 0 && (
                    <div className="pt-2">
                      <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-2">
                        Добавьте к заказу
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {upsellProducts.map((up) => (
                          <div
                            key={up.id}
                            className="bg-[#111111] border border-[#222222] rounded-xl p-2.5 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-white block truncate">
                                {up.name}
                              </span>
                              <span className="text-[11px] text-[#FFAE1A] font-semibold">
                                {up.price} ₽
                              </span>
                            </div>
                            <button
                              onClick={() =>
                                addToCart({
                                  productId: up.id,
                                  productName: up.name,
                                  image: up.image,
                                  category: up.category,
                                  basePrice: up.price,
                                  unitPrice: up.price,
                                  quantity: 1,
                                  selectedExtras: [],
                                  removedIngredients: [],
                                })
                              }
                              className="p-1.5 bg-[#1a1a1a] hover:bg-[#FF6B01] text-white rounded-lg transition-colors cursor-pointer shrink-0"
                              title="Добавить"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Promo Code Box */}
                  <div className="pt-2">
                    <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-2">
                      Промокод
                    </span>
                    {appliedPromo ? (
                      <div className="flex items-center justify-between bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-xl px-3 py-2.5 text-xs">
                        <div className="flex items-center space-x-2 text-[#22C55E] font-bold">
                          <Tag className="w-3.5 h-3.5" />
                          <span>Промокод {appliedPromo.code} активен</span>
                        </div>
                        <button
                          onClick={removePromoCode}
                          className="text-neutral-400 hover:text-white text-xs font-semibold underline cursor-pointer"
                        >
                          Удалить
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyPromo} className="space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            id="cart-promocode-input"
                            type="text"
                            placeholder="Например, PIZZA20"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            className="flex-1 bg-[#111111] border border-[#222222] text-xs text-white uppercase font-bold rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                          />
                          <button
                            id="apply-promo-btn"
                            type="submit"
                            className="bg-[#1f1f1f] hover:bg-[#2a2a2a] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer border border-[#2a2a2a]"
                          >
                            Применить
                          </button>
                        </div>
                        {promoError && (
                          <span className="text-[11px] text-red-400 font-medium block">
                            {promoError}
                          </span>
                        )}
                      </form>
                    )}
                  </div>

                  {/* Bonus coins redemption */}
                  {user && user.bonusCoins > 0 && (
                    <div className="bg-[#14120f] border border-[#2e2312] rounded-xl p-3 flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <Coins className="w-5 h-5 text-[#FFAE1A]" />
                        <div>
                          <span className="text-xs font-bold text-white block">
                            Списать бонусы
                          </span>
                          <span className="text-[10px] text-neutral-400">
                            Доступно: {user.bonusCoins} ₽ (до 50% чека)
                          </span>
                        </div>
                      </div>

                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={useBonusCoins}
                          onChange={(e) => setUseBonusCoins(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-[#222222] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#FF6B01]"></div>
                      </label>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Drawer Footer: Price breakdown & Proceed to Checkout */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#1f1f1f] bg-[#070707] space-y-3">
                {/* Financial rows */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-neutral-400">
                    <span>Сумма заказа:</span>
                    <span className="text-neutral-200 font-bold">{cartSubtotal.toLocaleString('ru-RU')} ₽</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#22C55E] font-semibold">
                      <span>Скидка по промокоду:</span>
                      <span>-{discountAmount.toLocaleString('ru-RU')} ₽</span>
                    </div>
                  )}

                  {bonusCoinsDiscount > 0 && (
                    <div className="flex justify-between text-[#FFAE1A] font-semibold">
                      <span>Списано бонусов:</span>
                      <span>-{bonusCoinsDiscount.toLocaleString('ru-RU')} ₽</span>
                    </div>
                  )}

                  <div className="flex justify-between text-neutral-400">
                    <span>Доставка:</span>
                    <span className={deliveryFee === 0 ? 'text-[#22C55E] font-bold' : 'text-neutral-200 font-bold'}>
                      {deliveryFee === 0 ? 'Бесплатно' : `${deliveryFee} ₽`}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#1f1f1f] flex justify-between items-baseline text-base font-extrabold text-white font-heading">
                    <span>Итого к оплате:</span>
                    <span className="text-xl text-[#FF6B01]">
                      {finalCartTotal.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>
                </div>

                {/* Checkout button */}
                <button
                  id="proceed-checkout-btn"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white py-3.5 rounded-2xl font-bold text-sm sm:text-base shadow-xl shadow-[#FF6B01]/25 transition-all cursor-pointer transform active:scale-98 border border-[#FF6B01]/30"
                >
                  <span>Оформить заказ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
