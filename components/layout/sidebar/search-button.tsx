'use client';

import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSearchStore } from '@/store/search-store';

export function SearchButton() {
   const { openSearch } = useSearchStore();

   return (
      <Button
         variant="ghost"
         size="icon"
         className="h-8 w-8 shrink-0 hover:bg-sidebar-accent"
         onClick={() => openSearch()}
      >
         <Search className="size-4" />
         <span className="sr-only">Search</span>
      </Button>
   );
}
