'use client';

import { motion } from 'framer-motion';
import { ActivityDay } from '@/types';
import { generateMockActivity } from '@/lib/mock-data';
import { Activity } from 'lucide-react';
import { useMemo } from 'react';

function getColor(count: number): string {
  if (count === 0) return 'bg-white/5';
  if (count === 1) return 'bg-violet-500/20';
  if (count === 2) return 'bg-violet-500/40';
  if (count === 3) return 'bg-violet-500/60';
  return 'bg-violet-500/90';
}

export default function ActivityTile() {
  const activity: ActivityDay[] = generateMockActivity();

  // Group into weeks (columns)
  const weeks: ActivityDay[][] = [];
  for (let i = 0; i < activity.length; i += 7) {
    weeks.push(activity.slice(i, i + 7));
  }

  const totalActiveDays = activity.filter((d) => d.count > 0).length;

  return (
    <article className="relative col-span-full lg:col-span-2 rounded-2xl bg-[#111114] border border-white/5 p-5 md:p-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-violet-600/6 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
            <Activity className="w-4 h-4 text-violet-400" />
          </div>
          <div>
            <h2 className="text-white text-sm font-semibold">Learning Activity</h2>
            <p className="text-white/35 text-xs mt-0.5">{totalActiveDays} active days this quarter</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-white/25">
          <span className="w-2.5 h-2.5 rounded-sm bg-white/5 inline-block" />
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-violet-500/30 inline-block" />
          <span className="w-2.5 h-2.5 rounded-sm bg-violet-500/70 inline-block" />
          <span>More</span>
        </div>
      </div>

      {/* Grid */}
      <div className="relative z-10 flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="flex flex-col gap-1">
            {week.map((day, dIdx) => (
              <motion.div
                key={day.date}
                title={`${day.date}: ${day.count} sessions`}
                className={`w-3 h-3 rounded-sm ${getColor(day.count)} flex-shrink-0 cursor-pointer hover:ring-1 hover:ring-violet-400/40 transition-all`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: wIdx * 0.015 + dIdx * 0.005,
                  duration: 0.2,
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </article>
  );
}
