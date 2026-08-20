import React, { useState } from 'react';
import { Product, PizzaSizeOption } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Plus, Minus, Flame, Leaf, Star, Sparkles, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    addToCart,
    cart,
    updateCartQuantity,
    toggleFavorite,
    isFavorite,
    setProductModalItem,
  } = useApp();

  const [selectedSizeId, setSelectedSizeId] = useState<'s' | 'm' | 'l'>('s');

  const activeSize: PizzaSizeOption | undefined = product.availableSizes?.find(
    (s) => s.id === selectedSizeId
  );

  const currentPrice = product.isPizza && activeSize
    ? product.price + activeSize.priceOffset
    : product.price;

  // Check if item is already in cart with current size
  const cartItem = cart.find(
    (item) =>
      item.productId === product.id &&
      (!product.isPizza || item.size === selectedSizeId) &&
      (!item.selectedExtras || item.selectedExtras.length === 0) &&
      (!item.removedIngredients || item.removedIngredients.length === 0)
  );

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.isPizza) {
      // For pizzas with customization, open modal or quick add standard
      addToCart({
        productId: product.id,
        productName: product.name,
        image: product.image,
        category: product.category,
        basePrice: product.price,
        unitPrice: currentPrice,
        quantity: 1,
        size: selectedSizeId,
        sizeLabel: activeSize?.label,
        dough: 'traditional',
        doughLabel: 'Традиционное',
        selectedExtras: [],
        removedIngredients: [],
      });
    } else {
      addToCart({
        productId: product.id,
        productName: product.name,
        image: product.image,
        category: product.category,
        basePrice: product.price,
        unitPrice: product.price,
        quantity: 1,
        selectedExtras: [],
        removedIngredients: [],
      });
    }
  };

  const getBadgeElement = () => {
    if (!product.badge) return null;
    switch (product.badge) {
      case 'hit':
        return (
          <span className="inline-flex items-center space-x-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md">
            <Star className="w-3 h-3 fill-amber-400" />
            <span>{product.badgeLabel || 'Хит'}</span>
          </span>
        );
      case 'spicy':
        return (
          <span className="inline-flex items-center space-x-1 bg-red-500/20 text-red-400 border border-red-500/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md">
            <Flame className="w-3 h-3 text-red-500" />
            <span>{product.badgeLabel || 'Острое'}</span>
          </span>
        );
      case 'new':
        return (
          <span className="inline-flex items-center space-x-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md">
            <Sparkles className="w-3 h-3" />
            <span>{product.badgeLabel || 'Новинка'}</span>
          </span>
        );
      case 'veg':
        return (
          <span className="inline-flex items-center space-x-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md">
            <Leaf className="w-3 h-3" />
            <span>{product.badgeLabel || 'Вегетарианское'}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center space-x-1 bg-[#FF6B01]/20 text-[#FF6B01] border border-[#FF6B01]/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md">
            <span>{product.badgeLabel || 'Специальное'}</span>
          </span>
        );
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => setProductModalItem(product)}
      className="group relative bg-[#111111] hover:bg-[#161616] rounded-2xl sm:rounded-3xl border border-[#222222] hover:border-[#333333] p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-black/60 cursor-pointer overflow-hidden"
    >
      {/* Top Media & Badges */}
      <div>
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#0a0a0a] mb-4 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
          />

          {/* Badges Overlay */}
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5">
            {getBadgeElement()}
          </div>

          {/* Favorite Heart Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            className="absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full bg-[#050505]/70 hover:bg-[#050505] text-neutral-300 hover:text-red-500 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-md border border-white/5"
            aria-label="В избранное"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite(product.id) ? 'fill-red-500 text-red-500' : 'text-neutral-300'
              }`}
            />
          </button>

          {/* Hover Customizer hint icon */}
          <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#050505]/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-[11px] font-semibold text-neutral-200 flex items-center space-x-1.5 shadow border border-white/10">
            <SlidersHorizontal className="w-3 h-3 text-[#FF6B01]" />
            <span>Настроить</span>
          </div>
        </div>

        {/* Nutritional & Weight info snippet */}
        <div className="flex items-center space-x-2 text-[11px] text-neutral-400 font-medium mb-1.5">
          <span>{product.isPizza && activeSize ? activeSize.weight : product.weight}</span>
          <span>•</span>
          <span>{product.calories} ккал</span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold text-white font-heading group-hover:text-[#FF6B01] transition-colors leading-snug line-clamp-1">
          {product.name}
        </h3>

        {/* Description / Ingredients */}
        <p className="text-xs text-neutral-400 mt-1.5 line-clamp-2 leading-relaxed h-8">
          {product.description}
        </p>

        {/* Size selector pills for Pizzas */}
        {product.isPizza && product.availableSizes && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-3.5 bg-[#0a0a0a] p-1 rounded-xl flex items-center justify-between border border-[#1f1f1f]"
          >
            {product.availableSizes.map((size) => {
              const isSelected = selectedSizeId === size.id;
              return (
                <button
                  key={size.id}
                  onClick={() => setSelectedSizeId(size.id)}
                  className={`flex-1 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1c1c1c] text-white shadow border border-[#2e2e2e]'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {size.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Card Footer: Price & Action */}
      <div className="mt-4 pt-3 border-t border-[#1f1f1f] flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider">
            {product.isPizza && selectedSizeId === 's' ? 'от' : 'цена'}
          </span>
          <span className="text-lg sm:text-xl font-extrabold text-white font-heading">
            {currentPrice.toLocaleString('ru-RU')} ₽
          </span>
        </div>

        {/* Add button / Stepper */}
        {cartItem ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center bg-[#181818] border border-[#2a2a2a] rounded-xl p-1 shadow-inner"
          >
            <button
              onClick={() => updateCartQuantity(cartItem.id, -1)}
              className="w-7 h-7 rounded-lg bg-[#111111] hover:bg-[#FF6B01] text-neutral-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-xs font-bold text-white font-heading">
              {cartItem.quantity}
            </span>
            <button
              onClick={() => updateCartQuantity(cartItem.id, 1)}
              className="w-7 h-7 rounded-lg bg-[#111111] hover:bg-[#FF6B01] text-neutral-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={handleQuickAdd}
            className="flex items-center space-x-1.5 bg-[#FF6B01] hover:bg-[#ff7d1a] active:scale-95 text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-xl shadow-lg shadow-[#FF6B01]/25 transition-all cursor-pointer border border-[#FF6B01]/30"
          >
            <Plus className="w-4 h-4" />
            <span>В корзину</span>
          </button>
        )}
      </div>
    </div>
  );
};
