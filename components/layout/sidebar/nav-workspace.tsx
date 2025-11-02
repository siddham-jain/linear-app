'use client';

import { Layers, LayoutList, MoreHorizontal } from 'lucide-react';

import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
   SidebarGroup,
   SidebarGroupLabel,
   SidebarMenu,
   SidebarMenuButton,
   SidebarMenuItem,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { workspaceItems } from '@/mock-data/side-bar-nav';
import { useSidebarCustomizationStore } from '@/store/sidebar-customization-store';

export function NavWorkspace() {
   const { openModal, workspace } = useSidebarCustomizationStore();

   // Filter items based on visibility settings
   const visibleItems = workspaceItems.filter((item) => {
      const key = item.name.toLowerCase() as keyof typeof workspace;
      if (workspace[key] === 'never') return false;
      if (workspace[key] === 'more') return false;
      return true;
   });

   const moreMenuItems = workspaceItems.filter((item) => {
      const key = item.name.toLowerCase() as keyof typeof workspace;
      return workspace[key] === 'more';
   });

   // Show More menu if there are hidden items or if Views is in more menu
   const hasMoreItems = moreMenuItems.length > 0 || workspace.views === 'more';

   return (
      <SidebarGroup className="group-data-[collapsible=icon]:hidden">
         <SidebarGroupLabel>Workspace</SidebarGroupLabel>
         <SidebarMenu>
            {visibleItems.map((item) => (
               <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild>
                     <Link href={item.url}>
                        <item.icon />
                        <span>{item.name}</span>
                     </Link>
                  </SidebarMenuButton>
               </SidebarMenuItem>
            ))}

            {/* Show Views if it's set to always */}
            {workspace.views === 'always' && (
               <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                     <Link href="/lndev-ui/views">
                        <Layers />
                        <span>Views</span>
                     </Link>
                  </SidebarMenuButton>
               </SidebarMenuItem>
            )}

            {/* More menu - always show with at least "Customize sidebar" */}
            <SidebarMenuItem>
               <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                     <SidebarMenuButton asChild>
                        <span>
                           <MoreHorizontal />
                           <span>More</span>
                        </span>
                     </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-48 rounded-lg" side="bottom" align="start">
                     {moreMenuItems.map((item) => (
                        <DropdownMenuItem key={item.name} asChild>
                           <Link href={item.url}>
                              <item.icon className="text-muted-foreground" />
                              <span>{item.name}</span>
                           </Link>
                        </DropdownMenuItem>
                     ))}
                     {workspace.views === 'more' && (
                        <DropdownMenuItem asChild>
                           <Link href="/lndev-ui/views">
                              <Layers className="text-muted-foreground" />
                              <span>Views</span>
                           </Link>
                        </DropdownMenuItem>
                     )}
                     {hasMoreItems && <DropdownMenuSeparator />}
                     <DropdownMenuItem onClick={openModal}>
                        <LayoutList className="text-muted-foreground" />
                        <span>Customize sidebar</span>
                     </DropdownMenuItem>
                  </DropdownMenuContent>
               </DropdownMenu>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarGroup>
   );
}
