'use client';

import { useCyclesStore } from '@/store/cycles-store';
import CycleLine from '@/components/common/cycles/cycle-line';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlusIcon } from 'lucide-react';
import { CreateCycleModal } from './create-cycle-modal';

type CycleFilter = 'all' | 'active' | 'upcoming' | 'past';

export default function Cycles() {
   const { getAllCycles, getActiveCycles, getUpcomingCycles, getPastCycles } = useCyclesStore();
   const [filter, setFilter] = useState<CycleFilter>('all');

   const displayedCycles = useMemo(() => {
      switch (filter) {
         case 'active':
            return getActiveCycles();
         case 'upcoming':
            return getUpcomingCycles();
         case 'past':
            return getPastCycles();
         default:
            return getAllCycles();
      }
   }, [filter, getAllCycles, getActiveCycles, getUpcomingCycles, getPastCycles]);

   // Sort by start date (newest first)
   const sortedCycles = useMemo(() => {
      return [...displayedCycles].sort((a, b) => {
         return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
      });
   }, [displayedCycles]);

   return (
      <div className="w-full">
         {/* Filter tabs */}
         <div className="bg-container px-6 py-3 flex items-center gap-4 border-b border-border/50 sticky top-0 z-10">
            <div className="flex items-center gap-2">
               <Button
                  variant={filter === 'all' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter('all')}
               >
                  All
               </Button>
               <Button
                  variant={filter === 'active' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter('active')}
               >
                  Active
               </Button>
               <Button
                  variant={filter === 'upcoming' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter('upcoming')}
               >
                  Upcoming
               </Button>
               <Button
                  variant={filter === 'past' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter('past')}
               >
                  Past
               </Button>
            </div>
            <div className="ml-auto">
               <CreateCycleModal>
                  <Button size="sm">
                     <PlusIcon className="size-4" />
                     New Cycle
                  </Button>
               </CreateCycleModal>
            </div>
         </div>

         {/* Table header */}
         <div className="bg-container px-6 py-1.5 text-sm flex items-center text-muted-foreground border-b border-border/50 sticky top-[52px] z-10">
            <div className="w-[40%] sm:w-[45%]">Name</div>
            <div className="w-[20%] sm:w-[15%]">Team</div>
            <div className="hidden sm:block w-[15%]">Start Date</div>
            <div className="hidden sm:block w-[15%]">End Date</div>
            <div className="w-[40%] sm:w-[10%]">Progress</div>
         </div>

         {/* Cycles list */}
         <div className="w-full">
            {sortedCycles.length > 0 ? (
               sortedCycles.map((cycle) => <CycleLine key={cycle.id} cycle={cycle} />)
            ) : (
               <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                  <p className="text-sm">No cycles found</p>
                  <p className="text-xs mt-1">Create your first cycle to get started</p>
               </div>
            )}
         </div>
      </div>
   );
}
