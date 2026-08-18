import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, PlusCircle } from 'lucide-react';
import type { Pokemon } from '../types/pokemon';
import { PokemonCard } from './PokemonCard';
import { PokemonGridSkeleton } from './PokemonSkeleton';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';

interface PokemonGridProps {
  pokemon: Pokemon[];
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  totalCount: number;
  onLoadMore: () => void;
  onRetry: () => void;
  onClearFilters?: () => void;
}

export const PokemonGrid: React.FC<PokemonGridProps> = ({
  pokemon,
  isLoading,
  isLoadingMore,
  error,
  hasMore,
  totalCount,
  onLoadMore,
  onRetry,
  onClearFilters,
}) => {
  if (isLoading) {
    return <PokemonGridSkeleton count={8} />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (pokemon.length === 0) {
    return (
      <EmptyState
        title="No Pokémon Found"
        description="We couldn't find any Pokémon matching your search or active filters. Try adjusting your search query or reset filters."
        actionLabel={onClearFilters ? 'Reset Filters' : undefined}
        onAction={onClearFilters}
      />
    );
  }

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Responsive Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
        <AnimatePresence>
          {pokemon.map((p, idx) => (
            <PokemonCard key={`${p.id}-${p.name}`} pokemon={p} priority={idx < 8} />
          ))}
        </AnimatePresence>
      </div>

      {/* Pagination / Load More Section */}
      {hasMore && (
        <div className="flex flex-col items-center justify-center gap-3 pt-6 pb-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoadingMore}
            onClick={onLoadMore}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-500/50 dark:hover:border-rose-500/50 text-slate-800 dark:text-slate-200 hover:text-rose-500 dark:hover:text-rose-400 font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60"
            aria-label="Load more Pokémon"
          >
            {isLoadingMore ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-rose-500" />
                <span>Fetching Next Pokémon...</span>
              </>
            ) : (
              <>
                <PlusCircle className="w-5 h-5 text-rose-500" />
                <span>Load More Pokémon</span>
              </>
            )}
          </motion.button>

          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
            Showing {pokemon.length} of {totalCount} Pokémon
          </span>
        </div>
      )}
    </div>
  );
};
