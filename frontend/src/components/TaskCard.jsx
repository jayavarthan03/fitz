import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Edit, Trash2, CheckCircle, Circle, AlertCircle } from 'lucide-react';

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  // Formats date nicely (e.g. May 26, 2026)
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Determine if task is overdue
  const isOverdue = () => {
    if (task.completed || !task.dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  };

  const priorityStyles = {
    High: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20 dark:border-rose-500/30 glow-high',
    Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 dark:border-amber-500/30 glow-medium',
    Low: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 dark:border-emerald-500/30 glow-low',
  };

  const handleDelete = () => {
    setIsDeleting(true);
    // Add small delay for animation to complete
    setTimeout(() => {
      onDelete(task._id);
    }, 200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className={`p-5 rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card hover:shadow-xl dark:hover:shadow-2xl/10 transition-all duration-300 flex flex-col justify-between min-h-[180px] bg-transition ${
        task.completed ? 'opacity-70 dark:opacity-60' : ''
      }`}
    >
      <div>
        {/* Card Header (Priority & Date Overdue indicator) */}
        <div className="flex justify-between items-center gap-2 mb-3">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border tracking-wider uppercase bg-transition ${
              priorityStyles[task.priority] || priorityStyles.Medium
            }`}
          >
            {task.priority} Priority
          </span>

          {isOverdue() && (
            <span className="flex items-center gap-1 text-[10px] font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
              <AlertCircle size={10} />
              <span>Overdue</span>
            </span>
          )}
        </div>

        {/* Task Body */}
        <div className="flex gap-3">
          {/* Quick Complete Toggler */}
          <button
            onClick={() => onToggleComplete(task._id, !task.completed)}
            className="mt-0.5 flex-shrink-0 text-slate-400 hover:text-brand-550 dark:hover:text-blue-400 hover:scale-110 transition-all duration-200"
          >
            {task.completed ? (
              <CheckCircle className="text-brand-505" size={20} />
            ) : (
              <Circle size={20} />
            )}
          </button>

          {/* Title & Description */}
          <div className="flex-1 min-w-0">
            <h4
              className={`text-base font-semibold leading-snug truncate text-slate-800 dark:text-gray-100 ${
                task.completed
                  ? 'line-through text-slate-400 dark:text-dark-muted'
                  : ''
              }`}
            >
              {task.title}
            </h4>
            <p
              className={`mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-dark-muted line-clamp-3 ${
                task.completed ? 'line-through opacity-80' : ''
              }`}
            >
              {task.description || 'No description provided.'}
            </p>
          </div>
        </div>
      </div>

      {/* Card Footer (Due Date & Actions) */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-dark-border/40 flex justify-between items-center bg-transition">
        {/* Due Date Display */}
        <div
          className={`flex items-center gap-1.5 text-xs ${
            isOverdue()
              ? 'text-rose-500 font-semibold'
              : 'text-slate-400 dark:text-dark-muted'
          }`}
        >
          <Calendar size={13} />
          <span>Due: {formatDate(task.dueDate)}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            title="Edit Task"
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-gray-200 hover:bg-slate-100 dark:hover:bg-dark-bg/60 rounded-lg transition-colors duration-200"
          >
            <Edit size={14} />
          </button>
          
          <button
            onClick={handleDelete}
            title="Delete Task"
            disabled={isDeleting}
            className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors duration-200"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
