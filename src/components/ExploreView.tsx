import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Hash, Users, Flame } from 'lucide-react';
import { Post, TrendingTopic, User } from '../types';
import { PostCard } from './PostCard';

interface ExploreViewProps {
  posts: Post[];
  currentUserId: string;
  onLike: (postId: string) => void;
  onComment: (postId: string, comment: string) => void;
}

const trendingTopics: TrendingTopic[] = [
  { id: '1', topic: 'طويق_تقنية', posts: 1250, category: 'تقنية' },
  { id: '2', topic: 'الذكاء_الاصطناعي', posts: 890, category: 'تقنية' },
  { id: '3', topic: 'الرياض_2030', posts: 756, category: 'مدينة' },
  { id: '4', topic: 'وظائف_تقنية', posts: 623, category: 'وظائف' },
  { id: '5', topic: 'برمجة_عربية', posts: 534, category: 'برمجة' },
];

const suggestedUsers: User[] = [
  {
    id: 'usr_suggested1',
    full_name: 'سارة المنصور',
    username: 'sara_dev',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sara',
    bio: 'مطورة واجهات أمامية | شغوفة بالتصميم',
    followers: 2500,
  },
  {
    id: 'usr_suggested2',
    full_name: 'خالد العتيبي',
    username: 'khaled_ai',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=khaled',
    bio: 'باحث في الذكاء الاصطناعي',
    followers: 4200,
  },
  {
    id: 'usr_suggested3',
    full_name: 'نورة الشمري',
    username: 'noura_design',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noura',
    bio: 'مصممة UI/UX | محاضرة تقنية',
    followers: 3100,
  },
];

export const ExploreView = ({ posts, currentUserId, onLike, onComment }: ExploreViewProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'الكل', icon: Flame },
    { id: 'تقنية', label: 'تقنية', icon: Hash },
    { id: 'وظائف', label: 'وظائف', icon: Users },
  ];

  const filteredTopics = activeCategory === 'all' 
    ? trendingTopics 
    : trendingTopics.filter(t => t.category === activeCategory);

  const filteredPosts = searchQuery 
    ? posts.filter(p => 
        p.content.includes(searchQuery) || 
        p.author_name.includes(searchQuery) ||
        p.username.includes(searchQuery)
      )
    : posts;

  return (
    <div className="min-h-screen">
      {/* Search Header */}
      <div className="sticky top-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl z-10 px-4 py-4 border-b border-gray-100 dark:border-gray-800">
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن أشخاص، مواضيع، أو منشورات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 dark:bg-gray-800 rounded-2xl py-4 pr-12 pl-4 text-sm font-medium outline-none border-2 border-transparent focus:border-emerald-500/30 transition-all"
          />
        </div>
      </div>

      {/* Trending Topics */}
      <div className="px-4 py-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-emerald-500" />
          <h2 className="font-black text-lg text-gray-900 dark:text-white">الترند</h2>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${
                  activeCategory === cat.id
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {filteredTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-4 cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-2 mb-2">
                <Hash className="w-4 h-4 text-emerald-500" />
                <span className="font-bold text-gray-900 dark:text-white">{topic.topic}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">{topic.posts} منشور</span>
                <span className="text-[10px] px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full font-bold">
                  {topic.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Suggested Users */}
      <div className="px-4 py-5 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-emerald-500" />
          <h2 className="font-black text-lg text-gray-900 dark:text-white">مقترح للمتابعة</h2>
        </div>

        <div className="space-y-3">
          {suggestedUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 flex items-center gap-4 border border-gray-100 dark:border-gray-700"
            >
              <img
                src={user.avatar_url}
                alt={user.full_name}
                className="w-14 h-14 rounded-2xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 dark:text-white truncate">{user.full_name}</h3>
                <p className="text-xs text-emerald-500 font-medium">@{user.username}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">{user.bio}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-emerald-500 text-white rounded-xl font-bold text-sm hover:bg-emerald-600 transition whitespace-nowrap"
              >
                متابعة
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Search Results */}
      {searchQuery && (
        <div className="border-t border-gray-100 dark:border-gray-800">
          <div className="px-4 py-3">
            <h3 className="font-bold text-gray-500 dark:text-gray-400 text-sm">
              نتائج البحث عن "{searchQuery}"
            </h3>
          </div>
          {filteredPosts.length > 0 ? (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {filteredPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUserId={currentUserId}
                  onLike={onLike}
                  onComment={onComment}
                />
              ))}
            </div>
          ) : (
            <div className="p-10 text-center text-gray-400 font-bold">
              لا توجد نتائج
            </div>
          )}
        </div>
      )}
    </div>
  );
};