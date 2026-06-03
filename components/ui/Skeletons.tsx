export function CourseSkeleton() {
  return (
    <div className="rounded-2xl bg-[#111114] border border-white/5 p-5 flex flex-col gap-4 animate-pulse">
      <div className="w-10 h-10 rounded-xl bg-white/5" />
      <div className="flex-1 space-y-3">
        <div className="h-3.5 bg-white/5 rounded-lg w-3/4" />
        <div className="space-y-2">
          <div className="flex justify-between">
            <div className="h-2.5 bg-white/5 rounded w-12" />
            <div className="h-2.5 bg-white/5 rounded w-8" />
          </div>
          <div className="h-1.5 bg-white/5 rounded-full w-full" />
        </div>
      </div>
    </div>
  );
}

export function CourseGridSkeleton() {
  return (
    <div className="contents">
      {Array.from({ length: 4 }).map((_, i) => (
        <CourseSkeleton key={i} />
      ))}
    </div>
  );
}
