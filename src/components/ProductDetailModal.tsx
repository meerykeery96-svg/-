import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ExtraIngredient } from '../types';
import { X, Plus, Minus, Check, Heart, Sparkles, Flame, ShieldAlert, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailModal: React.FC = () => {
  const {
    productModalItem,
    setProductModalItem,
    addToCart,
    toggleFavorite,
    isFavorite,
  } = useApp();

  const [selectedSize, setSelectedSize] = useState<'s' | 'm' | 'l'>('s');
  const [selectedDough, setSelectedDough] = useState<'traditional' | 'thin'>('traditional');
  const [selectedExtras, setSelectedExtras] = useState<ExtraIngredient[]>([]);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  // Reset state when product opens
  useEffect(() => {
    if (productModalItem) {
      setSelectedSize('s');
      setSelectedDough('traditional');
      setSelectedExtras([]);
      setRemovedIngredients([]);
      setQuantity(1);
    }
  }, [productModalItem]);

  if (!productModalItem) return null;

  const isPizza = productModalItem.isPizza;

  const currentSizeObj = productModalItem.availableSizes?.find((s) => s.id === selectedSize) || {
    id: 's',
    label: '25 см',
    weight: productModalItem.weight,
    priceOffset: 0,
    diameter: 25,
    slices: 6,
  };

  const extrasTotal = selectedExtras.reduce((sum, item) => sum + item.price, 0);
  const unitPrice = (productModalItem.price + (isPizza ? currentSizeObj.priceOffset : 0)) + extrasTotal;
  const totalPrice = unitPrice * quantity;

  const toggleExtra = (extra: ExtraIngredient) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  const toggleRemoved = (ing: string) => {
    setRemovedIngredients((prev) =>
      prev.includes(ing) ? prev.filter((i) => i !== ing) : [...prev, ing]
    );
  };

  const handleAddToCart = () => {
    addToCart({
      productId: productModalItem.id,
      productName: productModalItem.name,
      image: productModalItem.image,
      category: productModalItem.category,
      basePrice: productModalItem.price,
      unitPrice,
      quantity,
      size: isPizza ? selectedSize : undefined,
      sizeLabel: isPizza ? currentSizeObj.label : undefined,
      dough: isPizza ? selectedDough : undefined,
      doughLabel: isPizza ? (selectedDough === 'traditional' ? 'Традиционное' : 'Тонкое') : undefined,
      selectedExtras,
      removedIngredients,
    });
    setProductModalItem(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setProductModalItem(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#0d0d0d] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col md:flex-row"
        >
          {/* Close button */}
          <button
            id="close-product-modal-btn"
            onClick={() => setProductModalItem(null)}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#181818]/80 hover:bg-[#262626] text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#2a2a2a]"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Visual Pizza Presentation & Details */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 bg-[#070707] flex flex-col justify-between items-center border-b md:border-b-0 md:border-r border-[#1f1f1f]">
            <div className="w-full flex items-center justify-between">
              <button
                onClick={() => toggleFavorite(productModalItem.id)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#141414] hover:bg-[#1f1f1f] text-neutral-300 text-xs font-semibold border border-[#262626] cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isFavorite(productModalItem.id) ? 'fill-red-500 text-red-500' : 'text-neutral-400'
                  }`}
                />
                <span>{isFavorite(productModalItem.id) ? 'В избранном' : 'В избранное'}</span>
              </button>

              {productModalItem.badgeLabel && (
                <span className="bg-[#FF6B01]/20 text-[#FF6B01] border border-[#FF6B01]/30 text-xs font-bold px-3 py-1 rounded-full">
                  {productModalItem.badgeLabel}
                </span>
              )}
            </div>

            {/* Dynamic Scaling Image Preview */}
            <div className="relative my-6 w-full aspect-square max-w-[280px] sm:max-w-[320px] flex items-center justify-center">
              {/* Outer circular plate guideline for visual size feedback */}
              {isPizza && (
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#222222] flex items-center justify-center pointer-events-none">
                  <div className="w-4/5 h-4/5 rounded-full border border-[#1a1a1a]" />
                </div>
              )}

              <motion.img
                key={isPizza ? selectedSize : 'standard'}
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{
                  scale: isPizza ? (selectedSize === 's' ? 0.85 : selectedSize === 'm' ? 0.95 : 1.05) : 1,
                  opacity: 1,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                src={productModalItem.image}
                alt={productModalItem.name}
                className="w-full h-full object-cover rounded-full shadow-2xl drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
              />

              {isPizza && (
                <div className="absolute bottom-0 bg-[#111111]/90 backdrop-blur-md border border-[#262626] px-3 py-1 rounded-full text-xs font-bold text-neutral-200">
                  {currentSizeObj.diameter} см • {currentSizeObj.slices} кусочков
                </div>
              )}
            </div>

            {/* Nutrition facts table */}
            <div className="w-full bg-[#111111] rounded-2xl p-3.5 border border-[#222222] grid grid-cols-4 gap-2 text-center text-xs">
              <div>
                <span className="text-neutral-400 text-[10px] uppercase font-semibold block">Калории</span>
                <span className="font-extrabold text-white">{productModalItem.calories}</span>
              </div>
              <div>
                <span className="text-neutral-400 text-[10px] uppercase font-semibold block">Белки</span>
                <span className="font-extrabold text-white">{productModalItem.proteins}г</span>
              </div>
              <div>
                <span className="text-neutral-400 text-[10px] uppercase font-semibold block">Жиры</span>
                <span className="font-extrabold text-white">{productModalItem.fats}г</span>
              </div>
              <div>
                <span className="text-neutral-400 text-[10px] uppercase font-semibold block">Углеводы</span>
                <span className="font-extrabold text-white">{productModalItem.carbs}г</span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Controls & Add to Cart */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6 bg-[#0d0d0d]">
            <div className="space-y-5">
              {/* Product Title & Info */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                  {productModalItem.name}
                </h2>
                <div className="flex items-center space-x-2 text-xs text-neutral-400 font-medium mt-1">
                  <span>{isPizza ? currentSizeObj.weight : productModalItem.weight}</span>
                  <span>•</span>
                  <span>{productModalItem.description}</span>
                </div>
              </div>

              {/* Pizza Size Selector */}
              {isPizza && productModalItem.availableSizes && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                    Размер пиццы
                  </label>
                  <div className="grid grid-cols-3 gap-2 bg-[#070707] p-1.5 rounded-2xl border border-[#1f1f1f]">
                    {productModalItem.availableSizes.map((size) => {
                      const isSelected = selectedSize === size.id;
                      return (
                        <button
                          key={size.id}
                          onClick={() => setSelectedSize(size.id)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
                            isSelected
                              ? 'bg-[#1c1c1c] text-white border border-[#2e2e2e] shadow'
                              : 'text-neutral-400 hover:text-neutral-200'
                          }`}
                        >
                          <span>{size.label}</span>
                          <span className="text-[10px] font-normal text-neutral-400">
                            {size.weight}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Dough Type Selector */}
              {isPizza && productModalItem.availableDoughs && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                    Тип теста
                  </label>
                  <div className="grid grid-cols-2 gap-2 bg-[#070707] p-1.5 rounded-2xl border border-[#1f1f1f]">
                    {productModalItem.availableDoughs.map((dough) => {
                      const isSelected = selectedDough === dough.id;
                      return (
                        <button
                          key={dough.id}
                          onClick={() => setSelectedDough(dough.id)}
                          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#1c1c1c] text-white border border-[#2e2e2e] shadow'
                              : 'text-neutral-400 hover:text-neutral-200'
                          }`}
                        >
                          {dough.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Removable Ingredients (Allergy friendly) */}
              {productModalItem.removableIngredients && productModalItem.removableIngredients.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center justify-between">
                    <span>Убрать ингредиент (если аллергия)</span>
                    <span className="text-[11px] font-normal text-neutral-400">нажмите, чтобы убрать</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {productModalItem.removableIngredients.map((ing) => {
                      const isRemoved = removedIngredients.includes(ing);
                      return (
                        <button
                          key={ing}
                          onClick={() => toggleRemoved(ing)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                            isRemoved
                              ? 'bg-red-500/20 text-red-400 border border-red-500/40 line-through'
                              : 'bg-[#111111] text-neutral-300 border border-[#222222] hover:bg-[#181818]'
                          }`}
                        >
                          <span>{ing}</span>
                          {isRemoved && <X className="w-3 h-3 text-red-400" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Extra Addons / Toppings */}
              {productModalItem.extraIngredients && productModalItem.extraIngredients.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                    Добавить в пиццу по вкусу
                  </label>
                  <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                    {productModalItem.extraIngredients.map((extra) => {
                      const isSelected = selectedExtras.some((e) => e.id === extra.id);
                      return (
                        <button
                          key={extra.id}
                          onClick={() => toggleExtra(extra)}
                          className={`p-2.5 rounded-xl text-left text-xs font-semibold transition-all border flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-[#FF6B01]/15 border-[#FF6B01] text-white'
                              : 'bg-[#111111] border-[#222222] text-neutral-300 hover:bg-[#181818]'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <div
                              className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                                isSelected
                                  ? 'bg-[#FF6B01] text-white font-bold'
                                  : 'bg-[#1c1c1c] text-neutral-400'
                              }`}
                            >
                              {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                            </div>
                            <span className="line-clamp-1">{extra.name}</span>
                          </div>
                          <span className="text-[#FFAE1A] font-bold">+{extra.price} ₽</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions: Quantity Stepper & Add Button */}
            <div className="pt-4 border-t border-[#1f1f1f] flex items-center gap-3">
              {/* Stepper */}
              <div className="flex items-center bg-[#070707] border border-[#1f1f1f] rounded-2xl p-1 shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-neutral-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-sm font-extrabold text-white font-heading">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-neutral-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to cart big button */}
              <button
                id="add-to-cart-modal-btn"
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-between bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white px-5 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base shadow-lg shadow-[#FF6B01]/30 transition-all cursor-pointer border border-[#FF6B01]/30"
              >
                <span>Добавить в корзину</span>
                <span className="font-heading tracking-wide bg-black/25 px-3 py-1 rounded-xl">
                  {totalPrice.toLocaleString('ru-RU')} ₽
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
