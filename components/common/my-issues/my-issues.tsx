'use client';

import { useState } from 'react';
import Header from '@/components/layout/headers/my-issues/header';
import { EmptyState } from './empty-state';
import { TabType } from '@/components/layout/headers/my-issues/header-nav';

export default function MyIssues() {
   const [activeTab, setActiveTab] = useState<TabType>('assigned');

   // TODO: Add logic to fetch user's issues based on activeTab
   // For now, always show empty state
   const hasIssues = false;

   return (
      <div className="w-full h-full flex flex-col">
         <Header activeTab={activeTab} onTabChange={setActiveTab} />
         <div className="flex-1 overflow-auto">
            {hasIssues ? (
               <div>{/* Issue list will go here */}</div>
            ) : (
               <EmptyState activeTab={activeTab} />
            )}
         </div>
      </div>
   );
}
