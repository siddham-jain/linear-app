'use client';

import { useState } from 'react';
import { ViewsHeader, ViewTab } from '@/components/common/views/views-header';
import { ViewsEmptyState } from '@/components/common/views/views-empty-state';
import MainLayout from '@/components/layout/main-layout';

export default function ViewsPage() {
   const [activeTab, setActiveTab] = useState<ViewTab>('Issues');

   return (
      <MainLayout 
         header={<ViewsHeader activeTab={activeTab} onTabChange={setActiveTab} />} 
         headersNumber={1}
      >
         <ViewsEmptyState activeTab={activeTab} />
      </MainLayout>
   );
}
