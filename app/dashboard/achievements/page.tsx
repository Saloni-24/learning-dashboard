'use client';

import { motion } from 'framer-motion';
import { Trophy, Star, Zap, Flame, Target, BookOpen, Lock } from 'lucide-react';

const ACHIEVEMENTS = [
  { id: 1, icon: Flame,    title: 'On Fire',         desc: '7-day learning streak',         earned: true,  color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
  { id: 2, icon: Star,     title: 'First Step',      desc: 'Complete your first lesson',    earned: true,  color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
  { id: 3, icon: Zap,      title: 'Speed Learner',   desc: 'Finish a course in under 7 days', earned: true, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
  { id: 4, icon: BookOpen, title: 'Bookworm',        desc: 'Enroll in 5 courses',           earned: true,  color: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/20' },
  { id: 5, icon: Target,   title: 'Sharpshooter',    desc: 'Score 100% on a quiz',          earned: false, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  { id: 6, icon: Trophy,   title: 'Champion',        desc: 'Complete 10 courses',           earned: false, color: 'text-amber-400',  bg: 'bg-amber-500/10',  border: 'border-amber-500/20' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring' as const, stiffness: 300, damping: 22 } },
};

export default function AchievementsPage() {
  const earned = ACHIEVEMENTS.filter((a) => a.earned).length;

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">Achievements</h1>
        <p className="text-white/40 text-sm mt-0.5">{earned} of {ACHIEVEMENTS.length} unlocked</p>
      </div>

      {/* Progress bar */}
      <div className="bg-[#111114] border border-white/5 rounded-2xl p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white/60 text-sm font-medium">Overall Progress</span>
          <span className="text-violet-400 font-bold text-sm">{Math.round((earned / ACHIEVEMENTS.length) * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
            initial={{ width: 0 }}
            animate={{ width: `${(earned / ACHIEVEMENTS.length) * 100}%` }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          />
        </div>
      </div>

      {/* Achievements grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        {ACHIEVEMENTS.map((a) => {
          const Icon = a.earned ? a.icon : Lock;
          return (
            <motion.article
              key={a.id}
              variants={item}
              whileHover={a.earned ? { scale: 1.03, y: -2 } : {}}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`relative bg-[#111114] border rounded-2xl p-5 flex items-start gap-4 transition-colors duration-300 ${
                a.earned ? `${a.border} hover:bg-white/3` : 'border-white/5 opacity-50'
              }`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${a.earned ? a.bg : 'bg-white/5'}`}>
                <Icon className={`w-5 h-5 ${a.earned ? a.color : 'text-white/25'}`} />
              </div>
              <div>
                <h3 className={`font-semibold text-sm ${a.earned ? 'text-white' : 'text-white/40'}`}>{a.title}</h3>
                <p className="text-white/35 text-xs mt-0.5">{a.desc}</p>
                {a.earned && (
                  <span className="inline-block mt-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md px-2 py-0.5">
                    ✓ Earned
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </main>
  );
}
