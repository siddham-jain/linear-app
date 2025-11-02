import { Cycle } from '@/mock-data/cycles';
import { teams } from '@/mock-data/teams';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { CycleProgress } from './cycle-progress';
import Link from 'next/link';

interface CycleLineProps {
   cycle: Cycle;
}

export default function CycleLine({ cycle }: CycleLineProps) {
   const team = teams.find((t) => t.id === cycle.teamId);

   return (
      <Link href={`/ORG-1/cycles/${cycle.id}`}>
         <div className="w-full flex items-center py-3 px-6 border-b hover:bg-sidebar/30 border-border/50 text-sm cursor-pointer transition-all duration-150">
            {/* Name */}
            <div className="w-[40%] sm:w-[45%] flex items-center gap-2">
               <div className="relative">
                  <div className="inline-flex size-6 bg-muted/50 items-center justify-center rounded shrink-0">
                     <CalendarIcon className="size-4" />
                  </div>
               </div>
               <div className="flex flex-col items-start overflow-hidden">
                  <span className="font-medium truncate w-full">{cycle.name}</span>
                  <span className="text-xs text-muted-foreground">Cycle {cycle.number}</span>
               </div>
            </div>

            {/* Team */}
            <div className="w-[20%] sm:w-[15%] flex items-center gap-1.5">
               {team && (
                  <>
                     <span className="text-base">{team.icon}</span>
                     <span className="truncate text-muted-foreground">{team.name}</span>
                  </>
               )}
            </div>

            {/* Start Date */}
            <div className="hidden sm:block w-[15%] text-muted-foreground">
               {format(new Date(cycle.startDate), 'MMM d, yyyy')}
            </div>

            {/* End Date */}
            <div className="hidden sm:block w-[15%] text-muted-foreground">
               {format(new Date(cycle.endDate), 'MMM d, yyyy')}
            </div>

            {/* Progress */}
            <div className="w-[40%] sm:w-[10%]">
               <CycleProgress progress={cycle.progress} />
            </div>
         </div>
      </Link>
   );
}
