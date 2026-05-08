import { motion } from 'framer-motion';
import { Home, Search, MessageCircle, User } from 'lucide-react';
import { ViewType } from '../types';

interface BottomNavProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  unreadCount?: number;
}

export const BottomNav = ({ currentView, onNavigate, unreadCount = 0 }: BottomNavProps) => {
  const navItems: { id: ViewType; icon: typeof Home; label: string }[] = [
    { id: 'home', icon: Home, label: 'الرئيسية' },
    { id: 'search', icon: Search, label: 'استكشاف' },
    { id: 'messages', icon: MessageCircle, label: 'الرسائل' },
    { id: 'profile', icon: User, label: 'الملف' }
  ];

  return (
    <nav className="sticky bottom-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 safe-area-bottom">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              whileTap={{ scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={`relative flex flex-col items-center gap-1 py-2 px-6 rounded-2xl will-change-transform ${
                isActive 
                  ? 'text-emerald-500' 
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <motion.div
                animate={isActive ? { scale: 1.1, y: -2 } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                className="will-change-transform"
              >
                <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              
              <motion.span 
                animate={isActive ? { fontWeight: 700 } : { fontWeight: 500 }}
                className="text-[10px] font-medium"
              >
                {item.label}
              </motion.span>

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="navIndicator"
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-1 bg-emerald-500 rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}

              {/* Unread Badge */}
              {item.id === 'messages' && unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 right-4 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};