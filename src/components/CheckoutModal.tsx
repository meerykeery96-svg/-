import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RESTAURANT_BRANCHES } from '../data/products';
import { 
  X, 
  MapPin, 
  Store, 
  Clock, 
  CreditCard, 
  Banknote, 
  QrCode, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  Phone,
  User as UserIcon,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    user,
    cart,
    cartSubtotal,
    discountAmount,
    bonusCoinsDiscount,
    deliveryFee,
    finalCartTotal,
    createOrder,
    setIsAuthModalOpen,
  } = useApp();

  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedBranch, setSelectedBranch] = useState(RESTAURANT_BRANCHES[0].name);

  // Address fields
  const defaultSaved = user?.addresses.find((a) => a.isDefault) || user?.addresses[0];
  const [selectedAddressId, setSelectedAddressId] = useState<string>(defaultSaved?.id || 'new');
  const [street, setStreet] = useState(defaultSaved?.street || 'ул. Тверская');
  const [house, setHouse] = useState(defaultSaved?.house || '12к2');
  const [apartment, setApartment] = useState(defaultSaved?.apartment || '45');
  const [entrance, setEntrance] = useState(defaultSaved?.entrance || '2');
  const [floor, setFloor] = useState(defaultSaved?.floor || '6');
  const [intercom, setIntercom] = useState(defaultSaved?.intercom || '45K');

  // Contact fields
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [comment, setComment] = useState('');

  // Delivery Time
  const [deliveryTimeOption, setDeliveryTimeOption] = useState<'fastest' | 'scheduled'>('fastest');
  const [scheduledTime, setScheduledTime] = useState('19:30');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'card_online' | 'card_courier' | 'cash' | 'sbp'>('card_online');

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  if (!isCheckoutOpen) return null;

  const handleSelectSavedAddress = (addrId: string) => {
    setSelectedAddressId(addrId);
    if (addrId !== 'new' && user) {
      const found = user.addresses.find((a) => a.id === addrId);
      if (found) {
        setStreet(found.street);
        setHouse(found.house);
        setApartment(found.apartment || '');
        setEntrance(found.entrance || '');
        setFloor(found.floor || '');
        setIntercom(found.intercom || '');
      }
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!customerName.trim()) errors.name = 'Укажите ваше имя';
    if (!customerPhone.trim() || customerPhone.length < 10) errors.phone = 'Укажите корректный телефон';

    if (deliveryType === 'delivery') {
      if (!street.trim()) errors.street = 'Укажите улицу';
      if (!house.trim()) errors.house = 'Укажите номер дома';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const fullAddress =
      deliveryType === 'delivery'
        ? `${street}, д. ${house}${apartment ? `, кв. ${apartment}` : ''}${entrance ? `, под. ${entrance}` : ''}${floor ? `, этаж ${floor}` : ''}${intercom ? `, домофон ${intercom}` : ''}`
        : undefined;

    const formattedTime =
      deliveryTimeOption === 'fastest'
        ? 'Как можно быстрее (~30 мин)'
        : `Ко времени: ${scheduledTime}`;

    createOrder({
      deliveryType,
      address: fullAddress,
      pickupBranch: deliveryType === 'pickup' ? selectedBranch : undefined,
      deliveryTime: formattedTime,
      paymentMethod,
      customerName,
      customerPhone,
      comment: comment.trim() || undefined,
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-5">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCheckoutOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0d0d0d] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#1f1f1f] flex items-center justify-between bg-[#070707]">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
                Оформление заказа
              </h2>
              <span className="text-xs text-neutral-400">
                Заполните данные для быстрой и горячей доставки
              </span>
            </div>
            <button
              id="close-checkout-modal-btn"
              onClick={() => setIsCheckoutOpen(false)}
              className="w-10 h-10 rounded-full bg-[#181818] hover:bg-[#242424] text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#2a2a2a]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Body */}
          <form onSubmit={handleConfirmOrder} className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* Delivery Type Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                Способ получения
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="checkout-type-delivery"
                  onClick={() => setDeliveryType('delivery')}
                  className={`p-3.5 rounded-2xl border flex items-center space-x-3 transition-all cursor-pointer ${
                    deliveryType === 'delivery'
                      ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white shadow'
                      : 'bg-[#111111] border-[#222222] text-neutral-400 hover:bg-[#181818]'
                  }`}
                >
                  <MapPin className={`w-5 h-5 ${deliveryType === 'delivery' ? 'text-[#FF6B01]' : 'text-neutral-400'}`} />
                  <div className="text-left">
                    <span className="text-sm font-bold block">Доставка курьером</span>
                    <span className="text-[11px] text-neutral-400">~30 минут</span>
                  </div>
                </button>

                <button
                  type="button"
                  id="checkout-type-pickup"
                  onClick={() => setDeliveryType('pickup')}
                  className={`p-3.5 rounded-2xl border flex items-center space-x-3 transition-all cursor-pointer ${
                    deliveryType === 'pickup'
                      ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white shadow'
                      : 'bg-[#111111] border-[#222222] text-neutral-400 hover:bg-[#181818]'
                  }`}
                >
                  <Store className={`w-5 h-5 ${deliveryType === 'pickup' ? 'text-[#FF6B01]' : 'text-neutral-400'}`} />
                  <div className="text-left">
                    <span className="text-sm font-bold block">Самовывоз</span>
                    <span className="text-[11px] text-neutral-400">15-20 минут</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Address Details (if Delivery) */}
            {deliveryType === 'delivery' ? (
              <div className="space-y-3 bg-[#070707] border border-[#1f1f1f] p-4 sm:p-5 rounded-2xl">
                {/* Saved addresses dropdown */}
                {user && user.addresses.length > 0 && (
                  <div className="space-y-1.5 mb-3">
                    <label className="text-xs font-semibold text-neutral-400 block">
                      Сохраненный адрес
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {user.addresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => handleSelectSavedAddress(addr.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            selectedAddressId === addr.id
                              ? 'bg-[#FF6B01] border-[#FF6B01] text-white'
                              : 'bg-[#141414] border-[#262626] text-neutral-300 hover:bg-[#1e1e1e]'
                          }`}
                        >
                          {addr.title}: {addr.street}, {addr.house}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleSelectSavedAddress('new')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          selectedAddressId === 'new'
                            ? 'bg-[#FF6B01] border-[#FF6B01] text-white'
                            : 'bg-[#141414] border-[#262626] text-neutral-400 hover:bg-[#1e1e1e]'
                        }`}
                      >
                        + Другой адрес
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs text-neutral-400 font-medium">Улица *</label>
                    <input
                      type="text"
                      placeholder="ул. Ленина"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className={`w-full bg-[#111111] border text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none ${
                        formErrors.street ? 'border-red-500' : 'border-[#262626] focus:border-[#FF6B01]'
                      }`}
                    />
                    {formErrors.street && <span className="text-[10px] text-red-400">{formErrors.street}</span>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-neutral-400 font-medium">Дом *</label>
                    <input
                      type="text"
                      placeholder="14/2"
                      value={house}
                      onChange={(e) => setHouse(e.target.value)}
                      className={`w-full bg-[#111111] border text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none ${
                        formErrors.house ? 'border-red-500' : 'border-[#262626] focus:border-[#FF6B01]'
                      }`}
                    />
                    {formErrors.house && <span className="text-[10px] text-red-400">{formErrors.house}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] text-neutral-400 font-medium">Кв / Офис</label>
                    <input
                      type="text"
                      placeholder="28"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-neutral-400 font-medium">Подъезд</label>
                    <input
                      type="text"
                      placeholder="1"
                      value={entrance}
                      onChange={(e) => setEntrance(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-neutral-400 font-medium">Этаж</label>
                    <input
                      type="text"
                      placeholder="4"
                      value={floor}
                      onChange={(e) => setFloor(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-neutral-400 font-medium">Домофон</label>
                    <input
                      type="text"
                      placeholder="28K"
                      value={intercom}
                      onChange={(e) => setIntercom(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              /* Branch Selector (if Pickup) */
              <div className="space-y-2 bg-[#070707] border border-[#1f1f1f] p-4 sm:p-5 rounded-2xl">
                <label className="text-xs text-neutral-400 font-semibold block">
                  Выберите ресторан для самовывоза
                </label>
                <div className="space-y-2">
                  {RESTAURANT_BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBranch(b.name)}
                      className={`w-full p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                        selectedBranch === b.name
                          ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white'
                          : 'bg-[#111111] border-[#222222] text-neutral-300 hover:bg-[#181818]'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Store className="w-4 h-4 text-[#FF6B01]" />
                        <span>{b.name}</span>
                      </div>
                      <span className="text-[#FFAE1A] font-bold">{b.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Recipient Information */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                Получатель
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-neutral-400 font-medium">Ваше имя *</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Иван Иванов"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={`w-full bg-[#111111] border text-xs text-white rounded-xl pl-9 pr-3 py-2.5 focus:outline-none ${
                        formErrors.name ? 'border-red-500' : 'border-[#262626] focus:border-[#FF6B01]'
                      }`}
                    />
                  </div>
                  {formErrors.name && <span className="text-[10px] text-red-400">{formErrors.name}</span>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-neutral-400 font-medium">Номер телефона *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="+7 (999) 000-00-00"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className={`w-full bg-[#111111] border text-xs text-white rounded-xl pl-9 pr-3 py-2.5 focus:outline-none ${
                        formErrors.phone ? 'border-red-500' : 'border-[#262626] focus:border-[#FF6B01]'
                      }`}
                    />
                  </div>
                  {formErrors.phone && <span className="text-[10px] text-red-400">{formErrors.phone}</span>}
                </div>
              </div>

              {/* Comment for courier */}
              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-medium">
                  Комментарий курьеру / кухне
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <textarea
                    rows={2}
                    placeholder="Например: Не звонить в домофон, оставить у двери, сдача с 5000 ₽"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-[#FF6B01] resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                Способ оплаты
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card_online')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${
                    paymentMethod === 'card_online'
                      ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white'
                      : 'bg-[#111111] border-[#222222] text-neutral-400 hover:bg-[#181818]'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#FF6B01]" />
                  <span className="text-xs font-bold">Картой онлайн</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('sbp')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${
                    paymentMethod === 'sbp'
                      ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white'
                      : 'bg-[#111111] border-[#222222] text-neutral-400 hover:bg-[#181818]'
                  }`}
                >
                  <QrCode className="w-5 h-5 text-[#22C55E]" />
                  <span className="text-xs font-bold">СБП / QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card_courier')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${
                    paymentMethod === 'card_courier'
                      ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white'
                      : 'bg-[#111111] border-[#222222] text-neutral-400 hover:bg-[#181818]'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-blue-400" />
                  <span className="text-xs font-bold">Картой курьеру</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${
                    paymentMethod === 'cash'
                      ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white'
                      : 'bg-[#111111] border-[#222222] text-neutral-400 hover:bg-[#181818]'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold">Наличными</span>
                </button>
              </div>
            </div>

            {/* Total Summary Breakdown */}
            <div className="bg-[#070707] border border-[#1f1f1f] rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between text-neutral-400">
                <span>Товары ({cart.length} поз.):</span>
                <span className="font-bold text-neutral-200">{cartSubtotal} ₽</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#22C55E] font-semibold">
                  <span>Скидка:</span>
                  <span>-{discountAmount} ₽</span>
                </div>
              )}
              {bonusCoinsDiscount > 0 && (
                <div className="flex justify-between text-[#FFAE1A] font-semibold">
                  <span>Списано бонусов:</span>
                  <span>-{bonusCoinsDiscount} ₽</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-400">
                <span>Доставка:</span>
                <span className={deliveryFee === 0 ? 'text-[#22C55E] font-bold' : 'text-neutral-200 font-bold'}>
                  {deliveryFee === 0 ? 'Бесплатно' : `${deliveryFee} ₽`}
                </span>
              </div>
              <div className="pt-2 border-t border-[#1f1f1f] flex justify-between items-center text-sm font-extrabold text-white font-heading">
                <span>Итого к списанию:</span>
                <span className="text-xl text-[#FF6B01]">{finalCartTotal} ₽</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="submit-order-final-btn"
              type="submit"
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white py-4 rounded-2xl font-extrabold text-base shadow-xl shadow-[#FF6B01]/30 transition-all cursor-pointer transform active:scale-98 border border-[#FF6B01]/30"
            >
              <span>Подтвердить заказ • {finalCartTotal} ₽</span>
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
