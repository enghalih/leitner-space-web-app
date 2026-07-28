import { Skeleton } from "@/components/ui/skeleton";
import { TopHeader } from "@/components/shared/top-header";

export default function TrashLoading() {
  return (
    <div className="min-h-screen px-4 py-6 pb-20 max-w-md md:max-w-4xl lg:max-w-6xl md:ml-64 mx-auto space-y-6">
      {/* Top Header */}
      <TopHeader title="Trash" backHref="/settings" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2 space-y-3">
          {[1, 2, 3].map((t) => (
            <div
              key={t}
              className="bg-card p-4 rounded-xl border border-border/40 flex items-center gap-3"
            >
              <Skeleton className="h-4 w-4 rounded" />
              <Skeleton className="h-5 flex-1" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
          ))}
        </div>

        <div className="hidden md:block md:col-span-1 bg-card p-6 rounded-2xl border border-border/40 space-y-4">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-11 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
