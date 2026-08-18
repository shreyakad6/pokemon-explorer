import { useState, useEffect, useCallback } from 'react';
import type { Pokemon, PokemonSpecies } from '../types/pokemon';
import { pokemonApi } from '../services/pokemonApi';

export function usePokemonDetail(nameOrId: string | undefined) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [species, setSpecies] = useState<PokemonSpecies | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDetail = useCallback(async () => {
    if (!nameOrId) {
      setError('No Pokémon specified.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const pokemonData = await pokemonApi.getPokemon(nameOrId);
      setPokemon(pokemonData);

      // Fetch species data non-blockingly for flavor text and species metadata
      try {
        const speciesData = await pokemonApi.getPokemonSpecies(pokemonData.id);
        setSpecies(speciesData);
      } catch (speciesErr) {
        console.warn('Species fetch failed, continuing with basic details', speciesErr);
        setSpecies(null);
      }
    } catch (err: any) {
      console.error('Pokemon detail fetch error:', err);
      setError(err.message || `Could not find Pokémon "${nameOrId}".`);
      setPokemon(null);
      setSpecies(null);
    } finally {
      setIsLoading(false);
    }
  }, [nameOrId]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return {
    pokemon,
    species,
    isLoading,
    error,
    retry: fetchDetail,
  };
}
