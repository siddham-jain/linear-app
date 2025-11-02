'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
   CommandDialog,
   CommandEmpty,
   CommandGroup,
   CommandInput,
   CommandItem,
   CommandList,
   CommandSeparator,
   CommandShortcut,
} from '@/components/ui/command';
import { useCommandMenuStore } from '@/store/command-menu-store';
import { useIssuesStore } from '@/store/issues-store';
import { useCreateIssueStore } from '@/store/create-issue-store';
import { teams } from '@/mock-data/teams';
import { projects } from '@/mock-data/projects';
import {
   FolderIcon,
   HomeIcon,
   InboxIcon,
   LayoutGridIcon,
   PlusIcon,
   SettingsIcon,
   UsersIcon,
   CalendarIcon,
   ListIcon,
} from 'lucide-react';

export function CommandPalette() {
   const router = useRouter();
   const { isOpen, closeCommandMenu } = useCommandMenuStore();
   const { openModal } = useCreateIssueStore();
   const { getAllIssues } = useIssuesStore();
   const [search, setSearch] = useState('');

   // Get all issues for search
   const allIssues = useMemo(() => getAllIssues(), [getAllIssues]);

   // Filter issues based on search
   const filteredIssues = useMemo(() => {
      if (!search) return allIssues.slice(0, 5); // Show recent 5 issues
      return allIssues.filter(
         (issue) =>
            issue.title.toLowerCase().includes(search.toLowerCase()) ||
            issue.identifier.toLowerCase().includes(search.toLowerCase())
      );
   }, [search, allIssues]);

   // Filter teams based on search
   const filteredTeams = useMemo(() => {
      if (!search) return teams.filter((t) => t.joined).slice(0, 5);
      return teams.filter((team) => team.name.toLowerCase().includes(search.toLowerCase()));
   }, [search]);

   // Filter projects based on search
   const filteredProjects = useMemo(() => {
      if (!search) return projects.slice(0, 5);
      return projects.filter((project) => project.name.toLowerCase().includes(search.toLowerCase()));
   }, [search]);

   // Keyboard shortcut listener
   useEffect(() => {
      const down = (e: KeyboardEvent) => {
         if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            useCommandMenuStore.getState().toggleCommandMenu();
         }
      };

      document.addEventListener('keydown', down);
      return () => document.removeEventListener('keydown', down);
   }, []);

   const handleSelect = (callback: () => void) => {
      callback();
      closeCommandMenu();
   };

   return (
      <CommandDialog
         open={isOpen}
         onOpenChange={(open) => {
            if (!open) {
               closeCommandMenu();
               setSearch('');
            }
         }}
         title="Command Menu"
         description="Quick actions and navigation"
      >
         <CommandInput
            placeholder="Search for actions, teams, projects, or issues..."
            value={search}
            onValueChange={setSearch}
         />
         <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            {/* Navigation Group */}
            {!search && (
               <CommandGroup heading="Navigation">
                  <CommandItem onSelect={() => handleSelect(() => router.push('/ORG-1/inbox'))}>
                     <InboxIcon />
                     <span>Inbox</span>
                     <CommandShortcut>I</CommandShortcut>
                  </CommandItem>
                  <CommandItem onSelect={() => handleSelect(() => router.push('/ORG-1/team/CORE/all'))}>
                     <HomeIcon />
                     <span>My Issues</span>
                     <CommandShortcut>M</CommandShortcut>
                  </CommandItem>
                  <CommandItem onSelect={() => handleSelect(() => router.push('/ORG-1/teams'))}>
                     <LayoutGridIcon />
                     <span>Teams</span>
                     <CommandShortcut>T</CommandShortcut>
                  </CommandItem>
                  <CommandItem onSelect={() => handleSelect(() => router.push('/ORG-1/projects'))}>
                     <FolderIcon />
                     <span>Projects</span>
                     <CommandShortcut>P</CommandShortcut>
                  </CommandItem>
                  <CommandItem onSelect={() => handleSelect(() => router.push('/ORG-1/cycles'))}>
                     <CalendarIcon />
                     <span>Cycles</span>
                     <CommandShortcut>C</CommandShortcut>
                  </CommandItem>
                  <CommandItem onSelect={() => handleSelect(() => router.push('/ORG-1/members'))}>
                     <UsersIcon />
                     <span>Members</span>
                  </CommandItem>
                  <CommandItem onSelect={() => handleSelect(() => router.push('/ORG-1/settings'))}>
                     <SettingsIcon />
                     <span>Settings</span>
                  </CommandItem>
               </CommandGroup>
            )}

            {/* Quick Actions Group */}
            {!search && (
               <>
                  <CommandSeparator />
                  <CommandGroup heading="Quick Actions">
                     <CommandItem
                        onSelect={() =>
                           handleSelect(() => {
                              openModal();
                           })
                        }
                     >
                        <PlusIcon />
                        <span>Create Issue</span>
                        <CommandShortcut>N</CommandShortcut>
                     </CommandItem>
                     <CommandItem onSelect={() => handleSelect(() => console.log('Create project'))}>
                        <PlusIcon />
                        <span>Create Project</span>
                     </CommandItem>
                     <CommandItem onSelect={() => handleSelect(() => console.log('Create team'))}>
                        <PlusIcon />
                        <span>Create Team</span>
                     </CommandItem>
                     <CommandItem onSelect={() => handleSelect(() => console.log('Create cycle'))}>
                        <PlusIcon />
                        <span>Create Cycle</span>
                     </CommandItem>
                  </CommandGroup>
               </>
            )}

            {/* Teams Group */}
            {filteredTeams.length > 0 && (
               <>
                  <CommandSeparator />
                  <CommandGroup heading="Teams">
                     {filteredTeams.slice(0, 5).map((team) => (
                        <CommandItem
                           key={team.id}
                           onSelect={() => handleSelect(() => router.push(`/ORG-1/team/${team.id}/all`))}
                        >
                           <span className="text-lg">{team.icon}</span>
                           <span>{team.name}</span>
                           <CommandShortcut>{team.id}</CommandShortcut>
                        </CommandItem>
                     ))}
                  </CommandGroup>
               </>
            )}

            {/* Projects Group */}
            {filteredProjects.length > 0 && (
               <>
                  <CommandSeparator />
                  <CommandGroup heading="Projects">
                     {filteredProjects.slice(0, 5).map((project) => (
                        <CommandItem
                           key={project.id}
                           onSelect={() => handleSelect(() => router.push(`/ORG-1/projects/${project.id}`))}
                        >
                           <FolderIcon />
                           <span>{project.name}</span>
                        </CommandItem>
                     ))}
                  </CommandGroup>
               </>
            )}

            {/* Issues Group */}
            {filteredIssues.length > 0 && (
               <>
                  <CommandSeparator />
                  <CommandGroup heading={search ? 'Issues' : 'Recent Issues'}>
                     {filteredIssues.slice(0, 8).map((issue) => (
                        <CommandItem
                           key={issue.id}
                           onSelect={() =>
                              handleSelect(() => router.push(`/ORG-1/team/CORE/all?issue=${issue.id}`))
                           }
                        >
                           <ListIcon />
                           <span className="text-muted-foreground text-xs">{issue.identifier}</span>
                           <span className="truncate">{issue.title}</span>
                        </CommandItem>
                     ))}
                  </CommandGroup>
               </>
            )}
         </CommandList>
      </CommandDialog>
   );
}
