import { Frame } from '../types';

export const avatarFrames: Frame[] = [
  // Common Frames
  {
    id: 'frame_none',
    name: 'None',
    nameAr: 'بدون إطار',
    preview: '',
    price: 0,
    category: 'avatar',
    rarity: 'common',
  },
  {
    id: 'frame_gold',
    name: 'Gold Ring',
    nameAr: 'طوق ذهبي',
    preview: 'linear-gradient(135deg, #f5af19, #f12711)',
    price: 50,
    category: 'avatar',
    rarity: 'common',
  },
  {
    id: 'frame_emerald',
    name: 'Emerald',
    nameAr: 'زمرد',
    preview: 'linear-gradient(135deg, #11998e, #38ef7d)',
    price: 50,
    category: 'avatar',
    rarity: 'common',
  },
  {
    id: 'frame_silver',
    name: 'Silver',
    nameAr: 'فضي',
    preview: 'linear-gradient(135deg, #bdc3c7, #2c3e50)',
    price: 40,
    category: 'avatar',
    rarity: 'common',
  },
  // Rare Frames
  {
    id: 'frame_royal',
    name: 'Royal Blue',
    nameAr: 'أزرق ملكي',
    preview: 'linear-gradient(135deg, #1e3c72, #2a5298)',
    price: 100,
    category: 'avatar',
    rarity: 'rare',
  },
  {
    id: 'frame_sunset',
    name: 'Sunset',
    nameAr: 'غروب',
    preview: 'linear-gradient(135deg, #f093fb, #f5576c)',
    price: 100,
    category: 'avatar',
    rarity: 'rare',
  },
  {
    id: 'frame_ocean',
    name: 'Ocean Wave',
    nameAr: 'موجة محيط',
    preview: 'linear-gradient(135deg, #667eea, #764ba2)',
    price: 120,
    category: 'avatar',
    rarity: 'rare',
  },
  // Epic Frames
  {
    id: 'frame_fire',
    name: 'Phoenix Fire',
    nameAr: 'نار العنقاء',
    preview: 'linear-gradient(135deg, #f12711, #f5af19, #f12711)',
    price: 200,
    category: 'avatar',
    rarity: 'epic',
    isNew: true,
  },
  {
    id: 'frame_aurora',
    name: 'Aurora',
    nameAr: 'شفق قطبي',
    preview: 'linear-gradient(135deg, #00c6ff, #0072ff, #7c3aed)',
    price: 250,
    category: 'avatar',
    rarity: 'epic',
    isNew: true,
  },
  {
    id: 'frame_neon',
    name: 'Neon Glow',
    nameAr: 'وهج نيون',
    preview: 'linear-gradient(135deg, #00f260, #0575e6)',
    price: 200,
    category: 'avatar',
    rarity: 'epic',
  },
  // Legendary Frames
  {
    id: 'frame_saudi',
    name: 'Saudi Pride',
    nameAr: 'فخر سعودي 🇸🇦',
    preview: 'linear-gradient(135deg, #006C48, #004d33, #D4AF37)',
    price: 500,
    category: 'avatar',
    rarity: 'legendary',
    isNew: true,
  },
  {
    id: 'frame_diamond',
    name: 'Diamond',
    nameAr: 'ماسة نادرة',
    preview: 'linear-gradient(135deg, #e0c3fc, #8ec5fc, #e0c3fc)',
    price: 500,
    category: 'avatar',
    rarity: 'legendary',
  },
  {
    id: 'frame_galaxy',
    name: 'Galaxy',
    nameAr: 'مجرة',
    preview: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    price: 600,
    category: 'avatar',
    rarity: 'legendary',
  },
];

