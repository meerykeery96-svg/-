import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2.5 max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="pointer-events-auto bg-[#111111]/95 border border-[#222222] shadow-2xl shadow-black/80 rounded-2xl p-3.5 flex items-center space-x-3 text-xs backdrop-blur-md"
          >
            <div className="shrink-0">
              {t.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
              ) : t.type === 'warning' ? (
                <AlertCircle className="w-5 h-5 text-[#FFAE1A]" />
              ) : (
                <Info className="w-5 h-5 text-blue-400" />
              )}
            </div>

            <p className="text-neutral-200 font-semibold flex-1 leading-snug">
              {t.message}
            </p>

            <button
              onClick={() => removeToast(t.id)}
              className="text-neutral-400 hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
