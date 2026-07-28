import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Plus } from "lucide-react";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-32 max-w-md md:max-w-4xl lg:max-w-6xl md:ml-64 mx-auto flex flex-col justify-between">
      <div>
        {/* Header Skeleton */}
        <header className="flex items-center justify-between mb-6">
          <Skeleton className="h-7 w-28" />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 font-bold text-orange-500/50">
              <Flame className="w-4 h-4 fill-current text-orange-500/50" />
              <Skeleton className="h-5 w-6 rounded" />
            </div>
            <div className="w-10 h-10 rounded-full bg-card border border-border/40 flex items-center justify-center text-muted-foreground opacity-60">
              <Plus className="w-5 h-5" />
            </div>
          </div>
        </header>

        {/* Decks Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-card p-5 rounded-2xl border border-border/40 space-y-4"
            >
              <div className="flex justify-between items-start">
                <Skeleton className="h-6 w-36" />
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
