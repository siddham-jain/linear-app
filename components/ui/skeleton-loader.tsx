import { Skeleton } from '@/components/ui/skeleton';

/**
 * Issue row skeleton for list view
 */
export function IssueRowSkeleton() {
   return (
      <div className="flex items-center gap-3 h-11 px-3 border-b border-border/50">
         <Skeleton className="h-5 w-5 rounded" />
         <Skeleton className="h-4 w-20" />
         <Skeleton className="h-4 flex-1 max-w-md" />
         <Skeleton className="h-6 w-24 rounded-full" />
         <Skeleton className="h-5 w-5 rounded-full" />
         <Skeleton className="h-5 w-16" />
      </div>
   );
}

/**
 * Issue card skeleton for Kanban view
 */
export function IssueCardSkeleton() {
   return (
      <div className="p-3 rounded-lg border border-border bg-card">
         <div className="space-y-2">
            <div className="flex items-center justify-between">
               <Skeleton className="h-3 w-16" />
               <Skeleton className="h-4 w-4 rounded" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <div className="flex items-center gap-2 pt-2">
               <Skeleton className="h-5 w-5 rounded-full" />
               <Skeleton className="h-5 w-16 rounded-full" />
            </div>
         </div>
      </div>
   );
}

/**
 * Kanban column skeleton
 */
export function KanbanColumnSkeleton() {
   return (
      <div className="flex-shrink-0 w-80 bg-sidebar/30 rounded-lg p-3">
         <div className="flex items-center justify-between mb-3">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-8" />
         </div>
         <div className="space-y-2">
            <IssueCardSkeleton />
            <IssueCardSkeleton />
            <IssueCardSkeleton />
         </div>
      </div>
   );
}

/**
 * Project card skeleton
 */
export function ProjectCardSkeleton() {
   return (
      <div className="p-4 rounded-lg border border-border bg-card">
         <div className="space-y-3">
            <div className="flex items-start justify-between">
               <div className="flex items-center gap-2">
                  <Skeleton className="h-8 w-8 rounded" />
                  <Skeleton className="h-5 w-32" />
               </div>
               <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
            <div className="flex items-center justify-between">
               <Skeleton className="h-4 w-24" />
               <Skeleton className="h-4 w-16" />
            </div>
         </div>
      </div>
   );
}

/**
 * Team card skeleton
 */
export function TeamCardSkeleton() {
   return (
      <div className="p-4 rounded-lg border border-border bg-card">
         <div className="space-y-3">
            <div className="flex items-center gap-3">
               <Skeleton className="h-10 w-10 rounded" />
               <div className="flex-1">
                  <Skeleton className="h-5 w-32 mb-1" />
                  <Skeleton className="h-3 w-24" />
               </div>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex -space-x-2">
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-6 w-6 rounded-full" />
               </div>
               <Skeleton className="h-4 w-20" />
            </div>
         </div>
      </div>
   );
}

/**
 * Cycle row skeleton
 */
export function CycleRowSkeleton() {
   return (
      <div className="flex items-center gap-4 p-4 border-b border-border/50">
         <Skeleton className="h-5 w-16" />
         <Skeleton className="h-5 w-48" />
         <Skeleton className="h-2 w-32 rounded-full" />
         <Skeleton className="h-4 w-24" />
         <Skeleton className="h-4 w-24" />
      </div>
   );
}

/**
 * Generic list skeleton
 */
export function ListSkeleton({ count = 5, ItemSkeleton = IssueRowSkeleton }: { count?: number; ItemSkeleton?: () => React.JSX.Element }) {
   return (
      <div className="space-y-0">
         {Array.from({ length: count }).map((_, i) => (
            <ItemSkeleton key={i} />
         ))}
      </div>
   );
}

/**
 * Generic grid skeleton
 */
export function GridSkeleton({ count = 6, ItemSkeleton = ProjectCardSkeleton }: { count?: number; ItemSkeleton?: () => React.JSX.Element }) {
   return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
         {Array.from({ length: count }).map((_, i) => (
            <ItemSkeleton key={i} />
         ))}
      </div>
   );
}
