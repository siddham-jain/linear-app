'use client';

import MainLayout from '@/components/layout/main-layout';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useCyclesStore } from '@/store/cycles-store';
import { useIssuesStore } from '@/store/issues-store';
import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import { teams } from '@/mock-data/teams';
import { format } from 'date-fns';
import { CalendarIcon, UsersIcon } from 'lucide-react';
import { CycleProgress } from '@/components/common/cycles/cycle-progress';
import { IssueLine } from '@/components/common/issues/issue-line';

function CycleHeader({ cycleName }: { cycleName: string }) {
   return (
      <div className="w-full flex justify-between items-center border-b py-1.5 px-6 h-10">
         <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="flex items-center gap-1">
               <span className="text-sm font-medium">{cycleName}</span>
            </div>
         </div>
      </div>
   );
}

export default function CycleDetailPage() {
   const params = useParams();
   const cycleId = params.cycleId as string;

   const { getCycleById } = useCyclesStore();
   const { getAllIssues } = useIssuesStore();

   const cycle = getCycleById(cycleId);
   const team = cycle ? teams.find((t) => t.id === cycle.teamId) : null;

   // Filter issues by cycle
   const cycleIssues = useMemo(() => {
      return getAllIssues().filter((issue) => issue.cycleId === cycleId);
   }, [getAllIssues, cycleId]);

   // Group issues by status
   const groupedIssues = useMemo(() => {
      const grouped: Record<string, typeof cycleIssues> = {};
      cycleIssues.forEach((issue) => {
         const statusId = issue.status.id;
         if (!grouped[statusId]) {
            grouped[statusId] = [];
         }
         grouped[statusId].push(issue);
      });
      return grouped;
   }, [cycleIssues]);

   if (!cycle) {
      return (
         <MainLayout header={<CycleHeader cycleName="Cycle Not Found" />} headersNumber={1}>
            <div className="flex items-center justify-center h-full">
               <p className="text-muted-foreground">Cycle not found</p>
            </div>
         </MainLayout>
      );
   }

   return (
      <MainLayout header={<CycleHeader cycleName={cycle.name} />} headersNumber={1}>
         <div className="w-full">
            {/* Cycle Info Section */}
            <div className="px-6 py-6 border-b space-y-4">
               <div className="flex items-start justify-between">
                  <div>
                     <h1 className="text-2xl font-semibold">{cycle.name}</h1>
                     <p className="text-sm text-muted-foreground mt-1">Cycle {cycle.number}</p>
                  </div>
                  {team && (
                     <div className="flex items-center gap-2 text-sm">
                        <span className="text-lg">{team.icon}</span>
                        <span>{team.name}</span>
                     </div>
                  )}
               </div>

               {/* Cycle Stats */}
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarIcon className="size-4" />
                        <span>Duration</span>
                     </div>
                     <p className="text-sm font-medium">
                        {format(new Date(cycle.startDate), 'MMM d')} -{' '}
                        {format(new Date(cycle.endDate), 'MMM d, yyyy')}
                     </p>
                  </div>

                  <div className="space-y-1">
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <UsersIcon className="size-4" />
                        <span>Issues</span>
                     </div>
                     <p className="text-sm font-medium">{cycleIssues.length} issues</p>
                  </div>

                  <div className="space-y-1">
                     <div className="text-sm text-muted-foreground">Progress</div>
                     <CycleProgress progress={cycle.progress} />
                  </div>
               </div>
            </div>

            {/* Issues Section */}
            <div className="px-6 py-4">
               <h2 className="text-lg font-semibold mb-4">Issues in this cycle</h2>

               {cycleIssues.length > 0 ? (
                  <div className="space-y-6">
                     {Object.entries(groupedIssues).map(([statusId, issues]) => {
                        const status = issues[0]?.status;
                        if (!status) return null;

                        const StatusIcon = status.icon;
                        return (
                           <div key={statusId} className="space-y-2">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                 <div className="size-4">
                                    <StatusIcon />
                                 </div>
                                 <span className="font-medium">{status.name}</span>
                                 <span className="text-xs">({issues.length})</span>
                              </div>
                              <div className="border rounded-md overflow-hidden">
                                 {issues.map((issue) => (
                                    <IssueLine key={issue.id} issue={issue} />
                                 ))}
                              </div>
                           </div>
                        );
                     })}
                  </div>
               ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                     <p className="text-sm">No issues in this cycle yet</p>
                     <p className="text-xs mt-1">Create issues and assign them to this cycle</p>
                  </div>
               )}
            </div>
         </div>
      </MainLayout>
   );
}
