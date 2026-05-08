import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, User, Camera, Image, Sparkles, MessageSquare, 
  ChevronLeft, Crown, Coins, Check, Lock, Star
} from 'lucide-react';
import { User as UserType, Frame, SettingsTabType } from '../types';
import { 
  avatarFrames, 
  messageFrames, 
  bannerImages, 
  getRarityColor, 
  getRarityBg,
  getRarityBorder 
} from '../utils/frames';

interface SettingsModalProps {
  isOpen: boolean;
  user: UserType;
  onClose: () => void;
  onSave: (user: UserType) => void;
}

export const SettingsModal = ({ isOpen, user, onClose, onSave }: SettingsModalProps) => {
  const [activeTab, setActiveTab] = useState<SettingsTabType>('profile');
  const [formData, setFormData] = useState({
    full_name: user.full_name,
    bio: user.bio || '',
    location: user.location || '',
    birthday: user.birthday || '',
  });
  const [avatarPreview, setAvatarPreview] = useState(user.avatar_url);
  const [bannerPreview, setBannerPreview] = useState(user.banner_url || bannerImages[0].url);
  const [selectedAvatarFrame, setSelectedAvatarFrame] = useState(user.avatar_frame || 'frame_none');
  const [selectedMessageFrame, setSelectedMessageFrame] = useState(user.message_frame || 'msg_none');
  const [coins, setCoins] = useState(user.coins || 500);
  const [ownedFrames, setOwnedFrames] = useState<string[]>(user.owned_frames || ['frame_none', 'msg_none']);
  const [showPurchaseConfirm, setShowPurchaseConfirm] = useState<Frame | null>(null);
  
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const tabs = [
    { id: 'profile' as const, label: 'الملف الشخصي', icon: User },
    { id: 'avatar' as const, label: 'الصورة الرمزية', icon: Camera },
    { id: 'banner' as const, label: 'الخلفية', icon: Image },
    { id: 'frames' as const, label: 'إطارات الأفتار', icon: Sparkles },
    { id: 'messages' as const, label: 'زخارف الرسائل', icon: MessageSquare },
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'banner') => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (type === 'avatar') {
          setAvatarPreview(e.target?.result as string);
        } else {
          setBannerPreview(e.target?.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePurchaseFrame = (frame: Frame) => {
    if (ownedFrames.includes(frame.id)) {
      // Already owned, just select it
      if (frame.category === 'avatar') {
        setSelectedAvatarFrame(frame.id);
      } else {
        setSelectedMessageFrame(frame.id);
      }
      return;
    }
    
    if (coins >= frame.price) {
      setShowPurchaseConfirm(frame);
    }
  };

  const confirmPurchase = (frame: Frame) => {
    setCoins(coins - frame.price);
    setOwnedFrames([...ownedFrames, frame.id]);
    if (frame.category === 'avatar') {
      setSelectedAvatarFrame(frame.id);
    } else {
      setSelectedMessageFrame(frame.id);
    }
    setShowPurchaseConfirm(null);
  };

  const handleSave = () => {
    const updatedUser: UserType = {
      ...user,
      ...formData,
      avatar_url: avatarPreview,
      banner_url: bannerPreview,
      avatar_frame: selectedAvatarFrame,
      message_frame: selectedMessageFrame,
      coins,
      owned_frames: ownedFrames,
    };
    onSave(updatedUser);
    onClose();
  };

  const getFrameStyle = (frameId: string): React.CSSProperties => {
    const frame = avatarFrames.find(f => f.id === frameId);
    if (!frame || !frame.preview) return {};
    
    return {
      background: frame.preview,
      padding: '4px',
      borderRadius: '24px',
    };
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          dir="rtl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-l from-emerald-50 to-white dark:from-emerald-900/20 dark:to-gray-900">
            <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              الإعدادات
            </h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-amber-100 dark:bg-amber-900/30 px-3 py-1.5 rounded-full">
                <Coins className="w-4 h-4 text-amber-500" />
                <span className="font-black text-amber-600 dark:text-amber-400">{coins}</span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                <X className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-gray-200 dark:border-gray-700 no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-max px-4 py-3 text-xs font-bold transition flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'text-emerald-600 border-b-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            <AnimatePresence mode="wait">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400">الاسم الكامل</label>
                    <input
                      type="text"
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3 px-4 text-sm font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400">النبذة التعريفية</label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      rows={3}
                      className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3 px-4 text-sm font-medium outline-none border-2 border-transparent focus:border-emerald-500 transition resize-none text-gray-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400">المنطقة</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3 px-4 text-sm font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition text-gray-900 dark:text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400">تاريخ الميلاد</label>
                      <input
                        type="date"
                        value={formData.birthday}
                        onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                        className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3 px-4 text-sm font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Avatar Tab */}
              {activeTab === 'avatar' && (
                <motion.div
                  key="avatar"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col items-center gap-4">
                    {/* Avatar Preview with Frame */}
                    <div 
                      className="relative"
                      style={getFrameStyle(selectedAvatarFrame)}
                    >
                      <img
                        src={avatarPreview}
                        className="w-28 h-28 rounded-[1.5rem] object-cover"
                        alt="Avatar preview"
                      />
                      <button
                        onClick={() => avatarInputRef.current?.click()}
                        className="absolute inset-0 bg-black/40 rounded-[1.5rem] flex items-center justify-center opacity-0 hover:opacity-100 transition"
                      >
                        <Camera className="w-8 h-8 text-white" />
                      </button>
                    </div>
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'avatar')}
                      className="hidden"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
                      اضغط لتغيير الصورة
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Banner Tab */}
              {activeTab === 'banner' && (
                <motion.div
                  key="banner"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  {/* Current Banner */}
                  <div className="relative rounded-2xl overflow-hidden h-32">
                    <img
                      src={bannerPreview}
                      className="w-full h-full object-cover"
                      alt="Banner preview"
                    />
                    <button
                      onClick={() => bannerInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition"
                    >
                      <Camera className="w-8 h-8 text-white" />
                    </button>
                    <input
                      ref={bannerInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'banner')}
                      className="hidden"
                    />
                  </div>

                  {/* Banner Options */}
                  <div className="grid grid-cols-2 gap-3">
                    {bannerImages.map((banner) => (
                      <motion.button
                        key={banner.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setBannerPreview(banner.url)}
                        className={`relative rounded-xl overflow-hidden h-20 border-2 transition ${
                          bannerPreview === banner.url
                            ? 'border-emerald-500'
                            : 'border-transparent'
                        }`}
                      >
                        <img
                          src={banner.url}
                          className="w-full h-full object-cover"
                          alt={banner.name}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-between p-2">
                          <span className="text-[10px] font-bold text-white">{banner.name}</span>
                          {banner.price > 0 && (
                            <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1">
                              <Coins className="w-3 h-3" />
                              {banner.price}
                            </span>
                          )}
                        </div>
                        {bannerPreview === banner.url && (
                          <div className="absolute top-1 right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Avatar Frames Tab */}
              {activeTab === 'frames' && (
                <motion.div
                  key="frames"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-700 dark:text-gray-300">إطارات الأفتار</h3>
                    <span className="text-xs text-gray-500">{avatarFrames.length} إطار</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    {avatarFrames.map((frame) => {
                      const isOwned = ownedFrames.includes(frame.id);
                      const isSelected = selectedAvatarFrame === frame.id;
                      const canAfford = coins >= frame.price;
                      
                      return (
                        <motion.button
                          key={frame.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handlePurchaseFrame(frame)}
                          className={`relative p-3 rounded-2xl border-2 transition ${getRarityBorder(frame.rarity)} ${
                            isSelected ? 'ring-2 ring-emerald-500' : ''
                          } ${getRarityBg(frame.rarity)}`}
                        >
                          {/* New Badge */}
                          {frame.isNew && (
                            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">
                              جديد
                            </div>
                          )}
                          
                          {/* Frame Preview */}
                          <div
                            className="w-14 h-14 mx-auto rounded-xl mb-2 flex items-center justify-center"
                            style={{
                              background: frame.preview || 'transparent',
                              border: frame.preview ? 'none' : '2px dashed #ccc',
                            }}
                          >
                            <img
                              src={user.avatar_url}
                              className="w-10 h-10 rounded-lg object-cover"
                              alt=""
                            />
                          </div>
                          
                          {/* Name */}
                          <p className={`text-[10px] font-bold ${getRarityColor(frame.rarity)}`}>
                            {frame.nameAr}
                          </p>
                          
                          {/* Price / Status */}
                          <div className="mt-1 flex items-center justify-center gap-1">
                            {isOwned ? (
                              <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-0.5">
                                <Check className="w-2.5 h-2.5" />
                                مملوك
                              </span>
                            ) : (
                              <span className={`text-[10px] font-bold flex items-center gap-0.5 ${
                                canAfford ? 'text-amber-500' : 'text-gray-400'
                              }`}>
                                <Coins className="w-2.5 h-2.5" />
                                {frame.price}
                              </span>
                            )}
                          </div>
                          
                          {/* Selected Indicator */}
                          {isSelected && (
                            <div className="absolute inset-0 border-2 border-emerald-500 rounded-2xl pointer-events-none" />
                          )}
                          
                          {/* Lock Overlay */}
                          {!isOwned && !canAfford && (
                            <div className="absolute inset-0 bg-gray-900/50 rounded-2xl flex items-center justify-center">
                              <Lock className="w-5 h-5 text-white" />
                            </div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Message Frames Tab */}
              {activeTab === 'messages' && (
                <motion.div
                  key="messages"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-700 dark:text-gray-300">زخارف الرسائل</h3>
                    <span className="text-xs text-gray-500">{messageFrames.length} زخرفة</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {messageFrames.map((frame) => {
                      const isOwned = ownedFrames.includes(frame.id);
                      const isSelected = selectedMessageFrame === frame.id;
                      const canAfford = coins >= frame.price;
                      
                      return (
                        <motion.button
                          key={frame.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handlePurchaseFrame(frame)}
                          className={`relative p-4 rounded-2xl border-2 transition ${getRarityBorder(frame.rarity)} ${
                            isSelected ? 'ring-2 ring-emerald-500' : ''
                          } ${getRarityBg(frame.rarity)}`}
                        >
                          {/* New Badge */}
                          {frame.isNew && (
                            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">
                              جديد
                            </div>
                          )}
                          
                          {/* Preview */}
                          <div
                            className="rounded-xl p-3 mb-2 min-h-[60px] flex items-center justify-center"
                            style={{
                              background: frame.preview || 'transparent',
                              border: frame.preview ? 'none' : '2px dashed #ccc',
                            }}
                          >
                            <p className="text-xs font-bold text-gray-700 dark:text-gray-300">
                              رسالة زينة
                            </p>
                          </div>
                          
                          {/* Name */}
                          <p className={`text-xs font-bold ${getRarityColor(frame.rarity)}`}>
                            {frame.nameAr}
                          </p>
                          
                          {/* Price / Status */}
                          <div className="mt-1 flex items-center justify-center gap-1">
                            {isOwned ? (
                              <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-0.5">
                                <Check className="w-2.5 h-2.5" />
                                مملوك
                              </span>
                            ) : (
                              <span className={`text-[10px] font-bold flex items-center gap-0.5 ${
                                canAfford ? 'text-amber-500' : 'text-gray-400'
                              }`}>
                                <Coins className="w-2.5 h-2.5" />
                                {frame.price}
                              </span>
                            )}
                          </div>
                          
                          {/* Lock Overlay */}
                          {!isOwned && !canAfford && (
                            <div className="absolute inset-0 bg-gray-900/50 rounded-2xl flex items-center justify-center">
                              <Lock className="w-5 h-5 text-white" />
                            </div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold py-3 rounded-xl transition hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              إلغاء
            </button>
            <button
              onClick={handleSave}
              className="flex-[2] bg-emerald-500 text-white font-bold py-3 rounded-xl transition hover:bg-emerald-600 shadow-lg shadow-emerald-500/20"
            >
              حفظ التغييرات
            </button>
          </div>
        </motion.div>

        {/* Purchase Confirmation Modal */}
        <AnimatePresence>
          {showPurchaseConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-sm text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <Crown className="w-8 h-8 text-amber-500" />
                </div>
                <h3 className="font-black text-lg mb-2 text-gray-900 dark:text-white">
                  تأكيد الشراء
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  هل تريد شراء "{showPurchaseConfirm.nameAr}" مقابل {showPurchaseConfirm.price} عملة؟
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowPurchaseConfirm(null)}
                    className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold py-3 rounded-xl"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={() => confirmPurchase(showPurchaseConfirm)}
                    className="flex-1 bg-emerald-500 text-white font-bold py-3 rounded-xl"
                  >
                    شراء
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};