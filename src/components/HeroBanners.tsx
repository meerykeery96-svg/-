import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Copy, Check, Clock, Flame, ShieldCheck, Gift } from 'lucide-react';
import { useState } from 'react';

export const HeroBanners: React.FC = () => {
  const { applyPromoCode, addToast } = useApp();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    applyPromoCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-2">
      {/* Grid of promotional cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Hero Banner */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#141414] via-[#111111] to-[#0a0a0a] border border-[#222222] p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
          {/* Subtle warm glow background circles */}
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-[#FF6B01]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute right-32 bottom-0 w-64 h-64 bg-[#FF6B01]/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-lg space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF6B01]/20 border border-[#FF6B01]/30 text-[#FF6B01] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              <span>Главная акция недели</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight font-heading">
              Скидка <span className="text-[#FF6B01]">20%</span> на весь чек по промокоду
            </h1>
            <p className="text-sm text-neutral-300">
              Настоящая неаполитанская пицца с хрустящей корочкой и фермерскими ингредиентами из печи 350°C.
            </p>
          </div>

          <div className="relative z-10 pt-6 flex flex-wrap items-center gap-3">
            <button
              id="promo-pizza20-copy-btn"
              onClick={() => handleCopy('PIZZA20')}
              className="group flex items-center space-x-2.5 bg-[#FF6B01] hover:bg-[#ff7d1a] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-[#FF6B01]/25 transition-all cursor-pointer border border-[#FF6B01]/30"
            >
              <span>Промокод: <strong>PIZZA20</strong></span>
              {copiedCode === 'PIZZA20' ? (
                <Check className="w-4 h-4 text-white" />
              ) : (
                <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />
              )}
            </button>
            <span className="text-xs text-neutral-400 font-medium">
              *При заказе от 1000 ₽
            </span>
          </div>

          {/* Decorative floating Pizza visual illustration */}
          <div className="hidden sm:block absolute right-4 bottom-2 top-2 w-48 md:w-56 pointer-events-none opacity-90 transition-transform duration-700 hover:rotate-6">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=80"
              alt="Crispy Pizza"
              className="w-full h-full object-contain filter drop-shadow-[0_15px_25px_rgba(255,107,1,0.25)] transform rotate-12"
            />
          </div>
        </div>

        {/* 2 Side Mini Banners */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {/* Card 1: Fast delivery guarantee */}
          <div className="relative overflow-hidden rounded-2xl bg-[#111111] border border-[#222222] p-5 flex items-center justify-between group hover:border-neutral-700 transition-colors">
            <div className="space-y-1">
              <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Clock className="w-4 h-4 text-[#FFAE1A]" />
                <span>30 минут доставка</span>
              </div>
              <h2 className="text-base font-bold text-white font-heading">
                Если курьер опоздает —
              </h2>
              <p className="text-xs text-neutral-400">
                Дарим промокод на бесплатную большую пиццу 35 см!
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
          </div>

          {/* Card 2: Free Shipping Promo */}
          <div className="relative overflow-hidden rounded-2xl bg-[#111111] border border-[#222222] p-5 flex items-center justify-between group hover:border-[#22C55E]/40 transition-colors">
            <div className="space-y-1.5">
              <div className="flex items-center space-x-1.5 text-[#22C55E] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Промокод FREESHIP</span>
              </div>
              <h2 className="text-base font-bold text-white font-heading">
                Бесплатная доставка
              </h2>
              <button
                id="promo-freeship-btn"
                onClick={() => handleCopy('FREESHIP')}
                className="inline-flex items-center space-x-1.5 text-xs text-[#22C55E] font-bold hover:underline cursor-pointer"
              >
                <span>Применить код</span>
                {copiedCode === 'FREESHIP' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6 text-[#22C55E]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
