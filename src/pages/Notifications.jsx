import React, { useState } from 'react';
import { Bell, Check, Trash2, X } from 'lucide-react';

// --- MOCK DATA ---
// We are inlining this data to avoid any import errors
const mockNotifications = [
  { 
    id: 1, 
    title: 'Platform Maintenance', 
    message: 'We will be undergoing scheduled maintenance this Sunday at 2:00 AM. Live trading will be temporarily disabled.', 
    timestamp: '2 hours ago', 
    read: false 
  },
  { 
    id: 2, 
    title: 'New Feature: Market Page', 
    message: 'The new Market page with live candlestick charts is now available for all users. Check it out!', 
    timestamp: '1 day ago', 
    read: false 
  },
  { 
    id: 3, 
    title: 'Welcome to FinLox!', 
    message: 'Welcome to the platform. We recommend visiting the Broker Settings page to connect your account.', 
    timestamp: '3 days ago', 
    read: true 
  },
];
// --- END MOCK DATA ---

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
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-Black">Notifications</h1>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm text-white hover:bg-indigo-700"
          >
            <Check size={16} className="mr-1.5" />
            Mark all as read
          </button>
        )}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto">
        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <Bell size={48} />
            <p className="mt-4 text-lg">No new notifications</p>
          </div>
        )}

        {notifications.map((notification) => (
          <div 
            key={notification.id}
            className={`relative rounded-lg border bg-gray-800 p-5 pr-10 shadow-lg ${
              notification.read ? 'border-gray-700 opacity-70' : 'border-indigo-500'
            }`}
          >
            {!notification.read && (
              <span className="absolute left-2 top-2 h-3 w-3 rounded-full bg-indigo-500"></span>
            )}
            
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">{notification.title}</h2>
              <span className="text-xs text-gray-400">{notification.timestamp}</span>
            </div>
            <p className="mt-2 text-gray-300">
              {notification.message}
            </p>

            <div className="absolute right-3 top-3 flex flex-col space-y-1">
              {!notification.read && (
                <button
                  onClick={() => handleMarkAsRead(notification.id)}
                  title="Mark as read"
                  className="rounded-full p-1 text-gray-400 hover:bg-gray-700 hover:text-white"
                >
                  <Check size={16} />
                </button>
              )}
              <button
                onClick={() => handleDelete(notification.id)}
                title="Delete notification"
                className="rounded-full p-1 text-gray-400 hover:bg-gray-700 hover:text-red-500"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notifications;