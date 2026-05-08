import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Users, UserPlus, Edit3 } from 'lucide-react';
import { User, Post } from '../types';
import { PostCard } from './PostCard';
import { storeItems } from '../utils/storeData';

interface ProfileViewProps {
  user: User;
  posts: Post[];
  allPosts: Post[];
  activeFrame?: string;
}

export const ProfileView = ({ user, posts, allPosts, activeFrame }: ProfileViewProps) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'media' | 'likes'>('posts');

  const frame = storeItems.find(f => f.id === activeFrame);
  const likedPosts = allPosts.filter(p => p.liked_by?.includes(user.id));

  const getTabContent = () => {
    switch (activeTab) {
      case 'posts':
        return posts;
      case 'media':
        return posts.filter(p => p.media);
      case 'likes':
        return likedPosts;
      default:
        return [];
    }
  };

  const tabContent = getTabContent();

  return (
    <div className="pb-20">
      {/* Banner */}
      <div className="h-32 bg-gradient-to-br from-emerald-500 to-emerald-700 relative">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 -mt-12 relative">
        {/* Avatar with Frame */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.1 }}
          className="relative inline-block will-change-transform"
        >
          <div 
            className="w-24 h-24 rounded-full p-1"
            style={{
              border: frame?.borderStyle || '3px solid #10b981',
              boxShadow: frame ? `0 0 20px ${frame.glowColor}` : '0 0 10px #10b981',
              animation: frame ? `${frame.animationName} 3s linear infinite` : undefined
            }}
          >
            <img
              src={user.avatar_url}
              className="w-full h-full rounded-full object-cover bg-white dark:bg-gray-800"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white dark:border-gray-900 flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
        </motion.div>

        {/* Name & Handle */}
        <div className="mt-3">
          <h2 className="text-xl font-black text-gray-900 dark:text-white">{user.full_name}</h2>
          <p className="text-emerald-500 font-bold text-sm">@{user.username}</p>
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="mt-3 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{user.bio}</p>
        )}

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
          {user.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {user.location}
            </span>
          )}
          {user.birthday && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(user.birthday).toLocaleDateString('ar-SA')}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            انضم في {new Date().toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' })}
          </span>
        </div>

        {/* Stats */}
        <div className="flex gap-6 mt-4 py-4 border-y border-gray-100 dark:border-gray-800">
          <div className="text-center">
            <div className="font-black text-lg text-gray-900 dark:text-white">1.2K</div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">متابِع</div>
          </div>
          <div className="text-center">
            <div className="font-black text-lg text-gray-900 dark:text-white">850</div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">يتابع</div>
          </div>
          <div className="text-center">
            <div className="font-black text-lg text-gray-900 dark:text-white">{posts.length}</div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">منشور</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 z-10">
        <div className="flex">
          {[
            { id: 'posts', label: 'المنشورات' },
            { id: 'media', label: 'الوسائط' },
            { id: 'likes', label: 'الإعجابات' }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex-1 py-3 text-xs font-bold transition relative ${
                activeTab === tab.id
                  ? 'text-emerald-500'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="profileTabIndicator"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15 }}
        >
          {tabContent.length > 0 ? (
            tabContent.map(post => (
              <PostCard
                key={post.id}
                post={post}
                currentUserId={user.id}
                onLike={() => {}}
                onComment={() => {}}
              />
            ))
          ) : (
            <div className="p-16 text-center text-gray-400">
              <p className="font-medium">لا توجد {activeTab === 'posts' ? 'منشورات' : activeTab === 'media' ? 'وسائط' : 'إعجابات'}</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};