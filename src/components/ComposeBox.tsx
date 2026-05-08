import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Image, Smile, Send, X, Video } from 'lucide-react';

interface ComposeBoxProps {
  userAvatar: string;
  onPublish: (content: string, media?: { type: 'image' | 'video'; url: string }) => void;
  activeTemplate?: string;
}

export const ComposeBox = ({ userAvatar, onPublish, activeTemplate }: ComposeBoxProps) => {
  const [content, setContent] = useState('');
  const [mediaPreview, setMediaPreview] = useState<{ type: 'image' | 'video'; url: string } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.addEventListener('load', () => {
        const type = file.type.startsWith('video') ? 'video' : 'image';
        setMediaPreview({ type, url: reader.result as string });
      });
    }
  };

  const handlePublish = () => {
    if (content.trim() || mediaPreview) {
      onPublish(content.trim(), mediaPreview || undefined);
      setContent('');
      setMediaPreview(null);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const isPostable = content.trim().length > 0 || mediaPreview !== null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
    >
      <div className="flex gap-3">
        <img src={userAvatar} className="w-12 h-12 rounded-full object-cover shrink-0" />
        
        <div className="flex-1">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleInput}
            placeholder="ماذا يدور في خاطرك؟"
            className="w-full bg-transparent resize-none outline-none text-gray-900 dark:text-white placeholder-gray-400 text-base leading-relaxed min-h-[3rem] max-h-40"
            rows={1}
          />

          {/* Media Preview */}
          {mediaPreview && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative mt-3 rounded-2xl overflow-hidden"
            >
              {mediaPreview.type === 'image' ? (
                <img src={mediaPreview.url} className="w-full max-h-60 object-cover" />
              ) : (
                <video src={mediaPreview.url} controls className="w-full max-h-60 object-cover" />
              )}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setMediaPreview(null)}
                className="absolute top-2 right-2 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50 dark:border-gray-800">
            <div className="flex items-center gap-1">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.1 }}
                onClick={() => fileInputRef.current?.click()}
                className="w-9 h-9 rounded-full flex items-center justify-center text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 will-change-transform"
              >
                <Image className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.1 }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 will-change-transform"
              >
                <Video className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.1 }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 will-change-transform"
              >
                <Smile className="w-5 h-5" />
              </motion.button>
            </div>

            <motion.button
              whileHover={{ scale: isPostable ? 1.02 : 1 }}
              whileTap={{ scale: isPostable ? 0.95 : 1 }}
              transition={{ duration: 0.1 }}
              onClick={handlePublish}
              disabled={!isPostable}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm will-change-transform ${
                isPostable
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
              }`}
            >
              <Send className="w-4 h-4" />
              نشر
            </motion.button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>
    </motion.div>
  );
};