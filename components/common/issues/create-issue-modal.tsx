'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
} from '@/components/ui/select';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useCreateIssueStore } from '@/store/create-issue-store';
import { useIssuesStore } from '@/store/issues-store';
import { useWorkspaceStore } from '@/store/workspace-store';
import { status, Status, StatusIcon } from '@/mock-data/status';
import { priorities, Priority } from '@/mock-data/priorities';
import { users, User } from '@/mock-data/users';
import { projects, Project } from '@/mock-data/projects';
import { labels, LabelInterface } from '@/mock-data/labels';
import { teams } from '@/mock-data/teams';
import { toast } from 'sonner';
import {
   X,
   Maximize2,
   MoreHorizontal,
   Tag,
   Paperclip,
   Calendar,
   Repeat,
   Link2,
   GitBranch,
} from 'lucide-react';

export function CreateIssueModal() {
   const { isOpen, closeModal, defaultStatus } = useCreateIssueStore();
   const { addIssue, issues } = useIssuesStore();
   const { currentWorkspace, getWorkspacePrefix, getWorkspaceInitial } = useWorkspaceStore();

   // Form state
   const [title, setTitle] = useState('');
   const [description, setDescription] = useState('');
   const [selectedStatus, setSelectedStatus] = useState<Status | null>(null);
   const [selectedPriority, setSelectedPriority] = useState<Priority>(priorities[0]);
   const [selectedAssignee, setSelectedAssignee] = useState<User | null>(null);
   const [selectedProject, setSelectedProject] = useState<Project | null>(null);
   const [selectedLabels, setSelectedLabels] = useState<LabelInterface[]>([]);
   const [dueDate, setDueDate] = useState<string | null>(null);
   const [createMore, setCreateMore] = useState(false);
   const [isExpanded, setIsExpanded] = useState(false);

   // Use the default team for now
   const defaultTeam = teams[0];

   // Set default status on mount or when defaultStatus changes
   useEffect(() => {
      if (defaultStatus) {
         setSelectedStatus(defaultStatus);
      } else {
         setSelectedStatus(status.find((s) => s.id === 'backlog') || status[5]);
      }
   }, [defaultStatus, isOpen]);

   // Reset form when modal opens
   useEffect(() => {
      if (!isOpen) {
         setTitle('');
         setDescription('');
         setSelectedPriority(priorities[0]);
         setSelectedAssignee(null);
         setSelectedProject(null);
         setSelectedLabels([]);
         setDueDate(null);
      }
   }, [isOpen]);

   const handleCreate = async () => {
      if (!title.trim() || !selectedStatus) return;

      try {
         // Generate issue identifier
         const teamPrefix = defaultTeam.id;
         const issueNumber = issues.length + 101;
         const identifier = `${teamPrefix}-${issueNumber}`;

         // Create the issue
         await addIssue({
            identifier,
            title: title.trim(),
            description: description.trim() || '',
            statusId: selectedStatus.id,
            priorityId: selectedPriority.id,
            assigneeId: selectedAssignee?.id,
            projectId: selectedProject?.id,
            rank: `a${issues.length + 100}`,
            ...(selectedLabels.length > 0 && { 
               labelIds: selectedLabels.map(label => label.id) 
            }),
         } as any);

         toast.success('Issue created successfully');

         // Reset form if "Create more" is enabled, otherwise close
         if (createMore) {
            setTitle('');
            setDescription('');
            setSelectedLabels([]);
            setDueDate(null);
         } else {
            closeModal();
         }
      } catch (error) {
         const errorMessage = error instanceof Error ? error.message : 'Failed to create issue';
         toast.error(errorMessage);
         console.error('Failed to create issue:', error);
      }
   };

   return (
      <Dialog open={isOpen} onOpenChange={closeModal}>
         <DialogContent
            hideCloseButton
            className={`${isExpanded ? 'max-w-[95vw] h-[90vh]' : 'max-w-[min(90vw,1200px)]'} !top-[8%] !translate-y-0 p-0 bg-[#17171a] border-[#2e2f34] gap-0 transition-all duration-200`}
         >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-2.5 border-b border-[#2e2f34]">
               <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-2">
                     <span
                        className="flex items-center justify-center w-4 h-4 rounded text-[10px] font-semibold text-white"
                        style={{ backgroundColor: currentWorkspace.color }}
                     >
                        {getWorkspaceInitial().charAt(0)}
                     </span>
                     <span className="text-[#9e9fa4] text-sm font-medium">
                        {getWorkspacePrefix()}
                     </span>
                  </div>
                  <span className="text-[#6b6f76]">›</span>
                  <span className="text-[#ffffff] text-sm">New issue</span>
               </div>
               <div className="flex items-center gap-1">
                  <Button
                     variant="ghost"
                     size="icon"
                     className="h-7 w-7 hover:bg-[#2e2f34] text-[#6b6f76] hover:text-[#ffffff]"
                     onClick={() => setIsExpanded(!isExpanded)}
                  >
                     <Maximize2 className="size-4" />
                  </Button>
                  <Button
                     variant="ghost"
                     size="icon"
                     className="h-7 w-7 hover:bg-[#2e2f34] text-[#6b6f76] hover:text-[#ffffff]"
                     onClick={closeModal}
                  >
                     <X className="size-4" />
                  </Button>
               </div>
            </div>

            {/* Main Content */}
            <div className={`flex flex-col px-5 pt-3 pb-4 gap-3 ${isExpanded ? 'max-h-[calc(90vh-120px)]' : 'max-h-[600px]'} overflow-y-auto`}>
               {/* Title Input */}
               <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Issue title"
                  className="w-full bg-transparent text-lg font-semibold text-[#ffffff] placeholder:text-[#6b6f76] outline-none border-none"
                  autoFocus
               />

               {/* Description */}
               <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add description..."
                  className="w-full min-h-[60px] bg-transparent text-sm text-[#9e9fa4] placeholder:text-[#6b6f76] outline-none border-none resize-none"
               />

               {/* Action Buttons */}
               <div className="flex items-center gap-2 flex-wrap">
                  {/* Status */}
                  <Select
                     value={selectedStatus?.id}
                     onValueChange={(value) => {
                        const newStatus = status.find((s) => s.id === value);
                        if (newStatus) setSelectedStatus(newStatus);
                     }}
                  >
                     <SelectTrigger className="h-7 w-auto gap-1.5 px-2 text-xs bg-[#2e2f34] border-[#2e2f34] hover:bg-[#3a3b40] text-[#9e9fa4]">
                        {selectedStatus && (
                           <>
                              <StatusIcon statusId={selectedStatus.id} />
                              <span>{selectedStatus.name}</span>
                           </>
                        )}
                     </SelectTrigger>
                     <SelectContent className="bg-[#17171a] border-[#2e2f34]">
                        {status.map((s) => (
                           <SelectItem key={s.id} value={s.id} className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                              <div className="flex items-center gap-2">
                                 <StatusIcon statusId={s.id} />
                                 <span>{s.name}</span>
                              </div>
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>

                  {/* Priority */}
                  <Select
                     value={selectedPriority.id}
                     onValueChange={(value) => {
                        const newPriority = priorities.find((p) => p.id === value);
                        if (newPriority) setSelectedPriority(newPriority);
                     }}
                  >
                     <SelectTrigger className="h-7 w-auto gap-1.5 px-2 text-xs bg-[#2e2f34] border-[#2e2f34] hover:bg-[#3a3b40] text-[#9e9fa4]">
                        <selectedPriority.icon className="size-3.5 text-[#6b6f76]" />
                        <span>{selectedPriority.name}</span>
                     </SelectTrigger>
                     <SelectContent className="bg-[#17171a] border-[#2e2f34]">
                        {priorities.map((p) => (
                           <SelectItem key={p.id} value={p.id} className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                              <div className="flex items-center gap-1.5">
                                 <p.icon className="size-3.5 text-[#6b6f76]" />
                                 <span>{p.name}</span>
                              </div>
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>

                  {/* Assignee */}
                  <Select
                     value={selectedAssignee?.id || 'unassigned'}
                     onValueChange={(value) => {
                        if (value === 'unassigned') {
                           setSelectedAssignee(null);
                        } else {
                           const user = users.find((u) => u.id === value);
                           if (user) setSelectedAssignee(user);
                        }
                     }}
                  >
                     <SelectTrigger className="h-7 w-auto gap-1.5 px-2 text-xs bg-[#2e2f34] border-[#2e2f34] hover:bg-[#3a3b40] text-[#9e9fa4]">
                        {selectedAssignee ? (
                           <>
                              <Avatar className="size-3.5">
                                 <AvatarImage src={selectedAssignee.avatarUrl} />
                                 <AvatarFallback className="text-[8px]">
                                    {selectedAssignee.name.charAt(0).toUpperCase()}
                                 </AvatarFallback>
                              </Avatar>
                              <span>{selectedAssignee.name}</span>
                           </>
                        ) : (
                           <span>Unassigned</span>
                        )}
                     </SelectTrigger>
                     <SelectContent className="bg-[#17171a] border-[#2e2f34]">
                        <SelectItem value="unassigned" className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                           Unassigned
                        </SelectItem>
                        {users.slice(0, 10).map((user) => (
                           <SelectItem key={user.id} value={user.id} className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                              <div className="flex items-center gap-1.5">
                                 <Avatar className="size-3.5">
                                    <AvatarImage src={user.avatarUrl} />
                                    <AvatarFallback className="text-[8px]">
                                       {user.name.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                 </Avatar>
                                 <span>{user.name}</span>
                              </div>
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>

                  {/* Project */}
                  <Select
                     value={selectedProject?.id || 'no-project'}
                     onValueChange={(value) => {
                        if (value === 'no-project') {
                           setSelectedProject(null);
                        } else {
                           const project = projects.find((p) => p.id === value);
                           if (project) setSelectedProject(project);
                        }
                     }}
                  >
                     <SelectTrigger className="h-7 w-auto gap-1.5 px-2 text-xs bg-[#2e2f34] border-[#2e2f34] hover:bg-[#3a3b40] text-[#9e9fa4]">
                        <span>{selectedProject ? selectedProject.name : 'No project'}</span>
                     </SelectTrigger>
                     <SelectContent className="bg-[#17171a] border-[#2e2f34]">
                        <SelectItem value="no-project" className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                           No project
                        </SelectItem>
                        {projects.map((project) => (
                           <SelectItem key={project.id} value={project.id} className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                              {project.name}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>

                  {/* Labels (icon only) */}
                  <Select
                     value={selectedLabels.length > 0 ? selectedLabels[0].id : 'no-label'}
                     onValueChange={(value) => {
                        if (value === 'no-label') {
                           setSelectedLabels([]);
                        } else {
                           const label = labels.find((l) => l.id === value);
                           if (label) {
                              if (!selectedLabels.find((l) => l.id === value)) {
                                 setSelectedLabels([...selectedLabels, label]);
                              }
                           }
                        }
                     }}
                  >
                     <SelectTrigger className="h-7 w-7 p-0 bg-[#2e2f34] border-[#2e2f34] hover:bg-[#3a3b40]">
                        <Tag className="size-3.5 text-[#9e9fa4] mx-auto" />
                     </SelectTrigger>
                     <SelectContent className="bg-[#17171a] border-[#2e2f34]">
                        <SelectItem value="no-label" className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                           No label
                        </SelectItem>
                        {labels.map((label) => (
                           <SelectItem key={label.id} value={label.id} className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34]">
                              {label.name}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>

                  {/* More Options Menu */}
                  <DropdownMenu>
                     <DropdownMenuTrigger asChild>
                        <button className="h-7 w-7 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] flex items-center justify-center transition-colors">
                           <MoreHorizontal className="size-3.5 text-[#9e9fa4]" />
                        </button>
                     </DropdownMenuTrigger>
                     <DropdownMenuContent align="start" className="w-48 bg-[#17171a] border-[#2e2f34]">
                        <DropdownMenuItem className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34] gap-2">
                           <Calendar className="size-3.5 text-[#6b6f76]" />
                           <span>Set due date</span>
                           <span className="ml-auto text-[10px] text-[#6b6f76]">⌘ D</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34] gap-2">
                           <Repeat className="size-3.5 text-[#6b6f76]" />
                           <span>Make recurring...</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34] gap-2">
                           <Link2 className="size-3.5 text-[#6b6f76]" />
                           <span>Add link...</span>
                           <span className="ml-auto text-[10px] text-[#6b6f76]">Ctrl L</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs text-[#9e9fa4] hover:bg-[#2e2f34] gap-2">
                           <GitBranch className="size-3.5 text-[#6b6f76]" />
                           <span>Add sub-issue</span>
                           <span className="ml-auto text-[10px] text-[#6b6f76]">⌘ ⇧ O</span>
                        </DropdownMenuItem>
                     </DropdownMenuContent>
                  </DropdownMenu>
               </div>

               {/* Selected Labels Display */}
               {selectedLabels.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                     {selectedLabels.map((label) => (
                        <div
                           key={label.id}
                           className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs bg-[#2e2f34] text-[#9e9fa4]"
                        >
                           <span>{label.name}</span>
                           <button
                              onClick={() =>
                                 setSelectedLabels(selectedLabels.filter((l) => l.id !== label.id))
                              }
                              className="text-[#6b6f76] hover:text-[#ffffff] transition-colors"
                           >
                              <X className="size-3" />
                           </button>
                        </div>
                     ))}
                  </div>
               )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-5 py-2.5 border-t border-[#2e2f34]">
               <button
                  type="button"
                  className="h-7 w-7 rounded flex items-center justify-center hover:bg-[#2e2f34] text-[#6b6f76] hover:text-[#ffffff] transition-colors"
                  onClick={() => {}}
               >
                  <Paperclip className="size-3.5" />
               </button>

               <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                     <Switch
                        checked={createMore}
                        onCheckedChange={setCreateMore}
                        className="scale-75 data-[state=checked]:bg-[#5e6ad2] data-[state=unchecked]:bg-[#2e2f34]"
                     />
                     <span className="text-[#9e9fa4]">Create more</span>
                  </label>

                  <Button
                     onClick={handleCreate}
                     disabled={!title.trim()}
                     className="h-8 px-3 text-xs bg-[#5e6ad2] hover:bg-[#505ac0] text-white font-medium disabled:opacity-50"
                  >
                     Create issue
                  </Button>
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
}
