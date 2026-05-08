import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Settings, Store, Search, LogOut } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenEdit: () => void;
  onOpenStore: () => void;
  onOpenSearch: () => void;
  onLogout: () => void;
  activeFrame?: string;
}

export const Header = ({ 
  user, 
  isDark, 
  onToggleDark, 
  onOpenEdit, 
  onOpenStore, 
  onOpenSearch, 
  onLogout,
  activeFrame 
}: HeaderProps) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800"
    >
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <motion.div 
          className="flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.1 }}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-sm">ط</span>
          </div>
          <h1 className="text-xl font-black text-gray-900 dark:text-white">طويق</h1>
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            transition={{ duration: 0.1 }}
            onClick={onToggleDark}
            className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 will-change-transform"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.button>

          {/* Store */}
          <motion.button
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            transition={{ duration: 0.1 }}
            onClick={onOpenStore}
            className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 will-change-transform"
          >
            <Store className="w-5 h-5" />
          </motion.button>

          {/* Search */}
          <motion.button
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            transition={{ duration: 0.1 }}
            onClick={onOpenSearch}
            className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 will-change-transform"
          >
            <Search className="w-5 h-5" />
          </motion.button>

          {/* Profile Menu */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.1 }}
              onClick={() => setShowMenu(!showMenu)}
              className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-emerald-500 will-change-transform"
            >
              <img src={user.avatar_url} className="w-full h-full object-cover" />
            </motion.button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-14 w-48 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
                >
                  <motion.button
                    whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
                    transition={{ duration: 0.1 }}
                    onClick={() => {
                      onOpenEdit();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200"
                  >
                    <Settings className="w-4 h-4" />
                    <span className="text-sm font-medium">إعدادات الملف</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
                    transition={{ duration: 0.1 }}
                    onClick={() => {
                      onLogout();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-500"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">تسجيل الخروج</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
};