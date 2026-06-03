'use client';

import { motion } from 'framer-motion';
import { MOCK_STUDENT } from '@/lib/mock-data';
import { Flame, MapPin, Calendar, Edit2, GitBranch, Link, Globe } from 'lucide-react';
import ProgressBar from '@/components/ui/ProgressBar';

const SKILLS = [
  { name: 'React',      level: 82, color: 'blue' },
  { name: 'TypeScript', level: 74, color: 'violet' },
  { name: 'Node.js',    level: 61, color: 'emerald' },
  { name: 'Databases',  level: 45, color: 'orange' },
];

const SOCIAL = [GitBranch, Link, Globe];

export default function ProfilePage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
      <div className="max-w-2xl mx-auto space-y-4">

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="bg-[#111114] border border-white/5 rounded-2xl p-6"
        >
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-violet-500/20">
                {MOCK_STUDENT.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">{MOCK_STUDENT.name}</h1>
                <p className="text-white/40 text-sm">Full-Stack Developer</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-white/30 text-xs">
                    <MapPin className="w-3 h-3" /> San Francisco, CA
                  </span>
                  <span className="flex items-center gap-1 text-white/30 text-xs">
                    <Calendar className="w-3 h-3" /> Joined Jan 2025
                  </span>
                </div>
              </div>
            </div>
            <button className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white/50 text-xs hover:text-white/80 hover:bg-white/8 transition-colors">
              <Edit2 className="w-3.5 h-3.5" /> Edit
            </button>
          </div>

          <p className="text-white/50 text-sm leading-relaxed mb-5">
            Passionate about building scalable web applications. Currently deepening my knowledge in system design and advanced React patterns.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-xl px-3 py-2">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-orange-300 font-bold text-sm">{MOCK_STUDENT.streak}</span>
              <span className="text-orange-400/60 text-xs">day streak</span>
            </div>
            <div className="flex items-center gap-2 ml-2">
              {SOCIAL.map((Icon, i) => (
                <button key={i} className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/8 transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.1 }}
          className="bg-[#111114] border border-white/5 rounded-2xl p-6"
        >
          <h2 className="text-white font-semibold text-sm mb-5">Skill Levels</h2>
          <div className="space-y-4">
            {SKILLS.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-white/60 text-sm">{skill.name}</span>
                  <span className="text-white/40 text-xs font-medium">{skill.level}%</span>
                </div>
                <ProgressBar value={skill.level} color={skill.color} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.18 }}
          className="grid grid-cols-3 gap-3"
        >
          {[
            { label: 'Courses Done', value: '12' },
            { label: 'Hours Learned', value: '47' },
            { label: 'Certificates', value: '3' },
          ].map((s) => (
            <div key={s.label} className="bg-[#111114] border border-white/5 rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-white/35 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </main>
  );
}
