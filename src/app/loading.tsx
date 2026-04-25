import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-screen-2xl">
      {/* Hero Section Skeleton */}
      <div className="w-full h-[400px] mb-16 rounded-3xl overflow-hidden relative border border-border/50">
        <Skeleton className="absolute inset-0 w-full h-full" />
      </div>

      {/* Recommended Section Skeleton */}
      <div className="mb-16">
        <Skeleton className="h-8 w-64 mb-6 rounded-md" />
        <div className="flex gap-6 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3 min-w-[200px]">
              <Skeleton className="w-full aspect-[2/3] rounded-xl" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>

      {/* Latest Updates Section Skeleton */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-8 w-48 rounded-md" />
          <Skeleton className="h-5 w-20 rounded-md" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3 w-full">
              <Skeleton className="w-full aspect-[2/3] rounded-xl" />
              <Skeleton className="h-5 w-full mt-1" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
