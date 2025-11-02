'use client';

import * as React from 'react';
import { ChevronDown, SquarePen } from 'lucide-react';

import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuGroup,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuPortal,
   DropdownMenuSeparator,
   DropdownMenuShortcut,
   DropdownMenuSub,
   DropdownMenuSubContent,
   DropdownMenuSubTrigger,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarMenu, SidebarMenuItem } from '@/components/ui/sidebar';
import { SearchButton } from './search-button';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useWorkspaceStore } from '@/store/workspace-store';
import { useSearchStore } from '@/store/search-store';

export function OrgSwitcher() {
   const { openFullScreenSearch } = useSearchStore();
   const { currentWorkspace, getWorkspaceInitial } = useWorkspaceStore();

   return (
      <SidebarMenu>
         <SidebarMenuItem>
            <DropdownMenu>
               <div className="w-full flex gap-1 items-center pt-2">
                  <DropdownMenuTrigger asChild>
                     <Button
                        variant="ghost"
                        className="h-8 px-2 gap-2 hover:bg-sidebar-accent flex-1 justify-start min-w-0"
                     >
                        <div
                           className="flex aspect-square size-5 items-center justify-center rounded text-sidebar-primary-foreground text-[10px] font-semibold"
                           style={{ backgroundColor: currentWorkspace.color }}
                        >
                           {getWorkspaceInitial()}
                        </div>
                        <span className="truncate text-sm font-medium">{currentWorkspace.name}</span>
                        <ChevronDown className="ml-auto size-3.5 opacity-50 shrink-0" />
                     </Button>
                  </DropdownMenuTrigger>

                  <SearchButton />

                  <Button
                     variant="ghost"
                     size="icon"
                     className="h-8 w-8 shrink-0 hover:bg-sidebar-accent"
                     onClick={() => openFullScreenSearch()}
                  >
                     <SquarePen className="size-4" />
                     <span className="sr-only">Create new issue</span>
                  </Button>
               </div>
               <DropdownMenuContent
                  className="w-[--radix-dropdown-menu-trigger-width] min-w-60 rounded-lg"
                  side="bottom"
                  align="end"
                  sideOffset={4}
               >
                  <DropdownMenuGroup>
                     <DropdownMenuItem asChild>
                        <Link href="/lndev-ui/settings">
                           Settings
                           <DropdownMenuShortcut>G then S</DropdownMenuShortcut>
                        </Link>
                     </DropdownMenuItem>
                     <DropdownMenuItem>Invite and manage members</DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                     <DropdownMenuItem>Download desktop app</DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuSub>
                     <DropdownMenuSubTrigger>Switch Workspace</DropdownMenuSubTrigger>
                     <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                           <DropdownMenuLabel>leonelngoya@gmail.com</DropdownMenuLabel>
                           <DropdownMenuSeparator />
                           <DropdownMenuItem>
                              <div
                                 className="flex aspect-square size-6 items-center justify-center rounded text-sidebar-primary-foreground text-[10px] font-semibold"
                                 style={{ backgroundColor: currentWorkspace.color }}
                              >
                                 {getWorkspaceInitial()}
                              </div>
                              {currentWorkspace.name}
                           </DropdownMenuItem>
                           <DropdownMenuSeparator />
                           <DropdownMenuItem>Create or join workspace</DropdownMenuItem>
                           <DropdownMenuItem>Add an account</DropdownMenuItem>
                        </DropdownMenuSubContent>
                     </DropdownMenuPortal>
                  </DropdownMenuSub>
                  <DropdownMenuItem>
                     Log out
                     <DropdownMenuShortcut>⌥⇧Q</DropdownMenuShortcut>
                  </DropdownMenuItem>
               </DropdownMenuContent>
            </DropdownMenu>
         </SidebarMenuItem>
      </SidebarMenu>
   );
}
