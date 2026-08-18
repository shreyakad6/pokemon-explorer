import type {
  Pokemon,
  PokemonListResponse,
  PokemonSpecies,
  PokemonTypeName,
  PokemonTypeResponse,
} from '../types/pokemon';

const API_BASE = 'https://pokeapi.co/api/v2';

// In-memory memory cache for lightning-fast repeated queries
const cache = new Map<string, any>();

async function fetchWithCache<T>(url: string, signal?: AbortSignal): Promise<T> {
  if (cache.has(url)) {
    return cache.get(url) as T;
  }

  const response = await fetch(url, { signal });
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Resource not found (${response.status})`);
    }
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  cache.set(url, data);
  return data;
}

export const pokemonApi = {
  /**
   * Fetch a paginated list of Pokemon
   */
  async getPokemonList(
    limit: number = 20,
    offset: number = 0,
    signal?: AbortSignal
  ): Promise<PokemonListResponse> {
    const url = `${API_BASE}/pokemon?limit=${limit}&offset=${offset}`;
    return fetchWithCache<PokemonListResponse>(url, signal);
  },

  /**
   * Fetch detailed Pokemon data by name or numeric ID
   */
  async getPokemon(nameOrId: string | number, signal?: AbortSignal): Promise<Pokemon> {
    const cleanId = String(nameOrId).toLowerCase().trim();
    const url = `${API_BASE}/pokemon/${cleanId}`;
    return fetchWithCache<Pokemon>(url, signal);
  },

  /**
   * Fetch a list of Pokemon belonging to a specific type
   */
  async getPokemonByType(
    type: PokemonTypeName,
    signal?: AbortSignal
  ): Promise<PokemonTypeResponse> {
    const url = `${API_BASE}/type/${type.toLowerCase()}`;
    return fetchWithCache<PokemonTypeResponse>(url, signal);
  },

  /**
   * Fetch species information (flavor text, genera, evolution chain)
   */
  async getPokemonSpecies(
    nameOrId: string | number,
    signal?: AbortSignal
  ): Promise<PokemonSpecies> {
    const cleanId = String(nameOrId).toLowerCase().trim();
    const url = `${API_BASE}/pokemon-species/${cleanId}`;
    return fetchWithCache<PokemonSpecies>(url, signal);
  },

  /**
   * Fetch multiple detailed Pokemon objects concurrently with batch safety
   */
  async getPokemonBatch(
    identifiers: (string | number)[],
    signal?: AbortSignal
  ): Promise<Pokemon[]> {
    const promises = identifiers.map(id =>
      this.getPokemon(id, signal).catch(err => {
        console.warn(`Failed to fetch Pokemon: ${id}`, err);
        return null;
      })
    );
    const results = await Promise.all(promises);
    return results.filter((p): p is Pokemon => p !== null);
  },
};
