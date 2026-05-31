import { Suspense } from "react";
import { getCourses } from "@/lib/data";
import BentoGrid from "@/components/dashboard/BentoGrid";
import { CourseCardSkeleton, HeroTileSkeleton, SkeletonTile } from "@/components/ui/Skeletons";

// Force dynamic to always fetch fresh data
export const dynamic = "force-dynamic";

async function DashboardContent() {
  const courses = await getCourses();
  return <BentoGrid courses={courses} />;
}

function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-24 md:pb-6">
      <HeroTileSkeleton />
      <SkeletonTile className="h-48" />
      {Array.from({ length: 4 }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
      <SkeletonTile className="h-48 md:col-span-2 lg:col-span-1" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
