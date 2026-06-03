import { CourseGridSkeleton } from '@/components/ui/Skeletons';

export default function Loading() {
  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {/* Hero skeleton */}
        <div className="col-span-2 h-44 rounded-2xl bg-[#111114] border border-white/5 animate-pulse" />
        {/* Stats skeleton */}
        <div className="col-span-2 md:col-span-1 h-36 rounded-2xl bg-[#111114] border border-white/5 animate-pulse" />
        {/* Activity skeleton */}
        <div className="col-span-2 md:col-span-1 h-36 rounded-2xl bg-[#111114] border border-white/5 animate-pulse" />
        {/* Course label */}
        <div className="col-span-2 h-3 w-24 rounded bg-white/5 animate-pulse" />
        {/* Course grid skeleton */}
        <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
          <CourseGridSkeleton />
        </div>
      </div>
    </main>
  );
}
