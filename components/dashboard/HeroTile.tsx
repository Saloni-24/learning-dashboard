'use client';

import { motion } from 'framer-motion';
import { Flame, Zap } from 'lucide-react';

interface HeroTileProps {
  name: string;
  streak: number;
}

export default function HeroTile({ name, streak }: HeroTileProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <article className="relative col-span-full lg:col-span-2 rounded-2xl overflow-hidden bg-[#111114] border border-white/5 p-6 md:p-8 min-h-[180px] flex flex-col justify-between">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-violet-600/12 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 right-10 w-56 h-56 bg-indigo-600/10 rounded-full blur-3xl" />
        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10">
        <p className="text-white/40 text-sm font-medium mb-1 tracking-wide">{greeting}</p>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Welcome back, <span className="text-violet-300">{name}</span>
        </h1>
        <p className="text-white/40 text-sm mt-2">
          Ready to continue where you left off?
        </p>
      </div>

      {/* Streak indicator */}
      <div className="relative z-10 flex items-center gap-4 mt-6">
        <div className="flex items-center gap-2.5 bg-orange-500/10 border border-orange-500/20 rounded-xl px-4 py-2.5">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Flame className="w-5 h-5 text-orange-400" />
          </motion.div>
          <div>
            <span className="text-orange-300 font-bold text-lg leading-none">{streak}</span>
            <p className="text-orange-400/60 text-xs mt-0.5">day streak</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
          <Zap className="w-5 h-5 text-emerald-400" />
          <div>
            <span className="text-emerald-300 font-bold text-lg leading-none">2h 40m</span>
            <p className="text-emerald-400/60 text-xs mt-0.5">this week</p>
          </div>
        </div>
      </div>
    </article>
  );
}
