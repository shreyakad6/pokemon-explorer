import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Square, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface AudioPlayerProps {
  cryUrl?: string;
  pokemonName: string;
  className?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  cryUrl,
  pokemonName,
  className = '',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Stop and reset if cryUrl changes
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setHasError(false);
    }
  }, [cryUrl]);

  if (!cryUrl || hasError) {
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-400 text-xs font-medium ${className}`}>
        <VolumeX className="w-4 h-4 text-slate-400" />
        <span>Audio Cry Unavailable</span>
      </div>
    );
  }

  const togglePlay = () => {
    if (!audioRef.current) {
      const audio = new Audio(cryUrl);
      audioRef.current = audio;

      audio.onplay = () => {
        setIsPlaying(true);
        setIsLoading(false);
      };

      audio.onended = () => {
        setIsPlaying(false);
      };

      audio.onerror = () => {
        setHasError(true);
        setIsPlaying(false);
        setIsLoading(false);
      };
    }

    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      audioRef.current
        .play()
        .then(() => {
          setIsLoading(false);
        })
        .catch(err => {
          console.warn('Audio play error:', err);
          setHasError(true);
          setIsLoading(false);
          setIsPlaying(false);
        });
    }
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        onClick={togglePlay}
        disabled={isLoading}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm border focus:outline-none focus:ring-2 focus:ring-rose-500 ${
          isPlaying
            ? 'bg-rose-500 text-white border-rose-500 shadow-rose-500/25 ring-2 ring-rose-500/20'
            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
        }`}
        aria-label={`Play ${pokemonName} cry audio`}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
        ) : isPlaying ? (
          <Square className="w-4 h-4 fill-white" />
        ) : (
          <Volume2 className="w-4 h-4 text-rose-500" />
        )}
        <span>{isPlaying ? 'Playing Cry...' : 'Play Pokémon Cry'}</span>

        {/* Audio Waveform Micro-animation */}
        {isPlaying && (
          <div className="flex items-center gap-0.5 ml-1">
            <span className="w-0.5 h-3 bg-white rounded-full animate-bounce [animation-delay:0ms]" />
            <span className="w-0.5 h-4 bg-white rounded-full animate-bounce [animation-delay:150ms]" />
            <span className="w-0.5 h-2 bg-white rounded-full animate-bounce [animation-delay:300ms]" />
          </div>
        )}
      </motion.button>
    </div>
  );
};
