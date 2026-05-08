import { motion } from 'framer-motion';
import { User } from '../types';
import { createDefaultUser } from '../utils/helpers';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

export const LoginScreen = ({ onLogin }: LoginScreenProps) => {
  const handleLogin = () => {
    const user = createDefaultUser();
    onLogin(user);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-emerald-500 to-emerald-700 flex flex-col items-center justify-center p-8"
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 10, stiffness: 100 }}
        className="mb-8"
      >
        <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl">
          <span className="text-emerald-600 text-5xl font-black">ط</span>
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-black text-white mb-2">منصة طويق</h1>
        <p className="text-emerald-100 font-medium">همة تعانق السماء 🇸🇦</p>
      </motion.div>

      {/* Login Button */}
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleLogin}
        className="w-full max-w-xs bg-white text-gray-900 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-xl"
      >
        <img 
          src="https://www.google.com/favicon.ico" 
          className="w-6 h-6" 
          alt="Google"
        />
        دخول سريع للمعاينة
      </motion.button>
    </motion.div>
  );
};