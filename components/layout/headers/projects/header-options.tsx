'use client';

import { Button } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';
import { Filter } from './filter';

export default function HeaderOptions() {
   return (
      <div className="w-full flex justify-between items-center border-b border-border/30 py-1.5 px-6 h-9">
         <Filter />
         <Button size="sm" variant="ghost" className="h-7 px-2.5 gap-1.5 font-normal">
            <SlidersHorizontal className="size-4 opacity-60" />
            <span className="text-[13px]">Display</span>
         </Button>
      </div>
   );
}
