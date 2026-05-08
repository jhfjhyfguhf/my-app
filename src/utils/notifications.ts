import { Notification } from '../types';

// Sample notifications for demo
export const sampleNotifications: Notification[] = [
  {
    id: 'notif_1',
    type: 'like',
    message: 'أعجب شخص بمنشورك',
    fromUser: 'أحمد',
    fromAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    read: false,
  },
  {
    id: 'notif_2',
    type: 'comment',
    message: 'علّق شخص على منشورك: "رائع جداً!"',
    fromUser: 'سارة',
    fromAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sara',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: false,
  },
  {
    id: 'notif_3',
    type: 'follow',
    message: 'بدأ شخص بمتابعتك',
    fromUser: 'محمد',
    fromAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mohammed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    read: true,
  },
  {
    id: 'notif_4',
    type: 'gift',
    message: 'أرسل شخص لك هدية: 🌹 وردة',
    fromUser: 'فهد',
    fromAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fahad',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    read: true,
  },
  {
    id: 'notif_5',
    type: 'mention',
    message: 'ذكرك شخص في منشور',
    fromUser: 'نورة',
    fromAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noura',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    read: true,
  },
  {
    id: 'notif_6',
    type: 'purchase',
    message: 'تم شراء "إطار فخر سعودي" بنجاح!',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    read: true,
    data: { itemId: 'frame_saudi' },
  },
];

export const getNotificationIcon = (type: Notification['type']): string => {
  switch (type) {
    case 'like': return '❤️';
    case 'comment': return '💬';
    case 'follow': return '👤';
    case 'mention': return '📢';
    case 'gift': return '🎁';
    case 'purchase': return '🛒';
    default: return '🔔';
  }
};

export const getNotificationBg = (type: Notification['type']): string => {
  switch (type) {
    case 'like': return 'bg-red-50 dark:bg-red-900/20';
    case 'comment': return 'bg-blue-50 dark:bg-blue-900/20';
    case 'follow': return 'bg-green-50 dark:bg-green-900/20';
    case 'mention': return 'bg-purple-50 dark:bg-purple-900/20';
    case 'gift': return 'bg-amber-50 dark:bg-amber-900/20';
    case 'purchase': return 'bg-emerald-50 dark:bg-emerald-900/20';
    default: return 'bg-gray-50 dark:bg-gray-900/20';
  }
};