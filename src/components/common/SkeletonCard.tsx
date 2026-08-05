import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="rounded-2xl overflow-hidden bg-slate-900/60 border border-slate-800/80 p-0 flex flex-col shadow-lg animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-[4/3] w-full skeleton-shimmer bg-slate-800/60 relative" />

      {/* Body Skeleton */}
      <div className="p-4 space-y-3">
        <div className="h-5 bg-slate-800 rounded-md w-3/4 skeleton-shimmer" />

        <div className="grid grid-cols-2 gap-2">
          <div className="h-7 bg-slate-800/80 rounded-lg skeleton-shimmer" />
          <div className="h-7 bg-slate-800/80 rounded-lg skeleton-shimmer" />
        </div>

        <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
          <div className="h-3.5 bg-slate-800 rounded w-1/2 skeleton-shimmer" />
          <div className="h-3.5 bg-slate-800 rounded w-1/4 skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
};
