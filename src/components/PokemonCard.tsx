import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { Pokemon } from '../types/pokemon';
import { getTypeConfig } from '../utils/typeColors';
import { formatName, formatPokemonId, getOfficialArtwork } from '../utils/formatters';
import { FavoriteButton } from './FavoriteButton';
import { CompareButton } from './CompareButton';

interface PokemonCardProps {
  pokemon: Pokemon;
  priority?: boolean;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, priority = false }) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const typeConfig = getTypeConfig(primaryType);
  const artworkUrl = getOfficialArtwork(pokemon);

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative flex flex-col rounded-2xl p-4 bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md shadow-sm hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 overflow-hidden focus-within:ring-2 focus-within:ring-rose-500"
    >
      {/* Background Type Gradient Glow */}
      <div
        className={`absolute -top-16 -right-16 w-36 h-36 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none bg-gradient-to-br ${typeConfig.gradient}`}
      />

      {/* Top Bar: Formatted ID & Action Buttons */}
      <div className="flex items-center justify-between gap-2 z-10">
        <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wider bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700/60">
          {formatPokemonId(pokemon.id)}
        </span>

        <div className="flex items-center gap-1.5">
          <CompareButton pokemon={pokemon} size="sm" />
          <FavoriteButton pokemon={pokemon} size="sm" />
        </div>
      </div>

      {/* Artwork Link Container */}
      <Link
        to={`/pokemon/${pokemon.name}`}
        className="flex flex-col items-center focus:outline-none z-10 mt-2"
        aria-label={`View details for ${formatName(pokemon.name)}`}
      >
        <div className="relative w-40 h-40 flex items-center justify-center my-1 group-hover:scale-105 transition-transform duration-300">
          {/* Subtle Background Radial Aura */}
          <div
            className="absolute inset-2 rounded-full opacity-15 dark:opacity-25 blur-lg transition-transform group-hover:scale-110"
            style={{ backgroundColor: typeConfig.accent }}
          />

          {!imgLoaded && !imgError && (
            <div className="w-28 h-28 rounded-full shimmer bg-slate-200 dark:bg-slate-800/60" />
          )}

          <img
            src={imgError ? 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png' : artworkUrl}
            alt={pokemon.name}
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
            className={`w-36 h-36 object-contain drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300 ${
              imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          />
        </div>

        {/* Name & Title */}
        <div className="w-full text-center mt-1">
          <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors truncate">
            {formatName(pokemon.name)}
          </h3>
        </div>
      </Link>

      {/* Type Badges */}
      <div className="flex items-center justify-center gap-1.5 mt-3 flex-wrap z-10">
        {pokemon.types.map(t => {
          const cfg = getTypeConfig(t.type.name);
          return (
            <span
              key={t.type.name}
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${cfg.badge}`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: cfg.accent }}
              />
              {cfg.name}
            </span>
          );
        })}
      </div>

      {/* Quick Base Stats Mini-Bar */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-mono font-medium">EXP {pokemon.base_experience || '—'}</span>
        </div>
        <span className="text-[11px] font-medium text-slate-400">
          {(pokemon.height / 10).toFixed(1)}m · {(pokemon.weight / 10).toFixed(1)}kg
        </span>
      </div>
    </motion.article>
  );
};
