export function SkeletonTile({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden bg-bg-surface border border-border-subtle ${className}`}
    >
      <div className="shimmer-bg absolute inset-0" />
    </div>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="relative rounded-2xl overflow-hidden bg-bg-surface border border-border-subtle p-5 space-y-4">
      <div className="shimmer-bg absolute inset-0" />
      <div className="relative flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl bg-white/5" />
        <div className="w-7 h-7 rounded-lg bg-white/5" />
      </div>
      <div className="relative space-y-2">
        <div className="h-4 w-3/4 rounded bg-white/5" />
        <div className="h-3 w-1/3 rounded bg-white/5" />
      </div>
      <div className="relative space-y-1.5">
        <div className="flex justify-between">
          <div className="h-2.5 w-12 rounded bg-white/5" />
          <div className="h-2.5 w-8 rounded bg-white/5" />
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/5" />
      </div>
    </div>
  );
}

export function HeroTileSkeleton() {
  return (
    <div className="relative col-span-2 rounded-2xl overflow-hidden bg-bg-surface border border-border-subtle p-8">
      <div className="shimmer-bg absolute inset-0" />
      <div className="relative space-y-3">
        <div className="h-3 w-40 rounded bg-white/5" />
        <div className="h-8 w-64 rounded bg-white/5" />
        <div className="h-4 w-80 rounded bg-white/5" />
      </div>
    </div>
  );
}
