import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2 } from 'lucide-react';
import { Post, Comment as CommentType, User } from '../types';
import { formatRelativeTime } from '../utils/helpers';

interface CommentsModalProps {
  isOpen: boolean;
  post: Post | null;
  currentUser: User;
  onClose: () => void;
  onAddComment: (postId: string, content: string) => void;
}

export const CommentsModal = ({ 
  isOpen, 
  post, 
  currentUser, 
  onClose, 
  onAddComment 
}: CommentsModalProps) => {
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!commentText.trim() || !post) return;
    
    setIsSubmitting(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    onAddComment(post.id, commentText.trim());
    setCommentText('');
    setIsSubmitting(false);
  };

  if (!post) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-t-3xl max-h-[80vh] flex flex-col"
            dir="rtl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-black text-gray-900 dark:text-white">
                التعليقات ({post.comments?.length || 0})
              </h3>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                <X className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            {/* Post Preview */}
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <div className="flex gap-3">
                <img 
                  src={post.author_avatar} 
                  className="w-10 h-10 rounded-xl object-cover"
                  alt={post.author_name}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-gray-900 dark:text-white">
                      {post.author_name}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-black">
                      @{post.username}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1 line-clamp-2">
                    {post.content}
                  </p>
                </div>
              </div>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {(!post.comments || post.comments.length === 0) ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <span className="text-3xl">💬</span>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 font-bold">
                    لا توجد تعليقات بعد
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                    كن أول من يعلق!
                  </p>
                </div>
              ) : (
                post.comments.map((comment, index) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-3"
                  >
                    <img 
                      src={comment.author_avatar} 
                      className="w-9 h-9 rounded-xl object-cover flex-shrink-0"
                      alt={comment.author_name}
                    />
                    <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-2xl p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-gray-900 dark:text-white">
                          {comment.author_name}
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">
                          {formatRelativeTime(comment.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Comment Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
              <div className="flex gap-3 items-center">
                <img 
                  src={currentUser.avatar_url} 
                  className="w-9 h-9 rounded-xl object-cover flex-shrink-0"
                  alt={currentUser.full_name}
                />
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="أضف تعليقاً..."
                    className="w-full bg-gray-100 dark:bg-gray-800 rounded-full py-3 px-4 pr-12 text-sm font-medium outline-none border-2 border-transparent focus:border-emerald-500/30 transition text-gray-900 dark:text-white"
                    onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleSubmit}
                    disabled={!commentText.trim() || isSubmitting}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};