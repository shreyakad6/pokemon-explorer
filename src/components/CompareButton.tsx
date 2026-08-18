import React from 'react';
import { motion } from 'framer-motion';
import { Swords } from 'lucide-react';
import type { Pokemon } from '../types/pokemon';
import { useCompare } from '../context/CompareContext';

interface CompareButtonProps {
  pokemon: Pokemon;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showLabel?: boolean;
}

export const CompareButton: React.FC<CompareButtonProps> = ({
  pokemon,
  size = 'md',
  className = '',
  showLabel = false,
}) => {
  const { isInCompare, addToCompare } = useCompare();
  const inCompare = isInCompare(pokemon.id);

  const sizeClasses = {
    sm: 'p-1.5 text-xs',
    md: 'p-2 text-sm',
    lg: 'px-4 py-2.5 text-base gap-2',
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.05 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCompare(pokemon);
      }}
      className={`relative inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        inCompare
          ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/25 shadow-sm shadow-indigo-500/20'
          : 'bg-slate-100 dark:bg-slate-800/80 text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 border border-transparent hover:border-indigo-500/20 hover:bg-indigo-50 dark:hover:bg-slate-800'
      } ${sizeClasses[size]} ${className}`}
      aria-label={inCompare ? `Remove ${pokemon.name} from comparison` : `Compare ${pokemon.name}`}
      title={inCompare ? 'Remove from compare' : 'Add to compare'}
    >
      <Swords className={iconSizes[size]} />
      {showLabel && (
        <span className="font-semibold">
          {inCompare ? 'Comparing' : 'Compare'}
        </span>
      )}
    </motion.button>
  );
};
