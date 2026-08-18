import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Pokemon } from '../types/pokemon';
import { useToast } from './ToastContext';
import { formatName } from '../utils/formatters';

interface CompareContextType {
  compareList: Pokemon[];
  isInCompare: (id: number) => boolean;
  addToCompare: (pokemon: Pokemon) => boolean;
  removeFromCompare: (id: number) => void;
  clearCompare: () => void;
  swapSlots: () => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

const STORAGE_KEY = 'pokemon_explorer_compare';

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [compareList, setCompareList] = useState<Pokemon[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { addToast } = useToast();

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(compareList));
    } catch (e) {
      console.error('Failed to save compare list to sessionStorage:', e);
    }
  }, [compareList]);

  const isInCompare = useCallback(
    (id: number) => {
      return compareList.some(p => p.id === id);
    },
    [compareList]
  );

  const addToCompare = useCallback(
    (pokemon: Pokemon): boolean => {
      if (compareList.some(p => p.id === pokemon.id)) {
        // Remove if already in compare
        setCompareList(prev => prev.filter(p => p.id !== pokemon.id));
        addToast({
          type: 'info',
          title: 'Removed from Compare',
          message: `${formatName(pokemon.name)} was removed from comparison.`,
        });
        return false;
      }

      if (compareList.length >= 2) {
        addToast({
          type: 'warning',
          title: 'Comparison Limit Reached',
          message: 'You can compare maximum 2 Pokémon at a time. Remove one to add another.',
        });
        return false;
      }

      setCompareList(prev => [...prev, pokemon]);
      addToast({
        type: 'success',
        title: 'Added to Compare',
        message: `${formatName(pokemon.name)} added (${compareList.length + 1}/2).`,
      });
      return true;
    },
    [compareList, addToast]
  );

  const removeFromCompare = useCallback(
    (id: number) => {
      const found = compareList.find(p => p.id === id);
      setCompareList(prev => prev.filter(p => p.id !== id));
      if (found) {
        addToast({
          type: 'info',
          title: 'Removed from Compare',
          message: `${formatName(found.name)} was removed from comparison.`,
        });
      }
    },
    [compareList, addToast]
  );

  const clearCompare = useCallback(() => {
    setCompareList([]);
    addToast({
      type: 'info',
      title: 'Compare Cleared',
      message: 'All Pokémon removed from comparison.',
    });
  }, [addToast]);

  const swapSlots = useCallback(() => {
    setCompareList(prev => (prev.length === 2 ? [prev[1], prev[0]] : prev));
  }, []);

  return (
    <CompareContext.Provider
      value={{
        compareList,
        isInCompare,
        addToCompare,
        removeFromCompare,
        clearCompare,
        swapSlots,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export function useCompare(): CompareContextType {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
