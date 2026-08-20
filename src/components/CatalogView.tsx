import React from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { HeroBanners } from './HeroBanners';
import { CategoryFilter } from './CategoryFilter';
import { ProductCard } from './ProductCard';
import { Search, ShoppingBag, Sparkles, Flame } from 'lucide-react';

export const CatalogView: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    selectedTagFilter,
    sortBy,
    cartTotalCount,
    cartSubtotal,
    setIsCartDrawerOpen,
  } = useApp();

  // Filter products by search, category and tags
  let filteredProducts = PRODUCTS.filter((product) => {
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchIng = product.ingredients.some((i) => i.toLowerCase().includes(q));
      return matchName || matchDesc || matchIng;
    }

    // Category filter
    if (selectedCategory && product.category !== selectedCategory) {
      return false;
    }

    // Tag filter
    if (selectedTagFilter && product.badge !== selectedTagFilter) {
      return false;
    }

    return true;
  });

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'calories') return a.calories - b.calories;
    return 0; // default 'popular' order from array
  });

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="space-y-6 pb-20">
      {/* Promotional hero section (show when not searching) */}
      {!searchQuery && <HeroBanners />}

      {/* Category filter bar */}
      <CategoryFilter />

      {/* Main Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Category title header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{activeCategoryObj?.icon || '🍕'}</span>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight">
                {searchQuery ? `Результаты поиска: "${searchQuery}"` : activeCategoryObj?.name || 'Меню'}
              </h2>
              <span className="text-xs text-neutral-400 font-medium">
                Найдено позиций: {filteredProducts.length}
              </span>
            </div>
          </div>
        </div>

        {/* Empty Search Result */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#0d0d0d] border border-[#222222] rounded-3xl p-12 text-center space-y-4 my-8">
            <div className="w-16 h-16 rounded-2xl bg-[#141414] border border-[#262626] flex items-center justify-center mx-auto text-2xl">
              🔍
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white font-heading">
                Ничего не найдено
              </h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                Попробуйте изменить поисковый запрос или сбросить фильтры
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
              }}
              className="bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer transition-all shadow-lg shadow-[#FF6B01]/20 border border-[#FF6B01]/30"
            >
              Сбросить поиск
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      {/* Floating Mobile Cart Bar */}
      {cartTotalCount > 0 && (
        <div className="fixed bottom-4 inset-x-4 z-30 sm:hidden">
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="w-full flex items-center justify-between bg-gradient-to-r from-[#FF6B01] to-[#E02828] text-white px-5 py-3.5 rounded-2xl font-bold shadow-2xl shadow-[#FF6B01]/35 border border-white/15 active:scale-98 transition-transform cursor-pointer"
          >
            <div className="flex items-center space-x-2.5">
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-amber-400 text-black text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartTotalCount}
                </span>
              </div>
              <span className="text-sm">Оформить заказ</span>
            </div>
            <span className="font-heading font-extrabold text-sm bg-black/30 px-2.5 py-1 rounded-xl">
              {cartSubtotal.toLocaleString('ru-RU')} ₽
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
