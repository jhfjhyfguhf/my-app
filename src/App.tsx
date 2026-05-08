import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoginScreen } from './components/LoginScreen';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ComposeBox } from './components/ComposeBox';
import { PostCard } from './components/PostCard';
import { ProfileView } from './components/ProfileView';
import { EditProfileModal } from './components/EditProfileModal';
import { StoreModal } from './components/StoreModal';
import { SearchModal } from './components/SearchModal';
import { MessagesView } from './components/MessagesView';
import { Toast } from './components/Toast';
import { User, Post as PostType, StoreItem, Message, ViewType } from './types';
import { createDefaultUser } from './utils/helpers';
import { getAnimationCSS } from './utils/storeData';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [posts, setPosts] = useState<PostType[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [userCoins, setUserCoins] = useState(500);
  const [ownedItems, setOwnedItems] = useState<string[]>([]);
  const [activeTemplate, setActiveTemplate] = useState<string>('');
  const [activeFrame, setActiveFrame] = useState<string>('');
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<User | null>(null);

  // Load from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('tuwaiq_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    const savedCoins = localStorage.getItem('tuwaiq_coins');
    if (savedCoins) setUserCoins(parseInt(savedCoins));
    
    const savedOwned = localStorage.getItem('tuwaiq_owned');
    if (savedOwned) setOwnedItems(JSON.parse(savedOwned));
    
    const savedTemplate = localStorage.getItem('tuwaiq_active_template');
    if (savedTemplate) setActiveTemplate(savedTemplate);
    
    const savedFrame = localStorage.getItem('tuwaiq_active_frame');
    if (savedFrame) setActiveFrame(savedFrame);

    const savedPosts = localStorage.getItem('tuwaiq_posts');
    if (savedPosts) setPosts(JSON.parse(savedPosts));

    const savedUsers = localStorage.getItem('tuwaiq_all_users');
    if (savedUsers) setAllUsers(JSON.parse(savedUsers));

    const savedMessages = localStorage.getItem('tuwaiq_messages');
    if (savedMessages) setMessages(JSON.parse(savedMessages));
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('tuwaiq_user', JSON.stringify(user));
      setAllUsers(prev => {
        const exists = prev.find(u => u.username === user.username);
        if (!exists) {
          const updated = [...prev, user];
          localStorage.setItem('tuwaiq_all_users', JSON.stringify(updated));
          return updated;
        }
        return prev;
      });
    }
  }, [user]);

  useEffect(() => { localStorage.setItem('tuwaiq_coins', userCoins.toString()); }, [userCoins]);
  useEffect(() => { localStorage.setItem('tuwaiq_owned', JSON.stringify(ownedItems)); }, [ownedItems]);
  useEffect(() => { localStorage.setItem('tuwaiq_active_template', activeTemplate); }, [activeTemplate]);
  useEffect(() => { localStorage.setItem('tuwaiq_active_frame', activeFrame); }, [activeFrame]);
  useEffect(() => { localStorage.setItem('tuwaiq_posts', JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem('tuwaiq_messages', JSON.stringify(messages)); }, [messages]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    showToast('مرحباً بك في طويق! 🎉');
  };

  const handleLogout = () => {
    localStorage.removeItem('tuwaiq_user');
    setUser(null);
    showToast('تم تسجيل الخروج');
  };

  const toggleDark = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const handlePublish = (content: string, media?: { type: 'image' | 'video'; url: string }) => {
    if (!user) return;
    
    const newPost: PostType = {
      id: Date.now().toString(),
      content,
      author_name: user.full_name,
      author_avatar: user.avatar_url,
      username: user.username,
      likes: 0,
      created_at: new Date().toISOString(),
      template: activeTemplate || undefined,
      media: media,
      liked_by: [],
      comments: []
    };
    
    setPosts([newPost, ...posts]);
    showToast('تم النشر بنجاح ✓');
  };

  const handleLike = (postId: string) => {
    if (!user) return;
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const likedBy = post.liked_by || [];
        const isLiked = likedBy.includes(user.id);
        
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          liked_by: isLiked 
            ? likedBy.filter(id => id !== user.id)
            : [...likedBy, user.id]
        };
      }
      return post;
    }));
  };

  const handleDeletePost = (postId: string) => {
    setPosts(posts.filter(p => p.id !== postId));
    showToast('تم حذف المنشور');
  };

  const handleComment = (postId: string, content: string) => {
    if (!user) return;
    
    const newComment = {
      id: Date.now().toString(),
      post_id: postId,
      author_id: user.id,
      author_name: user.full_name,
      author_avatar: user.avatar_url,
      content,
      created_at: new Date().toISOString()
    };
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...(post.comments || []), newComment]
        };
      }
      return post;
    }));
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: (post.comments || []).filter(c => c.id !== commentId)
        };
      }
      return post;
    }));
  };

  const handlePurchase = (item: StoreItem) => {
    if (userCoins >= item.price) {
      setUserCoins(userCoins - item.price);
      setOwnedItems([...ownedItems, item.id]);
      showToast('تم الشراء بنجاح! ✨');
      
      if (item.type === 'template') {
        setActiveTemplate(item.id);
      } else {
        setActiveFrame(item.id);
      }
    }
  };

  const handleSetActive = (itemId: string, type: 'template' | 'avatar_frame') => {
    if (type === 'template') {
      setActiveTemplate(itemId);
    } else {
      setActiveFrame(itemId);
    }
    showToast('تم التفعيل ✓');
  };

  const handleSendMessage = (receiverId: string, content: string) => {
    if (!user) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      sender_id: user.id,
      sender_name: user.full_name,
      sender_avatar: user.avatar_url,
      receiver_id: receiverId,
      content,
      created_at: new Date().toISOString(),
      read: false
    };
    
    setMessages([...messages, newMessage]);
  };

  const getConversations = () => {
    if (!user) return [];
    
    const userMessages = messages.filter(
      m => m.sender_id === user.id || m.receiver_id === user.id
    );
    
    const conversationMap = new Map<string, { messages: Message[] }>();
    
    userMessages.forEach(msg => {
      const otherId = msg.sender_id === user.id ? msg.receiver_id : msg.sender_id;
      if (!conversationMap.has(otherId)) {
        conversationMap.set(otherId, { messages: [] });
      }
      conversationMap.get(otherId)!.messages.push(msg);
    });
    
    const conversations = [];
    
    conversationMap.forEach((data, otherId) => {
      const otherUser = allUsers.find(u => u.id === otherId);
      if (otherUser) {
        const sortedMessages = data.messages.sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        const unreadCount = sortedMessages.filter(
          m => m.sender_id === otherId && !m.read
        ).length;
        
        conversations.push({
          user: otherUser,
          lastMessage: sortedMessages[0],
          unreadCount
        });
      }
    });
    
    return conversations.sort(
      (a, b) => new Date(b.lastMessage.created_at).getTime() - new Date(a.lastMessage.created_at).getTime()
    );
  };

  const getUnreadCount = (): number => {
    if (!user) return 0;
    return messages.filter(m => m.receiver_id === user.id && !m.read).length;
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveProfile = (updatedUser: User) => {
    setUser(updatedUser);
    showToast('تم حفظ التغييرات ✓');
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const userPosts = posts.filter(p => p.username === user.username);

  return (
    <>
      <style>{getAnimationCSS()}</style>
      <div className={`min-h-screen bg-gray-50 dark:bg-gray-950 ${isDark ? 'dark' : ''}`} dir="rtl">
        <div className="max-w-lg mx-auto min-h-screen flex flex-col bg-white dark:bg-gray-900 shadow-2xl">
          <Header 
            user={user}
            isDark={isDark}
            onToggleDark={toggleDark}
            onOpenEdit={() => setShowEditModal(true)}
            onOpenStore={() => setShowStoreModal(true)}
            onOpenSearch={() => setShowSearchModal(true)}
            onLogout={handleLogout}
            activeFrame={activeFrame}
          />

          <main className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              {currentView === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.15 }}
                >
                  <ComposeBox 
                    userAvatar={user.avatar_url}
                    onPublish={handlePublish}
                    activeTemplate={activeTemplate}
                  />
                  {posts.length > 0 ? (
                    posts.map(post => (
                      <PostCard 
                        key={post.id}
                        post={post}
                        currentUserId={user.id}
                        onLike={() => handleLike(post.id)}
                        onDelete={() => handleDeletePost(post.id)}
                        onComment={(content) => handleComment(post.id, content)}
                        onDeleteComment={(commentId) => handleDeleteComment(post.id, commentId)}
                      />
                    ))
                  ) : (
                    <div className="p-16 text-center text-gray-400">
                      <p className="font-medium">لا توجد منشورات</p>
                      <p className="text-sm mt-2">كن أول من ينشر!</p>
                    </div>
                  )}
                </motion.div>
              )}

              {currentView === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.15 }}
                >
                  <ProfileView 
                    user={user}
                    posts={userPosts}
                    allPosts={posts}
                    activeFrame={activeFrame}
                  />
                </motion.div>
              )}

              {currentView === 'messages' && (
                <motion.div
                  key="messages"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.15 }}
                >
                  <MessagesView
                    conversations={getConversations()}
                    currentUserId={user.id}
                    allUsers={allUsers}
                    messages={messages}
                    selectedConversation={selectedConversation}
                    onSelectConversation={(u) => setSelectedConversation(u)}
                    onSendMessage={handleSendMessage}
                  />
                </motion.div>
              )}

              {currentView === 'search' && (
                <motion.div
                  key="search"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.15 }}
                  className="p-4"
                >
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">استكشاف</h2>
                  {posts.length > 0 ? (
                    posts.map(post => (
                      <PostCard 
                        key={post.id}
                        post={post}
                        currentUserId={user.id}
                        onLike={() => handleLike(post.id)}
                        onComment={(content) => handleComment(post.id, content)}
                      />
                    ))
                  ) : (
                    <div className="p-16 text-center text-gray-400">
                      <p className="font-medium">لا توجد منشورات</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <BottomNav 
            currentView={currentView}
            onNavigate={setCurrentView}
            unreadCount={getUnreadCount()}
          />
        </div>
      </div>

      {/* Modals */}
      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        user={user}
        onSave={handleSaveProfile}
      />

      <StoreModal
        isOpen={showStoreModal}
        onClose={() => setShowStoreModal(false)}
        userCoins={userCoins}
        ownedItems={ownedItems}
        activeTemplate={activeTemplate}
        activeFrame={activeFrame}
        onPurchase={handlePurchase}
        onSetActive={handleSetActive}
      />

      <SearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        users={allUsers}
        onUserSelect={(u) => {
          setSelectedConversation(u);
          setCurrentView('messages');
        }}
      />

      <Toast message={toast} />
    </>
  );
}