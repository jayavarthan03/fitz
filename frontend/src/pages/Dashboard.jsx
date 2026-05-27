import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import DashboardStats from '../components/DashboardStats.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { Plus, ArrowRight, ClipboardList, AlertCircle, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0,
    mediumPriority: 0,
    lowPriority: 0,
    progress: 0,
  });
  const [chartData, setChartData] = useState([]);
  const [urgentTasks, setUrgentTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  const fetchDashboardData = async (silent = false) => {
    if (!silent) setIsLoading(true);
    else setIsRefreshing(true);
    
    try {
      // Fetch statistics and chart data
      const statsRes = await API.get('/tasks/stats');
      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
        setChartData(statsRes.data.chartData);
      }

      // Fetch upcoming urgent tasks (incomplete sorted by due date soonest)
      const tasksRes = await API.get('/tasks?status=Incomplete&sort=dueDateAsc');
      if (tasksRes.data.success) {
        // Grab top 3 soonest tasks
        setUrgentTasks(tasksRes.data.tasks.slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching dashboard statistics:', error);
      showToast('Could not load dashboard statistics.', 'error');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateTask = async (taskData) => {
    setFormLoading(true);
    try {
      const { data } = await API.post('/tasks', taskData);
      if (data.success) {
        showToast('Task added successfully!', 'success');
        setIsModalOpen(false);
        // Refresh dashboard data
        fetchDashboardData(true);
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create task';
      showToast(message, 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleToggleComplete = async (taskId, completedStatus) => {
    try {
      const { data } = await API.put(`/tasks/${taskId}`, { completed: completedStatus });
      if (data.success) {
        showToast(
          completedStatus ? 'Task completed! Nice job.' : 'Task marked as pending.',
          completedStatus ? 'success' : 'info'
        );
        fetchDashboardData(true);
      }
    } catch (error) {
      showToast('Failed to update task status.', 'error');
    }
  };

  const handleEditTaskRedirect = (task) => {
    navigate('/tasks', { state: { editTask: task } });
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const { data } = await API.delete(`/tasks/${taskId}`);
      if (data.success) {
        showToast('Task deleted successfully.', 'success');
        fetchDashboardData(true);
      }
    } catch (error) {
      showToast('Failed to delete task.', 'error');
    }
  };

  // Get current hour for standard greeting
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good Morning';
    if (hr < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner size="lg" />
          <span className="text-sm font-semibold text-slate-500 dark:text-dark-muted animate-pulse">
            Assembling statistics...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* --- DASHBOARD HEADER --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-dark-border/40 pb-5">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-gray-100 tracking-tight">
            {getGreeting()}, {user?.name || 'Developer'}!
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-dark-muted mt-1">
            Here's a breakdown of your current workspace and tasks.
          </p>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={() => fetchDashboardData(true)}
            disabled={isRefreshing}
            title="Refresh statistics"
            className="p-3 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border/60 hover:bg-slate-50 dark:hover:bg-dark-bg/60 rounded-xl transition-all duration-200 text-slate-500 dark:text-gray-300"
          >
            <RefreshCw size={16} className={`${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 bg-brand-505 hover:bg-brand-600 text-white font-semibold text-sm rounded-xl transition-colors shadow-lg shadow-brand-505/15 flex items-center gap-2"
          >
            <Plus size={16} />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* --- STATS CHARTS & GRAPHS COMPONENT --- */}
      <DashboardStats stats={stats} chartData={chartData} />

      {/* --- URGENT / UPCOMING ACTIVE TASKS --- */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-gray-100 uppercase tracking-wide">
              Urgent Priorities
            </h4>
            <p className="text-xs text-slate-500 dark:text-dark-muted">
              Top upcoming tasks that require immediate completion
            </p>
          </div>
          
          <button
            onClick={() => navigate('/tasks')}
            className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
          >
            <span>Manage All Tasks</span>
            <ArrowRight size={12} />
          </button>
        </div>

        {urgentTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {urgentTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEditTaskRedirect}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl border border-dashed border-slate-200 dark:border-dark-border/60 bg-white dark:bg-dark-card/30 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border flex items-center justify-center text-slate-400 dark:text-dark-muted">
              <ClipboardList size={20} />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-700 dark:text-gray-200 uppercase tracking-wide">
                No urgent tasks found
              </p>
              <p className="text-[11px] text-slate-500 dark:text-dark-muted max-w-xs">
                You have no pending tasks! Great job maintaining an empty workspace.
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-1 px-3 py-1.5 bg-slate-100 dark:bg-dark-bg/60 border border-slate-200 dark:border-dark-border hover:bg-slate-200 text-xs font-bold rounded-lg text-brand-600 dark:text-brand-400"
            >
              Add a Task Now
            </button>
          </div>
        )}
      </div>

      {/* --- QUICK CREATE MODAL --- */}
      <TaskForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTask}
        isLoading={formLoading}
      />

    </div>
  );
};

export default Dashboard;
