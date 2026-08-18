import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import type { Pokemon } from '../types/pokemon';
import { useFavorites } from '../context/FavoritesContext';

interface FavoriteButtonProps {
  pokemon: Pokemon;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showLabel?: boolean;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  pokemon,
  size = 'md',
  className = '',
  showLabel = false,
}) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);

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
        toggleFavorite(pokemon);
      }}
      className={`relative inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
        favorite
          ? 'bg-rose-500/15 text-rose-500 border border-rose-500/30 hover:bg-rose-500/25 shadow-sm shadow-rose-500/20'
          : 'bg-slate-100 dark:bg-slate-800/80 text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 border border-transparent hover:border-rose-500/20 hover:bg-rose-50 dark:hover:bg-slate-800'
      } ${sizeClasses[size]} ${className}`}
      aria-label={favorite ? `Remove ${pokemon.name} from favorites` : `Add ${pokemon.name} to favorites`}
      title={favorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart
        className={`${iconSizes[size]} transition-all duration-200 ${
          favorite ? 'fill-rose-500 text-rose-500' : ''
        }`}
      />
      {showLabel && (
        <span className="font-semibold">
          {favorite ? 'Favorited' : 'Favorite'}
        </span>
      )}
    </motion.button>
  );
};
