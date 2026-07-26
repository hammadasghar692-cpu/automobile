import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const NotificationToast: React.FC = () => {
  const { notificationToast, showNotification } = useShop();

  return (
    <AnimatePresence>
      {notificationToast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 max-w-md w-full shadow-2xl rounded-xl border border-red-900/40 bg-zinc-950/95 backdrop-blur-xl p-4 text-white flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            {notificationToast.type === 'success' && (
              <div className="p-2 rounded-lg bg-red-600/20 text-red-500 border border-red-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
            {notificationToast.type === 'error' && (
              <div className="p-2 rounded-lg bg-amber-600/20 text-amber-500 border border-amber-500/30">
                <AlertCircle className="w-5 h-5" />
              </div>
            )}
            {notificationToast.type === 'info' && (
              <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <Info className="w-5 h-5" />
              </div>
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                {notificationToast.type === 'success'
                  ? 'AutoDecor Concierge'
                  : notificationToast.type === 'error'
                  ? 'System Alert'
                  : 'Notice'}
              </p>
              <p className="text-sm text-zinc-100 font-medium">{notificationToast.message}</p>
            </div>
          </div>

          <button
            onClick={() => showNotification('')}
            className="text-zinc-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
