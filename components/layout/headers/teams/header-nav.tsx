'use client';

import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Plus } from 'lucide-react';
import { CreateTeamModal } from '@/components/common/teams/create-team-modal';
import { useTeamsStore } from '@/store/teams-store';
import { useCreateTeamStore } from '@/store/create-team-store';

export default function HeaderNav() {
   const { getAllTeams } = useTeamsStore();
   const { openModal } = useCreateTeamStore();
   const teams = getAllTeams();

   return (
      <div className="w-full flex justify-between items-center border-b py-1.5 px-6 h-10">
         <div className="flex items-center gap-2">
            <SidebarTrigger className="" />
            <div className="flex items-center gap-1">
               <span className="text-sm font-medium">Teams</span>
               <span className="text-xs bg-accent rounded-md px-1.5 py-1">{teams.length}</span>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <CreateTeamModal>
               <Button className="relative" size="xs" variant="secondary" onClick={() => openModal()}>
                  <Plus className="size-4" />
                  Add team
               </Button>
            </CreateTeamModal>
         </div>
      </div>
   );
}
