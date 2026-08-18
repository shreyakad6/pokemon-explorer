export interface PokemonTypeSlot {
  slot: number;
  type: {
    name: PokemonTypeName;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: 'hp' | 'attack' | 'defense' | 'special-attack' | 'special-defense' | 'speed';
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonMove {
  move: {
    name: string;
    url: string;
  };
}

export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
  front_female?: string | null;
  back_default: string | null;
  back_shiny: string | null;
  other?: {
    'official-artwork'?: {
      front_default: string | null;
      front_shiny?: string | null;
    };
    home?: {
      front_default: string | null;
      front_shiny?: string | null;
    };
    showdown?: {
      front_default?: string | null;
      back_default?: string | null;
    };
  };
}

export interface PokemonCries {
  latest?: string;
  legacy?: string;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number; // in decimeters
  weight: number; // in hectograms
  base_experience: number;
  types: PokemonTypeSlot[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  moves: PokemonMove[];
  sprites: PokemonSprites;
  cries?: PokemonCries;
  species?: {
    name: string;
    url: string;
  };
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonTypeResponse {
  id: number;
  name: PokemonTypeName;
  pokemon: {
    pokemon: PokemonListItem;
    slot: number;
  }[];
}

export interface SpeciesFlavorText {
  flavor_text: string;
  language: { name: string };
  version: { name: string };
}

export interface SpeciesGenus {
  genus: string;
  language: { name: string };
}

export interface PokemonSpecies {
  id: number;
  name: string;
  flavor_text_entries: SpeciesFlavorText[];
  genera: SpeciesGenus[];
  capture_rate: number;
  base_happiness: number;
  is_legendary: boolean;
  is_mythical: boolean;
  evolution_chain: {
    url: string;
  };
}

export type PokemonTypeName =
  | 'normal'
  | 'fire'
  | 'water'
  | 'electric'
  | 'grass'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy';

export type SortOption = 'id' | 'name' | 'hp' | 'attack' | 'defense' | 'speed';
