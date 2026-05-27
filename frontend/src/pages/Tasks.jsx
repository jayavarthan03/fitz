import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import { SkeletonGrid } from '../components/LoadingSpinner.jsx';
import { Search, Plus, Filter, ArrowUpDown, RefreshCw, X, FolderMinus } from 'lucide-react';

const Tasks = () => {
  const { showToast } = useToast();
  const location = useLocation();

  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter and Search States
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // Options: newest, oldest, dueDateAsc, dueDateDesc

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Fetch tasks from API
  const fetchTasks = async (silent = false) => {
    if (!silent) setIsLoading(true);
    else setIsRefreshing(true);

    try {
      // Map sort string to API sorting flags
      let sortQuery = 'newest';
      if (sortBy === 'dueDateAsc') sortQuery = 'dueDateAsc';
      if (sortBy === 'dueDateDesc') sortQuery = 'dueDateDesc';
      if (sortBy === 'oldest') sortQuery = 'oldest';

      const url = `/tasks?search=${encodeURIComponent(search)}&priority=${priorityFilter}&status=${statusFilter}&sort=${sortQuery}`;
      
      const { data } = await API.get(url);
      if (data.success) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      showToast('Unable to fetch tasks list.', 'error');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  // Trigger fetch when search or filters change
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTasks();
    }, 300); // 300ms debounce for search input keystrokes!

    return () => clearTimeout(delayDebounceFn);
  }, [search, priorityFilter, statusFilter, sortBy]);

  // Handle auto-edit trigger passed from router state (e.g. from Dashboard)
  useEffect(() => {
    if (location.state?.editTask) {
      setEditingTask(location.state.editTask);
      setIsModalOpen(true);
      // Clear location state after picking it up to prevent repeated opens on page refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Toggle complete/incomplete status
  const handleToggleComplete = async (taskId, completedStatus) => {
    try {
      const { data } = await API.put(`/tasks/${taskId}`, { completed: completedStatus });
      if (data.success) {
        showToast(
          completedStatus ? 'Task completed successfully!' : 'Task marked as pending.',
          completedStatus ? 'success' : 'info'
        );
        fetchTasks(true);
      }
    } catch (error) {
      showToast('Failed to update task status.', 'error');
    }
  };

  // Open modal in edit mode
  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Triggered when TaskForm modal submits
  const handleFormSubmit = async (taskData) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        // UPDATE Existing
        const { data } = await API.put(`/tasks/${editingTask._id}`, taskData);
        if (data.success) {
          showToast('Task updated successfully.', 'success');
          setIsModalOpen(false);
          setEditingTask(null);
          fetchTasks(true);
        }
      } else {
        // CREATE New
        const { data } = await API.post('/tasks', taskData);
        if (data.success) {
          showToast('New task added successfully.', 'success');
          setIsModalOpen(false);
          fetchTasks(true);
        }
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Action failed';
      showToast(message, 'error');
    } finally {
      setFormLoading(false);
    }
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    try {
      const { data } = await API.delete(`/tasks/${taskId}`);
      if (data.success) {
        showToast('Task successfully deleted.', 'success');
        fetchTasks(true);
      }
    } catch (error) {
      showToast('Failed to delete task.', 'error');
    }
  };

  // Clear all active filters and search queries
  const handleClearFilters = () => {
    setSearch('');
    setPriorityFilter('All');
    setStatusFilter('All');
    setSortBy('newest');
  };

  return (
    <div className="space-y-6">
      
      {/* --- TASKS HEADER --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-dark-border/40 pb-5">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-gray-100 tracking-tight">
            Task Workspace
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-dark-muted mt-1">
            Organize, search, filter, and track all your priorities.
          </p>
        </div>

        <div className="flex gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => fetchTasks(true)}
            disabled={isRefreshing}
            title="Reload tasks list"
            className="p-3 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border/60 hover:bg-slate-50 dark:hover:bg-dark-bg/60 rounded-xl transition-all duration-200 text-slate-500 dark:text-gray-300"
          >
            <RefreshCw size={16} className={`${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={() => {
              setEditingTask(null);
              setIsModalOpen(true);
            }}
            className="flex-1 sm:flex-initial px-4 py-2.5 bg-brand-505 hover:bg-brand-600 text-white font-semibold text-sm rounded-xl transition-colors shadow-lg shadow-brand-505/15 flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            <span>Add New Task</span>
          </button>
        </div>
      </div>

      {/* --- SEARCH & FILTERS CONTROLS --- */}
      <div className="p-4 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm space-y-4 bg-transition">
        
        {/* Row 1: Search and Sorting */}
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by title or details..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-dark-bg/60 border border-slate-200 dark:border-dark-border/60 text-slate-800 dark:text-gray-100 rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all text-sm bg-transition placeholder:text-slate-400 dark:placeholder:text-dark-muted"
            />
            <Search size={16} className="absolute left-3.5 top-3.5 text-slate-400 dark:text-dark-muted" />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="relative w-full md:w-56">
            <div className="absolute left-3.5 top-3.5 text-slate-400 dark:text-dark-muted flex items-center pointer-events-none">
              <ArrowUpDown size={15} />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-dark-bg/60 border border-slate-200 dark:border-dark-border/60 text-slate-800 dark:text-gray-100 rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all text-sm bg-transition appearance-none cursor-pointer"
            >
              <option value="newest">Created: Newest First</option>
              <option value="oldest">Created: Oldest First</option>
              <option value="dueDateAsc">Due Date: Soonest First</option>
              <option value="dueDateDesc">Due Date: Furthest First</option>
            </select>
          </div>
        </div>

        {/* Row 2: Filtering Chips (Priority and Completion Splits) */}
        <div className="flex flex-wrap gap-5 items-center pt-2 border-t border-slate-100 dark:border-dark-border/40 bg-transition justify-between">
          <div className="flex flex-wrap gap-4 items-center">
            
            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400 dark:text-dark-muted uppercase tracking-wider">
                Status:
              </span>
              <div className="flex bg-slate-100 dark:bg-dark-bg border border-slate-200 dark:border-dark-border rounded-lg p-0.5">
                {['All', 'Pending', 'Completed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status === 'Pending' ? 'Incomplete' : status)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                      (statusFilter === 'All' && status === 'All') ||
                      (statusFilter === 'Incomplete' && status === 'Pending') ||
                      (statusFilter === 'Completed' && status === 'Completed')
                        ? 'bg-white dark:bg-dark-card text-brand-600 dark:text-blue-400 shadow-sm border border-slate-200/50 dark:border-dark-border/30 font-bold'
                        : 'text-slate-500 dark:text-dark-muted hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400 dark:text-dark-muted uppercase tracking-wider">
                Priority:
              </span>
              <div className="flex bg-slate-100 dark:bg-dark-bg border border-slate-200 dark:border-dark-border rounded-lg p-0.5">
                {['All', 'High', 'Medium', 'Low'].map((prio) => (
                  <button
                    key={prio}
                    onClick={() => setPriorityFilter(prio)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                      priorityFilter === prio
                        ? 'bg-white dark:bg-dark-card text-brand-600 dark:text-blue-400 shadow-sm border border-slate-200/50 dark:border-dark-border/30 font-bold'
                        : 'text-slate-500 dark:text-dark-muted hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {prio}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Reset Filters Shortcut */}
          {(search || priorityFilter !== 'All' || statusFilter !== 'All' || sortBy !== 'newest') && (
            <button
              onClick={handleClearFilters}
              className="text-xs font-semibold text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 hover:underline flex items-center gap-1"
            >
              <X size={12} />
              <span>Reset Filters</span>
            </button>
          )}

        </div>

      </div>

      {/* --- TASKS DISPLAY GRID --- */}
      {isLoading ? (
        <SkeletonGrid count={6} />
      ) : tasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      ) : (
        /* Empty/Zero Tasks State */
        <div className="p-12 rounded-2xl border-2 border-dashed border-slate-200 dark:border-dark-border/80 bg-white dark:bg-dark-card/10 flex flex-col items-center justify-center text-center gap-4 bg-transition max-w-lg mx-auto mt-6">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-dark-bg/60 border border-slate-200 dark:border-dark-border/80 flex items-center justify-center text-slate-400 dark:text-dark-muted">
            <FolderMinus size={30} />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-800 dark:text-gray-100 uppercase tracking-wider">
              No matching tasks found
            </h4>
            <p className="text-xs text-slate-500 dark:text-dark-muted max-w-sm">
              We couldn't locate any tasks with your current query. Try adjusting your search query, sorting parameters, or filter buttons.
            </p>
          </div>
          <div className="flex gap-2">
            {(search || priorityFilter !== 'All' || statusFilter !== 'All') && (
              <button
                onClick={handleClearFilters}
                className="px-4 py-2 border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card hover:bg-slate-50 dark:hover:bg-dark-bg text-xs font-semibold rounded-xl text-slate-700 dark:text-gray-300"
              >
                Clear Filters
              </button>
            )}
            <button
              onClick={() => {
                setEditingTask(null);
                setIsModalOpen(true);
              }}
              className="px-4 py-2 bg-brand-505 hover:bg-brand-600 text-white font-semibold text-xs rounded-xl transition-colors shadow-md shadow-brand-505/10"
            >
              Add Your First Task
            </button>
          </div>
        </div>
      )}

      {/* --- ADD/EDIT MODAL OVERLAY --- */}
      <TaskForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleFormSubmit}
        task={editingTask}
        isLoading={formLoading}
      />

    </div>
  );
};

export default Tasks;
