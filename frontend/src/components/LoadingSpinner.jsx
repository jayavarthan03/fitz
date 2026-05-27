import React from 'react';

// Spinner Component
export const LoadingSpinner = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div className="flex items-center justify-center py-6">
      <div
        className={`${sizeClasses[size]} border-brand-505/20 border-t-brand-505 rounded-full animate-spin`}
      />
    </div>
  );
};

// Full screen loader overlay
export const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-bg/80 backdrop-blur-md">
      <LoadingSpinner size="lg" />
      <span className="mt-4 text-sm font-medium text-gray-400 animate-pulse">
        Loading your workspace...
      </span>
    </div>
  );
};

// Card Loading Skeleton for Tasks
export const TaskCardSkeleton = () => {
  return (
    <div className="p-5 rounded-xl border border-dark-border bg-dark-card/40 animate-pulse flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="w-24 h-4 bg-dark-border rounded" />
        <div className="w-16 h-5 bg-dark-border rounded-full" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="w-3/4 h-5 bg-dark-border rounded" />
        <div className="w-full h-12 bg-dark-border rounded" />
      </div>
      <div className="mt-2 flex justify-between items-center border-t border-dark-border/40 pt-3">
        <div className="w-20 h-4 bg-dark-border rounded" />
        <div className="flex gap-2">
          <div className="w-8 h-8 bg-dark-border rounded-full" />
          <div className="w-8 h-8 bg-dark-border rounded-full" />
        </div>
      </div>
    </div>
  );
};

// Grid of Skeletons
export const SkeletonGrid = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <TaskCardSkeleton key={i} />
      ))}
    </div>
  );
};
