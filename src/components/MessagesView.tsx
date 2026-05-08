import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, User as UserIcon } from 'lucide-react';
import { User, Message, Conversation } from '../types';
import { formatDate } from '../utils/helpers';

interface MessagesViewProps {
  conversations: Conversation[];
  currentUserId: string;
  allUsers: User[];
  messages: Message[];
  selectedConversation: User | null;
  onSelectConversation: (user: User | null) => void;
  onSendMessage: (receiverId: string, content: string) => void;
}

export const MessagesView = ({
  conversations,
  currentUserId,
  allUsers,
  messages,
  selectedConversation,
  onSelectConversation,
  onSendMessage
}: MessagesViewProps) => {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const conversationMessages = selectedConversation
    ? messages.filter(
        m => 
          (m.sender_id === currentUserId && m.receiver_id === selectedConversation.id) ||
          (m.sender_id === selectedConversation.id && m.receiver_id === currentUserId)
      ).sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationMessages]);

  const handleSend = () => {
    if (messageText.trim() && selectedConversation) {
      onSendMessage(selectedConversation.id, messageText.trim());
      setMessageText('');
    }
  };

  // Chat View
  if (selectedConversation) {
    return (
      <div className="flex flex-col h-[calc(100vh-140px)]">
        {/* Chat Header */}
        <div className="shrink-0 flex items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.1 }}
            onClick={() => onSelectConversation(null)}
            className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 will-change-transform"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <img
            src={selectedConversation.avatar_url}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 dark:text-white">{selectedConversation.full_name}</h3>
            <p className="text-xs text-gray-500">@{selectedConversation.username}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ WebkitOverflowScrolling: 'touch' }}>
          {conversationMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <UserIcon className="w-12 h-12 mb-2" />
              <p className="font-medium">ابدأ المحادثة</p>
              <p className="text-sm">أرسل رسالة لبدء المحادثة</p>
            </div>
          ) : (
            conversationMessages.map((msg) => {
              const isMine = msg.sender_id === currentUserId;
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`flex ${isMine ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[75%] px-4 py-2 rounded-2xl ${
                      isMine
                        ? 'bg-emerald-500 text-white rounded-tr-none'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-tl-none'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p className={`text-[10px] mt-1 ${isMine ? 'text-emerald-100' : 'text-gray-400'}`}>
                      {formatDate(msg.created_at)}
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="shrink-0 p-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب رسالة..."
              className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-3 text-sm outline-none text-gray-900 dark:text-white placeholder-gray-400"
            />
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.1 }}
              onClick={handleSend}
              disabled={!messageText.trim()}
              className={`w-12 h-12 rounded-full flex items-center justify-center will-change-transform ${
                messageText.trim()
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
              }`}
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  // Conversations List
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">الرسائل</h2>
      
      {conversations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <UserIcon className="w-16 h-16 mb-4" />
          <p className="font-medium">لا توجد محادثات</p>
          <p className="text-sm mt-1">ابحث عن مستخدم وابدأ المحادثة</p>
        </div>
      ) : (
        <div className="space-y-2">
          {conversations.map((conv) => (
            <motion.button
              key={conv.user.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.1 }}
              onClick={() => onSelectConversation(conv.user)}
              className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all will-change-transform"
            >
              <div className="relative">
                <img
                  src={conv.user.avatar_url}
                  className="w-14 h-14 rounded-full object-cover"
                />
                {conv.unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-bold text-gray-900 dark:text-white">{conv.user.full_name}</h3>
                <p className="text-sm text-gray-500 truncate">{conv.lastMessage.content}</p>
              </div>
              <span className="text-[10px] text-gray-400">
                {formatDate(conv.lastMessage.created_at)}
              </span>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
};