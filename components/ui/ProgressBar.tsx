'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0–100
  color?: string;
}

export default function ProgressBar({ value, color = 'violet' }: ProgressBarProps) {
  const colorMap: Record<string, string> = {
    violet: 'from-violet-500 to-indigo-500',
    emerald: 'from-emerald-500 to-teal-500',
    orange: 'from-orange-500 to-amber-500',
    blue: 'from-blue-500 to-cyan-500',
  };

  const gradient = colorMap[color] ?? colorMap.violet;

  return (
    <div className="relative w-full h-1.5 bg-white/8 rounded-full overflow-hidden">
      <motion.div
        className={`absolute top-0 left-0 h-full rounded-full bg-gradient-to-r ${gradient}`}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
      />
    </div>
  );
}
