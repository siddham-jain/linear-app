'use client';

import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { RectangleVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TabType = 'assigned' | 'created' | 'subscribed' | 'activity';

interface HeaderNavProps {
   activeTab: TabType;
   onTabChange: (tab: TabType) => void;
}

export default function HeaderNav({ activeTab, onTabChange }: HeaderNavProps) {
   const tabs = [
      { id: 'assigned' as TabType, label: 'Assigned' },
      { id: 'created' as TabType, label: 'Created' },
      { id: 'subscribed' as TabType, label: 'Subscribed' },
      { id: 'activity' as TabType, label: 'Activity' },
   ];

   return (
      <div className="w-full flex justify-between items-center border-b border-border/30 py-1.5 px-6 h-10">
         <div className="flex items-center gap-1.5">
            <SidebarTrigger className="" />
            <span className="text-[13px] font-medium mr-2">My issues</span>
            {tabs.map((tab) => (
               <Button
                  key={tab.id}
                  size="sm"
                  variant="ghost"
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                     'h-7 px-2.5 gap-1.5 text-[13px] font-normal',
                     activeTab === tab.id
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground/70 hover:text-foreground'
                  )}
               >
                  {tab.label}
               </Button>
            ))}
         </div>
         <div className="flex items-center gap-1.5">
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
               <RectangleVertical className="size-4 opacity-60" />
            </Button>
         </div>
      </div>
   );
}
