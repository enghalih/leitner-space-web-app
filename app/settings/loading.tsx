import { Skeleton } from "@/components/ui/skeleton";
import { TopHeader } from "@/components/shared/top-header";

export default function SettingsLoading() {
  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-28 max-w-md md:max-w-3xl lg:max-w-5xl md:ml-64 mx-auto flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <TopHeader title="Settings" backHref="/dashboard" />

        {/* Settings Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className="bg-card p-5 rounded-2xl border border-border/40 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Skeleton className="h-5 w-5 rounded-full" />
                <Skeleton className="h-5 w-28" />
              </div>
              <Skeleton className="h-5 w-5 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
