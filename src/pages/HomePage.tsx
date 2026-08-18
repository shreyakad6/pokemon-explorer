import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, SlidersHorizontal } from 'lucide-react';
import type { PokemonTypeName, SortOption } from '../types/pokemon';
import { usePokemonList } from '../hooks/usePokemonList';
import { useDebounce } from '../hooks/useDebounce';
import { SearchBar } from '../components/SearchBar';
import { TypeFilter } from '../components/TypeFilter';
import { SortSelect } from '../components/SortSelect';
import { PokemonGrid } from '../components/PokemonGrid';

export const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Search, Type, Sort states with URL synchronization
  const [searchInput, setSearchInput] = useState<string>(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(searchInput, 350);

  const selectedType = (searchParams.get('type') as PokemonTypeName | null) ?? 'all';
  const sortBy = (searchParams.get('sort') as SortOption | null) ?? 'id';

  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    const newParams = new URLSearchParams(searchParams);
    if (val.trim()) {
      newParams.set('q', val);
    } else {
      newParams.delete('q');
    }
    setSearchParams(newParams, { replace: true });
  };

  const handleTypeSelect = (type: PokemonTypeName | 'all') => {
    const newParams = new URLSearchParams(searchParams);
    if (type !== 'all') {
      newParams.set('type', type);
    } else {
      newParams.delete('type');
    }
    setSearchParams(newParams);
  };

  const handleSortChange = (sort: SortOption) => {
    const newParams = new URLSearchParams(searchParams);
    if (sort !== 'id') {
      newParams.set('sort', sort);
    } else {
      newParams.delete('sort');
    }
    setSearchParams(newParams);
  };

  const handleClearAll = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const {
    pokemon,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    totalCount,
    loadMore,
    retry,
  } = usePokemonList(debouncedSearch, selectedType, sortBy);

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Hero Header Section */}
      <section className="relative pt-6 pb-2 text-center flex flex-col items-center">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/10 dark:bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold mb-4 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Real-Time PokéAPI Explorer</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight max-w-3xl leading-[1.15]"
        >
          Discover & Explore the{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-amber-500 to-rose-600">
            Pokémon Universe
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed"
        >
          Search across generations, inspect authentic base stats, analyze cries, compare matchups, and build your dream collection.
        </motion.p>

        {/* Search Bar Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="w-full max-w-2xl mt-8"
        >
          <SearchBar
            value={searchInput}
            onChange={handleSearchChange}
            isLoading={isLoading && !!debouncedSearch}
          />
        </motion.div>
      </section>

      {/* Filter and Control Bar */}
      <section className="flex flex-col gap-4">
        {/* Type Filter Chips */}
        <div className="w-full">
          <TypeFilter
            selectedType={selectedType}
            onSelectType={handleTypeSelect}
          />
        </div>

        {/* Meta Bar: Results counter & Sorting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
            <SlidersHorizontal className="w-4 h-4 text-rose-500" />
            <span>
              {isLoading ? (
                'Loading Pokémon...'
              ) : (
                <>
                  Found <span className="text-slate-900 dark:text-white font-bold">{totalCount}</span> {totalCount === 1 ? 'Pokémon' : 'Pokémon'}
                  {selectedType !== 'all' && (
                    <span className="capitalize text-rose-500"> ({selectedType} Type)</span>
                  )}
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <SortSelect sortBy={sortBy} onSortChange={handleSortChange} />
          </div>
        </div>
      </section>

      {/* Main Grid View */}
      <main>
        <PokemonGrid
          pokemon={pokemon}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
          error={error}
          hasMore={hasMore}
          totalCount={totalCount}
          onLoadMore={loadMore}
          onRetry={retry}
          onClearFilters={handleClearAll}
        />
      </main>
    </div>
  );
};
