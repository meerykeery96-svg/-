import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, 
  User as UserIcon, 
  Heart, 
  Search, 
  X, 
  MapPin, 
  Clock, 
  Flame, 
  PhoneCall, 
  ChevronDown,
  Menu as MenuIcon,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const {
    user,
    cartTotalCount,
    cartSubtotal,
    setIsCartDrawerOpen,
    setIsAuthModalOpen,
    setAuthModalMode,
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
    isFavorite,
  } = useApp();

  const [selectedCity, setSelectedCity] = useState('Москва');
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);

  const CITIES = ['Москва', 'Санкт-Петербург', 'Казань', 'Екатеринбург', 'Новосибирск', 'Краснодар'];

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-[#1f1f1f]">
      {/* Top micro bar for info & city selector */}
      <div className="hidden md:block bg-[#0a0a0a] text-xs text-neutral-400 border-b border-[#181818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {/* City dropdown */}
            <div className="relative">
              <button
                id="city-selector-btn"
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center space-x-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF6B01]" />
                <span className="font-medium">{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              <AnimatePresence>
                {isCityDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute left-0 mt-1 w-44 bg-[#111111] border border-[#262626] rounded-xl shadow-2xl py-1 z-50 overflow-hidden"
                  >
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city);
                          setIsCityDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs transition-colors flex items-center justify-between ${
                          selectedCity === city
                            ? 'bg-[#FF6B01]/15 text-[#FF6B01] font-semibold'
                            : 'text-neutral-300 hover:bg-[#1a1a1a] hover:text-white'
                        }`}
                      >
                        <span>{city}</span>
                        {selectedCity === city && <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B01]" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center space-x-2 text-neutral-400">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>Доставка 30 мин • Круглосуточно 24/7</span>
            </div>

            <div className="flex items-center space-x-1.5 text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 rounded-full border border-[#22C55E]/20">
              <Sparkles className="w-3 h-3" />
              <span className="font-medium">Бесплатная доставка от 890 ₽</span>
            </div>
          </div>

          <div className="flex items-center space-x-5">
            <a
              href="tel:88005553535"
              className="flex items-center space-x-1.5 text-neutral-300 hover:text-[#FF6B01] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="font-semibold text-neutral-200">8 (800) 555-35-35</span>
            </a>
            <span className="text-neutral-700">|</span>
            <button
              onClick={() => setActiveView('orders')}
              className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Отследить заказ
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center space-x-6">
          <button
            id="brand-logo-btn"
            onClick={() => setActiveView('catalog')}
            className="flex items-center space-x-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-[#FF4500] via-[#FF6B01] to-[#FFA000] p-0.5 shadow-lg shadow-[#FF6B01]/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0a0a0a] rounded-[14px] flex items-center justify-center">
                <Flame className="w-6 h-6 text-[#FF6B01] animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl sm:text-2xl font-black tracking-tight font-heading text-white flex items-center">
                Pizza<span className="text-[#FF6B01]">Hub</span>
              </span>
              <span className="text-[10px] text-neutral-400 tracking-wider font-semibold uppercase -mt-1">
                Gourmet & Fast
              </span>
            </div>
          </button>

          {/* Quick Nav Links on Desktop */}
          <nav className="hidden lg:flex items-center space-x-1 pl-4">
            <button
              onClick={() => setActiveView('catalog')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeView === 'catalog'
                  ? 'text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                  : 'text-neutral-400 hover:text-white hover:bg-[#121212]'
              }`}
            >
              Меню
            </button>
            <button
              onClick={() => setActiveView('favorites')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeView === 'favorites'
                  ? 'text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                  : 'text-neutral-400 hover:text-white hover:bg-[#121212]'
              }`}
            >
              <span>Избранное</span>
              {user && user.favorites.length > 0 && (
                <span className="bg-[#FF6B01]/20 text-[#FF6B01] text-[11px] font-bold px-1.5 py-0.2 rounded-full border border-[#FF6B01]/30">
                  {user.favorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveView('orders')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeView === 'orders' || activeView === 'tracking'
                  ? 'text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                  : 'text-neutral-400 hover:text-white hover:bg-[#121212]'
              }`}
            >
              Мои заказы
            </button>
          </nav>
        </div>

        {/* Search Bar (Desktop / Tablet) */}
        <div className="hidden md:flex flex-1 max-w-xs xl:max-w-sm relative">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="search-input"
              type="text"
              placeholder="Поиск пиццы, закусок, напитков..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeView !== 'catalog') setActiveView('catalog');
              }}
              className="w-full bg-[#111111] border border-[#222222] text-sm text-neutral-200 placeholder-neutral-500 rounded-xl pl-10 pr-9 py-2.5 focus:outline-none focus:border-[#FF6B01] focus:ring-1 focus:ring-[#FF6B01] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white p-0.5 rounded-full cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Actions: Favorites, User / Auth, Cart */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Mobile search toggle */}
          <button
            onClick={() => setIsSearchActive(!isSearchActive)}
            className="md:hidden p-2.5 rounded-xl bg-[#111111] text-neutral-300 hover:text-white hover:bg-[#1a1a1a] border border-[#222222]"
            aria-label="Поиск"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* User Profile or Login Trigger */}
          {user ? (
            <button
              id="user-profile-btn"
              onClick={() => setActiveView('profile')}
              className={`flex items-center space-x-2.5 px-3 py-2 rounded-xl transition-all border cursor-pointer ${
                activeView === 'profile'
                  ? 'bg-[#1a1a1a] border-[#FF6B01]/50 text-white'
                  : 'bg-[#111111] border-[#222222] text-neutral-300 hover:bg-[#1a1a1a] hover:text-white'
              }`}
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#FF6B01] to-[#E02828] text-white flex items-center justify-center font-bold text-xs uppercase shadow">
                {user.name.charAt(0)}
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-semibold text-neutral-200 truncate max-w-[100px]">
                  {user.name.split(' ')[0]}
                </span>
                <span className="text-[10px] text-[#FFAE1A] font-medium flex items-center space-x-1">
                  <span>🪙 {user.bonusCoins}</span>
                  <span className="text-neutral-400">бонусов</span>
                </span>
              </div>
            </button>
          ) : (
            <button
              id="login-modal-btn"
              onClick={() => {
                setAuthModalMode('login');
                setIsAuthModalOpen(true);
              }}
              className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#111111] hover:bg-[#1a1a1a] border border-[#222222] text-neutral-200 text-sm font-semibold transition-all hover:border-neutral-600 cursor-pointer"
            >
              <UserIcon className="w-4 h-4 text-[#FF6B01]" />
              <span>Войти</span>
            </button>
          )}

          {/* Cart Button */}
          <button
            id="open-cart-btn"
            onClick={() => setIsCartDrawerOpen(true)}
            className="flex items-center space-x-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white font-bold text-sm shadow-lg shadow-[#FF6B01]/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-[#FF6B01]/30"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartTotalCount > 0 && (
                <motion.span
                  key={cartTotalCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-[#FFAE1A] text-[#050505] text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#050505]"
                >
                  {cartTotalCount}
                </motion.span>
              )}
            </div>
            <span className="hidden sm:inline font-heading font-extrabold text-sm">
              {cartSubtotal > 0 ? `${cartSubtotal.toLocaleString('ru-RU')} ₽` : 'Корзина'}
            </span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-[#111111] text-neutral-300 hover:text-white border border-[#222222]"
          >
            <MenuIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Search input dropdown */}
      <AnimatePresence>
        {isSearchActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden px-4 pb-3 overflow-hidden bg-[#050505] border-b border-[#1f1f1f]"
          >
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Поиск по меню..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeView !== 'catalog') setActiveView('catalog');
                }}
                className="w-full bg-[#111111] border border-[#222222] text-sm text-neutral-200 placeholder-neutral-500 rounded-xl pl-10 pr-9 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-[#0d0d0d] border-b border-[#222222] px-4 py-4 space-y-2 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#1f1f1f] text-xs text-neutral-400">
              <div className="flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B01]" />
                <span className="text-neutral-200 font-semibold">{selectedCity}</span>
              </div>
              <span>8 (800) 555-35-35</span>
            </div>

            <button
              onClick={() => {
                setActiveView('catalog');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-neutral-200 hover:bg-[#181818] flex items-center space-x-2 cursor-pointer"
            >
              <span>🍕 Меню пиццы и блюд</span>
            </button>
            <button
              onClick={() => {
                setActiveView('favorites');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-neutral-200 hover:bg-[#181818] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-red-500" />
                <span>Избранное</span>
              </span>
              {user && user.favorites.length > 0 && (
                <span className="bg-[#FF6B01] text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  {user.favorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => {
                setActiveView('orders');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-neutral-200 hover:bg-[#181818] flex items-center space-x-2 cursor-pointer"
            >
              <span>📦 История и статус заказов</span>
            </button>
            {user ? (
              <button
                onClick={() => {
                  setActiveView('profile');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#FFAE1A] hover:bg-[#181818] flex items-center justify-between cursor-pointer"
              >
                <span>Личный кабинет ({user.name})</span>
                <span>🪙 {user.bonusCoins} бонусов</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setAuthModalMode('login');
                  setIsAuthModalOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-center py-2.5 rounded-xl text-sm font-bold bg-[#FF6B01] text-white cursor-pointer"
              >
                Войти в аккаунт
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
