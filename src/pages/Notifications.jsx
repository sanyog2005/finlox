import React, { useState } from 'react';
import { 
  Bell, 
  Check, 
  Trash2, 
  X, 
  Info, 
  AlertTriangle, 
  CheckCircle2, 
  Clock,
  CheckCheck
} from 'lucide-react';

// --- MOCK DATA ---
const mockNotifications = [
  { 
    id: 1, 
    type: 'alert',
    title: 'Platform Maintenance', 
    message: 'We will be undergoing scheduled maintenance this Sunday at 2:00 AM. Live trading will be temporarily disabled.', 
    timestamp: '2 hours ago', 
    read: false 
  },
  { 
    id: 2, 
    type: 'info',
    title: 'New Feature: Market Page', 
    message: 'The new Market page with live candlestick charts is now available for all users. Check it out!', 
    timestamp: '1 day ago', 
    read: false 
  },
  { 
    id: 3, 
    type: 'success',
    title: 'Welcome to FinLox!', 
    message: 'Welcome to the platform. We recommend visiting the Broker Settings page to connect your account.', 
    timestamp: '3 days ago', 
    read: true 
  },
  { 
    id: 4, 
    type: 'info',
    title: 'Weekly Digest', 
    message: 'Your weekly trading summary is ready to view. You made 15 trades this week with a 60% win rate.', 
    timestamp: '5 days ago', 
    read: true 
  },
];

// --- Helper Component for Icon ---
const NotificationIcon = ({ type }) => {
  switch (type) {
    case 'alert':
      return <div className="p-2 bg-orange-500/10 rounded-lg"><AlertTriangle className="w-5 h-5 text-orange-500" /></div>;
    case 'success':
      return <div className="p-2 bg-green-500/10 rounded-lg"><CheckCircle2 className="w-5 h-5 text-green-500" /></div>;
    default:
      return <div className="p-2 bg-cyan-500/10 rounded-lg"><Info className="w-5 h-5 text-cyan-500" /></div>;
  }
};

function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto h-full flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              Notifications
              {unreadCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-600 text-xs text-white font-bold shadow-lg shadow-cyan-900/20">
                  {unreadCount} New
                </span>
              )}
            </h1>
            <p className="text-gray-400 mt-1">Stay updated with platform alerts and trading activity.</p>
          </div>
          
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-lg transition-colors border border-gray-700"
            >
              <CheckCheck size={16} />
              Mark all as read
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="flex-1 space-y-4">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500 border-2 border-dashed border-gray-800 rounded-2xl bg-gray-800/30">
              <div className="p-4 bg-gray-800 rounded-full mb-4 shadow-lg">
                <Bell size={32} className="text-gray-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-300">All caught up!</h3>
              <p className="text-sm">No new notifications at the moment.</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div 
                key={notification.id}
                className={`group relative flex gap-4 p-5 rounded-xl border transition-all duration-200 ${
                  notification.read 
                    ? 'bg-gray-800/40 border-gray-800 opacity-75 hover:opacity-100' 
                    : 'bg-gray-800 border-gray-700 shadow-lg shadow-cyan-900/5 border-l-4 border-l-cyan-500'
                }`}
              >
                {/* Icon Column */}
                <div className="flex-shrink-0 pt-1">
                  <NotificationIcon type={notification.type} />
                </div>

                {/* Content Column */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h2 className={`text-base font-semibold truncate ${notification.read ? 'text-gray-300' : 'text-white'}`}>
                      {notification.title}
                    </h2>
                    <div className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap flex-shrink-0">
                      <Clock size={12} />
                      {notification.timestamp}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {notification.message}
                  </p>
                </div>

                {/* Actions Column (Visible on Hover/Focus) */}
                <div className="flex flex-col gap-2 ml-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  {!notification.read && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      title="Mark as read"
                      className="p-1.5 text-gray-400 hover:text-cyan-400 hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <Check size={18} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notification.id)}
                    title="Delete"
                    className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Notifications;