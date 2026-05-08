import { StoreItem } from '../types';

export const storeItems: StoreItem[] = [
  // Templates
  {
    id: 'template-fire',
    name: 'Fire Template',
    nameAr: 'قالب النار',
    type: 'template',
    price: 100,
    preview: '🔥',
    glowColor: '#ff4500',
    borderStyle: '2px solid #ff4500',
    animationName: 'fireGlow',
    description: 'تأثير ناري متوهج للمنشورات'
  },
  {
    id: 'template-ocean',
    name: 'Ocean Template',
    nameAr: 'قالب المحيط',
    type: 'template',
    price: 100,
    preview: '🌊',
    glowColor: '#00bfff',
    borderStyle: '2px solid #00bfff',
    animationName: 'oceanGlow',
    description: 'تأثير مائي هادئ'
  },
  {
    id: 'template-gold',
    name: 'Gold Template',
    nameAr: 'قالب الذهب',
    type: 'template',
    price: 200,
    preview: '👑',
    glowColor: '#ffd700',
    borderStyle: '2px solid #ffd700',
    animationName: 'goldGlow',
    description: 'تأثير ذهبي فاخر'
  },
  {
    id: 'template-emerald',
    name: 'Emerald Template',
    nameAr: 'قالب الزمرد',
    type: 'template',
    price: 150,
    preview: '💚',
    glowColor: '#50c878',
    borderStyle: '2px solid #50c878',
    animationName: 'emeraldGlow',
    description: 'تأثير زمردي سعودي'
  },
  {
    id: 'template-purple',
    name: 'Purple Template',
    nameAr: 'قالب البنفسج',
    type: 'template',
    price: 120,
    preview: '💜',
    glowColor: '#9b59b6',
    borderStyle: '2px solid #9b59b6',
    animationName: 'purpleGlow',
    description: 'تأثير بنفسجي أنيق'
  },
  {
    id: 'template-rainbow',
    name: 'Rainbow Template',
    nameAr: 'قالب قوس قزح',
    type: 'template',
    price: 300,
    preview: '🌈',
    glowColor: 'linear-gradient(90deg, red, orange, yellow, green, blue, purple)',
    borderStyle: '2px solid transparent',
    animationName: 'rainbowGlow',
    description: 'تأثير قوس قزح المتعدد الألوان'
  },
  // Avatar Frames
  {
    id: 'frame-golden-crown',
    name: 'Golden Crown',
    nameAr: 'إطار التاج الذهبي',
    type: 'avatar_frame',
    price: 250,
    preview: '👑',
    glowColor: '#ffd700',
    borderStyle: '3px solid #ffd700',
    animationName: 'crownSpin',
    description: 'إطار ذهبي دوار فاخر'
  },
  {
    id: 'frame-fire-ring',
    name: 'Fire Ring',
    nameAr: 'إطار حلقة النار',
    type: 'avatar_frame',
    price: 150,
    preview: '🔥',
    glowColor: '#ff4500',
    borderStyle: '3px solid #ff4500',
    animationName: 'fireSpin',
    description: 'إطار ناري متوهج'
  },
  {
    id: 'frame-emerald-ring',
    name: 'Emerald Ring',
    nameAr: 'إطار الزمرد',
    type: 'avatar_frame',
    price: 150,
    preview: '💚',
    glowColor: '#50c878',
    borderStyle: '3px solid #50c878',
    animationName: 'emeraldSpin',
    description: 'إطار زمردي سعودي'
  },
  {
    id: 'frame-diamond',
    name: 'Diamond Frame',
    nameAr: 'إطار الماسة',
    type: 'avatar_frame',
    price: 400,
    preview: '💎',
    glowColor: '#b9f2ff',
    borderStyle: '3px solid #b9f2ff',
    animationName: 'diamondSpin',
    description: 'إطار ماسي لامع'
  },
  {
    id: 'frame-neon',
    name: 'Neon Frame',
    nameAr: 'إطار النيون',
    type: 'avatar_frame',
    price: 200,
    preview: '⚡',
    glowColor: '#00ff00',
    borderStyle: '3px solid #00ff00',
    animationName: 'neonSpin',
    description: 'إطار نيون متوهج'
  },
  {
    id: 'frame-saudi-flag',
    name: 'Saudi Flag',
    nameAr: 'إطار العلم السعودي',
    type: 'avatar_frame',
    price: 100,
    preview: '🇸🇦',
    glowColor: '#006c35',
    borderStyle: '3px solid #006c35',
    animationName: 'saudiSpin',
    description: 'إطار باللون السعودي'
  }
];

export const getAnimationCSS = (): string => `
  @keyframes fireGlow {
    0%, 100% { box-shadow: 0 0 10px #ff4500, 0 0 20px #ff4500; }
    50% { box-shadow: 0 0 20px #ff4500, 0 0 40px #ff4500; }
  }
  @keyframes oceanGlow {
    0%, 100% { box-shadow: 0 0 10px #00bfff, 0 0 20px #00bfff; }
    50% { box-shadow: 0 0 20px #00bfff, 0 0 40px #00bfff; }
  }
  @keyframes goldGlow {
    0%, 100% { box-shadow: 0 0 10px #ffd700, 0 0 20px #ffd700; }
    50% { box-shadow: 0 0 20px #ffd700, 0 0 40px #ffd700; }
  }
  @keyframes emeraldGlow {
    0%, 100% { box-shadow: 0 0 10px #50c878, 0 0 20px #50c878; }
    50% { box-shadow: 0 0 20px #50c878, 0 0 40px #50c878; }
  }
  @keyframes purpleGlow {
    0%, 100% { box-shadow: 0 0 10px #9b59b6, 0 0 20px #9b59b6; }
    50% { box-shadow: 0 0 20px #9b59b6, 0 0 40px #9b59b6; }
  }
  @keyframes rainbowGlow {
    0% { box-shadow: 0 0 10px red, 0 0 20px red; }
    16% { box-shadow: 0 0 10px orange, 0 0 20px orange; }
    33% { box-shadow: 0 0 10px yellow, 0 0 20px yellow; }
    50% { box-shadow: 0 0 10px green, 0 0 20px green; }
    66% { box-shadow: 0 0 10px blue, 0 0 20px blue; }
    83% { box-shadow: 0 0 10px purple, 0 0 20px purple; }
    100% { box-shadow: 0 0 10px red, 0 0 20px red; }
  }
  @keyframes crownSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes fireSpin {
    from { transform: rotate(0deg); box-shadow: 0 0 15px #ff4500; }
    to { transform: rotate(360deg); box-shadow: 0 0 25px #ff4500; }
  }
  @keyframes emeraldSpin {
    from { transform: rotate(0deg); box-shadow: 0 0 15px #50c878; }
    to { transform: rotate(360deg); box-shadow: 0 0 25px #50c878; }
  }
  @keyframes diamondSpin {
    from { transform: rotate(0deg); box-shadow: 0 0 15px #b9f2ff; }
    to { transform: rotate(360deg); box-shadow: 0 0 30px #b9f2ff; }
  }
  @keyframes neonSpin {
    from { transform: rotate(0deg); box-shadow: 0 0 15px #00ff00; }
    to { transform: rotate(360deg); box-shadow: 0 0 30px #00ff00; }
  }
  @keyframes saudiSpin {
    from { transform: rotate(0deg); box-shadow: 0 0 15px #006c35; }
    to { transform: rotate(360deg); box-shadow: 0 0 25px #006c35; }
  }
  
  .will-change-transform {
    will-change: transform;
  }
  
  .safe-area-bottom {
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
`;