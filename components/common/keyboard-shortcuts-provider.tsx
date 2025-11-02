'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCommandMenuStore } from '@/store/command-menu-store';
import { useCreateIssueStore } from '@/store/create-issue-store';
import { useIssueDetailStore } from '@/store/issue-detail-store';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';

/**
 * Global keyboard shortcuts provider
 * Registers app-wide keyboard shortcuts
 */
export function KeyboardShortcutsProvider({ children }: { children: React.ReactNode }) {
   const router = useRouter();
   const { openCommandMenu } = useCommandMenuStore();
   const { openModal: openCreateIssue } = useCreateIssueStore();
   const { closeIssue } = useIssueDetailStore();

   // Register global shortcuts
   useKeyboardShortcuts([
      {
         key: 'k',
         meta: true, // Cmd on Mac, Ctrl on Windows
         handler: () => openCommandMenu(),
         description: 'Open command menu',
         category: 'General',
      },
      {
         key: 'k',
         ctrl: true, // Also support Ctrl+K on Mac
         handler: () => openCommandMenu(),
         description: 'Open command menu',
         category: 'General',
      },
      {
         key: 'c',
         handler: () => openCreateIssue(),
         description: 'Create new issue',
         category: 'Issues',
      },
      {
         key: 'Escape',
         handler: () => closeIssue(),
         description: 'Close modals',
         category: 'General',
      },
      {
         key: 'i',
         handler: () => router.push('/lndev-ui/inbox'),
         description: 'Go to inbox',
         category: 'Navigation',
      },
      {
         key: 'm',
         handler: () => router.push('/lndev-ui/members'),
         description: 'Go to members',
         category: 'Navigation',
      },
      {
         key: 'p',
         handler: () => router.push('/lndev-ui/projects'),
         description: 'Go to projects',
         category: 'Navigation',
      },
      {
         key: 't',
         handler: () => router.push('/lndev-ui/teams'),
         description: 'Go to teams',
         category: 'Navigation',
      },
      {
         key: 's',
         meta: true,
         handler: () => {
            // Prevent default save behavior
            console.log('Save shortcut triggered');
         },
         description: 'Save (in modals)',
         category: 'General',
      },
   ]);

   return <>{children}</>;
}

/**
 * Keyboard shortcuts help dialog component
 * Displays all available shortcuts
 */
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useState } from 'react';

export function KeyboardShortcutsHelp() {
   const [open, setOpen] = useState(false);

   // Open help with Cmd+/ or Ctrl+/
   useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
         if ((e.metaKey || e.ctrlKey) && e.key === '/') {
            e.preventDefault();
            setOpen(true);
         }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
   }, []);

   const shortcuts = [
      { category: 'General', items: [
         { keys: '⌘K / Ctrl+K', description: 'Open command menu' },
         { keys: '⌘/ / Ctrl+/', description: 'Show keyboard shortcuts' },
         { keys: 'Esc', description: 'Close dialogs' },
      ]},
      { category: 'Navigation', items: [
         { keys: 'I', description: 'Go to inbox' },
         { keys: 'M', description: 'Go to members' },
         { keys: 'P', description: 'Go to projects' },
         { keys: 'T', description: 'Go to teams' },
      ]},
      { category: 'Issues', items: [
         { keys: 'C', description: 'Create new issue' },
         { keys: '⌘S / Ctrl+S', description: 'Save issue (in modals)' },
      ]},
   ];

   return (
      <Dialog open={open} onOpenChange={setOpen}>
         <DialogContent className="max-w-2xl">
            <DialogHeader>
               <DialogTitle>Keyboard Shortcuts</DialogTitle>
            </DialogHeader>
            <div className="grid gap-6">
               {shortcuts.map((section) => (
                  <div key={section.category}>
                     <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
                        {section.category}
                     </h3>
                     <div className="space-y-2">
                        {section.items.map((item, index) => (
                           <div
                              key={index}
                              className="flex items-center justify-between py-2 text-sm"
                           >
                              <span>{item.description}</span>
                              <kbd className="px-2 py-1 text-xs font-semibold text-muted-foreground bg-muted border border-border rounded">
                                 {item.keys}
                              </kbd>
                           </div>
                        ))}
                     </div>
                  </div>
               ))}
            </div>
         </DialogContent>
      </Dialog>
   );
}
