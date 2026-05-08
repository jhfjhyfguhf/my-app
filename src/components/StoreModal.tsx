import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Crown, Sparkles, Lock } from 'lucide-react';
import { StoreItem } from '../types';
import { storeItems } from '../utils/storeData';

interface StoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  userCoins: number;
  ownedItems: string[];
  activeTemplate: string;
  activeFrame: string;
  onPurchase: (item: StoreItem) => void;
  onSetActive: (itemId: string, type: 'template' | 'avatar_frame') => void;
}

export const StoreModal = ({
  isOpen,
  onClose,
  userCoins,
  ownedItems,
  activeTemplate,
  activeFrame,
  onPurchase,
  onSetActive
}: StoreModalProps) => {
  const [activeTab, setActiveTab] = useState<'template' | 'avatar_frame'>('template');
  const [selectedItem, setSelectedItem] = useState<StoreItem | null>(null);

  const filteredItems = storeItems.filter(item => item.type === activeTab);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            {/* Header */}
            <div className="relative p-6 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />
              </div>
              
              <div className="relative flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black flex items-center gap-2">
                    <Sparkles className="w-6 h-6" />
                    المتجر
                  </h2>
                  <p className="text-emerald-100 text-sm mt-1">خصص ملفك ومنشوراتك</p>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.1 }}
                  onClick={onClose}
                  className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center will-change-transform"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
              
              {/* Coins */}
              <div className="mt-4 flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2 w-fit">
                <Crown className="w-5 h-5 text-amber-300" />
                <span className="font-bold">{userCoins} عملة</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-gray-700">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('template')}
                className={`flex-1 py-4 text-sm font-bold transition relative ${
                  activeTab === 'template' ? 'text-emerald-500' : 'text-gray-400'
                }`}
              >
                قوالب المنشورات
                {activeTab === 'template' && (
                  <motion.div
                    layoutId="tabIndicator"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"
                  />
                )}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('avatar_frame')}
                className={`flex-1 py-4 text-sm font-bold transition relative ${
                  activeTab === 'avatar_frame' ? 'text-emerald-500' : 'text-gray-400'
                }`}
              >
                إطارات الأفاتار
                {activeTab === 'avatar_frame' && (
                  <motion.div
                    layoutId="tabIndicator"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"
                  />
                )}
              </motion.button>
            </div>

            {/* Items Grid */}
            <div className="p-4 max-h-80 overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                {filteredItems.map((item, index) => {
                  const isOwned = ownedItems.includes(item.id);
                  const isActive = item.type === 'template' 
                    ? activeTemplate === item.id 
                    : activeFrame === item.id;
                  const canAfford = userCoins >= item.price;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.15 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedItem(item)}
                      className={`relative p-4 rounded-2xl cursor-pointer transition-all will-change-transform ${
                        isActive
                          ? 'bg-emerald-50 dark:bg-emerald-900/20 ring-2 ring-emerald-500'
                          : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {/* Preview with Glow */}
                      <div className="text-center mb-3">
                        <div 
                          className="text-4xl mx-auto w-16 h-16 flex items-center justify-center rounded-xl"
                          style={{
                            border: item.borderStyle,
                            animation: `${item.animationName} 2s ease-in-out infinite`,
                            boxShadow: `0 0 20px ${item.glowColor}`
                          }}
                        >
                          {item.preview}
                        </div>
                      </div>
                      
                      {/* Info */}
                      <h3 className="font-bold text-sm text-gray-900 dark:text-white text-center">
                        {item.nameAr}
                      </h3>
                      <p className="text-[10px] text-gray-400 text-center mt-1 line-clamp-2">{item.description}</p>

                      {/* Status Badge */}
                      <div className="mt-3">
                        {isOwned ? (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.1 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSetActive(item.id, item.type);
                            }}
                            className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 will-change-transform ${
                              isActive
                                ? 'bg-emerald-500 text-white'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                            }`}
                          >
                            {isActive ? (
                              <>
                                <Check className="w-3 h-3" />
                                مفعّل
                              </>
                            ) : (
                              'تفعيل'
                            )}
                          </motion.button>
                        ) : (
                          <div className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 ${
                            canAfford
                              ? 'bg-amber-500 text-white'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                          }`}>
                            {canAfford ? (
                              <>
                                <Crown className="w-3 h-3" />
                                {item.price} عملة
                              </>
                            ) : (
                              <>
                                <Lock className="w-3 h-3" />
                                {item.price} عملة
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Purchase Modal */}
            <AnimatePresence>
              {selectedItem && !ownedItems.includes(selectedItem.id) && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center p-4"
                  onClick={() => setSelectedItem(null)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-xs text-center"
                  >
                    <div 
                      className="text-5xl mx-auto mb-4 w-20 h-20 flex items-center justify-center rounded-2xl"
                      style={{
                        border: selectedItem.borderStyle,
                        animation: `${selectedItem.animationName} 2s ease-in-out infinite`,
                        boxShadow: `0 0 30px ${selectedItem.glowColor}`
                      }}
                    >
                      {selectedItem.preview}
                    </div>
                    
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{selectedItem.nameAr}</h3>
                    <p className="text-sm text-gray-500 mt-2">{selectedItem.description}</p>
                    
                    <div className="flex items-center justify-center gap-2 mt-4 text-amber-500">
                      <Crown className="w-5 h-5" />
                      <span className="font-bold text-xl">{selectedItem.price}</span>
                    </div>
                    
                    <div className="flex gap-2 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.1 }}
                        onClick={() => setSelectedItem(null)}
                        className="flex-1 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold text-sm will-change-transform"
                      >
                        إلغاء
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.1 }}
                        onClick={() => {
                          onPurchase(selectedItem);
                          setSelectedItem(null);
                        }}
                        disabled={userCoins < selectedItem.price}
                        className={`flex-1 py-3 rounded-xl font-bold text-sm will-change-transform ${
                          userCoins >= selectedItem.price
                            ? 'bg-emerald-500 text-white'
                            : 'bg-gray-300 text-gray-500'
                        }`}
                      >
                        شراء
                      </motion.button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};