import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import {
  LayoutDashboard,
  CheckSquare,
  User,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  CheckCircle,
} from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Tasks', href: '/tasks', icon: CheckSquare },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-dark-bg text-slate-800 dark:text-gray-100 bg-transition">
      
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card bg-transition sticky top-0 h-screen">
        {/* Brand Logo */}
        <div className="h-16 flex items-center gap-2.5 px-6 border-b border-slate-200 dark:border-dark-border/40">
          <div className="w-8 h-8 rounded-lg bg-brand-505 flex items-center justify-center text-white shadow-md shadow-brand-505/20">
            <CheckCircle size={18} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-brand-505 to-blue-400 bg-clip-text text-transparent">
            Taskify
          </span>
        </div>

        {/* User Card */}
        <div className="px-4 py-5 border-b border-slate-200 dark:border-dark-border/30">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-100 dark:bg-dark-bg/50 border border-slate-200/50 dark:border-dark-border/20">
            <div className="w-10 h-10 rounded-full bg-brand-505/10 border border-brand-505/20 flex items-center justify-center font-semibold text-brand-600 dark:text-brand-400">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-slate-800 dark:text-gray-100">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-slate-500 dark:text-dark-muted truncate">
                {user?.email || 'user@example.com'}
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;

            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-505/10 text-brand-600 dark:text-blue-400 border-l-4 border-brand-505 pl-2'
                      : 'text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-dark-bg hover:text-slate-800 dark:hover:text-white'
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer Controls */}
        <div className="p-4 border-t border-slate-200 dark:border-dark-border/40 space-y-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-dark-bg transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-brand-505 animate-pulse" />
          </button>

          {/* Logout Button */}
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors duration-200"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* --- MAIN PAGE CONTENT & MOBILE HEADER --- */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* --- MOBILE NAVBAR --- */}
        <header className="flex md:hidden items-center justify-between h-16 px-4 bg-white dark:bg-dark-card border-b border-slate-200 dark:border-dark-border sticky top-0 z-40 bg-transition shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-505 flex items-center justify-center text-white">
              <CheckCircle size={16} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-base tracking-tight bg-gradient-to-r from-brand-505 to-blue-400 bg-clip-text text-transparent">
              Taskify
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-dark-bg rounded-lg transition-colors"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-dark-bg rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </header>

        {/* --- MOBILE NAV SLIDE-OVER DRAWER --- */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden bg-slate-900/50 dark:bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-64 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-dark-border flex flex-col h-full animate-slide-up">
              {/* Drawer Header */}
              <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-dark-border/40">
                <span className="font-bold text-lg text-slate-800 dark:text-white">Menu</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-dark-bg rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer User Card */}
              <div className="px-4 py-4 border-b border-slate-200 dark:border-dark-border/30">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-brand-505/10 flex items-center justify-center font-semibold text-brand-600 dark:text-brand-400 text-sm">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate text-slate-800 dark:text-gray-100">{user?.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-dark-muted truncate">{user?.email}</p>
                  </div>
                </div>
              </div>

              {/* Drawer Links */}
              <nav className="flex-1 px-2 py-4 space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={handleLinkClick}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                        location.pathname === item.href
                          ? 'bg-brand-505/10 text-brand-600 dark:text-blue-400 border-l-4 border-brand-505 pl-2'
                          : 'text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-dark-bg'
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-slate-200 dark:border-dark-border/40">
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- MAIN PAGE LAYOUT BODY --- */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
