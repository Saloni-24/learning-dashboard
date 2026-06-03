'use client';

import { motion } from 'framer-motion';
import { Course } from '@/types';
import { resolveIcon } from '@/lib/icons';
import ProgressBar from '@/components/ui/ProgressBar';

const CARD_COLORS = [
  { icon: 'text-violet-400', bg: 'bg-violet-500/10', border: 'hover:border-violet-500/30', progress: 'violet' },
  { icon: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'hover:border-emerald-500/30', progress: 'emerald' },
  { icon: 'text-orange-400', bg: 'bg-orange-500/10', border: 'hover:border-orange-500/30', progress: 'orange' },
  { icon: 'text-blue-400', bg: 'bg-blue-500/10', border: 'hover:border-blue-500/30', progress: 'blue' },
];

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const Icon = resolveIcon(course.icon_name);
  const color = CARD_COLORS[index % CARD_COLORS.length];

  return (
    <motion.article
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative rounded-2xl bg-[#111114] border border-white/5 ${color.border} p-5 flex flex-col gap-4 overflow-hidden cursor-pointer group transition-colors duration-300`}
    >
      {/* Gradient mesh background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }}
        />
        {/* Subtle grain */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl ${color.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${color.icon}`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-white text-sm font-semibold leading-snug mb-3 truncate">
          {course.title}
        </h3>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-white/35 text-xs">Progress</span>
            <span className={`text-xs font-semibold ${color.icon}`}>{course.progress}%</span>
          </div>
          <ProgressBar value={course.progress} color={color.progress} />
        </div>
      </div>

      {/* Continue button hint on hover */}
      <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span className="text-xs text-white/40">Continue →</span>
      </div>
    </motion.article>
  );
}
