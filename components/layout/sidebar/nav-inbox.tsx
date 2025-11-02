'use client';

import {
   SidebarGroup,
   SidebarMenu,
   SidebarMenuButton,
   SidebarMenuItem,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { inboxItems } from '@/mock-data/side-bar-nav';
import { useSidebarCustomizationStore } from '@/store/sidebar-customization-store';

export function NavInbox() {
   const { personal } = useSidebarCustomizationStore();

   // Filter items based on visibility settings
   const visibleItems = inboxItems.filter((item) => {
      const itemName = item.name.toLowerCase().replace(/\s+/g, '');

      // Map item names to store keys
      if (itemName === 'inbox') return personal.inbox !== 'never';
      if (itemName === 'myissues') return personal.myIssues !== 'never';
      if (itemName === 'drafts') {
         // For drafts, only show if 'always' or 'badged' (we'll handle badge logic later)
         return personal.drafts === 'always' || personal.drafts === 'badged';
      }
      return true;
   });

   if (visibleItems.length === 0) return null;

   return (
      <SidebarGroup className="group-data-[collapsible=icon]:hidden">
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
         </SidebarMenu>
      </SidebarGroup>
   );
}
