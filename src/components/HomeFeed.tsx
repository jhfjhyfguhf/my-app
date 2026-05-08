import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Video, X, Send, Loader2 } from 'lucide-react';
import { User, Post, Comment } from '../types';
import { PostCard } from './PostCard';

interface HomeFeedProps {
  user: User;
  posts: Post[];
  onPost: (content: string, mediaUrl?: string, mediaType?: 'image' | 'video') => void;
  onLike: (postId: string) => void;
  onComment: (postId: string, comment: Omit<Comment, 'id' | 'created_at'>) => void;
  onSendGift: (postId: string) => void;
}

export function HomeFeed({ user, posts, onPost, onLike, onComment, onSendGift }: HomeFeedProps) {
  const [content, setContent] = useState('');
  const [mediaFiles, setMediaFiles] = useState<Array<{
    id: string;
    file: File;
    preview: string;
    type: 'image' | 'video';
  }>>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    return () => {
      mediaFiles.forEach(media => URL.revokeObjectURL(media.preview));
    };
  }, []);

  const handleMediaSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    files.forEach(file => {
      const preview = URL.createObjectURL(file);
      setMediaFiles(prev => [...prev, {
        id: Math.random().toString(36).substring(2, 15),
        file,
        preview,
        type
      }]);
    });

    e.target.value = '';
  };

  const removeMedia = (id: string) => {
    setMediaFiles(prev => {
      const media = prev.find(m => m.id === id);
      if (media) URL.revokeObjectURL(media.preview);
      return prev.filter(m => m.id !== id);
    });
  };

  const handlePublish = async () => {
    if (!content.trim() && mediaFiles.length === 0) return;
    setIsUploading(true);

    try {
      if (mediaFiles.length > 0) {
        const media = mediaFiles[0];
        const reader = new FileReader();
        const dataUrl = await new Promise<string>((resolve) => {
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(media.file);
        });
        onPost(content.trim(), dataUrl, media.type);
      } else {
        onPost(content.trim());
      }

      setContent('');
      mediaFiles.forEach(m => URL.revokeObjectURL(m.preview));
      setMediaFiles([]);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    } catch (error) {
      console.error('Error publishing:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
  };

  return (
    <div className="divide-y divide-gray-100 dark:divide-gray-800" dir="rtl">
      {/* Compose Box */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 bg-white dark:bg-gray-900"
      >
        <div className="flex gap-3">
          <img
            src={user.avatar_url}
            alt={user.full_name}
            className="w-12 h-12 rounded-2xl object-cover border-2 border-emerald-500/20"
          />
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={handleTextareaChange}
              placeholder="ماذا يدور في خاطرك؟ 🇸🇦"
              className="w-full bg-transparent border-none resize-none focus:ring-0 text-base font-medium pt-2 min-h-[56px] outline-none placeholder:text-gray-400"
              rows={1}
            />

            {/* Media Previews */}
            <AnimatePresence>
              {mediaFiles.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden"
                >
                  <div className="grid gap-2">
                    {mediaFiles.map((media, index) => (
                      <motion.div
                        key={media.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative group"
                      >
                        {media.type === 'image' ? (
                          <img
                            src={media.preview}
                            alt="Preview"
                            className="w-full max-h-80 object-cover rounded-2xl"
                          />
                        ) : (
                          <video
                            src={media.preview}
                            controls
                            className="w-full max-h-80 object-cover rounded-2xl"
                          />
                        )}
                        <button
                          onClick={() => removeMedia(media.id)}
                          className="absolute top-2 left-2 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition opacity-0 group-hover:opacity-100"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                          {media.type === 'image' ? 'صورة' : 'فيديو'}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleMediaSelect(e, 'image')}
                  className="hidden"
                />
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={(e) => handleMediaSelect(e, 'video')}
                  className="hidden"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-500 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition"
                >
                  <Image className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => videoInputRef.current?.click()}
                  className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition"
                >
                  <Video className="w-5 h-5" />
                </motion.button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePublish}
                disabled={isUploading || (!content.trim() && mediaFiles.length === 0)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white transition-all ${
                  isUploading || (!content.trim() && mediaFiles.length === 0)
                    ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/30'
                }`}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>جاري النشر...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>نشر</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Posts Feed */}
      <div className="divide-y divide-gray-100 dark:divide-gray-800">
        {posts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-20 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <Send className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 font-bold">لا توجد منشورات بعد</p>
            <p className="text-gray-400 text-sm mt-1">كن أول من ينشر!</p>
          </motion.div>
        ) : (
          posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <PostCard
                post={post}
                currentUserId={user.id}
                onLike={onLike}
                onComment={onComment}
                onSendGift={onSendGift}
              />
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}