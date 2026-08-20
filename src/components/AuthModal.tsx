import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, Phone, Mail, User as UserIcon, Eye, EyeOff, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    login,
    register,
  } = useApp();

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('+7 (999) 123-45-67');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [error, setError] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) {
      setError('Введите телефон или email');
      return;
    }
    setError(null);
    login(loginIdentifier);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      setError('Введите ваше имя');
      return;
    }
    if (!regPhone.trim()) {
      setError('Введите номер телефона');
      return;
    }
    setError(null);
    register(regName, regPhone, regEmail);
  };

  const handleQuickDemoLogin = (name: string, phone: string, email: string) => {
    login(phone, name);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsAuthModalOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-md bg-[#0d0d0d] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden z-10 my-auto p-6 sm:p-8 space-y-6"
        >
          {/* Close button */}
          <button
            id="close-auth-modal-btn"
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#181818] hover:bg-[#242424] text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#2a2a2a]"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Brand & Tabs */}
          <div className="space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B01] to-[#E02828] mx-auto flex items-center justify-center shadow-lg shadow-[#FF6B01]/20 text-white font-extrabold text-xl">
              🍕
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white font-heading">
                {authModalMode === 'login' ? 'Вход в PizzaHub' : 'Регистрация клиента'}
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                {authModalMode === 'login'
                  ? 'Копите бонусы и заказывайте вкусную пиццу быстрее'
                  : 'Дарим 300 пицца-коинов на первый заказ!'}
              </p>
            </div>

            {/* Tab switchers */}
            <div className="flex bg-[#070707] p-1 rounded-2xl border border-[#1f1f1f]">
              <button
                type="button"
                id="auth-tab-login"
                onClick={() => {
                  setAuthModalMode('login');
                  setError(null);
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  authModalMode === 'login'
                    ? 'bg-[#181818] text-white shadow border border-[#2e2e2e]'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Войти
              </button>
              <button
                type="button"
                id="auth-tab-register"
                onClick={() => {
                  setAuthModalMode('register');
                  setError(null);
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  authModalMode === 'register'
                    ? 'bg-[#181818] text-white shadow border border-[#2e2e2e]'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Регистрация
              </button>
            </div>
          </div>

          {/* Form */}
          {authModalMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-semibold">Телефон или Email</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-id-input"
                    type="text"
                    placeholder="+7 (999) 000-00-00 или email"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl pl-10 pr-3.5 py-3 focus:outline-none focus:border-[#FF6B01]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-semibold">Пароль</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-password-input"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:border-[#FF6B01]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && <p className="text-xs text-red-400 font-medium">{error}</p>}

              <button
                id="login-submit-btn"
                type="submit"
                className="w-full bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white py-3.5 rounded-2xl font-bold text-xs shadow-lg shadow-[#FF6B01]/20 transition-all cursor-pointer border border-[#FF6B01]/30"
              >
                Войти в аккаунт
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-semibold">Ваше имя *</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-name-input"
                    type="text"
                    placeholder="Дмитрий Соколов"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-semibold">Телефон *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-phone-input"
                    type="tel"
                    placeholder="+7 (999) 777-88-99"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-semibold">Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-email-input"
                    type="email"
                    placeholder="user@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-[#111111] border border-[#262626] text-xs text-white rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#FF6B01]"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-red-400 font-medium">{error}</p>}

              <button
                id="reg-submit-btn"
                type="submit"
                className="w-full bg-gradient-to-r from-[#FF6B01] to-[#E02828] hover:from-[#ff7d1a] hover:to-[#EB3838] text-white py-3.5 rounded-2xl font-bold text-xs shadow-lg shadow-[#FF6B01]/20 transition-all cursor-pointer border border-[#FF6B01]/30"
              >
                Зарегистрироваться (+300 ₽)
              </button>
            </form>
          )}

          {/* Quick Demo Test Accounts Box */}
          <div className="pt-2 border-t border-[#1f1f1f] space-y-2">
            <span className="text-[11px] text-neutral-400 font-semibold block text-center">
              Быстрый вход для проверки:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  handleQuickDemoLogin('Александр Смирнов', '+7 (999) 123-45-67', 'alex.smirnov@example.com')
                }
                className="p-2 rounded-xl bg-[#111111] hover:bg-[#181818] border border-[#222222] text-[11px] font-bold text-neutral-300 hover:text-white transition-colors text-center cursor-pointer"
              >
                👤 Александр (Клиент)
              </button>
              <button
                type="button"
                onClick={() =>
                  handleQuickDemoLogin('Елена Власова', '+7 (999) 987-65-43', 'elena.v@example.com')
                }
                className="p-2 rounded-xl bg-[#111111] hover:bg-[#181818] border border-[#222222] text-[11px] font-bold text-neutral-300 hover:text-white transition-colors text-center cursor-pointer"
              >
                👤 Елена (Новый VIP)
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
