import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { User } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  onUserSelect: (user: User) => void;
}

export const SearchModal = ({ isOpen, onClose, users, onUserSelect }: SearchModalProps) => {
  const [query, setQuery] = useState('');

  const filteredUsers = users.filter(u => 
    u.full_name.toLowerCase().includes(query.toLowerCase()) ||
    u.username.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: -50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -50 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-800">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن مستخدم..."
                className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
                autoFocus
              />
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto">
              {filteredUsers.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  <p className="font-medium">لا توجد نتائج</p>
                </div>
              ) : (
                filteredUsers.map((u) => (
                  <motion.button
                    key={u.id}
                    whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
                    onClick={() => {
                      onUserSelect(u);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-800 last:border-0"
                  >
                    <img
                      src={u.avatar_url}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="text-right">
                      <h3 className="font-bold text-gray-900 dark:text-white">{u.full_name}</h3>
                      <p className="text-sm text-gray-500">@{u.username}</p>
                    </div>
                  </motion.button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};