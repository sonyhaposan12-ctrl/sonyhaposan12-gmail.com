import React from 'react';
import { Notification } from '../types';

interface NotificationDropdownProps {
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  onClose: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ notifications, setNotifications, onClose }) => {
  const handleMarkAllAsRead = () => {
    const parentId = notifications.length > 0 ? notifications[0].parentId : null;
    if (!parentId) return;

    setNotifications(prev =>
      prev.map(n => (n.parentId === parentId ? { ...n, isRead: true } : n))
    );
  };
  
  const sortedNotifications = [...notifications].sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="origin-top-right absolute right-0 mt-2 w-80 rounded-md shadow-lg bg-white dark:bg-slate-800 ring-1 ring-black ring-opacity-5 focus:outline-none">
      <div className="py-1">
        <div className="flex justify-between items-center px-4 py-2 border-b dark:border-slate-700">
          <h4 className="text-sm font-semibold">Notifications</h4>
          <button
            onClick={handleMarkAllAsRead}
            className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Mark all as read
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {sortedNotifications.length > 0 ? (
            sortedNotifications.map(notification => (
              <div
                key={notification.id}
                className={`flex items-start px-4 py-3 border-b dark:border-slate-700 ${!notification.isRead ? 'bg-indigo-50 dark:bg-slate-700/50' : ''}`}
              >
                {!notification.isRead && (
                    <div className="flex-shrink-0 mt-1 mr-3">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    </div>
                )}
                <div className="w-full">
                  <p className="text-sm text-slate-800 dark:text-slate-200">{notification.message}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {new Date(notification.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">No notifications yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationDropdown;