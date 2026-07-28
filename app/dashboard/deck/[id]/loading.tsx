import { Skeleton } from "@/components/ui/skeleton";
import { TopHeader } from "@/components/shared/top-header";

export default function DeckDetailLoading() {
  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-28 max-w-md md:max-w-4xl lg:max-w-6xl md:ml-64 mx-auto space-y-6">
      {/* Top Header */}
      <TopHeader title="Deck Cards" backHref="/dashboard" />

      {/* Filter Cards Section Skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-12 w-full rounded-full" />
        <div className="flex justify-between gap-1">
          {[1, 2, 3, 4, 5, 6, 7].map((b) => (
            <Skeleton key={b} className="h-10 w-10 rounded-full" />
          ))}
        </div>
      </div>

      {/* Cards Grid Skeleton */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[1, 2, 3, 4, 5, 6].map((c) => (
            <div key={c} className="bg-card p-4 rounded-xl border border-border/40 flex items-center justify-between">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-6 w-12 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
