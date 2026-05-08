import { motion } from 'framer-motion';
import { Bell, Heart, MessageCircle, Gift } from 'lucide-react';

export const NotificationsView = () => {
  const notifications = [
    { id: 1, type: 'like', user: 'أحمد', text: 'أعجب بمنشورك', time: 'منذ 5 دقائق' },
    { id: 2, type: 'comment', user: 'سارة', text: 'علقت على منشورك', time: 'منذ 15 دقيقة' },
    { id: 3, type: 'gift', user: 'محمد', text: 'أرسل لك هدية', time: 'منذ ساعة' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart className="w-5 h-5 text-red-500" />;
      case 'comment': return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'gift': return <Gift className="w-5 h-5 text-amber-500" />;
      default: return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="p-4" dir="rtl">
      <h2 className="text-xl font-black text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <Bell className="w-6 h-6" />
        الإشعارات
      </h2>

      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-gray-800 p-4 rounded-xl flex items-center gap-3 shadow-sm"
            >
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                {getIcon(notif.type)}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">
                  <span className="font-bold">{notif.user}</span> {notif.text}
                </p>
                <p className="text-xs text-gray-500">{notif.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-400">
          <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>لا توجد إشعارات جديدة</p>
        </div>
      )}
    </div>
  );
};