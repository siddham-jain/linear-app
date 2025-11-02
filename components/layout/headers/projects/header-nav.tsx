'use client';

import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Plus, Globe, Link2, RectangleVertical } from 'lucide-react';
import { CreateProjectModal } from '@/components/common/projects/create-project-modal';
import { useCreateProjectStore } from '@/store/create-project-store';
import { RiStackLine } from '@remixicon/react';

export default function HeaderNav() {
   const { openModal } = useCreateProjectStore();

   return (
      <div className="w-full flex justify-between items-center border-b border-border/30 py-1.5 px-6 h-10">
         <div className="flex items-center gap-1.5">
            <SidebarTrigger className="" />
            <span className="text-[13px] font-medium mr-1">Projects</span>
            <Button size="sm" variant="ghost" className="h-7 px-2.5 gap-1.5 text-[13px] font-normal">
               <Globe className="size-4 opacity-60" />
               <span>All projects</span>
            </Button>
            <Button size="sm" variant="ghost" className="h-7 px-2.5 gap-1.5 text-[13px] font-normal text-muted-foreground/50 cursor-not-allowed" disabled>
               <RiStackLine className="size-4 opacity-50" />
               <span>New view</span>
            </Button>
         </div>
         <div className="flex items-center gap-1.5">
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
               <Link2 className="size-4 opacity-60" />
            </Button>
            <CreateProjectModal>
               <Button size="sm" variant="ghost" className="h-7 px-2.5 gap-1.5 font-normal" onClick={() => openModal()}>
                  <Plus className="size-4" />
                  <span className="text-[13px]">Add project</span>
               </Button>
            </CreateProjectModal>
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
               <RectangleVertical className="size-4 opacity-60" />
            </Button>
         </div>
      </div>
   );
}
