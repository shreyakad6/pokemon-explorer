import React from 'react';
import { motion } from 'framer-motion';
import { ALL_POKEMON_TYPES, getTypeConfig } from '../utils/typeColors';
import type { PokemonTypeName } from '../types/pokemon';
import { Layers } from 'lucide-react';

interface TypeFilterProps {
  selectedType: PokemonTypeName | 'all';
  onSelectType: (type: PokemonTypeName | 'all') => void;
  className?: string;
}

export const TypeFilter: React.FC<TypeFilterProps> = ({
  selectedType,
  onSelectType,
  className = '',
}) => {
  return (
    <div className={`w-full ${className}`}>
      {/* Horizontally scrollable chip container */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
        {/* 'All Types' Pill */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectType('all')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0 border ${
            selectedType === 'all'
              ? 'bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/25 ring-2 ring-rose-500/30'
              : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
          aria-pressed={selectedType === 'all'}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>All Types</span>
        </motion.button>

        {/* 18 Specific Type Pills */}
        {ALL_POKEMON_TYPES.map(typeName => {
          const config = getTypeConfig(typeName);
          const isSelected = selectedType === typeName;

          return (
            <motion.button
              key={typeName}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectType(typeName)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0 border ${
                isSelected
                  ? 'text-white shadow-md ring-2'
                  : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              style={{
                backgroundColor: isSelected ? config.accent : undefined,
                borderColor: isSelected ? config.accent : undefined,
                boxShadow: isSelected ? `0 4px 14px ${config.glow}` : undefined,
              }}
              aria-pressed={isSelected}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  backgroundColor: isSelected ? '#ffffff' : config.accent,
                }}
              />
              <span>{config.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
