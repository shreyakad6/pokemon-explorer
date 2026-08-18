import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import type { Pokemon } from '../types/pokemon';
import { useToast } from './ToastContext';
import { formatName } from '../utils/formatters';

interface FavoritesContextType {
  favorites: Pokemon[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (pokemon: Pokemon) => void;
  removeFavorite: (id: number) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const STORAGE_KEY = 'pokemon_explorer_favorites';

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Pokemon[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse favorites from localStorage:', e);
      return [];
    }
  });

  const { addToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to persist favorites to localStorage:', e);
    }
  }, [favorites]);

  const isFavorite = useCallback(
    (id: number) => {
      return favorites.some(p => p.id === id);
    },
    [favorites]
  );

  const toggleFavorite = useCallback(
    (pokemon: Pokemon) => {
      setFavorites(prev => {
        const exists = prev.some(p => p.id === pokemon.id);
        if (exists) {
          addToast({
            type: 'info',
            title: 'Removed from Favorites',
            message: `${formatName(pokemon.name)} has been removed from your saved Pokémon.`,
          });
          return prev.filter(p => p.id !== pokemon.id);
        } else {
          // Trigger celebratory confetti effect
          try {
            confetti({
              particleCount: 40,
              spread: 60,
              origin: { y: 0.85 },
              colors: ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#8b5cf6'],
            });
          } catch {
            // Ignore if canvas isn't available
          }

          addToast({
            type: 'success',
            title: 'Added to Favorites!',
            message: `${formatName(pokemon.name)} is now in your collection.`,
          });
          return [pokemon, ...prev];
        }
      });
    },
    [addToast]
  );

  const removeFavorite = useCallback(
    (id: number) => {
      const found = favorites.find(p => p.id === id);
      setFavorites(prev => prev.filter(p => p.id !== id));
      if (found) {
        addToast({
          type: 'info',
          title: 'Removed from Favorites',
          message: `${formatName(found.name)} was removed.`,
        });
      }
    },
    [favorites, addToast]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    addToast({
      type: 'info',
      title: 'Favorites Cleared',
      message: 'All saved Pokémon have been removed.',
    });
  }, [addToast]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export function useFavorites(): FavoritesContextType {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
