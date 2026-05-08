import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Gift, Coins } from 'lucide-react';
import { User, OwnedGift } from '../types';
import { giftItems } from '../utils/shop';

interface GiftModalProps {
  user: User;
  onClose: () => void;
  onSendGift: (giftId: string, giftEmoji: string, giftName: string) => void;
}

export const GiftModal = ({ user, onClose, onSendGift }: GiftModalProps) => {
  const [selectedGift, setSelectedGift] = useState<string | null>(null);

  const ownedGifts = user.owned_gifts || [];

  const handleSend = () => {
    if (!selectedGift) return;
    
    const gift = giftItems.find(g => g.id === selectedGift);
    const ownedGift = ownedGifts.find(g => g.giftId === selectedGift);
    
    if (gift && ownedGift) {
      onSendGift(selectedGift, gift.preview || '🎁', gift.nameAr);
    }
  };

  const getGiftQuantity = (giftId: string): number => {
    const gift = ownedGifts.find(g => g.giftId === giftId);
    return gift?.quantity || 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      dir="rtl"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-500" />
            إرسال هدية
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Gifts Grid */}
        <div className="p-4">
          {ownedGifts.length > 0 ? (
            <>
              <p className="text-sm text-gray-500 mb-3">هداياك المتاحة:</p>
              <div className="grid grid-cols-4 gap-3">
                {ownedGifts.map((ownedGift) => {
                  const giftInfo = giftItems.find(g => g.id === ownedGift.giftId);
                  const quantity = ownedGift.quantity;
                  
                  return (
                    <motion.button
                      key={ownedGift.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => quantity > 0 && setSelectedGift(ownedGift.giftId)}
                      disabled={quantity === 0}
                      className={`p-3 rounded-xl flex flex-col items-center gap-1 transition relative ${
                        selectedGift === ownedGift.giftId
                          ? 'bg-amber-100 dark:bg-amber-900/30 border-2 border-amber-500'
                          : quantity > 0
                          ? 'bg-gray-50 dark:bg-gray-800 border-2 border-transparent hover:border-gray-300'
                          : 'bg-gray-100 dark:bg-gray-800/50 border-2 border-transparent opacity-40'
                      }`}
                    >
                      <span className="text-2xl">{ownedGift.emoji}</span>
                      <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">
                        {ownedGift.nameAr}
                      </span>
                      <span className={`text-[10px] font-bold ${quantity > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        x{quantity}
                      </span>
                      
                      {/* Selected Check */}
                      {selectedGift === ownedGift.giftId && (
                        <div className="absolute top-1 left-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <Gift className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">لا تملك أي هدايا حالياً</p>
              <p className="text-sm text-gray-400 mt-1">اشترِ هدايا من المتجر لإرسالها</p>
            </div>
          )}
        </div>

        {/* Footer */}
        {ownedGifts.length > 0 && (
          <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 font-bold text-gray-700 dark:text-gray-300"
            >
              إلغاء
            </button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!selectedGift}
              className="flex-1 py-3 rounded-xl bg-amber-500 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              إرسال الهدية
            </motion.button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};