import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export function ListingSkeleton() {
  return (
    <Card className="border-0 bg-white dark:bg-zinc-900">
      <CardContent className="p-0">
        <div className="relative">
          <Skeleton className="h-48 w-full rounded-t-lg" />
          <Skeleton className="absolute top-2 right-2 h-6 w-16 rounded" />
        </div>
        <div className="p-4 space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-6 w-20" />
        </div>
      </CardContent>
    </Card>
  )
}

export function ListingGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ListingSkeleton key={i} />
      ))}
    </div>
  )
}

export function ListingListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="border-0 bg-white dark:bg-zinc-900">
          <CardContent className="p-0">
            <div className="flex">
              <Skeleton className="h-32 w-32 rounded-l-lg flex-shrink-0" />
              <div className="p-4 flex-1 space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
} 