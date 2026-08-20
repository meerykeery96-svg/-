import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/products';
import { ArrowUpDown, Flame, Leaf, Star, Sparkles, Filter, X } from 'lucide-react';

export const CategoryFilter: React.FC = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedTagFilter,
    setSelectedTagFilter,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
  } = useApp();

  const TAG_FILTERS = [
    { id: null, label: 'Все', icon: null },
    { id: 'hit', label: 'Хиты', icon: <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> },
    { id: 'new', label: 'Новинки', icon: <Sparkles className="w-3.5 h-3.5 text-blue-400" /> },
    { id: 'spicy', label: 'Острые', icon: <Flame className="w-3.5 h-3.5 text-red-500" /> },
    { id: 'veg', label: 'Вегетарианские', icon: <Leaf className="w-3.5 h-3.5 text-green-400" /> },
  ];

  return (
    <div className="sticky top-16 sm:top-20 z-30 bg-[#050505]/95 backdrop-blur-md pt-4 pb-3 border-b border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3">
        {/* Main Categories Row */}
        <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id && !searchQuery;
              return (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (searchQuery) setSearchQuery('');
                  }}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF6B01] to-[#E02828] text-white shadow-lg shadow-[#FF6B01]/25 scale-[1.02] border border-[#FF6B01]/40'
                      : 'bg-[#111111] hover:bg-[#181818] text-neutral-300 hover:text-white border border-[#222222]'
                  }`}
                >
                  <span className="text-base">{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Sort Selector Dropdown */}
          <div className="flex items-center space-x-2 shrink-0">
            <div className="relative flex items-center">
              <ArrowUpDown className="w-4 h-4 text-neutral-400 absolute left-3 pointer-events-none" />
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#111111] border border-[#222222] text-xs font-semibold text-neutral-200 rounded-xl pl-9 pr-7 py-2.5 appearance-none focus:outline-none focus:border-[#FF6B01] cursor-pointer hover:bg-[#181818] transition-colors"
              >
                <option value="popular">По популярности</option>
                <option value="price-asc">Сначала недорогие</option>
                <option value="price-desc">Сначала премиум</option>
                <option value="calories">По калорийности</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sub filter tags (Хиты, Острые, Вегетарианские) */}
        {selectedCategory === 'pizzas' && !searchQuery && (
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pt-1">
            <span className="text-xs text-neutral-400 font-semibold flex items-center space-x-1 pl-1 shrink-0">
              <Filter className="w-3 h-3 text-[#FF6B01]" />
              <span>Фильтр:</span>
            </span>
            {TAG_FILTERS.map((tag) => {
              const isSelected = selectedTagFilter === tag.id;
              return (
                <button
                  key={tag.label}
                  onClick={() => setSelectedTagFilter(tag.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-[#FF6B01]/20 text-[#FF6B01] border border-[#FF6B01]/40 font-bold'
                      : 'bg-[#111111] text-neutral-400 hover:text-neutral-200 hover:bg-[#181818] border border-[#222222]'
                  }`}
                >
                  {tag.icon}
                  <span>{tag.label}</span>
                </button>
              );
            })}

            {selectedTagFilter && (
              <button
                onClick={() => setSelectedTagFilter(null)}
                className="text-xs text-neutral-400 hover:text-white flex items-center space-x-1 px-2 py-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>Сбросить</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
