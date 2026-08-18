import React from 'react';
import { motion } from 'framer-motion';
import { getStatColor, getStatLabel } from '../utils/formatters';

interface StatBarProps {
  statName: string;
  value: number;
  max?: number;
  delay?: number;
  showCategory?: boolean;
}

export const StatBar: React.FC<StatBarProps> = ({
  statName,
  value,
  max = 255,
  delay = 0,
  showCategory = true,
}) => {
  const label = getStatLabel(statName);
  const colorInfo = getStatColor(value);
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex items-center justify-between text-xs sm:text-sm">
        <div className="flex items-center gap-2 font-semibold">
          <span className="w-16 font-mono text-slate-500 dark:text-slate-400">
            {label}
          </span>
          <span className="font-bold text-slate-900 dark:text-white font-mono min-w-8">
            {value}
          </span>
        </div>

        {showCategory && (
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${colorInfo.badgeBg} ${colorInfo.textColor}`}>
            {colorInfo.label}
          </span>
        )}
      </div>

      {/* Progress Track */}
      <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800/80 overflow-hidden relative shadow-inner">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, delay, ease: 'easeOut' }}
          className={`h-full rounded-full ${colorInfo.barColor} shadow-sm`}
        />
      </div>
    </div>
  );
};
