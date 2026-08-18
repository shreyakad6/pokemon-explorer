export function formatPokemonId(id: number): string {
  return `#${id.toString().padStart(3, '0')}`;
}

export function formatName(name: string): string {
  if (!name) return '';
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function formatHeight(decimeters: number): { metric: string; imperial: string } {
  const meters = decimeters / 10;
  const totalInches = meters * 39.3701;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return {
    metric: `${meters.toFixed(1)} m`,
    imperial: `${feet}' ${inches}"`,
  };
}

export function formatWeight(hectograms: number): { metric: string; imperial: string } {
  const kg = hectograms / 10;
  const lbs = kg * 2.20462;
  return {
    metric: `${kg.toFixed(1)} kg`,
    imperial: `${lbs.toFixed(1)} lbs`,
  };
}

export function getStatLabel(statName: string): string {
  switch (statName.toLowerCase()) {
    case 'hp':
      return 'HP';
    case 'attack':
      return 'ATK';
    case 'defense':
      return 'DEF';
    case 'special-attack':
      return 'SP.ATK';
    case 'special-defense':
      return 'SP.DEF';
    case 'speed':
      return 'SPD';
    default:
      return statName.toUpperCase();
  }
}

export function getStatColor(baseStat: number): {
  barColor: string;
  badgeBg: string;
  textColor: string;
  label: string;
} {
  if (baseStat < 50) {
    return {
      barColor: 'bg-rose-500',
      badgeBg: 'bg-rose-500/10 border-rose-500/30',
      textColor: 'text-rose-600 dark:text-rose-400',
      label: 'Low',
    };
  }
  if (baseStat < 80) {
    return {
      barColor: 'bg-amber-500',
      badgeBg: 'bg-amber-500/10 border-amber-500/30',
      textColor: 'text-amber-600 dark:text-amber-400',
      label: 'Average',
    };
  }
  if (baseStat < 110) {
    return {
      barColor: 'bg-emerald-500',
      badgeBg: 'bg-emerald-500/10 border-emerald-500/30',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      label: 'Good',
    };
  }
  if (baseStat < 140) {
    return {
      barColor: 'bg-cyan-500',
      badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
      textColor: 'text-cyan-600 dark:text-cyan-400',
      label: 'Great',
    };
  }
  return {
    barColor: 'bg-purple-500',
    badgeBg: 'bg-purple-500/10 border-purple-500/30',
    textColor: 'text-purple-600 dark:text-purple-400',
    label: 'Godlike',
  };
}

export function getOfficialArtwork(pokemon: { sprites: any }): string {
  return (
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.other?.home?.front_default ||
    pokemon.sprites?.front_default ||
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'
  );
}
