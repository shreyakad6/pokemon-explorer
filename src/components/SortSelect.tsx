import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import type { SortOption } from '../types/pokemon';

interface SortSelectProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  className?: string;
}

export const SortSelect: React.FC<SortSelectProps> = ({
  sortBy,
  onSortChange,
  className = '',
}) => {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <div className="absolute left-3.5 pointer-events-none text-slate-400">
        <ArrowUpDown className="w-4 h-4" />
      </div>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        aria-label="Sort Pokémon"
        className="w-full sm:w-auto appearance-none pl-9 pr-9 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold shadow-sm backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-rose-500 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
      >
        <option value="id">Sort by: Number (ID)</option>
        <option value="name">Sort by: Name (A–Z)</option>
        <option value="hp">Sort by: HP (Highest)</option>
        <option value="attack">Sort by: Attack (Highest)</option>
        <option value="defense">Sort by: Defense (Highest)</option>
        <option value="speed">Sort by: Speed (Fastest)</option>
      </select>

      <div className="absolute right-3.5 pointer-events-none text-slate-400">
        <span className="text-[10px]">▼</span>
      </div>
    </div>
  );
};
