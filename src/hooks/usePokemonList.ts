import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import type { Pokemon, PokemonListItem, PokemonTypeName, SortOption } from '../types/pokemon';
import { pokemonApi } from '../services/pokemonApi';

const PAGE_SIZE = 20;

export function usePokemonList(
  searchQuery: string,
  selectedType: PokemonTypeName | 'all',
  sortBy: SortOption
) {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [totalCount, setTotalCount] = useState<number>(0);

  // When filtering by type, cache the list of items for pagination
  const typeItemListRef = useRef<PokemonListItem[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchInitialData = useCallback(async () => {
    // Abort ongoing requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setError(null);
    setOffset(0);

    try {
      // 1. Case: Direct Name/ID Search
      if (searchQuery.trim()) {
        const cleanQuery = searchQuery.trim().toLowerCase();
        try {
          const directMatch = await pokemonApi.getPokemon(cleanQuery, controller.signal);
          setPokemon([directMatch]);
          setTotalCount(1);
          setHasMore(false);
          setIsLoading(false);
          return;
        } catch (err: any) {
          if (controller.signal.aborted) return;
          setPokemon([]);
          setTotalCount(0);
          setHasMore(false);
          setError(`No Pokémon found matching "${searchQuery.trim()}". Check spelling or ID.`);
          setIsLoading(false);
          return;
        }
      }

      // 2. Case: Filter by Type
      if (selectedType !== 'all') {
        const typeData = await pokemonApi.getPokemonByType(selectedType, controller.signal);
        const allItems = typeData.pokemon.map(p => p.pokemon);
        typeItemListRef.current = allItems;
        setTotalCount(allItems.length);

        const firstSlice = allItems.slice(0, PAGE_SIZE);
        const identifiers = firstSlice.map(item => item.name);
        const detailed = await pokemonApi.getPokemonBatch(identifiers, controller.signal);

        if (!controller.signal.aborted) {
          setPokemon(detailed);
          setOffset(PAGE_SIZE);
          setHasMore(PAGE_SIZE < allItems.length);
          setIsLoading(false);
        }
        return;
      }

      // 3. Case: Standard Explorer View (All Types)
      const listData = await pokemonApi.getPokemonList(PAGE_SIZE, 0, controller.signal);
      setTotalCount(listData.count);

      const identifiers = listData.results.map(r => r.name);
      const detailed = await pokemonApi.getPokemonBatch(identifiers, controller.signal);

      if (!controller.signal.aborted) {
        setPokemon(detailed);
        setOffset(PAGE_SIZE);
        setHasMore(PAGE_SIZE < listData.count);
        setIsLoading(false);
      }
    } catch (err: any) {
      if (controller.signal.aborted) return;
      console.error('Fetch error:', err);
      setError(err.message || 'Failed to connect to PokéAPI. Please check your internet connection.');
      setPokemon([]);
      setIsLoading(false);
    }
  }, [searchQuery, selectedType]);

  // Trigger initial fetch when search or type changes
  useEffect(() => {
    fetchInitialData();
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchInitialData]);

  // Load More Handler
  const loadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore || isLoading || searchQuery.trim()) return;

    setIsLoadingMore(true);
    try {
      if (selectedType !== 'all') {
        // Load next chunk from cached type items
        const nextSlice = typeItemListRef.current.slice(offset, offset + PAGE_SIZE);
        const identifiers = nextSlice.map(item => item.name);
        const detailed = await pokemonApi.getPokemonBatch(identifiers);

        setPokemon(prev => [...prev, ...detailed]);
        setOffset(prev => prev + PAGE_SIZE);
        setHasMore(offset + PAGE_SIZE < typeItemListRef.current.length);
      } else {
        // Standard API pagination
        const listData = await pokemonApi.getPokemonList(PAGE_SIZE, offset);
        const identifiers = listData.results.map(r => r.name);
        const detailed = await pokemonApi.getPokemonBatch(identifiers);

        setPokemon(prev => [...prev, ...detailed]);
        setOffset(prev => prev + PAGE_SIZE);
        setHasMore(offset + PAGE_SIZE < listData.count);
      }
    } catch (err) {
      console.error('Failed to load more Pokémon:', err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, isLoading, searchQuery, selectedType, offset]);

  // Sorting
  const sortedPokemon = useMemo(() => {
    const list = [...pokemon];
    switch (sortBy) {
      case 'name':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case 'hp':
        return list.sort((a, b) => {
          const hpA = a.stats.find(s => s.stat.name === 'hp')?.base_stat || 0;
          const hpB = b.stats.find(s => s.stat.name === 'hp')?.base_stat || 0;
          return hpB - hpA;
        });
      case 'attack':
        return list.sort((a, b) => {
          const atkA = a.stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
          const atkB = b.stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
          return atkB - atkA;
        });
      case 'defense':
        return list.sort((a, b) => {
          const defA = a.stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
          const defB = b.stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
          return defB - defA;
        });
      case 'speed':
        return list.sort((a, b) => {
          const spdA = a.stats.find(s => s.stat.name === 'speed')?.base_stat || 0;
          const spdB = b.stats.find(s => s.stat.name === 'speed')?.base_stat || 0;
          return spdB - spdA;
        });
      case 'id':
      default:
        return list.sort((a, b) => a.id - b.id);
    }
  }, [pokemon, sortBy]);

  return {
    pokemon: sortedPokemon,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    totalCount,
    loadMore,
    retry: fetchInitialData,
  };
}
