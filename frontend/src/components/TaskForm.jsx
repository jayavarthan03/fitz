import React, { useState, useEffect } from 'react';
import { X, Calendar, AlertCircle } from 'lucide-react';

const TaskForm = ({ isOpen, onClose, onSubmit, task = null, isLoading = false }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  // Update form fields when task editing loads
  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setPriority(task.priority || 'Medium');
      // Format date to YYYY-MM-DD
      if (task.dueDate) {
        const d = new Date(task.dueDate);
        const formattedDate = d.toISOString().split('T')[0];
        setDueDate(formattedDate);
      } else {
        setDueDate('');
      }
    } else {
      // Clear form for new creation
      setTitle('');
      setDescription('');
      setPriority('Medium');
      setDueDate(new Date(Date.now() + 86400000).toISOString().split('T')[0]); // Default: Tomorrow
    }
    setError('');
  }, [task, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }

    if (!dueDate) {
      setError('Please specify a due date.');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl shadow-2xl overflow-hidden animate-slide-up bg-transition">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200 dark:border-dark-border/40">
          <h3 className="text-lg font-bold text-slate-800 dark:text-gray-100">
            {task ? 'Edit Task Details' : 'Create New Task'}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Validation Alert */}
          {error && (
            <div className="flex items-center gap-2 p-3 text-sm text-rose-600 bg-rose-500/10 border border-rose-500/20 rounded-lg">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-dark-muted">
              Task Title *
            </label>
            <input
              type="text"
              placeholder="e.g. Complete Database Migration"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-bg/60 border border-slate-200 dark:border-dark-border/60 text-slate-800 dark:text-gray-100 rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all text-sm bg-transition"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-dark-muted">
              Description / Notes
            </label>
            <textarea
              placeholder="e.g. Outline steps to execute, back up tables, test routes..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-bg/60 border border-slate-200 dark:border-dark-border/60 text-slate-800 dark:text-gray-100 rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all text-sm bg-transition resize-none"
            />
          </div>

          {/* Two Column Layout (Priority + Due Date) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Priority Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-dark-muted">
                Task Priority
              </label>
              <div className="flex gap-2">
                {['Low', 'Medium', 'High'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setPriority(level)}
                    disabled={isLoading}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all border ${
                      priority === level
                        ? level === 'High'
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 font-bold'
                          : level === 'Medium'
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400 font-bold'
                          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold'
                        : 'bg-slate-50 dark:bg-dark-bg/20 border-slate-200 dark:border-dark-border/40 text-slate-500 dark:text-dark-muted hover:bg-slate-100 dark:hover:bg-dark-bg/40'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Due Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-dark-muted">
                Due Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-dark-bg/60 border border-slate-200 dark:border-dark-border/60 text-slate-800 dark:text-gray-100 rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all text-sm bg-transition"
                />
                <Calendar
                  className="absolute left-3.5 top-2.5 text-slate-400"
                  size={16}
                />
              </div>
            </div>

          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-3 border-t border-slate-200 dark:border-dark-border/30 justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-dark-bg/40 border border-slate-200 dark:border-dark-border/50 text-slate-600 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-dark-bg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-brand-505 text-white hover:bg-brand-600 transition-colors shadow-lg shadow-brand-505/10 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{task ? 'Update Task' : 'Add Task'}</span>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default TaskForm;
