import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, 
  ChefHat, 
  Bike, 
  Sparkles, 
  Clock, 
  MapPin, 
  Phone, 
  RotateCcw, 
  ArrowLeft, 
  ShieldCheck, 
  CreditCard,
  Utensils
} from 'lucide-react';
import { motion } from 'motion/react';

export const OrderTrackingView: React.FC = () => {
  const {
    activeOrder,
    setActiveView,
    repeatOrder,
    orders,
    setTrackingOrderId,
  } = useApp();

  // If no tracking order selected, pick the latest active or first order
  const order = activeOrder || orders[0];

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-20 h-20 rounded-3xl bg-[#111111] flex items-center justify-center text-3xl mx-auto border border-[#222222]">
          📦
        </div>
        <h2 className="text-xl font-bold text-white font-heading">
          У вас пока нет активных заказов
        </h2>
        <p className="text-xs text-neutral-400">
          Сделайте первый заказ, чтобы наблюдать за статусом приготовления в реальном времени!
        </p>
        <button
          onClick={() => setActiveView('catalog')}
          className="bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-xs font-bold px-6 py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-[#FF6B01]/25 border border-[#FF6B01]/30"
        >
          Перейти в меню
        </button>
      </div>
    );
  }

  const STAGES = [
    { id: 'created', label: 'Принят', desc: 'Передан на кухню', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'cooking', label: 'В печи', desc: 'Запекаем при 350°C', icon: <ChefHat className="w-5 h-5" /> },
    { id: 'delivering', label: 'В пути', desc: 'Курьер везет заказ', icon: <Bike className="w-5 h-5" /> },
    { id: 'delivered', label: 'Доставлен', desc: 'Приятного аппетита!', icon: <Sparkles className="w-5 h-5" /> },
  ];

  const getStageIndex = (status: string) => {
    switch (status) {
      case 'created':
        return 0;
      case 'cooking':
        return 1;
      case 'delivering':
        return 2;
      case 'delivered':
        return 3;
      default:
        return 0;
    }
  };

  const currentStageIndex = getStageIndex(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Navigation Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveView('catalog')}
          className="flex items-center space-x-2 text-xs font-bold text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Вернуться в меню</span>
        </button>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-neutral-400">Заказ</span>
          <span className="bg-[#111111] text-[#FFAE1A] font-bold text-xs px-2.5 py-1 rounded-lg border border-[#222222]">
            #{order.orderNumber}
          </span>
        </div>
      </div>

      {/* Main Status Hero Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0d0d0d] via-[#111111] to-[#070707] border border-[#222222] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Glow effect */}
        <div className="absolute right-0 top-0 w-72 h-72 bg-[#FF6B01]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-[#FF6B01] text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4 animate-pulse" />
              <span>
                {order.status === 'delivered' ? 'Заказ доставлен' : 'Ожидаемое время доставки'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {order.status === 'delivered'
                ? 'Заказ успешно выполнен'
                : order.deliveryTime}
            </h1>
            <p className="text-xs text-neutral-400">
              Создан: {order.createdAt} • Оплата:{' '}
              {order.paymentMethod === 'card_online'
                ? 'Оплачено онлайн'
                : order.paymentMethod === 'sbp'
                ? 'СБП'
                : 'При получении'}
            </p>
          </div>

          <div className="shrink-0">
            <span
              className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-2xl text-xs font-extrabold border uppercase tracking-wider ${
                order.status === 'delivered'
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : 'bg-[#FF6B01]/20 text-[#FF6B01] border-[#FF6B01]/30 animate-pulse'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current" />
              <span>
                {order.status === 'created'
                  ? 'Принят в работу'
                  : order.status === 'cooking'
                  ? 'Запекается в печи'
                  : order.status === 'delivering'
                  ? 'Курьер мчит к вам'
                  : 'Доставлен'}
              </span>
            </span>
          </div>
        </div>

        {/* Live Progress Bar Steps */}
        <div className="pt-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative">
            {STAGES.map((stage, idx) => {
              const isPast = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              const isFuture = idx > currentStageIndex;

              return (
                <div
                  key={stage.id}
                  className={`relative p-4 rounded-2xl border transition-all ${
                    isCurrent
                      ? 'bg-[#FF6B01]/15 border-[#FF6B01] shadow-lg shadow-[#FF6B01]/15'
                      : isPast
                      ? 'bg-[#111111] border-[#22C55E]/40 text-neutral-200'
                      : 'bg-[#0a0a0a] border-[#1f1f1f] text-neutral-500 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${
                        isCurrent
                          ? 'bg-gradient-to-r from-[#FF6B01] to-[#E02828] text-white shadow'
                          : isPast
                          ? 'bg-[#22C55E] text-[#050505]'
                          : 'bg-[#181818] text-neutral-400'
                      }`}
                    >
                      {isPast ? <CheckCircle2 className="w-5 h-5 text-white" /> : stage.icon}
                    </div>
                    <span className="text-[11px] font-bold text-neutral-400">0{idx + 1}</span>
                  </div>
                  <h4
                    className={`text-sm font-bold font-heading ${
                      isCurrent ? 'text-white' : isPast ? 'text-neutral-200' : 'text-neutral-400'
                    }`}
                  >
                    {stage.label}
                  </h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">{stage.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Courier Info Card (if delivering or cooking) */}
        {order.status !== 'delivered' && (
          <div className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B01] to-[#FFAE1A] text-white flex items-center justify-center font-extrabold text-lg shadow">
                Р
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="text-sm font-bold text-white">Руслан К.</h4>
                  <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full">
                    ⭐ 4.9
                  </span>
                </div>
                <p className="text-xs text-neutral-400">Белый Hyundai Solaris • 182 доставки</p>
              </div>
            </div>

            <a
              href="tel:88005553535"
              className="flex items-center space-x-2 bg-[#161616] hover:bg-[#202020] border border-[#2c2c2c] text-neutral-200 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#FF6B01]" />
              <span>Позвонить курьеру</span>
            </a>
          </div>
        )}
      </div>

      {/* Order Details Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols: Items List */}
        <div className="md:col-span-2 bg-[#0d0d0d] border border-[#222222] rounded-3xl p-5 sm:p-6 space-y-4">
          <h3 className="text-base font-bold text-white font-heading flex items-center space-x-2">
            <Utensils className="w-4 h-4 text-[#FF6B01]" />
            <span>Состав заказа</span>
          </h3>

          <div className="space-y-3">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="bg-[#111111] border border-[#222222] rounded-2xl p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="w-12 h-12 rounded-xl object-cover bg-[#070707] shrink-0"
                  />
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-white truncate font-heading">
                      {item.productName}
                    </h5>
                    {(item.sizeLabel || item.doughLabel) && (
                      <span className="text-[11px] text-neutral-400 block">
                        {item.sizeLabel} • {item.doughLabel}
                      </span>
                    )}
                    {item.selectedExtras && item.selectedExtras.length > 0 && (
                      <span className="text-[10px] text-[#FFAE1A] block">
                        +{item.selectedExtras.map((e) => e.name).join(', ')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs text-neutral-400 block">{item.quantity} шт.</span>
                  <span className="text-xs font-extrabold text-white font-heading">
                    {(item.unitPrice * item.quantity).toLocaleString('ru-RU')} ₽
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Summary & Actions */}
        <div className="bg-[#0d0d0d] border border-[#222222] rounded-3xl p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white font-heading">
              Информация
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex items-start space-x-2 text-neutral-300">
                <MapPin className="w-4 h-4 text-[#FF6B01] shrink-0 mt-0.5" />
                <span>{order.address || order.pickupBranch || 'Самовывоз'}</span>
              </div>
              <div className="flex items-center space-x-2 text-neutral-300">
                <Phone className="w-4 h-4 text-[#FFAE1A] shrink-0" />
                <span>{order.customerPhone}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#1f1f1f] space-y-1.5 text-xs">
              <div className="flex justify-between text-neutral-400">
                <span>Сумма:</span>
                <span>{order.subtotal} ₽</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[#22C55E]">
                  <span>Скидка:</span>
                  <span>-{order.discount} ₽</span>
                </div>
              )}
              {order.bonusUsed > 0 && (
                <div className="flex justify-between text-[#FFAE1A]">
                  <span>Бонусы:</span>
                  <span>-{order.bonusUsed} ₽</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-400">
                <span>Доставка:</span>
                <span>{order.deliveryFee === 0 ? 'Бесплатно' : `${order.deliveryFee} ₽`}</span>
              </div>
              <div className="pt-2 border-t border-[#222222] flex justify-between font-extrabold text-sm text-white">
                <span>Итого:</span>
                <span className="text-[#FF6B01] text-base">{order.total} ₽</span>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <button
              onClick={() => repeatOrder(order)}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white py-3 rounded-xl font-bold text-xs shadow-lg shadow-[#FF6B01]/25 transition-all cursor-pointer border border-[#FF6B01]/30"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Повторить этот заказ</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
