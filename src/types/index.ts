export interface User {
  id: string;
  full_name: string;
  username: string;
  avatar_url: string;
  bio?: string;
  location?: string;
  birthday?: string;
}

export interface Post {
  id: string;
  content: string;
  author_name: string;
  author_avatar: string;
  username: string;
  likes: number;
  created_at: string;
  template?: string;
  media?: { type: 'image' | 'video'; url: string };
  liked_by?: string[];
  comments?: Comment[];
}

export interface Comment {
  id: string;
  post_id: string;
  author_id: string;
  author_name: string;
  author_avatar: string;
  content: string;
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  sender_name: string;
  sender_avatar: string;
  receiver_id: string;
  content: string;
  created_at: string;
  read: boolean;
}

export interface Conversation {
  user: User;
  lastMessage: Message;
  unreadCount: number;
}

export interface StoreItem {
  id: string;
  name: string;
  nameAr: string;
  type: 'template' | 'avatar_frame';
  price: number;
  preview: string;
  glowColor: string;
  borderStyle: string;
  animationName: string;
  description: string;
}

export type ViewType = 'home' | 'search' | 'messages' | 'profile';