export const messageFrames: Frame[] = [
  // Common
  {
    id: 'msg_none',
    name: 'Plain',
    nameAr: 'بدون زخرفة',
    preview: '',
    price: 0,
    category: 'message',
    rarity: 'common',
  },
  {
    id: 'msg_dots',
    name: 'Dotted',
    nameAr: 'منقط',
    preview: 'repeating-linear-gradient(90deg, #006C48 0, #006C48 2px, transparent 2px, transparent 8px)',
    price: 30,
    category: 'message',
    rarity: 'common',
  },
  // Rare
  {
    id: 'msg_waves',
    name: 'Waves',
    nameAr: 'أمواج',
    preview: 'linear-gradient(135deg, rgba(0,108,72,0.1), rgba(0,108,72,0.05))',
    price: 80,
    category: 'message',
    rarity: 'rare',
  },
  {
    id: 'msg_geometric',
    name: 'Geometric',
    nameAr: 'هندسي',
    preview: 'linear-gradient(45deg, rgba(0,108,72,0.1) 25%, transparent 25%, transparent 75%, rgba(0,108,72,0.1) 75%)',
    price: 80,
    category: 'message',
    rarity: 'rare',
  },
  // Epic
  {
    id: 'msg_falcon',
    name: 'Falcon Wings',
    nameAr: 'أجنحة صقر 🦅',
    preview: 'linear-gradient(135deg, rgba(212,175,55,0.2), rgba(0,108,72,0.1))',
    price: 180,
    category: 'message',
    rarity: 'epic',
    isNew: true,
  },
  {
    id: 'msg_arabesque',
    name: 'Arabesque',
    nameAr: 'أرابيسك',
    preview: 'linear-gradient(135deg, rgba(0,108,72,0.15), rgba(212,175,55,0.1))',
    price: 180,
    category: 'message',
    rarity: 'epic',
    isNew: true,
  },
  // Legendary
  {
    id: 'msg_royal',
    name: 'Royal Decree',
    nameAr: 'مرسوم ملكي 👑',
    preview: 'linear-gradient(135deg, rgba(212,175,55,0.3), rgba(0,108,72,0.2))',
    price: 400,
    category: 'message',
    rarity: 'legendary',
    isNew: true,
  },
  {
    id: 'msg_desert',
    name: 'Desert Sands',
    nameAr: 'رمال الصحراء 🏜️',
    preview: 'linear-gradient(135deg, rgba(194,178,128,0.3), rgba(0,108,72,0.1))',
    price: 350,
    category: 'message',
    rarity: 'legendary',
  },
];

export const bannerImages = [
  {
    id: 'banner_default',
    name: 'التلقائي',
    url: 'https://images.unsplash.com/photo-1548013146-72479768b921?auto=format&fit=crop&w=1200',
    price: 0,
  },
  {
    id: 'banner_ridge',
    name: 'قمة طويق',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c58?auto=format&fit=crop&w=1200',
    price: 30,
  },
  {
    id: 'banner_desert',
    name: 'صحراء',
    url: 'https://images.unsplash.com/photo-1509316785289-025f5Z8abad?auto=format&fit=crop&w=1200',
    price: 30,
  },
  {
    id: 'banner_city',
    name: 'أفق المدينة',
    url: 'https://images.unsplash.com/photo-1512455073275-ebd6c4f2c342?auto=format&fit=crop&w=1200',
    price: 50,
  },
  {
    id: 'banner_mountain',
    name: 'جبال',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c58?auto=format&fit=crop&w=1200',
    price: 50,
  },
  {
    id: 'banner_sunset',
    name: 'غروب جميل',
    url: 'https://images.unsplash.com/photo-1507408304458-af6a9e3df654?auto=format&fit=crop&w=1200',
    price: 80,
  },
  {
    id: 'banner_stars',
    name: 'سماء النجوم',
    url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1200',
    price: 100,
  },
  {
    id: 'banner_ocean',
    name: 'بحر هادئ',
    url: 'https://images.unsplash.com/photo-1505118380778-2d640d0a4210?auto=format&fit=crop&w=1200',
    price: 80,
  },
];

export const getRarityColor = (rarity: string): string => {
  switch (rarity) {
    case 'common': return 'text-gray-500';
    case 'rare': return 'text-blue-500';
    case 'epic': return 'text-purple-500';
    case 'legendary': return 'text-amber-500';
    default: return 'text-gray-500';
  }
};

export const getRarityBg = (rarity: string): string => {
  switch (rarity) {
    case 'common': return 'bg-gray-100 dark:bg-gray-800';
    case 'rare': return 'bg-blue-50 dark:bg-blue-900/20';
    case 'epic': return 'bg-purple-50 dark:bg-purple-900/20';
    case 'legendary': return 'bg-amber-50 dark:bg-amber-900/20';
    default: return 'bg-gray-100 dark:bg-gray-800';
  }
};

export const getRarityBorder = (rarity: string): string => {
  switch (rarity) {
    case 'common': return 'border-gray-300 dark:border-gray-600';
    case 'rare': return 'border-blue-400 dark:border-blue-600';
    case 'epic': return 'border-purple-400 dark:border-purple-600';
    case 'legendary': return 'border-amber-400 dark:border-amber-600';
    default: return 'border-gray-300 dark:border-gray-600';
  }
};