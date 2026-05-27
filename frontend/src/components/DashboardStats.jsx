import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ClipboardList, CheckCircle2, Clock, BarChart3, AlertCircle } from 'lucide-react';

const DashboardStats = ({ stats, chartData = [] }) => {
  // Check if chartData has values
  const hasData = chartData.some(item => item.value > 0);

  // Set colors for priority levels in the Donut Chart
  // High: Rose Red, Medium: Amber, Low: Emerald
  const COLORS = {
    High: '#f43f5e',
    Medium: '#f59e0b',
    Low: '#10b981',
  };

  const formattedChartData = chartData.map(item => ({
    name: `${item.name} Priority`,
    value: item.value,
    color: COLORS[item.name] || '#3b82f6',
  }));

  const cardData = [
    {
      title: 'Total Tasks',
      value: stats.total,
      icon: ClipboardList,
      color: 'text-brand-600 dark:text-blue-400 bg-brand-505/10 border-brand-505/20',
    },
    {
      title: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* --- STAT CARDS GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {cardData.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm flex items-center justify-between transition-all duration-300 hover:translate-y-[-2px] bg-transition"
            >
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500 dark:text-dark-muted uppercase tracking-wider">
                  {card.title}
                </span>
                <h3 className="text-3xl font-extrabold text-slate-800 dark:text-gray-100">
                  {card.value}
                </h3>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${card.color}`}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}

      </div>

      {/* --- PROGRESS & CHART SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Progress Overview Card (Span 1) */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm flex flex-col justify-between lg:col-span-1 bg-transition">
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-gray-100 uppercase tracking-wide mb-1">
              Progress Overview
            </h4>
            <p className="text-xs text-slate-500 dark:text-dark-muted">
              Your overall task completion metrics
            </p>
          </div>

          <div className="py-6 flex flex-col items-center justify-center">
            {/* Large Progress Percentage */}
            <div className="relative flex items-center justify-center">
              <span className="text-5xl font-black text-brand-600 dark:text-blue-400">
                {stats.progress}%
              </span>
            </div>
            <span className="mt-2 text-xs font-semibold text-slate-500 dark:text-dark-muted uppercase">
              Completed Tasks
            </span>
          </div>

          {/* Progress Bar Container */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-gray-400">
              <span>Progress Bar</span>
              <span>{stats.completed}/{stats.total} Tasks</span>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-dark-bg border border-slate-200 dark:border-dark-border rounded-full overflow-hidden">
              <div
                style={{ width: `${stats.progress}%` }}
                className="h-full bg-gradient-to-r from-brand-600 to-blue-400 progress-bar-glow rounded-full transition-all duration-500 ease-out"
              />
            </div>
          </div>
        </div>

        {/* Priority Statistics Donut Chart (Span 2) */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm lg:col-span-2 flex flex-col bg-transition justify-between min-h-[300px]">
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-gray-100 uppercase tracking-wide mb-1">
              Priority Statistics
            </h4>
            <p className="text-xs text-slate-500 dark:text-dark-muted">
              Distribution of active tasks by set priority level
            </p>
          </div>

          {hasData ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center flex-1 py-2">
              {/* Recharts Pie container */}
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={formattedChartData.filter(d => d.value > 0)}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {formattedChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#161c2a',
                        border: '1px solid #242f47',
                        borderRadius: '8px',
                        color: '#f3f4f6',
                        fontSize: '12px'
                      }}
                      itemStyle={{ color: '#f3f4f6' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Custom Legend Grid */}
              <div className="space-y-3 px-4">
                {formattedChartData.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-dark-border/40 bg-slate-50 dark:bg-dark-bg/30">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-gray-300">
                      <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
                      <span>{entry.name}</span>
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-gray-100">
                      {entry.value} {entry.value === 1 ? 'task' : 'tasks'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-8 gap-2">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-dark-bg flex items-center justify-center text-slate-400 dark:text-dark-muted border border-slate-200 dark:border-dark-border">
                <AlertCircle size={20} />
              </div>
              <p className="text-xs font-semibold text-slate-500 dark:text-dark-muted uppercase">
                No Priority Data Available
              </p>
              <p className="text-[11px] text-slate-400 dark:text-dark-muted text-center max-w-xs">
                Create some tasks with High, Medium, or Low priorities to populate statistics graphs.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default DashboardStats;
