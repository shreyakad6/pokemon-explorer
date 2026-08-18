import React from 'react';

export const PokemonSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col rounded-2xl p-4 bg-white/60 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-md shadow-sm overflow-hidden">
      {/* Top Bar Skeleton */}
      <div className="flex items-center justify-between">
        <div className="w-12 h-6 rounded-lg bg-slate-200 dark:bg-slate-800 shimmer" />
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-xl bg-slate-200 dark:bg-slate-800 shimmer" />
          <div className="w-7 h-7 rounded-xl bg-slate-200 dark:bg-slate-800 shimmer" />
        </div>
      </div>

      {/* Artwork Placeholder */}
      <div className="w-full flex items-center justify-center my-3">
        <div className="w-32 h-32 rounded-full bg-slate-200 dark:bg-slate-800/70 shimmer" />
      </div>

      {/* Name Placeholder */}
      <div className="w-28 h-5 mx-auto rounded-md bg-slate-200 dark:bg-slate-800 shimmer" />

      {/* Type Badges Placeholder */}
      <div className="flex items-center justify-center gap-2 mt-3">
        <div className="w-14 h-5 rounded-full bg-slate-200 dark:bg-slate-800 shimmer" />
        <div className="w-14 h-5 rounded-full bg-slate-200 dark:bg-slate-800 shimmer" />
      </div>

      {/* Footer Info Placeholder */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
        <div className="w-16 h-4 rounded bg-slate-200 dark:bg-slate-800 shimmer" />
        <div className="w-14 h-4 rounded bg-slate-200 dark:bg-slate-800 shimmer" />
      </div>
    </div>
  );
};

export const PokemonGridSkeleton: React.FC<{ count?: number }> = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, index) => (
        <PokemonSkeleton key={index} />
      ))}
    </div>
  );
};
