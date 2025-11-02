import { cn } from '@/lib/utils';

interface CycleProgressProps {
   progress: number;
}

export function CycleProgress({ progress }: CycleProgressProps) {
   return (
      <div className="flex items-center gap-2">
         <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
               className={cn('h-full rounded-full transition-all duration-300', {
                  'bg-green-500': progress >= 70,
                  'bg-yellow-500': progress >= 40 && progress < 70,
                  'bg-red-500': progress < 40,
               })}
               style={{ width: `${progress}%` }}
            />
         </div>
         <span className="text-xs text-muted-foreground min-w-[32px]">{progress}%</span>
      </div>
   );
}
