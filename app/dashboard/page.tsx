import { Suspense } from 'react';
import { getCourses } from '@/lib/queries';
import { MOCK_STUDENT } from '@/lib/mock-data';
import HeroTile from '@/components/dashboard/HeroTile';
import CourseGrid from '@/components/dashboard/CourseGrid';
import ActivityTile from '@/components/dashboard/ActivityTile';
import StatsTile from '@/components/dashboard/StatsTile';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { CourseGridSkeleton } from '@/components/ui/Skeletons';

async function CoursesSection() {
  const { data: courses, error } = await getCourses();

  return (
    <>
      {error && <ErrorBanner message={error} />}
      <CourseGrid courses={courses} />
    </>
  );
}

export default function DashboardPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
      <div
        className="grid gap-3 md:gap-4"
        style={{
          gridTemplateColumns: 'repeat(2, 1fr)',
        }}
      >
        {/* Hero tile - full width */}
        <div className="col-span-2 lg:col-span-2">
          <HeroTile name={MOCK_STUDENT.name} streak={MOCK_STUDENT.streak} />
        </div>

        {/* Stats tile */}
        <div className="col-span-2 md:col-span-1">
          <StatsTile />
        </div>

        {/* Activity tile */}
        <div className="col-span-2 md:col-span-1">
          <ActivityTile />
        </div>

        {/* Section heading */}
        <div className="col-span-2">
          <h2 className="text-white/50 text-xs font-medium uppercase tracking-widest">
            Active Courses
          </h2>
        </div>

        {/* Courses grid */}
        <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
          <Suspense fallback={<CourseGridSkeleton />}>
            <CoursesSection />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
