import React, { useState, useEffect } from 'react';
import API from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { User, Mail, Calendar, ClipboardList, CheckSquare, Clock, LogOut } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfileStats = async () => {
      try {
        const { data } = await API.get('/tasks/stats');
        if (data.success) {
          setStats(data.stats);
        }
      } catch (error) {
        console.error('Error fetching profile summary stats:', error);
        showToast('Unable to compile profile statistics.', 'error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfileStats();
  }, []);

  // Formats date nicely (e.g. May 26, 2026)
  const formatJoinedDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner size="lg" />
          <span className="text-sm font-semibold text-slate-500 dark:text-dark-muted animate-pulse">
            Fetching user credentials...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* --- PROFILE HEADER --- */}
      <div className="border-b border-slate-200 dark:border-dark-border/40 pb-5">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-gray-100 tracking-tight">
          User Settings
        </h2>
        <p className="text-xs md:text-sm text-slate-500 dark:text-dark-muted mt-1">
          Review your credentials, productivity insights, and account status.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Avatar & Account Info (Span 1) */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm flex flex-col items-center text-center space-y-5 bg-transition h-fit md:sticky md:top-24">
          {/* Large Avatar Ring */}
          <div className="w-24 h-24 rounded-full bg-brand-505/10 border-2 border-brand-505/20 flex items-center justify-center font-black text-brand-600 dark:text-brand-400 text-3xl">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-gray-100 truncate max-w-[200px]">
              {user?.name || 'User'}
            </h3>
            <span className="inline-block mt-1 px-2.5 py-0.5 bg-brand-505/10 border border-brand-505/20 rounded-full text-[10px] font-bold text-brand-600 dark:text-blue-400 uppercase tracking-wider">
              Standard Account
            </span>
          </div>

          {/* Contact and Membership Details */}
          <div className="w-full text-left space-y-3 pt-4 border-t border-slate-100 dark:border-dark-border/40 text-xs text-slate-600 dark:text-gray-300">
            <div className="flex items-center gap-3">
              <Mail size={15} className="text-slate-400" />
              <span className="truncate">{user?.email || 'user@example.com'}</span>
            </div>
            
            {user?.createdAt && (
              <div className="flex items-center gap-3">
                <Calendar size={15} className="text-slate-400" />
                <span>Joined {formatJoinedDate(user.createdAt)}</span>
              </div>
            )}
          </div>

          {/* Action Log Out */}
          <button
            onClick={logout}
            className="w-full py-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 font-semibold text-xs rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Right Column: Productivity Insights (Span 2) */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Productivity Stats Grid */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm space-y-5 bg-transition">
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-gray-100 uppercase tracking-wide">
                Productivity Metrics
              </h4>
              <p className="text-xs text-slate-500 dark:text-dark-muted">
                Task completion summary totals gathered from your workspace activities
              </p>
            </div>

            {stats ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Created */}
                <div className="p-4 rounded-xl border border-slate-100 dark:border-dark-border/60 bg-slate-50/50 dark:bg-dark-bg/40 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-brand-505/10 text-brand-600 dark:text-blue-400 border border-brand-505/20 flex items-center justify-center flex-shrink-0">
                    <ClipboardList size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-dark-muted uppercase">Created</p>
                    <h5 className="text-lg font-black text-slate-800 dark:text-gray-100">{stats.total}</h5>
                  </div>
                </div>

                {/* Completed */}
                <div className="p-4 rounded-xl border border-slate-100 dark:border-dark-border/60 bg-slate-50/50 dark:bg-dark-bg/40 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <CheckSquare size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-dark-muted uppercase">Completed</p>
                    <h5 className="text-lg font-black text-slate-800 dark:text-gray-100">{stats.completed}</h5>
                  </div>
                </div>

                {/* Pending */}
                <div className="p-4 rounded-xl border border-slate-100 dark:border-dark-border/60 bg-slate-50/50 dark:bg-dark-bg/40 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-dark-muted uppercase">Pending</p>
                    <h5 className="text-lg font-black text-slate-800 dark:text-gray-100">{stats.pending}</h5>
                  </div>
                </div>

              </div>
            ) : null}

            {/* Glowing Efficiency Progress */}
            {stats ? (
              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-dark-border/40 bg-transition">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-gray-300">
                  <span>Productive Completion Rate</span>
                  <span>{stats.progress}%</span>
                </div>
                
                <div className="w-full h-3 bg-slate-100 dark:bg-dark-bg border border-slate-200 dark:border-dark-border rounded-full overflow-hidden">
                  <div
                    style={{ width: `${stats.progress}%` }}
                    className="h-full bg-gradient-to-r from-brand-600 to-blue-400 progress-bar-glow rounded-full transition-all duration-500 ease-out"
                  />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-dark-muted leading-relaxed">
                  {stats.progress >= 80
                    ? 'Excellent job! You are achieving an outstanding output rate.'
                    : stats.progress >= 50
                    ? 'Good progress. You are pacing steadily through your tasks.'
                    : stats.total > 0
                    ? 'You have several pending tasks waiting to be actioned. Time to focus!'
                    : 'Get started by creating some tasks and setting due dates.'}
                </p>
              </div>
            ) : null}
          </div>

          {/* Premium Info Panel */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm space-y-4 bg-transition text-xs text-slate-500 dark:text-dark-muted leading-relaxed">
            <h4 className="text-sm font-bold text-slate-800 dark:text-gray-100 uppercase tracking-wide">
              Security Notice
            </h4>
            <p>
              Your credentials are secured with state-of-the-art tokenized cryptographic validations. The REST API layers authenticate requests using JWT tokens passed in secured Authorization headers. Passwords stored in MongoDB are encrypted using strong salted bcrypt hashes.
            </p>
            <p>
              To safeguard your account metrics and active schedules, keep your authorization token keys secure and always sign out on shared devices.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;
