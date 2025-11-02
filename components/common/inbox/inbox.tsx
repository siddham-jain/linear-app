'use client';

import { useState } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { useNotificationsStore } from '@/store/notifications-store';
import { Button } from '@/components/ui/button';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
   DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
   MoreHorizontal,
   SlidersHorizontal,
   Trash2,
   CheckCheck,
   Archive,
   ArrowUpDown,
   ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import NotificationPreview from './issue-preview';
import IssueLine from './issue-line';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function Inbox() {
   const {
      notifications,
      selectedNotification,
      setSelectedNotification,
      markAsRead,
      markAllAsRead,
      getUnreadNotifications,
   } = useNotificationsStore();

   const [showRead, setShowRead] = useState(true);
   const [showSnoozed, setShowSnoozed] = useState(false);
   const [showUnreadFirst, setShowUnreadFirst] = useState(false);
   const [ordering, setOrdering] = useState('newest');
   const [showId, setShowId] = useState(true);
   const [showStatusIcon, setShowStatusIcon] = useState(true);

   // Filter and sort notifications based on settings
   const filteredNotifications = notifications
      .filter((notification) => {
         if (!showRead && notification.read) return false;
         // Add snoozed filter logic here when implemented
         return true;
      })
      .sort((a, b) => {
         if (showUnreadFirst) {
            if (!a.read && b.read) return -1;
            if (a.read && !b.read) return 1;
         }
         // Sort by timestamp (newest first by default)
         return ordering === 'newest'
            ? new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
            : new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      });

   const handleDeleteAllNotifications = () => {
      console.log('Delete all notifications');
   };

   const handleDeleteReadNotifications = () => {
      console.log('Delete read notifications');
   };

   const handleDeleteCompletedIssues = () => {
      console.log('Delete notifications for completed issues');
   };

   return (
      <ResizablePanelGroup
         direction="horizontal"
         autoSaveId="inbox-panel-group"
         className="w-full h-full"
      >
         <ResizablePanel defaultSize={350} maxSize={500}>
            <div className="flex items-center justify-between px-4 h-10 border-b border-border">
               <div className="flex items-center gap-2">
                  <SidebarTrigger className="inline-flex lg:hidden" />
                  <h2 className="text-lg font-semibold">Inbox</h2>
                  <DropdownMenu>
                     <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="xs">
                           <MoreHorizontal className="w-4 h-4" />
                        </Button>
                     </DropdownMenuTrigger>
                     <DropdownMenuContent align="start">
                        <DropdownMenuItem onClick={handleDeleteAllNotifications}>
                           <Trash2 className="w-4 h-4 mr-2" />
                           Delete all notifications
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleDeleteReadNotifications}>
                           <CheckCheck className="w-4 h-4 mr-2" />
                           Delete all read notifications
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleDeleteCompletedIssues}>
                           <Archive className="w-4 h-4 mr-2" />
                           Delete notifications for completed issues
                        </DropdownMenuItem>
                     </DropdownMenuContent>
                  </DropdownMenu>
               </div>

               <div className="flex items-center gap-2">
                  <Button
                     variant="ghost"
                     size="xs"
                     onClick={markAllAsRead}
                     disabled={getUnreadNotifications().length === 0}
                  >
                     <CheckCheck className="w-4 h-4" />
                  </Button>
                  <DropdownMenu>
                     <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="xs">
                           <SlidersHorizontal className="w-4 h-4" />
                        </Button>
                     </DropdownMenuTrigger>
                     <DropdownMenuContent align="end" className="w-[330px] bg-[#1a1a1a] border-[#2e2f34] p-3">
                        {/* Ordering Section */}
                        <div className="mb-2">
                           <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2 text-sm text-[#a0a0a0]">
                                 <ArrowUpDown className="w-4 h-4" />
                                 Ordering
                              </div>
                              <DropdownMenu>
                                 <DropdownMenuTrigger asChild>
                                    <Button
                                       variant="ghost"
                                       size="sm"
                                       className="h-7 px-2.5 text-sm bg-[#2e2f34] hover:bg-[#3a3b40] text-[#e0e0e0] border-none"
                                    >
                                       {ordering === 'newest' ? 'Newest' : 'Oldest'}
                                       <ChevronDown className="w-3 h-3 ml-1" />
                                    </Button>
                                 </DropdownMenuTrigger>
                                 <DropdownMenuContent align="end" className="bg-[#1a1a1a] border-[#2e2f34]">
                                    <DropdownMenuCheckboxItem
                                       checked={ordering === 'newest'}
                                       onCheckedChange={() => setOrdering('newest')}
                                       className="text-[#e0e0e0] focus:bg-[#2e2f34] focus:text-[#ffffff]"
                                    >
                                       Newest
                                    </DropdownMenuCheckboxItem>
                                    <DropdownMenuCheckboxItem
                                       checked={ordering === 'oldest'}
                                       onCheckedChange={() => setOrdering('oldest')}
                                       className="text-[#e0e0e0] focus:bg-[#2e2f34] focus:text-[#ffffff]"
                                    >
                                       Oldest
                                    </DropdownMenuCheckboxItem>
                                 </DropdownMenuContent>
                              </DropdownMenu>
                           </div>
                        </div>

                        <DropdownMenuSeparator className="bg-[#2e2f34]" />

                        {/* Toggle Switches */}
                        <div className="py-3 space-y-3">
                           <div className="flex items-center justify-between">
                              <Label htmlFor="show-snoozed" className="text-sm text-[#a0a0a0] font-normal">
                                 Show snoozed
                              </Label>
                              <Switch
                                 id="show-snoozed"
                                 checked={showSnoozed}
                                 onCheckedChange={setShowSnoozed}
                              />
                           </div>
                           <div className="flex items-center justify-between">
                              <Label htmlFor="show-read" className="text-sm text-[#a0a0a0] font-normal">
                                 Show read
                              </Label>
                              <Switch
                                 id="show-read"
                                 checked={showRead}
                                 onCheckedChange={setShowRead}
                              />
                           </div>
                           <div className="flex items-center justify-between">
                              <Label htmlFor="show-unread-first" className="text-sm text-[#a0a0a0] font-normal">
                                 Show unread first
                              </Label>
                              <Switch
                                 id="show-unread-first"
                                 checked={showUnreadFirst}
                                 onCheckedChange={setShowUnreadFirst}
                              />
                           </div>
                        </div>

                        <DropdownMenuSeparator className="bg-[#2e2f34]" />

                        {/* Display Properties */}
                        <div className="pt-3">
                           <div className="text-sm text-[#a0a0a0] mb-2">Display properties</div>
                           <div className="flex items-center gap-2">
                              <button
                                 onClick={() => setShowId(!showId)}
                                 className={cn(
                                    "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                                    showId
                                       ? "bg-[#2e2f34] text-[#e0e0e0]"
                                       : "bg-transparent text-[#6b6f76] hover:bg-[#2e2f34]/50"
                                 )}
                              >
                                 ID
                              </button>
                              <button
                                 onClick={() => setShowStatusIcon(!showStatusIcon)}
                                 className={cn(
                                    "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                                    showStatusIcon
                                       ? "bg-[#2e2f34] text-[#e0e0e0]"
                                       : "bg-transparent text-[#6b6f76] hover:bg-[#2e2f34]/50"
                                 )}
                              >
                                 Status and icon
                              </button>
                           </div>
                        </div>
                     </DropdownMenuContent>
                  </DropdownMenu>
               </div>
            </div>
            <div className="w-full flex flex-col items-center justify-start overflow-y-scroll h-[calc(100%-40px)] pb-0.25">
               {filteredNotifications.map((notification) => (
                  <IssueLine
                     key={notification.id}
                     notification={notification}
                     isSelected={selectedNotification?.id === notification.id}
                     onClick={() => setSelectedNotification(notification)}
                     showId={showId}
                     showStatusIcon={showStatusIcon}
                  />
               ))}
            </div>
         </ResizablePanel>
         <ResizableHandle withHandle />
         <ResizablePanel defaultSize={350} maxSize={500}>
            <NotificationPreview notification={selectedNotification} onMarkAsRead={markAsRead} />
         </ResizablePanel>
      </ResizablePanelGroup>
   );
}
