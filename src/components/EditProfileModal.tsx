import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, MapPin, Cake, Edit3 } from 'lucide-react';
import { User } from '../types';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onSave: (user: User) => void;
}

export const EditProfileModal = ({ isOpen, onClose, user, onSave }: EditProfileModalProps) => {
  const [name, setName] = useState(user.full_name);
  const [bio, setBio] = useState(user.bio || '');
  const [location, setLocation] = useState(user.location || '');
  const [birthday, setBirthday] = useState(user.birthday || '');
  const [avatarPreview, setAvatarPreview] = useState(user.avatar_url);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAvatarPreview(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!name.trim()) {
      return;
    }
    
    const updatedUser: User = {
      ...user,
      full_name: name.trim(),
      bio: bio.trim(),
      location: location.trim(),
      birthday: birthday,
      avatar_url: avatarPreview
    };
    
    onSave(updatedUser);
    onClose();
  };

  const handleClose = () => {
    setName(user.full_name);
    setBio(user.bio || '');
    setLocation(user.location || '');
    setBirthday(user.birthday || '');
    setAvatarPreview(user.avatar_url);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header - Fixed */}
            <div className="shrink-0 flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">إعدادات الحساب</h3>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.1 }}
                onClick={handleClose}
                className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 will-change-transform"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
              <div className="p-4 space-y-5">
                {/* Avatar Section */}
                <div className="flex flex-col items-center gap-2 py-2">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.1 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="relative cursor-pointer will-change-transform"
                  >
                    <img
                      src={avatarPreview}
                      className="w-24 h-24 rounded-full object-cover border-4 border-emerald-500 shadow-lg"
                    />
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </motion.div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">تحديث الصورة</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>

                {/* Name Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[11px] font-bold text-gray-500 uppercase tracking-tight">
                    <Edit3 className="w-3 h-3" />
                    الاسم الكامل (إلزامي)
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="أدخل اسمك"
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-xl px-4 py-3 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-emerald-500 transition-all"
                  />
                </div>

                {/* Bio Field */}
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">
                    النبذة التعريفية (اختياري)
                  </label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="من أنت؟"
                    rows={3}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-xl px-4 py-3 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-emerald-500 resize-none transition-all"
                  />
                </div>

                {/* Location & Birthday */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[11px] font-bold text-gray-500 uppercase tracking-tight">
                      <MapPin className="w-3 h-3" />
                      المنطقة
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="مثلاً: الرياض"
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-xl px-4 py-3 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-emerald-500 transition-all"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[11px] font-bold text-gray-500 uppercase tracking-tight">
                      <Cake className="w-3 h-3" />
                      تاريخ الميلاد
                    </label>
                    <input
                      type="date"
                      value={birthday}
                      onChange={(e) => setBirthday(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer - Fixed */}
            <div className="shrink-0 p-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                  onClick={handleClose}
                  className="flex-1 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold text-sm will-change-transform"
                >
                  إلغاء
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                  onClick={handleSave}
                  disabled={!name.trim()}
                  className={`flex-[2] py-3 rounded-xl font-bold text-sm will-change-transform ${
                    name.trim()
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                  }`}
                >
                  حفظ التغييرات
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};