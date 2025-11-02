'use client';

import React from 'react';
import { AppSidebar } from '@/components/layout/sidebar/app-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { CreateIssueModalProvider } from '@/components/common/issues/create-issue-modal-provider';
import { CommandPalette } from '@/components/common/command-menu/command-palette';
import { IssueDetailModal } from '@/components/common/issues/issue-detail-modal';
import { SearchModal } from '@/components/common/search-modal';
import { FullScreenSearch } from '@/components/common/full-screen-search';
import { useIssueDetailStore } from '@/store/issue-detail-store';
import { useSearchStore } from '@/store/search-store';
import { KeyboardShortcutsProvider, KeyboardShortcutsHelp } from '@/components/common/keyboard-shortcuts-provider';
import { cn } from '@/lib/utils';

interface MainLayoutProps {
   children: React.ReactNode;
   header?: React.ReactNode;
   headersNumber?: 1 | 2;
}

const isEmptyHeader = (header: React.ReactNode | undefined): boolean => {
   if (!header) return true;

   if (React.isValidElement(header) && header.type === React.Fragment) {
      const props = header.props as { children?: React.ReactNode };

      if (!props.children) return true;

      if (Array.isArray(props.children) && props.children.length === 0) {
         return true;
      }
   }

   return false;
};

export default function MainLayout({ children, header, headersNumber = 2 }: MainLayoutProps) {
   const { isOpen, issueId, closeIssue } = useIssueDetailStore();
   const { isFullScreenSearchOpen } = useSearchStore();
   const height = {
      1: 'h-[calc(100svh-40px)] lg:h-[calc(100svh-56px)]',
      2: 'h-[calc(100svh-80px)] lg:h-[calc(100svh-96px)]',
   };
   return (
      <SidebarProvider>
         <KeyboardShortcutsProvider>
            <CreateIssueModalProvider />
            <SearchModal />
            <CommandPalette />
            <IssueDetailModal issueId={issueId} open={isOpen} onClose={closeIssue} />
            <KeyboardShortcutsHelp />
            <AppSidebar />
         <div className="h-svh overflow-hidden lg:p-2 w-full">
            <div className="lg:border lg:rounded-md overflow-hidden flex flex-col items-center justify-start bg-container h-full w-full">
               {isFullScreenSearchOpen ? (
                  <FullScreenSearch />
               ) : (
                  <>
                     {header}
                     <div
                        className={cn(
                           'overflow-auto w-full',
                           isEmptyHeader(header) ? 'h-full' : height[headersNumber as keyof typeof height]
                        )}
                     >
                        {children}
                     </div>
                  </>
               )}
            </div>
         </div>
         </KeyboardShortcutsProvider>
      </SidebarProvider>
   );
}
