import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Share2,
  Sparkles,
  Zap,
  Activity,
  Layers,
  Check,
} from 'lucide-react';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import { useToast } from '../context/ToastContext';
import { getTypeConfig } from '../utils/typeColors';
import {
  formatHeight,
  formatName,
  formatPokemonId,
  formatWeight,
  getOfficialArtwork,
} from '../utils/formatters';
import { StatBar } from '../components/StatBar';
import { AudioPlayer } from '../components/AudioPlayer';
import { FavoriteButton } from '../components/FavoriteButton';
import { CompareButton } from '../components/CompareButton';
import { ErrorState } from '../components/ErrorState';

export const PokemonDetailPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [showShiny, setShowShiny] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'stats' | 'abilities' | 'moves' | 'sprites'>('stats');

  useEffect(() => {
    setShowShiny(false);
    setActiveTab('stats');
  }, [name]);

  const { pokemon, species, isLoading, error, retry } = usePokemonDetail(name);

  const handleShare = async () => {
    const url = window.location.href;
    const title = pokemon ? `${formatName(pokemon.name)} — Pokémon Explorer` : 'Pokémon Explorer';

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: `Check out ${pokemon ? formatName(pokemon.name) : 'this Pokémon'} on Pokémon Explorer!`,
          url,
        });
        return;
      } catch {
        // User cancelled or share failed, fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      addToast({
        type: 'success',
        title: 'Link Copied to Clipboard',
        message: 'Share this link with fellow trainers!',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      addToast({
        type: 'error',
        title: 'Copy Failed',
        message: 'Please manually copy the URL from your browser address bar.',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8 pb-16 animate-pulse">
        <div className="w-32 h-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 h-96 rounded-3xl bg-slate-200 dark:bg-slate-800" />
          <div className="lg:col-span-7 h-96 rounded-3xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="py-12">
        <ErrorState
          message={error || `Could not find Pokémon "${name}".`}
          onRetry={retry}
        />
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold text-sm shadow"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Explorer</span>
          </Link>
        </div>
      </div>
    );
  }

  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const typeConfig = getTypeConfig(primaryType);

  const defaultArtwork = getOfficialArtwork(pokemon);
  const shinyArtwork =
    pokemon.sprites?.other?.['official-artwork']?.front_shiny ||
    pokemon.sprites?.front_shiny ||
    defaultArtwork;

  const currentArtwork = showShiny ? shinyArtwork : defaultArtwork;

  const heightInfo = formatHeight(pokemon.height);
  const weightInfo = formatWeight(pokemon.weight);

  // Flavor text description in English
  const englishFlavor = species?.flavor_text_entries?.find(
    f => f.language.name === 'en'
  )?.flavor_text?.replace(/[\f\n\r\t]/g, ' ') || 'A mysterious Pokémon discovered in the wild.';

  // Genus (e.g. "Flame Pokémon")
  const genus = species?.genera?.find(g => g.language.name === 'en')?.genus || 'Pokémon';

  // Base Stat Total (BST)
  const totalBST = pokemon.stats.reduce((acc, curr) => acc + curr.base_stat, 0);

  // Cries Audio
  const cryAudioUrl = pokemon.cries?.latest || pokemon.cries?.legacy;

  return (
    <div className="flex flex-col gap-6 pb-20">
      {/* Top Breadcrumb & Action Row */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-rose-500"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          <CompareButton pokemon={pokemon} size="md" showLabel />
          <FavoriteButton pokemon={pokemon} size="md" showLabel />

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-rose-500"
            aria-label="Share Pokémon page"
            title="Share or copy URL"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Main Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Hero Artwork, Types & Cry Player */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div
            className={`relative flex flex-col items-center justify-center p-8 rounded-3xl bg-gradient-to-b ${typeConfig.gradient} border ${typeConfig.border} backdrop-blur-xl shadow-xl overflow-hidden`}
          >
            {/* Ambient Background Glow */}
            <div
              className="absolute w-64 h-64 rounded-full blur-3xl opacity-40 pointer-events-none"
              style={{ backgroundColor: typeConfig.accent }}
            />

            {/* Formatted ID and Genus Badge */}
            <div className="w-full flex items-center justify-between z-10 mb-2">
              <span className="font-mono text-sm font-bold text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 px-3 py-1 rounded-xl border border-slate-200/60 dark:border-slate-800 shadow-sm">
                {formatPokemonId(pokemon.id)}
              </span>

              <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-300 shadow-sm">
                {genus}
              </span>
            </div>

            {/* Floating Official Artwork */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center my-4 z-10"
            >
              <img
                src={currentArtwork}
                alt={pokemon.name}
                className="max-w-full max-h-full object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Shiny Variant Switcher */}
            <div className="flex items-center gap-3 z-10 mt-2">
              <button
                type="button"
                onClick={() => setShowShiny(prev => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  showShiny
                    ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20'
                    : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{showShiny ? 'Shiny Form' : 'Standard Form'}</span>
              </button>
            </div>

            {/* Pokémon Title & Types */}
            <div className="text-center mt-4 z-10">
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                {formatName(pokemon.name)}
              </h1>

              <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
                {pokemon.types.map(t => {
                  const cfg = getTypeConfig(t.type.name);
                  return (
                    <span
                      key={t.type.name}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1 rounded-full border shadow-sm ${cfg.badge}`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: cfg.accent }}
                      />
                      {cfg.name}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Pokémon Audio Cry Player */}
            <div className="mt-6 z-10">
              <AudioPlayer cryUrl={cryAudioUrl} pokemonName={pokemon.name} />
            </div>
          </div>

          {/* Quick Metrics Card (Height, Weight, Exp, Catch Rate) */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Height</span>
              <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {heightInfo.metric}
              </p>
              <span className="text-xs text-slate-400 font-mono">({heightInfo.imperial})</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Weight</span>
              <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {weightInfo.metric}
              </p>
              <span className="text-xs text-slate-400 font-mono">({weightInfo.imperial})</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Base Experience</span>
              <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {pokemon.base_experience || '—'} EXP
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Base Happiness</span>
              <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {species?.base_happiness ?? 70} / 255
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Flavor text, Tabs (Stats, Abilities, Sprites, Moves) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Flavor Text Description Box */}
          <div className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">
              Pokédex Entry
            </h3>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed italic">
              “{englishFlavor}”
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
            {[
              { id: 'stats', label: 'Base Stats', icon: Activity },
              { id: 'abilities', label: 'Abilities', icon: Zap },
              { id: 'sprites', label: 'Sprites & Forms', icon: Sparkles },
              { id: 'moves', label: `Moves (${pokemon.moves.length})`, icon: Layers },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Panels */}
          <div className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm">
            {/* Tab: Base Stats */}
            {activeTab === 'stats' && (
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Base Stat Breakdown
                  </h4>
                  <span className="font-mono text-sm font-bold text-rose-500 dark:text-rose-400">
                    Total BST: {totalBST}
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  {pokemon.stats.map((st, idx) => (
                    <StatBar
                      key={st.stat.name}
                      statName={st.stat.name}
                      value={st.base_stat}
                      delay={idx * 0.1}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Abilities */}
            {activeTab === 'abilities' && (
              <div className="flex flex-col gap-4">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                  Known Abilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pokemon.abilities.map(ab => (
                    <div
                      key={ab.ability.name}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base font-bold text-slate-900 dark:text-white">
                          {formatName(ab.ability.name)}
                        </span>
                        {ab.is_hidden && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                            Hidden Ability
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Slot #{ab.slot}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Sprites Gallery */}
            {activeTab === 'sprites' && (
              <div className="flex flex-col gap-4">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Sprite Variations
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Front Default', src: pokemon.sprites?.front_default },
                    { label: 'Back Default', src: pokemon.sprites?.back_default },
                    { label: 'Front Shiny', src: pokemon.sprites?.front_shiny },
                    { label: 'Back Shiny', src: pokemon.sprites?.back_shiny },
                  ].map(
                    (sprite, i) =>
                      sprite.src && (
                        <div
                          key={i}
                          className="flex flex-col items-center p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60"
                        >
                          <img
                            src={sprite.src}
                            alt={sprite.label}
                            className="w-24 h-24 object-contain"
                          />
                          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-2 text-center">
                            {sprite.label}
                          </span>
                        </div>
                      )
                  )}
                </div>
              </div>
            )}

            {/* Tab: Moves */}
            {activeTab === 'moves' && (
              <div className="flex flex-col gap-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Movepool ({pokemon.moves.length} Moves)
                </h4>
                <div className="flex flex-wrap gap-2 max-h-80 overflow-y-auto pr-2">
                  {pokemon.moves.map(m => (
                    <span
                      key={m.move.name}
                      className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      {formatName(m.move.name)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
