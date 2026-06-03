import { Course, ActivityDay } from '@/types';

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Layers',
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    title: 'System Design Fundamentals',
    progress: 42,
    icon_name: 'Network',
    created_at: '2026-01-02T00:00:00.000Z',
  },
  {
    id: '3',
    title: 'TypeScript Deep Dive',
    progress: 88,
    icon_name: 'Code2',
    created_at: '2026-01-03T00:00:00.000Z',
  },
  {
    id: '4',
    title: 'Database Architecture',
    progress: 31,
    icon_name: 'Database',
    created_at: '2026-01-04T00:00:00.000Z',
  },
];

export const MOCK_STUDENT = {
  name: 'Alex Chen',
  streak: 14,
};

// Seeded pseudo-random number generator — deterministic on server and client
function seededRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// Fixed reference date so server and client produce identical output
export function generateMockActivity(): ActivityDay[] {
  const days: ActivityDay[] = [];
  const rand = seededRand(42);
  const now = new Date('2026-06-01T00:00:00.000Z');

  for (let i = 83; i >= 0; i--) {
    const date = new Date(now);
    date.setUTCDate(now.getUTCDate() - i);
    const r = rand();
    days.push({
      date: date.toISOString().split('T')[0],
      count: r > 0.4 ? Math.floor(r * 5) : 0,
    });
  }
  return days;
}
