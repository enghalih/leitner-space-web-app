import { Skeleton } from "@/components/ui/skeleton";
import { TopHeader } from "@/components/shared/top-header";

export default function StudyLoading() {
  return (
    <div className="min-h-screen bg-background px-4 py-6 max-w-md md:max-w-4xl lg:max-w-6xl md:ml-64 mx-auto flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <TopHeader title="Study Mode" backHref="/dashboard" />

        {/* Mobile Skeleton */}
        <div className="block md:hidden space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
          </div>

          <Skeleton className="w-full h-[380px] rounded-2xl" />
          <Skeleton className="h-12 w-full rounded-full" />
        </div>

        {/* Desktop 2-Column Skeleton */}
        <div className="hidden md:grid grid-cols-5 gap-8 items-start mb-6">
          <Skeleton className="col-span-3 h-[460px] rounded-2xl" />
          <div className="col-span-2 bg-card p-6 rounded-2xl border border-border/40 space-y-6">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-2 w-full rounded-full" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-14 w-full rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
