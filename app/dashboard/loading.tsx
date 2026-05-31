import { CourseCardSkeleton, HeroTileSkeleton, SkeletonTile } from "@/components/ui/Skeletons";

export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-24 md:pb-6 animate-pulse-slow">
      <HeroTileSkeleton />
      <SkeletonTile className="h-48" />
      {Array.from({ length: 4 }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
      <SkeletonTile className="h-48 md:col-span-2 lg:col-span-1" />
    </div>
  );
}
