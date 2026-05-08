import { User } from '../types';

export const createDefaultUser = (): User => {
  const id = Math.random().toString(36).substring(7);
  return {
    id: 'usr_' + id,
    full_name: 'بطل طويق',
    username: 'tuwaiq_' + id.substring(0, 3),
    avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
    bio: 'همة تعانق السماء 🇸🇦',
    location: 'الرياض، السعودية',
    birthday: ''
  };
};

export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'الآن';
  if (minutes < 60) return `منذ ${minutes} د`;
  if (hours < 24) return `منذ ${hours} س`;
  if (days < 7) return `منذ ${days} ي`;
  
  return date.toLocaleDateString('ar-SA', { 
    month: 'short', 
    day: 'numeric' 
  });
};