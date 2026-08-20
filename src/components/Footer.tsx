import React from 'react';
import { Flame, Phone, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a] pt-12 pb-16 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#E02828] via-[#FF6B01] to-[#FFAE1A] p-0.5 shadow-md shadow-[#FF6B01]/20">
                <div className="w-full h-full bg-[#050505] rounded-[14px] flex items-center justify-center">
                  <Flame className="w-5 h-5 text-[#FF6B01]" />
                </div>
              </div>
              <span className="text-xl font-black text-white font-heading tracking-tight">
                Pizza<span className="text-[#FF6B01]">Hub</span>
              </span>
            </div>
            <p className="text-neutral-400 leading-relaxed text-xs">
              Сеть пиццерий нового поколения. Горячая пицца из натуральных ингредиентов с доставкой за 30 минут.
            </p>
            <div className="flex items-center space-x-3 text-white">
              <span className="w-8 h-8 rounded-xl bg-[#111111] border border-[#222222] flex items-center justify-center hover:bg-[#FF6B01] hover:border-[#FF6B01] transition-colors cursor-pointer text-neutral-300 hover:text-white">
                VK
              </span>
              <span className="w-8 h-8 rounded-xl bg-[#111111] border border-[#222222] flex items-center justify-center hover:bg-[#FF6B01] hover:border-[#FF6B01] transition-colors cursor-pointer text-neutral-300 hover:text-white">
                TG
              </span>
              <span className="w-8 h-8 rounded-xl bg-[#111111] border border-[#222222] flex items-center justify-center hover:bg-[#FF6B01] hover:border-[#FF6B01] transition-colors cursor-pointer text-neutral-300 hover:text-white">
                YT
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold font-heading text-sm">Меню и разделы</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setActiveView('catalog')}
                  className="hover:text-white transition-colors"
                >
                  Все пиццы
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('catalog')}
                  className="hover:text-white transition-colors"
                >
                  Комбо наборы и сеты
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('catalog')}
                  className="hover:text-white transition-colors"
                >
                  Хрустящие закуски
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('favorites')}
                  className="hover:text-white transition-colors"
                >
                  Избранное
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('orders')}
                  className="hover:text-white transition-colors"
                >
                  Отслеживание заказа
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Delivery & Working Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-bold font-heading text-sm">Доставка и оплата</h4>
            <div className="space-y-2.5">
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-[#FFAE1A] shrink-0 mt-0.5" />
                <span>Прием заказов: Круглосуточно 24/7</span>
              </div>
              <div className="flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                <span>Бесплатная доставка от 890 ₽</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#FF6B01] shrink-0 mt-0.5" />
                <span>Зона доставки: весь город и пригороды</span>
              </div>
            </div>
          </div>

          {/* Col 4: Contacts & Call Center */}
          <div className="space-y-3">
            <h4 className="text-white font-bold font-heading text-sm">Горячая линия</h4>
            <div className="space-y-2">
              <a
                href="tel:88005553535"
                className="text-lg font-extrabold text-white font-heading hover:text-[#FF6B01] transition-colors block"
              >
                8 (800) 555-35-35
              </a>
              <span className="text-neutral-400 block text-xs">
                Бесплатный звонок по всей России
              </span>
              <div className="pt-2 text-[11px] text-neutral-400">
                Email: support@pizzahub.ru
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-[#151515] flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400 text-xs">
          <span>© 2026 PizzaHub. Все права защищены. Современный сервис доставки пиццы.</span>
          <div className="flex items-center space-x-4">
            <span>Политика конфиденциальности</span>
            <span>•</span>
            <span>Пользовательское соглашение</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
