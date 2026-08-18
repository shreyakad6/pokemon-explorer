import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Swords,
  Trash2,
  ArrowLeftRight,
  Plus,
  Crown,
  Sparkles,
} from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { getTypeConfig } from '../utils/typeColors';
import {
  formatHeight,
  formatName,
  formatPokemonId,
  formatWeight,
  getOfficialArtwork,
} from '../utils/formatters';
import { pokemonApi } from '../services/pokemonApi';
import type { Pokemon } from '../types/pokemon';
import { EmptyState } from '../components/EmptyState';

export const ComparePage: React.FC = () => {
  const {
    compareList,
    removeFromCompare,
    clearCompare,
    swapSlots,
    addToCompare,
  } = useCompare();

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const pokemonA = compareList[0];
  const pokemonB = compareList[1];

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalSearch.trim()) return;

    setSearching(true);
    setSearchError(null);
    try {
      const data = await pokemonApi.getPokemon(modalSearch.trim());
      addToCompare(data);
      setModalSearch('');
      setSearchModalOpen(false);
    } catch {
      setSearchError(`Could not find Pokémon "${modalSearch}".`);
    } finally {
      setSearching(false);
    }
  };

  const statKeys = [
    { key: 'hp', label: 'HP' },
    { key: 'attack', label: 'Attack' },
    { key: 'defense', label: 'Defense' },
    { key: 'special-attack', label: 'Sp. Attack' },
    { key: 'special-defense', label: 'Sp. Defense' },
    { key: 'speed', label: 'Speed' },
  ];

  const getStatVal = (p: Pokemon | undefined, statKey: string) => {
    return p?.stats.find(s => s.stat.name === statKey)?.base_stat || 0;
  };

  const bstA = pokemonA ? pokemonA.stats.reduce((acc, s) => acc + s.base_stat, 0) : 0;
  const bstB = pokemonB ? pokemonB.stats.reduce((acc, s) => acc + s.base_stat, 0) : 0;

  return (
    <div className="flex flex-col gap-8 pb-20">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b border-slate-200/60 dark:border-slate-800/60 pb-6">
        <div>
          <div className="flex items-center gap-2.5 text-indigo-500 font-bold text-sm mb-1">
            <Swords className="w-4 h-4" />
            <span>Versus Battle Arena</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Pokémon Comparison ({compareList.length}/2)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Side-by-side base stat analysis and matchup breakdown.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {compareList.length === 2 && (
            <button
              type="button"
              onClick={swapSlots}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Swap Sides</span>
            </button>
          )}

          {compareList.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {compareList.length === 0 ? (
        <div className="py-12">
          <EmptyState
            icon={Swords}
            title="No Pokémon Selected for Comparison"
            description="Select up to two Pokémon from the Explorer to compare their base stats, types, dimensions, and battle viability side-by-side."
            actionLabel="Pick from Explorer"
            onAction={() => setSearchModalOpen(true)}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {/* Top Hero Dual Pods */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {/* VS Badge in the Center for Desktop */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-sm items-center justify-center shadow-2xl border-4 border-slate-50 dark:border-[#090d16]">
              VS
            </div>

            {/* Slot 1: Pokemon A */}
            <div className="flex flex-col rounded-3xl p-6 bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-md">
              {pokemonA ? (
                <div className="flex flex-col items-center text-center relative">
                  <button
                    type="button"
                    onClick={() => removeFromCompare(pokemonA.id)}
                    className="absolute top-0 right-0 p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-slate-800"
                    title="Remove from compare"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <span className="font-mono text-xs font-bold text-slate-400 mb-2">
                    {formatPokemonId(pokemonA.id)}
                  </span>

                  <div className="w-40 h-40 flex items-center justify-center my-2">
                    <img
                      src={getOfficialArtwork(pokemonA)}
                      alt={pokemonA.name}
                      className="max-w-full max-h-full object-contain drop-shadow-xl"
                    />
                  </div>

                  <Link
                    to={`/pokemon/${pokemonA.name}`}
                    className="text-2xl font-black text-slate-900 dark:text-white hover:text-rose-500 transition-colors mt-2"
                  >
                    {formatName(pokemonA.name)}
                  </Link>

                  <div className="flex items-center gap-1.5 mt-2.5">
                    {pokemonA.types.map(t => {
                      const cfg = getTypeConfig(t.type.name);
                      return (
                        <span
                          key={t.type.name}
                          className={`text-xs font-bold px-3 py-0.5 rounded-full border ${cfg.badge}`}
                        >
                          {cfg.name}
                        </span>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-2 gap-3 w-full mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <div>
                      <span className="text-slate-400">Height</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">
                        {formatHeight(pokemonA.height).metric}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400">Weight</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">
                        {formatWeight(pokemonA.weight).metric}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-72 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 text-slate-400">
                    <Plus className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Empty Slot 1</h4>
                  <button
                    type="button"
                    onClick={() => setSearchModalOpen(true)}
                    className="mt-3 px-4 py-2 rounded-xl bg-indigo-500 text-white text-xs font-bold"
                  >
                    Add Pokémon
                  </button>
                </div>
              )}
            </div>

            {/* Slot 2: Pokemon B */}
            <div className="flex flex-col rounded-3xl p-6 bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-md">
              {pokemonB ? (
                <div className="flex flex-col items-center text-center relative">
                  <button
                    type="button"
                    onClick={() => removeFromCompare(pokemonB.id)}
                    className="absolute top-0 right-0 p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-slate-800"
                    title="Remove from compare"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <span className="font-mono text-xs font-bold text-slate-400 mb-2">
                    {formatPokemonId(pokemonB.id)}
                  </span>

                  <div className="w-40 h-40 flex items-center justify-center my-2">
                    <img
                      src={getOfficialArtwork(pokemonB)}
                      alt={pokemonB.name}
                      className="max-w-full max-h-full object-contain drop-shadow-xl"
                    />
                  </div>

                  <Link
                    to={`/pokemon/${pokemonB.name}`}
                    className="text-2xl font-black text-slate-900 dark:text-white hover:text-indigo-500 transition-colors mt-2"
                  >
                    {formatName(pokemonB.name)}
                  </Link>

                  <div className="flex items-center gap-1.5 mt-2.5">
                    {pokemonB.types.map(t => {
                      const cfg = getTypeConfig(t.type.name);
                      return (
                        <span
                          key={t.type.name}
                          className={`text-xs font-bold px-3 py-0.5 rounded-full border ${cfg.badge}`}
                        >
                          {cfg.name}
                        </span>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-2 gap-3 w-full mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <div>
                      <span className="text-slate-400">Height</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">
                        {formatHeight(pokemonB.height).metric}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400">Weight</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">
                        {formatWeight(pokemonB.weight).metric}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-72 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 text-slate-400">
                    <Plus className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Empty Slot 2</h4>
                  <button
                    type="button"
                    onClick={() => setSearchModalOpen(true)}
                    className="mt-3 px-4 py-2 rounded-xl bg-indigo-500 text-white text-xs font-bold"
                  >
                    Add Pokémon
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stats Comparative Matrix */}
          {pokemonA && pokemonB && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-lg flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-500" />
                  <span>Stat Breakdown & Advantaged Stats</span>
                </h3>

                <div className="text-xs font-mono font-semibold flex items-center gap-4 text-slate-500">
                  <span className={bstA > bstB ? 'text-rose-500 font-bold' : ''}>
                    BST: {bstA}
                  </span>
                  <span>vs</span>
                  <span className={bstB > bstA ? 'text-indigo-500 font-bold' : ''}>
                    BST: {bstB}
                  </span>
                </div>
              </div>

              {/* Comparative Row for Each Stat */}
              <div className="flex flex-col gap-5">
                {statKeys.map(st => {
                  const valA = getStatVal(pokemonA, st.key);
                  const valB = getStatVal(pokemonB, st.key);
                  const winner = valA > valB ? 'A' : valB > valA ? 'B' : 'TIE';

                  return (
                    <div key={st.key} className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono ${
                              winner === 'A'
                                ? 'text-rose-600 dark:text-rose-400 font-bold'
                                : 'text-slate-500'
                            }`}
                          >
                            {valA}
                          </span>
                          {winner === 'A' && (
                            <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          )}
                        </div>

                        <span className="font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider text-xs">
                          {st.label}
                        </span>

                        <div className="flex items-center gap-2">
                          {winner === 'B' && (
                            <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          )}
                          <span
                            className={`font-mono ${
                              winner === 'B'
                                ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                                : 'text-slate-500'
                            }`}
                          >
                            {valB}
                          </span>
                        </div>
                      </div>

                      {/* Mirrored Dual Progress Bars */}
                      <div className="grid grid-cols-2 gap-2 h-3">
                        {/* Bar A (Fills right to left) */}
                        <div className="w-full bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden flex justify-end">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((valA / 200) * 100, 100)}%` }}
                            transition={{ duration: 0.6 }}
                            className={`h-full rounded-full ${
                              winner === 'A' ? 'bg-rose-500' : 'bg-slate-400 dark:bg-slate-600'
                            }`}
                          />
                        </div>

                        {/* Bar B (Fills left to right) */}
                        <div className="w-full bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden flex justify-start">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((valB / 200) * 100, 100)}%` }}
                            transition={{ duration: 0.6 }}
                            className={`h-full rounded-full ${
                              winner === 'B' ? 'bg-indigo-500' : 'bg-slate-400 dark:bg-slate-600'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quick Add Pokémon Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Add Pokémon to Compare
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter any Pokémon name (e.g. Gengar, Lucario, Pikachu) or Pokédex number:
            </p>

            <form onSubmit={handleQuickAdd} className="flex flex-col gap-4">
              <input
                type="text"
                value={modalSearch}
                onChange={e => setModalSearch(e.target.value)}
                placeholder="Pokémon name or ID..."
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                autoFocus
              />

              {searchError && (
                <span className="text-xs text-rose-500 font-medium">{searchError}</span>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={searching || !modalSearch.trim()}
                  className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white text-xs font-bold shadow transition-all"
                >
                  {searching ? 'Finding...' : 'Add to Arena'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
