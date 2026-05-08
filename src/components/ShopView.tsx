import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Coins, Sparkles, Crown, Gift, Check, X } from 'lucide-react';
import { User, OwnedGift } from '../types';
import { shopAvatarFrames, shopMessageFrames, giftItems, coinPackages, getRarityColor, getRarityBg, getRarityBorder, getRarityGlow, getRarityLabel } from '../utils/shop';

interface ShopViewProps {
  user: User;
  onUpdateUser: (user: User) => void;
}

type ShopTab = 'frames' | 'messages' | 'gifts' | 'coins';

export const ShopView = ({ user, onUpdateUser }: ShopViewProps) => {
  const [activeTab, setActiveTab] = useState<ShopTab>('frames');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const tabs = [
    { id: 'frames' as ShopTab, label: 'إطارات الصورة', icon: Crown },
    { id: 'messages' as ShopTab, label: 'زخارف التعليقات', icon: Sparkles },
    { id: 'gifts' as ShopTab, label: 'الهدايا', icon: Gift },
    { id: 'coins' as ShopTab, label: 'العملات', icon: Coins },
  ];

  const handlePurchase = () => {
    if (!selectedItem) return;

    let price = 0;

    if (activeTab === 'frames') {
      const item = shopAvatarFrames.find(f => f.id === selectedItem);
      price = item?.price || 0;
      if (user.coins && user.coins >= price) {
        const updatedUser = {
          ...user,
          coins: user.coins - price,
          owned_frames: [...(user.owned_frames || []), selectedItem],
        };
        onUpdateUser(updatedUser);
        setSuccessMessage('تم شراء الإطار بنجاح! ✨');
        setPurchaseSuccess(true);
      }
    } else if (activeTab === 'messages') {
      const item = shopMessageFrames.find(f => f.id === selectedItem);
      price = item?.price || 0;
      if (user.coins && user.coins >= price) {
        const updatedUser = {
          ...user,
          coins: user.coins - price,
          owned_message_frames: [...(user.owned_message_frames || []), selectedItem],
        };
        onUpdateUser(updatedUser);
        setSuccessMessage('تم شراء الزخرفة بنجاح! ✨');
        setPurchaseSuccess(true);
      }
    } else if (activeTab === 'gifts') {
      const item = giftItems.find(g => g.id === selectedItem);
      price = item?.price || 0;
      if (user.coins && user.coins >= price) {
        // Check if already owned
        const existingGiftIndex = user.owned_gifts?.findIndex(g => g.giftId === selectedItem) ?? -1;
        
        let updatedGifts: OwnedGift[];
        if (existingGiftIndex >= 0 && user.owned_gifts) {
          // Increment quantity
          updatedGifts = user.owned_gifts.map((g, idx) => 
            idx === existingGiftIndex ? { ...g, quantity: g.quantity + 1 } : g
          );
        } else {
          // Add new gift
          const newGift: OwnedGift = {
            id: Math.random().toString(36).substring(2),
            giftId: selectedItem,
            name: item?.name || '',
            nameAr: item?.nameAr || '',
            emoji: item?.preview || '🎁',
            quantity: 1,
          };
          updatedGifts = [...(user.owned_gifts || []), newGift];
        }

        const updatedUser = {
          ...user,
          coins: user.coins - price,
          owned_gifts: updatedGifts,
        };
        onUpdateUser(updatedUser);
        setSuccessMessage(`تم شراء ${item?.nameAr}! 🎁 لديك ${existingGiftIndex >= 0 ? (user.owned_gifts?.[existingGiftIndex].quantity || 0) + 1 : 1} منها`);
        setPurchaseSuccess(true);
      }
    } else if (activeTab === 'coins') {
      const item = coinPackages.find(c => c.id === selectedItem);
      const coinsToAdd = parseInt(item?.name.split(' ')[0] || '0');
      const updatedUser = {
        ...user,
        coins: (user.coins || 0) + coinsToAdd,
      };
      onUpdateUser(updatedUser);
      setSuccessMessage(`تم إضافة ${coinsToAdd} عملة لحسابك! 💰`);
      setPurchaseSuccess(true);
    }

    setTimeout(() => {
      setShowPurchaseModal(false);
      setSelectedItem(null);
      setPurchaseSuccess(false);
      setSuccessMessage('');
    }, 2000);
  };

  const isOwned = (id: string): boolean => {
    if (activeTab === 'frames') return user.owned_frames?.includes(id) || false;
    if (activeTab === 'messages') return user.owned_message_frames?.includes(id) || false;
    if (activeTab === 'gifts') return user.owned_gifts?.some(g => g.giftId === id) || false;
    return false;
  };

  const getGiftQuantity = (id: string): number => {
    const gift = user.owned_gifts?.find(g => g.giftId === id);
    return gift?.quantity || 0;
  };

  const getItems = () => {
    switch (activeTab) {
      case 'frames': return shopAvatarFrames;
      case 'messages': return shopMessageFrames;
      case 'gifts': return giftItems;
      case 'coins': return coinPackages;
      default: return [];
    }
  };

  const items = getItems();

  return (
    <div className="pb-4" dir="rtl">
      {/* Header */}
      <div className="p-4 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" />
            المتجر
          </h2>
          <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-xl">
            <Coins className="w-5 h-5" />
            <span className="font-bold">{user.coins || 0}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-1 p-2 bg-gray-50 dark:bg-gray-800 no-scrollbar">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-emerald-500 text-white'
                : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-sm font-bold">{tab.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="p-4 grid grid-cols-2 gap-3">
        {items.map((item, index) => {
          const owned = isOwned(item.id);
          const price = 'price' in item ? item.price : 0;
          const quantity = activeTab === 'gifts' ? getGiftQuantity(item.id) : 0;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedItem(item.id)}
              className={`relative rounded-2xl overflow-hidden cursor-pointer transition ${
                getRarityBorder(item.rarity)
              } ${getRarityGlow(item.rarity)}`}
            >
              {/* Preview */}
              <div
                className="h-24 flex items-center justify-center relative"
                style={{ background: 'preview' in item && item.preview && item.preview !== 'transparent' && !item.preview.startsWith('🌹') && !item.preview.startsWith('❤️') && !item.preview.startsWith('⭐') && !item.preview.startsWith('👑') && !item.preview.startsWith('💎') && !item.preview.startsWith('🚀') && !item.preview.startsWith('🏆') && !item.preview.startsWith('🔥') && !item.preview.startsWith('🎉') && !item.preview.startsWith('💰') && !item.preview.startsWith('✈️') && !item.preview.startsWith('🥇') ? item.preview : '#f3f4f6' }}
              >
                {activeTab === 'frames' || activeTab === 'messages' ? (
                  <div
                    className="w-16 h-16 rounded-full border-4 border-white/30"
                    style={{ background: 'preview' in item && item.preview && item.preview !== 'transparent' ? item.preview : 'transparent' }}
                  />
                ) : activeTab === 'gifts' ? (
                  <div className="flex flex-col items-center">
                    <span className="text-4xl">{item.preview}</span>
                    {quantity > 0 && (
                      <span className="absolute bottom-1 right-2 bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                        x{quantity}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    <Coins className="w-8 h-8 mx-auto text-amber-500" />
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-1 block">
                      {item.nameAr}
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className={`p-3 ${getRarityBg(item.rarity)}`}>
                <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate">
                  {item.nameAr}
                </h4>
                <div className="flex items-center justify-between mt-1">
                  <span className={`text-xs font-bold ${getRarityColor(item.rarity)}`}>
                    {getRarityLabel(item.rarity)}
                  </span>
                  {owned && activeTab !== 'coins' ? (
                    <span className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      {activeTab === 'gifts' ? `${quantity} متاح` : 'مملوك'}
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                      <Coins className="w-3 h-3" />
                      {price}
                    </span>
                  )}
                </div>
              </div>

              {/* Badges */}
              {'isNew' in item && item.isNew && (
                <div className="absolute top-2 right-2 bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  جديد
                </div>
              )}
              {'isPopular' in item && item.isPopular && (
                <div className="absolute top-2 left-2 bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  🔥
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Purchase Modal */}
      <AnimatePresence>
        {showPurchaseModal && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
            >
              {purchaseSuccess ? (
                <div className="p-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Check className="w-10 h-10 text-emerald-500" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">تم الشراء!</h3>
                  <p className="text-emerald-500 mt-2 font-medium">{successMessage}</p>
                </div>
              ) : (
                <>
                  <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">تأكيد الشراء</h3>
                    <button
                      onClick={() => setShowPurchaseModal(false)}
                      className="w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 dark:text-gray-300 text-center mb-4">
                      هل أنت متأكد من شراء هذا العنصر؟
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowPurchaseModal(false)}
                        className="flex-1 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 font-bold text-gray-700 dark:text-gray-300"
                      >
                        إلغاء
                      </button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handlePurchase}
                        className="flex-1 py-3 rounded-xl bg-emerald-500 text-white font-bold"
                      >
                        شراء
                      </motion.button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && !showPurchaseModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Preview */}
              <div
                className="h-40 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}
              >
                {activeTab === 'gifts' ? (
                  <span className="text-6xl">{giftItems.find(g => g.id === selectedItem)?.preview}</span>
                ) : (
                  <div className="w-24 h-24 rounded-full border-4 border-white/30 bg-white/20" />
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {items.find(i => i.id === selectedItem)?.nameAr}
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  {items.find(i => i.id === selectedItem)?.description}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold text-amber-500 flex items-center gap-1">
                    <Coins className="w-5 h-5" />
                    {items.find(i => i.id === selectedItem)?.price}
                  </span>
                  <span className={`text-sm font-bold ${getRarityColor(items.find(i => i.id === selectedItem)?.rarity || 'common')}`}>
                    {getRarityLabel(items.find(i => i.id === selectedItem)?.rarity || 'common')}
                  </span>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="flex-1 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 font-bold text-gray-700 dark:text-gray-300"
                  >
                    إلغاء
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowPurchaseModal(true)}
                    className="flex-1 py-3 rounded-xl bg-emerald-500 text-white font-bold"
                  >
                    شراء الآن
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};