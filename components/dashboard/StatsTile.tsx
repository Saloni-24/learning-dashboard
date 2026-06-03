'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Clock, CheckCircle } from 'lucide-react';

const STATS = [
  { label: 'Courses Active', value: '4', icon: TrendingUp, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { label: 'Hours Learned', value: '47', icon: Clock, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { label: 'Completed', value: '12', icon: CheckCircle, color: 'text-blue-400', bg: 'bg-blue-500/10' },
];

export default function StatsTile() {
  return (
    <article className="col-span-full lg:col-span-1 rounded-2xl bg-[#111114] border border-white/5 p-5 flex flex-col gap-4">
      <h2 className="text-white/60 text-xs font-medium uppercase tracking-widest">Overview</h2>
      <div className="flex flex-col gap-3">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 + 0.4, duration: 0.3 }}
              className="flex items-center gap-3"
            >
              <div className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white/40 text-xs">{stat.label}</p>
              </div>
              <span className="text-white font-bold text-xl">{stat.value}</span>
            </motion.div>
          );
        })}
      </div>
    </article>
  );
}
