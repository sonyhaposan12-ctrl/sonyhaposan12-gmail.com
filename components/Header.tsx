import React, { useState } from 'react';
import { Parent, Notification } from '../types';
import NotificationDropdown from './NotificationDropdown';

interface HeaderProps {
  title: string;
  viewMode: 'admin' | 'parent';
  onParentViewClick: () => void;
  currentParent: Parent | null;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

const Header: React.FC<HeaderProps> = ({ title, viewMode, onParentViewClick, currentParent, notifications, setNotifications }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const parentNotifications = currentParent ? notifications.filter(n => n.parentId === currentParent.id) : [];
  const unreadCount = parentNotifications.filter(n => !n.isRead).length;

  return (
    <header className="bg-white dark:bg-slate-800 shadow-md p-4 z-10 flex justify-between items-center">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">{title}</h1>
      <div className="flex items-center space-x-4">
        {viewMode === 'admin' && (
          <button
            onClick={onParentViewClick}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path></svg>
            Parent Portal
          </button>
        )}
        {viewMode === 'parent' && currentParent && (
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(prev => !prev)}
              className="relative p-2 text-slate-500 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
            >
              <span className="sr-only">View notifications</span>
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">{unreadCount}</span>
              )}
            </button>
            {isDropdownOpen && (
              <NotificationDropdown
                notifications={parentNotifications}
                setNotifications={setNotifications}
                onClose={() => setIsDropdownOpen(false)}
              />
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;