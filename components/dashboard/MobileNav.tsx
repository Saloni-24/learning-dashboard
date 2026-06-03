'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, Trophy, User, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard',    icon: LayoutDashboard, href: '/dashboard' },
  { id: 'courses',      icon: BookOpen,        href: '/dashboard/courses' },
  { id: 'achievements', icon: Trophy,          href: '/dashboard/achievements' },
  { id: 'profile',      icon: User,            href: '/dashboard/profile' },
  { id: 'settings',     icon: Settings,        href: '/dashboard/settings' },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0d0d0f]/95 backdrop-blur-xl border-t border-white/5 px-2 py-2">
      <div className="flex items-center justify-around max-w-sm mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.id}
              href={item.href}
              className="relative flex items-center justify-center w-12 h-12 rounded-xl"
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-active"
                  className="absolute inset-0 bg-violet-500/15 rounded-xl"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                className={`w-5 h-5 relative z-10 transition-colors duration-150 ${
                  isActive ? 'text-violet-400' : 'text-white/35'
                }`}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
