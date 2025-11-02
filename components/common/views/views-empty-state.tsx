'use client';

import { Button } from '@/components/ui/button';
import { ViewsIcon } from './views-icon';
import { Command } from 'lucide-react';
import { ViewTab } from './views-header';

interface ViewsEmptyStateProps {
   activeTab: ViewTab;
}

export function ViewsEmptyState({ activeTab }: ViewsEmptyStateProps) {
   const contentType = activeTab === 'Issues' ? 'issues' : 'projects';
   
   return (
      <div className="flex items-center justify-center h-full w-full">
         <div className="flex flex-col items-center max-w-[440px] text-center px-4">
            {/* Icon */}
            <div className="mb-6 text-[#6b6f76] dark:text-[#6b6f76]">
               <ViewsIcon className="w-20 h-20" />
            </div>

            {/* Title */}
            <h2 className="text-[19px] font-semibold mb-3 text-[#23252a] dark:text-[#ffffff]">Views</h2>

            {/* Description */}
            <p className="text-[13px] text-[#6b6f76] dark:text-[#6b6f76] leading-[1.5] mb-4 font-medium">
               Create custom views using filters to show only the {contentType} you want to see. You can save,
               share, and favorite these views for easy access and faster team collaboration.
            </p>

            {/* Additional info */}
            <p className="text-[13px] text-[#6b6f76] dark:text-[#6b6f76] leading-[1.5] mb-6 flex items-center gap-1 flex-wrap justify-center font-medium">
               <span>You can also save any existing view by clicking the</span>
               <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="inline-block mx-0.5"
               >
                  <path
                     d="M3 5h10M3 8h10M3 11h10"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     strokeLinecap="round"
                  />
               </svg>
               <span>icon or by pressing</span>
               <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-[#23252a] dark:bg-[#23252a] border border-[#23252a] rounded text-[11px] font-mono text-[#b0b5c0]">
                  <Command className="size-3" />
                  <span>V</span>
               </kbd>
               <span>.</span>
            </p>

            {/* Action buttons */}
            <div className="flex items-center gap-3">
               <Button className="bg-[#5E6AD2] hover:bg-[#5157c5] text-white h-8 px-3 text-[13px] font-medium rounded-[4px] shadow-none">
                  Create new view
               </Button>
               <Button
                  variant="ghost"
                  className="bg-transparent hover:bg-[#23252a]/10 dark:hover:bg-[#23252a] text-[#23252a] dark:text-[#ffffff] h-8 px-3 text-[13px] font-medium rounded-[4px] border border-[#e0e0e0] dark:border-[#23252a]"
               >
                  Documentation
               </Button>
            </div>
         </div>
      </div>
   );
}
