import React from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';

export const FavoritesView: React.FC = () => {
  const { user, setActiveView, setIsAuthModalOpen } = useApp();

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-20 h-20 rounded-3xl bg-[#111111] flex items-center justify-center text-3xl mx-auto border border-[#222222]">
          ❤️
        </div>
        <h2 className="text-2xl font-extrabold text-white font-heading">
          Избранные блюда
        </h2>
        <p className="text-xs text-neutral-400">
          Войдите, чтобы сохранять любимые пиццы и заказывать их в 1 клик.
        </p>
        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-xs font-bold px-6 py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-[#FF6B01]/25 border border-[#FF6B01]/30"
        >
          Войти в аккаунт
        </button>
      </div>
    );
  }

  const favoriteProducts = PRODUCTS.filter((p) => user.favorites.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveView('catalog')}
            className="p-2 rounded-xl bg-[#111111] hover:bg-[#1c1c1c] text-neutral-400 hover:text-white transition-colors cursor-pointer border border-[#222222]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading flex items-center space-x-2">
              <span>Любимые блюда</span>
              <span className="text-[#FF6B01] text-lg font-bold">({favoriteProducts.length})</span>
            </h1>
            <p className="text-xs text-neutral-400">
              Ваши сохраненные позиции для быстрого добавления в корзину
            </p>
          </div>
        </div>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="bg-[#0d0d0d] border border-[#222222] rounded-3xl p-12 text-center space-y-4">
          <Heart className="w-12 h-12 text-neutral-600 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">Список избранного пуст</h3>
            <p className="text-xs text-neutral-400">
              Нажимайте на сердечко у карточек пиццы и блюд в каталоге.
            </p>
          </div>
          <button
            onClick={() => setActiveView('catalog')}
            className="bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-xs font-bold px-6 py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-[#FF6B01]/25 border border-[#FF6B01]/30"
          >
            Перейти к выбору пиццы
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
