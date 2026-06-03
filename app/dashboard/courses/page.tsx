'use client';

import { motion } from 'framer-motion';
import { resolveIcon } from '@/lib/icons';
import { MOCK_COURSES } from '@/lib/mock-data';
import ProgressBar from '@/components/ui/ProgressBar';
import { Clock, BookOpen, Filter } from 'lucide-react';

const CARD_COLORS = [
  { icon: 'text-violet-400', bg: 'bg-violet-500/10', border: 'hover:border-violet-500/30', progress: 'violet' },
  { icon: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'hover:border-emerald-500/30', progress: 'emerald' },
  { icon: 'text-orange-400', bg: 'bg-orange-500/10', border: 'hover:border-orange-500/30', progress: 'orange' },
  { icon: 'text-blue-400', bg: 'bg-blue-500/10', border: 'hover:border-blue-500/30', progress: 'blue' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 280, damping: 24 } },
};

export default function CoursesPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">My Courses</h1>
          <p className="text-white/40 text-sm mt-0.5">{MOCK_COURSES.length} courses enrolled</p>
        </div>
        <button className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white/50 text-sm hover:text-white/80 hover:bg-white/8 transition-colors">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'In Progress', value: '4', color: 'text-violet-400' },
          { label: 'Completed', value: '12', color: 'text-emerald-400' },
          { label: 'Hours Left', value: '38', color: 'text-orange-400' },
        ].map((s) => (
          <div key={s.label} className="bg-[#111114] border border-white/5 rounded-2xl p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-white/35 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Course list */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4"
      >
        {MOCK_COURSES.map((course, index) => {
          const Icon = resolveIcon(course.icon_name);
          const color = CARD_COLORS[index % CARD_COLORS.length];
          const lessonsTotal = 24;
          const lessonsDone = Math.floor((course.progress / 100) * lessonsTotal);

          return (
            <motion.article
              key={course.id}
              variants={item}
              whileHover={{ scale: 1.015, y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`relative bg-[#111114] border border-white/5 ${color.border} rounded-2xl p-5 flex gap-4 overflow-hidden cursor-pointer group transition-colors duration-300`}
            >
              <div className={`w-12 h-12 rounded-xl ${color.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <Icon className={`w-6 h-6 ${color.icon}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-sm mb-1">{course.title}</h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex items-center gap-1 text-white/35 text-xs">
                    <BookOpen className="w-3 h-3" />
                    {lessonsDone}/{lessonsTotal} lessons
                  </span>
                  <span className="flex items-center gap-1 text-white/35 text-xs">
                    <Clock className="w-3 h-3" />
                    {Math.floor((100 - course.progress) * 0.4)}h left
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-white/35 text-xs">Progress</span>
                    <span className={`text-xs font-semibold ${color.icon}`}>{course.progress}%</span>
                  </div>
                  <ProgressBar value={course.progress} color={color.progress} />
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </main>
  );
}
