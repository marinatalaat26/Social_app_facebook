import { Card, Skeleton } from "@heroui/react";

export default function PostSkeleton() {
  return (
    <Card className="space-y-5 p-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 shadow-sm" radius="lg">
      {/* HEADER */}
      <div className="w-full flex items-center gap-3">
        <div>
          <Skeleton className="flex rounded-full w-12 h-12" />
        </div>
        <div className="w-full flex flex-col gap-2">
          <Skeleton className="h-3 w-3/5 rounded-lg" />
          <Skeleton className="h-3 w-4/5 rounded-lg" />
        </div>
      </div>

      {/* IMAGE */}
      <Skeleton className="rounded-lg overflow-hidden">
        <div className="h-48 md:h-64 w-full rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
      </Skeleton>

      {/* BODY */}
      <div className="space-y-3">
        <Skeleton className="w-3/5 rounded-lg">
          <div className="h-3 w-3/5 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
        </Skeleton>
        <Skeleton className="w-4/5 rounded-lg">
          <div className="h-3 w-4/5 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
        </Skeleton>
        <Skeleton className="w-2/5 rounded-lg">
          <div className="h-3 w-2/5 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
        </Skeleton>
      </div>
    </Card>
  );
}
