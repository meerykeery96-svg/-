import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User as UserIcon, 
  MapPin, 
  Clock, 
  Coins, 
  Plus, 
  Trash2, 
  RotateCcw, 
  Eye, 
  LogOut, 
  Check, 
  Edit3, 
  ShoppingBag,
  Sparkles,
  Shield,
  Phone,
  Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const UserProfileView: React.FC = () => {
  const {
    user,
    logout,
    updateUserProfile,
    addAddress,
    deleteAddress,
    orders,
    repeatOrder,
    setTrackingOrderId,
    setActiveView,
    setIsAuthModalOpen,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'history' | 'addresses' | 'bonuses' | 'settings'>('history');

  // Edit Profile State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');

  // Add Address Modal State
  const [isAddAddressOpen, setIsAddAddressOpen] = useState(false);
  const [newAddrTitle, setNewAddrTitle] = useState('Дом');
  const [newCity, setNewCity] = useState('Москва');
  const [newStreet, setNewStreet] = useState('');
  const [newHouse, setNewHouse] = useState('');
  const [newApt, setNewApt] = useState('');
  const [newFloor, setNewFloor] = useState('');
  const [newEntrance, setNewEntrance] = useState('');
  const [newIntercom, setNewIntercom] = useState('');

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-5">
        <div className="w-20 h-20 rounded-3xl bg-[#111111] flex items-center justify-center text-3xl mx-auto border border-[#222222]">
          👤
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-white font-heading">
            Личный кабинет
          </h2>
          <p className="text-xs text-neutral-400">
            Войдите или зарегистрируйтесь, чтобы копить бонусы, сохранять адреса и просматривать историю заказов.
          </p>
        </div>
        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-sm font-bold px-8 py-3.5 rounded-2xl transition-all cursor-pointer shadow-lg shadow-[#FF6B01]/25 border border-[#FF6B01]/30"
        >
          Войти или зарегистрироваться
        </button>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: editName.trim(),
      phone: editPhone.trim(),
      email: editEmail.trim(),
    });
    setIsEditingProfile(false);
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet.trim() || !newHouse.trim()) return;
    addAddress({
      title: newAddrTitle,
      city: newCity,
      street: newStreet.trim(),
      house: newHouse.trim(),
      apartment: newApt.trim() || undefined,
      floor: newFloor.trim() || undefined,
      entrance: newEntrance.trim() || undefined,
      intercom: newIntercom.trim() || undefined,
      isDefault: user.addresses.length === 0,
    });
    setNewStreet('');
    setNewHouse('');
    setNewApt('');
    setNewFloor('');
    setNewEntrance('');
    setNewIntercom('');
    setIsAddAddressOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Profile Header Card */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0d0d0d] via-[#111111] to-[#070707] border border-[#222222] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-tr from-[#FF6B01] via-[#FF8040] to-[#FFAE1A] text-white flex items-center justify-center font-extrabold text-2xl sm:text-3xl uppercase shadow-lg shadow-[#FF6B01]/20 border border-white/10">
            {user.name.charAt(0)}
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <h1 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
                {user.name}
              </h1>
              <button
                onClick={() => {
                  setEditName(user.name);
                  setEditPhone(user.phone);
                  setEditEmail(user.email);
                  setIsEditingProfile(!isEditingProfile);
                }}
                className="p-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#262626] text-neutral-300 hover:text-white transition-colors text-xs border border-[#2c2c2c]"
                title="Редактировать профиль"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
              <span className="flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-[#FF6B01]" />
                <span>{user.phone}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5 text-[#FFAE1A]" />
                <span>{user.email}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bonus summary snippet & Logout */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <div className="bg-[#070707] border border-[#1f1f1f] px-4 py-3 rounded-2xl flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
              <Coins className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <span className="text-[10px] text-neutral-400 uppercase font-semibold block">
                Пицца-коины
              </span>
              <span className="text-lg font-extrabold text-amber-400 font-heading">
                {user.bonusCoins} ₽
              </span>
            </div>
          </div>

          <button
            onClick={logout}
            className="p-3.5 rounded-2xl bg-[#111111] hover:bg-red-500/20 text-neutral-400 hover:text-red-400 border border-[#222222] hover:border-red-500/30 transition-all cursor-pointer"
            title="Выйти из аккаунта"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Edit Profile inline drawer */}
      <AnimatePresence>
        {isEditingProfile && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSaveProfile}
            className="bg-[#0d0d0d] border border-[#222222] rounded-2xl p-5 space-y-4 overflow-hidden"
          >
            <h3 className="text-sm font-bold text-white font-heading">
              Редактирование личных данных
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Имя</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Телефон</label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Email</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditingProfile(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white"
              >
                Сохранить изменения
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Tabs Row */}
      <div className="flex items-center space-x-2 border-b border-[#1f1f1f] pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'history'
              ? 'bg-[#FF6B01] text-white shadow-lg shadow-[#FF6B01]/20'
              : 'bg-[#111111] text-neutral-400 hover:text-white hover:bg-[#181818] border border-[#222222]'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>История заказов ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'addresses'
              ? 'bg-[#FF6B01] text-white shadow-lg shadow-[#FF6B01]/20'
              : 'bg-[#111111] text-neutral-400 hover:text-white hover:bg-[#181818] border border-[#222222]'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Адреса доставки ({user.addresses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('bonuses')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'bonuses'
              ? 'bg-[#FF6B01] text-white shadow-lg shadow-[#FF6B01]/20'
              : 'bg-[#111111] text-neutral-400 hover:text-white hover:bg-[#181818] border border-[#222222]'
          }`}
        >
          <Coins className="w-4 h-4 text-amber-400" />
          <span>Бонусная программа</span>
        </button>
      </div>

      {/* Tab 1: Orders History */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-[#0d0d0d] border border-[#1f1f1f] rounded-3xl p-12 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-neutral-600 mx-auto" />
              <h3 className="text-base font-bold text-white">История заказов пуста</h3>
              <p className="text-xs text-neutral-400">Сделайте свой первый заказ прямо сейчас!</p>
              <button
                onClick={() => setActiveView('catalog')}
                className="bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer"
              >
                Перейти в меню
              </button>
            </div>
          ) : (
            orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-[#0d0d0d] border border-[#222222] hover:border-[#333333] rounded-3xl p-5 sm:p-6 transition-all space-y-4"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1f1f1f]">
                  <div className="flex items-center space-x-3">
                    <span className="text-base font-extrabold text-white font-heading">
                      Заказ #{ord.orderNumber}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        ord.status === 'delivered'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : ord.status === 'cancelled'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-[#FF6B01]/20 text-[#FF6B01] border border-[#FF6B01]/30 animate-pulse'
                      }`}
                    >
                      {ord.status === 'created'
                        ? 'Принят'
                        : ord.status === 'cooking'
                        ? 'В печи'
                        : ord.status === 'delivering'
                        ? 'Курьер в пути'
                        : ord.status === 'delivered'
                        ? 'Доставлен'
                        : 'Отменен'}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-neutral-400">
                    <span>{ord.createdAt}</span>
                    <span>•</span>
                    <span className="font-extrabold text-[#FF6B01] text-base font-heading">
                      {ord.total} ₽
                    </span>
                  </div>
                </div>

                {/* Items Thumbnails */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {ord.items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#111111] border border-[#222222] rounded-2xl p-2.5 flex items-center space-x-3"
                    >
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-11 h-11 rounded-xl object-cover bg-[#070707] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-white truncate font-heading">
                          {item.productName}
                        </h4>
                        <span className="text-[10px] text-neutral-400 block">
                          {item.quantity} шт. • {item.unitPrice * item.quantity} ₽
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-neutral-400 truncate max-w-xs">
                    Адрес: {ord.address || ord.pickupBranch || 'Самовывоз'}
                  </span>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        setTrackingOrderId(ord.id);
                        setActiveView('tracking');
                      }}
                      className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-[#181818] hover:bg-[#222222] text-neutral-200 text-xs font-bold transition-colors cursor-pointer border border-[#2a2a2a]"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#FFAE1A]" />
                      <span>Отследить</span>
                    </button>

                    <button
                      onClick={() => repeatOrder(ord)}
                      className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-xs font-bold shadow-lg shadow-[#FF6B01]/20 transition-all cursor-pointer border border-[#FF6B01]/30"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Повторить</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Saved Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white font-heading">
              Ваши адреса для быстрой доставки
            </h3>
            <button
              onClick={() => setIsAddAddressOpen(true)}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer border border-[#FF6B01]/30"
            >
              <Plus className="w-4 h-4" />
              <span>Добавить новый адрес</span>
            </button>
          </div>

          {/* Add Address Form Modal / Box */}
          <AnimatePresence>
            {isAddAddressOpen && (
              <motion.form
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                onSubmit={handleCreateAddress}
                className="bg-[#0d0d0d] border border-[#222222] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl"
              >
                <h4 className="text-sm font-bold text-white font-heading">
                  Новый адрес доставки
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Название</label>
                    <select
                      value={newAddrTitle}
                      onChange={(e) => setNewAddrTitle(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                    >
                      <option value="Дом">Дом</option>
                      <option value="Работа">Работа</option>
                      <option value="Дача">Дача</option>
                      <option value="Другое">Другое</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Город</label>
                    <input
                      type="text"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Улица</label>
                    <input
                      type="text"
                      placeholder="ул. Пушкина"
                      value={newStreet}
                      onChange={(e) => setNewStreet(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Дом *</label>
                    <input
                      type="text"
                      placeholder="10"
                      value={newHouse}
                      onChange={(e) => setNewHouse(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Кв/Офис</label>
                    <input
                      type="text"
                      placeholder="42"
                      value={newApt}
                      onChange={(e) => setNewApt(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Подъезд</label>
                    <input
                      type="text"
                      placeholder="1"
                      value={newEntrance}
                      onChange={(e) => setNewEntrance(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Этаж</label>
                    <input
                      type="text"
                      placeholder="5"
                      value={newFloor}
                      onChange={(e) => setNewFloor(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Домофон</label>
                    <input
                      type="text"
                      placeholder="42K"
                      value={newIntercom}
                      onChange={(e) => setNewIntercom(e.target.value)}
                      className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#FF6B01]"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddAddressOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white cursor-pointer border border-[#FF6B01]/30"
                  >
                    Сохранить адрес
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Addresses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-[#0d0d0d] border border-[#222222] rounded-2xl p-5 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-white font-heading">
                      {addr.title}
                    </span>
                    {addr.isDefault && (
                      <span className="bg-[#22C55E]/15 text-[#22C55E] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#22C55E]/30">
                        Основной
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-300">
                    {addr.city}, {addr.street}, д. {addr.house}
                    {addr.apartment ? `, кв. ${addr.apartment}` : ''}
                  </p>
                  {(addr.entrance || addr.floor || addr.intercom) && (
                    <p className="text-[11px] text-neutral-400">
                      {addr.entrance ? `Подъезд ${addr.entrance}, ` : ''}
                      {addr.floor ? `Этаж ${addr.floor}, ` : ''}
                      {addr.intercom ? `Домофон ${addr.intercom}` : ''}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => deleteAddress(addr.id)}
                  className="text-neutral-400 hover:text-red-400 p-2 rounded-xl hover:bg-[#181818] transition-colors"
                  title="Удалить адрес"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Bonuses & Loyalty */}
      {activeTab === 'bonuses' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-[#0d0d0d] border border-[#222222] rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#FFAE1A] uppercase tracking-wider flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Программа лояльности PizzaHub</span>
              </span>
              <h3 className="text-2xl font-extrabold text-white font-heading">
                Копите пицца-коины и оплачивайте до 50% чека
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                С каждого выполненного заказа мы возвращаем 5% бонусами на ваш счет. 1 бонус = 1 рубль. Бонусы не сгорают в течение 365 дней.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#111111] border border-[#222222] rounded-2xl p-4 space-y-1">
                <span className="text-2xl font-extrabold text-[#FFAE1A] font-heading">5%</span>
                <h4 className="text-xs font-bold text-white">Кэшбэк с каждого заказа</h4>
                <p className="text-[11px] text-neutral-400">Начисляется автоматически после доставки</p>
              </div>
              <div className="bg-[#111111] border border-[#222222] rounded-2xl p-4 space-y-1">
                <span className="text-2xl font-extrabold text-[#FF6B01] font-heading">50%</span>
                <h4 className="text-xs font-bold text-white">Оплата бонусами</h4>
                <p className="text-[11px] text-neutral-400">Списывайте прямо в корзине</p>
              </div>
              <div className="bg-[#111111] border border-[#222222] rounded-2xl p-4 space-y-1">
                <span className="text-2xl font-extrabold text-[#22C55E] font-heading">300 ₽</span>
                <h4 className="text-xs font-bold text-white">Бонус за регистрацию</h4>
                <p className="text-[11px] text-neutral-400">Уже зачислены на ваш баланс</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#121212] to-[#070707] border border-[#222222] rounded-3xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                <Coins className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="text-xs text-neutral-400 font-semibold block">Ваш баланс:</span>
                <span className="text-3xl font-extrabold text-amber-400 font-heading">
                  {user.bonusCoins} ₽
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Вы можете использовать эти бонусы при следующем оформлении заказа.
              </p>
            </div>

            <button
              onClick={() => setActiveView('catalog')}
              className="w-full bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white py-3 rounded-xl font-bold text-xs shadow-lg shadow-[#FF6B01]/20 transition-all cursor-pointer text-center border border-[#FF6B01]/30"
            >
              Заказать с бонусами
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
