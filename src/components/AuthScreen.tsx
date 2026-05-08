import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mountain, User as UserIcon, Lock, CheckCircle, Smartphone, AlertTriangle, Shield, UserPlus, LogIn } from 'lucide-react';
import { AuthViewType, User } from '../types';

interface AuthScreenProps {
  onLogin: (username: string, password: string) => { success: boolean; error?: string };
  onRegister: (username: string, password: string, fullName: string) => { success: boolean; error?: string };
  deviceStatus: 'checking' | 'registered' | 'new';
  deviceUser?: User | null;
}

export const AuthScreen = ({ onLogin, onRegister, deviceStatus, deviceUser }: AuthScreenProps) => {
  const [view, setView] = useState<AuthViewType>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If device is already registered, force login view
  useEffect(() => {
    if (deviceStatus === 'registered') {
      setView('login');
      // Pre-fill username if available
      if (deviceUser) {
        setUsername(deviceUser.username);
      }
    } else {
      // New device - start with register view
      setView('register');
    }
  }, [deviceStatus, deviceUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Small delay for UX
    await new Promise(resolve => setTimeout(resolve, 300));

    let result;
    if (view === 'login') {
      result = onLogin(username, password);
    } else {
      result = onRegister(username, password, fullName);
    }

    if (!result.success) {
      setError(result.error || 'حدث خطأ');
      setIsSubmitting(false);
    }
  };

  // Loading state while checking device
  if (deviceStatus === 'checking') {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center" dir="rtl">
        <div className="text-white text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="font-bold">جاري التحقق من الجهاز...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-gradient-to-br from-emerald-600 to-emerald-800 flex flex-col overflow-hidden"
      dir="rtl"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Logo Section */}
      <div className="flex-shrink-0 flex flex-col items-center justify-center pt-8 pb-4 px-6 relative z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring' }}
          className="text-white text-center"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-3"
          >
            <Mountain className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-700" />
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-black mb-1">منصة طويق</h1>
          <p className="text-white/80 font-medium text-sm sm:text-base">همة تعانق السماء 🇸🇦</p>
        </motion.div>
      </div>

      {/* Auth Form */}
      <motion.div
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2, type: 'spring', damping: 25 }}
        className="flex-1 bg-white dark:bg-gray-900 rounded-t-3xl p-5 sm:p-8 pb-8 relative z-10 overflow-y-auto min-h-0"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: view === 'login' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: view === 'login' ? 20 : -20 }}
            transition={{ duration: 0.2 }}
            className="min-h-full flex flex-col"
          >
            {/* Device Status Banner - Only for registered devices */}
            {deviceStatus === 'registered' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800"
              >
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-amber-800 dark:text-amber-200 font-bold text-sm mb-1">جهاز مسجل مسبقاً</p>
                    <p className="text-amber-700 dark:text-amber-300 text-xs">
                      هذا الجهاز مرتبط بالحساب <span className="font-bold">@{deviceUser?.username}</span>
                    </p>
                    <p className="text-amber-600 dark:text-amber-400 text-xs mt-1">
                      لا يمكن إنشاء حساب جديد على هذا الجهاز
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* New Device Banner */}
            {deviceStatus === 'new' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800"
              >
                <div className="flex items-start gap-3">
                  <UserPlus className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-emerald-800 dark:text-emerald-200 font-bold text-sm mb-1">جهاز جديد</p>
                    <p className="text-emerald-700 dark:text-emerald-300 text-xs">
                      أنشئ حسابك الجديد - كل جهاز يمكنه امتلاك حساب واحد فقط
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">
                {view === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
              </h2>
            </div>

            {/* Device Info */}
            <div className={`flex items-center gap-2 mb-4 p-3 rounded-xl ${
              deviceStatus === 'registered' 
                ? 'bg-amber-100 dark:bg-amber-900/30' 
                : 'bg-emerald-50 dark:bg-emerald-900/20'
            }`}>
              <Smartphone className={`w-4 h-4 ${
                deviceStatus === 'registered' ? 'text-amber-600' : 'text-emerald-600'
              }`} />
              <span className={`text-xs ${
                deviceStatus === 'registered' 
                  ? 'text-amber-700 dark:text-amber-300' 
                  : 'text-emerald-700 dark:text-emerald-300'
              }`}>
                {deviceStatus === 'registered' 
                  ? '🔒 هذا الجهاز مسجل - يمكنك تسجيل الدخول فقط'
                  : '✨ جهاز جديد - أنشئ حسابك الآن'
                }
              </span>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm font-bold flex items-start gap-2"
                >
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3 flex-1">
              {/* Full Name (Register only - for new devices) */}
              <AnimatePresence>
                {view === 'register' && deviceStatus === 'new' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 0 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="relative"
                  >
                    <UserIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="الاسم الكامل"
                      className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3.5 pr-11 pl-4 font-bold text-sm outline-none border-2 border-transparent focus:border-emerald-600 transition text-gray-900 dark:text-white"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Username */}
              <div className="relative">
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ''))}
                  placeholder="اسم المستخدم"
                  className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3.5 pr-11 pl-4 font-bold text-sm outline-none border-2 border-transparent focus:border-emerald-600 transition text-gray-900 dark:text-white"
                  dir="ltr"
                  disabled={deviceStatus === 'registered' && deviceUser && view === 'login'}
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="كلمة المرور"
                  className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3.5 pr-11 pl-4 font-bold text-sm outline-none border-2 border-transparent focus:border-emerald-600 transition text-gray-900 dark:text-white"
                  dir="ltr"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting || !username || !password || (view === 'register' && deviceStatus === 'new' && !fullName)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full font-black py-3.5 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 mt-4 ${
                  deviceStatus === 'registered' 
                    ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {view === 'login' ? (
                      <>
                        <span>دخول</span>
                        <LogIn className="w-5 h-5" />
                      </>
                    ) : (
                      <>
                        <span>إنشاء الحساب</span>
                        <UserPlus className="w-5 h-5" />
                      </>
                    )}
                  </>
                )}
              </motion.button>

              {/* Info Box for registered devices */}
              {deviceStatus === 'registered' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800"
                >
                  <p className="text-blue-700 dark:text-blue-300 text-xs text-center font-medium">
                    💡 <span className="font-bold">تنبيه:</span> كل جهاز يمكنه امتلاك حساب واحد فقط.
                    <br />
                    إذا نسيت كلمة المرور، تواصل مع الدعم الفني.
                  </p>
                </motion.div>
              )}

              {/* Terms for new devices */}
              {deviceStatus === 'new' && view === 'register' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-xl"
                >
                  <p className="text-gray-500 dark:text-gray-400 text-xs text-center">
                    بإنشاء الحساب، أنت توافق على أن هذا الجهاز مرتبط بحساب واحد فقط ولا يمكن إنشاء حسابات إضافية.
                  </p>
                </motion.div>
              )}
            </form>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};