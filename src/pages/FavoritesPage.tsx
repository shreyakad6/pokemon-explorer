import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { PokemonCard } from '../components/PokemonCard';
import { EmptyState } from '../components/EmptyState';

export const FavoritesPage: React.FC = () => {
  const { favorites, clearFavorites } = useFavorites();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-8 pb-20">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b border-slate-200/60 dark:border-slate-800/60 pb-6">
        <div>
          <div className="flex items-center gap-2.5 text-rose-500 font-bold text-sm mb-1">
            <Heart className="w-4 h-4 fill-rose-500" />
            <span>Saved Collection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Favorite Pokémon ({favorites.length})
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Your customized roster saved directly in your browser.
          </p>
        </div>

        {favorites.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={clearFavorites}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {/* Grid or Empty State */}
      {favorites.length === 0 ? (
        <div className="py-12">
          <EmptyState
            icon={Heart}
            title="No Favorite Pokémon Yet"
            description="You haven't saved any Pokémon to your favorites roster. Explore the catalog and click the heart icon on any Pokémon card to add them here."
            actionLabel="Discover Pokémon"
            onAction={() => navigate('/')}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          <AnimatePresence>
            {favorites.map(p => (
              <PokemonCard key={p.id} pokemon={p} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
