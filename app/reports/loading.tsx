import { Skeleton } from "@/components/ui/skeleton";
import { TopHeader } from "@/components/shared/top-header";

export default function ReportsLoading() {
  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-28 max-w-md md:max-w-4xl lg:max-w-6xl md:ml-64 mx-auto">
      {/* Top Header */}
      <TopHeader title="Reports" backHref="/dashboard" />

      <div className="space-y-6">
        {/* Total Studied Card Skeleton */}
        <div className="bg-card p-5 rounded-2xl border border-border/40 flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
          </div>
          <Skeleton className="h-12 w-12 rounded-full" />
        </div>

        {/* Leitner Box Distribution Skeleton */}
        <div className="bg-card p-5 rounded-2xl border border-border/40 space-y-4">
          <Skeleton className="h-5 w-44" />
          <div className="space-y-3">
            {[1, 2, 3, 4, 5, 6, 7].map((b) => (
              <div key={b} className="flex items-center gap-3">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-3 flex-1 rounded-full" />
                <Skeleton className="h-4 w-10" />
              </div>
            ))}
          </div>
        </div>

        {/* Deck Mastery Skeleton */}
        <div className="space-y-3">
          <Skeleton className="h-5 w-32" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((d) => (
              <div key={d} className="bg-card p-4 rounded-xl border border-border/40 space-y-3">
                <div className="flex justify-between items-center">
                  <Skeleton className="h-5 w-36" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
