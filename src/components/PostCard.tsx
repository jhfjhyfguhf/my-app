import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Trash2, Send } from 'lucide-react';
import { Post, Comment } from '../types';
import { formatDate } from '../utils/helpers';
import { storeItems } from '../utils/storeData';

interface PostCardProps {
  post: Post;
  currentUserId?: string;
  onLike: () => void;
  onDelete?: () => void;
  onComment: (content: string) => void;
  onDeleteComment?: (commentId: string) => void;
}

export const PostCard = ({ 
  post, 
  currentUserId,
  onLike, 
  onDelete,
  onComment,
  onDeleteComment
}: PostCardProps) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  
  const isLiked = post.liked_by?.includes(currentUserId || '') || false;
  const template = storeItems.find(t => t.id === post.template);
  const isMyPost = post.username === currentUserId;

  const handleLikeClick = () => {
    setIsAnimating(true);
    onLike();
    setTimeout(() => setIsAnimating(false), 400);
  };

  const handleSendComment = () => {
    if (commentText.trim()) {
      onComment(commentText.trim());
      setCommentText('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="relative bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800"
    >
      {/* Template Glow Effect */}
      {template && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            border: template.borderStyle,
            animation: `${template.animationName} 2s ease-in-out infinite`,
            borderRadius: '0'
          }}
        />
      )}

      <div className="relative p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.1 }}
          >
            <img
              src={post.author_avatar}
              className="w-12 h-12 rounded-full object-cover shadow-sm cursor-pointer"
            />
          </motion.div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 dark:text-white">{post.author_name}</h4>
              <span className="text-emerald-500 text-xs">✓</span>
            </div>
            <p className="text-xs text-gray-500">@{post.username}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-gray-400">{formatDate(post.created_at)}</span>
            
            {isMyPost && onDelete && (
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.1 }}
                onClick={onDelete}
                className="text-gray-400 hover:text-red-500 will-change-transform"
              >
                <Trash2 className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        </div>

        {/* Content */}
        <p className="text-gray-800 dark:text-gray-200 mb-3 leading-relaxed whitespace-pre-wrap">{post.content}</p>

        {/* Media */}
        {post.media && post.media.url && (
          <div className="mb-4 rounded-2xl overflow-hidden">
            {post.media.type === 'image' ? (
              <img
                src={post.media.url}
                className="w-full max-h-80 object-cover"
                alt="Post image"
              />
            ) : (
              <video
                src={post.media.url}
                controls
                className="w-full max-h-80 object-cover"
              />
            )}
          </div>
        )}

        {/* Actions - Twitter Style */}
        <div className="flex items-center gap-1 pt-2">
          {/* Comments Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.1 }}
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-gray-500 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all will-change-transform"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{post.comments?.length || 0}</span>
          </motion.button>

          {/* Like Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.1 }}
            onClick={handleLikeClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all will-change-transform ${
              isLiked 
                ? 'text-red-500 bg-red-50 dark:bg-red-900/20' 
                : 'text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
            }`}
          >
            <motion.div
              animate={isAnimating ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.3 }}
              className="will-change-transform"
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            </motion.div>
            <span className="text-sm font-medium">{post.likes}</span>
          </motion.button>
        </div>

        {/* Comments Section */}
        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              {/* Comment Input */}
              <div className="flex items-center gap-2 mb-4">
                <img
                  src={post.author_avatar}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendComment()}
                  placeholder="أضف تعليقاً..."
                  className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full py-2 px-4 text-sm outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.1 }}
                  onClick={handleSendComment}
                  disabled={!commentText.trim()}
                  className={`w-9 h-9 rounded-full flex items-center justify-center will-change-transform ${
                    commentText.trim()
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Comments List */}
              <div className="space-y-3">
                {post.comments && post.comments.length > 0 ? (
                  post.comments.map((comment: Comment) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15 }}
                      className="flex gap-2"
                    >
                      <img
                        src={comment.author_avatar}
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                      />
                      <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-gray-900 dark:text-white">
                            {comment.author_name}
                          </span>
                          {comment.author_id === currentUserId && onDeleteComment && (
                            <motion.button
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.9 }}
                              transition={{ duration: 0.1 }}
                              onClick={() => onDeleteComment(comment.id)}
                              className="text-gray-400 hover:text-red-500 will-change-transform"
                            >
                              <Trash2 className="w-3 h-3" />
                            </motion.button>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{comment.content}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{formatDate(comment.created_at)}</p>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-center text-gray-400 text-sm py-4">لا توجد تعليقات بعد</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};