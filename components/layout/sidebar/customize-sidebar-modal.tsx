'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSidebarCustomizationStore, SidebarVisibility } from '@/store/sidebar-customization-store';
import { Inbox, Target, FileText, Users, Box, Layers, UserCircle, GripVertical } from 'lucide-react';

interface SidebarItemRowProps {
   icon: React.ReactNode;
   name: string;
   value: SidebarVisibility;
   onChange: (value: SidebarVisibility) => void;
   options: { value: SidebarVisibility; label: string }[];
}

function SidebarItemRow({ icon, name, value, onChange, options }: SidebarItemRowProps) {
   return (
      <div className="flex items-center justify-between py-2.5 px-4 group">
         <div className="flex items-center gap-2.5">
            <GripVertical className="size-3.5 text-[#6b6f76]/40 shrink-0" />
            <div className="size-4 flex items-center justify-center text-[#6b6f76] shrink-0">
               {icon}
            </div>
            <span className="text-[14px] text-white/90">{name}</span>
         </div>
         <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-[170px] h-7 text-[13px] bg-transparent border-[#2d2d30] text-white/90">
               <SelectValue />
            </SelectTrigger>
            <SelectContent>
               {options.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-[13px]">
                     {option.label}
                  </SelectItem>
               ))}
            </SelectContent>
         </Select>
      </div>
   );
}

export function CustomizeSidebarModal() {
   const {
      isModalOpen,
      closeModal,
      personal,
      workspace,
      badgeStyle,
      setBadgeStyle,
      setPersonalVisibility,
      setWorkspaceVisibility,
   } = useSidebarCustomizationStore();

   const personalOptions = [
      { value: 'always' as SidebarVisibility, label: 'Always show' },
      { value: 'never' as SidebarVisibility, label: 'Never show' },
   ];

   const draftsOptions = [
      { value: 'always' as SidebarVisibility, label: 'Always show' },
      { value: 'never' as SidebarVisibility, label: 'Never show' },
      { value: 'badged' as SidebarVisibility, label: 'When badged' },
   ];

   const workspaceOptions = [
      { value: 'always' as SidebarVisibility, label: 'Always show' },
      { value: 'more' as SidebarVisibility, label: 'Hide in more menu' },
      { value: 'never' as SidebarVisibility, label: 'Never show' },
   ];

   return (
      <Dialog open={isModalOpen} onOpenChange={closeModal}>
         <DialogContent className="max-w-[520px] p-0 bg-[#1a1a1c] border-[#2d2d30]">
            <DialogHeader className="px-6 pt-6 pb-5">
               <DialogTitle className="text-[17px] font-medium">Customize sidebar</DialogTitle>
            </DialogHeader>

            <div className="px-6 pb-6 space-y-5">
               {/* Badge Style */}
               <div className="bg-[#23252a]/60 rounded-lg px-4 py-3 flex items-center justify-between">
                  <span className="text-[14px] text-white/90">Default badge style</span>
                  <div className="flex items-center gap-2.5">
                     <span className="text-[13px] text-[#6b6f76]">1</span>
                     <Select value={badgeStyle} onValueChange={setBadgeStyle}>
                        <SelectTrigger className="w-[110px] h-7 text-[13px] bg-transparent border-[#2d2d30] text-white/90">
                           <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                           <SelectItem value="count" className="text-[13px]">
                              Count
                           </SelectItem>
                           <SelectItem value="dot" className="text-[13px]">
                              Dot
                           </SelectItem>
                        </SelectContent>
                     </Select>
                  </div>
               </div>

               {/* Personal Section */}
               <div>
                  <h3 className="text-[14px] font-medium mb-3 text-white/90">Personal</h3>
                  <div className="bg-[#23252a]/60 rounded-lg overflow-hidden divide-y divide-[#2d2d30]/50">
                     <SidebarItemRow
                        icon={<Inbox className="size-4" />}
                        name="Inbox"
                        value={personal.inbox}
                        onChange={(value) => setPersonalVisibility('inbox', value)}
                        options={personalOptions}
                     />
                     <SidebarItemRow
                        icon={<Target className="size-4" />}
                        name="My issues"
                        value={personal.myIssues}
                        onChange={(value) => setPersonalVisibility('myIssues', value)}
                        options={personalOptions}
                     />
                     <SidebarItemRow
                        icon={<FileText className="size-4" />}
                        name="Drafts"
                        value={personal.drafts}
                        onChange={(value) => setPersonalVisibility('drafts', value)}
                        options={draftsOptions}
                     />
                  </div>
               </div>

               {/* Workspace Section */}
               <div>
                  <h3 className="text-[14px] font-medium mb-3 text-white/90">Workspace</h3>
                  <div className="bg-[#23252a]/60 rounded-lg overflow-hidden divide-y divide-[#2d2d30]/50">
                     <SidebarItemRow
                        icon={<Box className="size-4" />}
                        name="Projects"
                        value={workspace.projects}
                        onChange={(value) => setWorkspaceVisibility('projects', value)}
                        options={workspaceOptions}
                     />
                     <SidebarItemRow
                        icon={<Layers className="size-4" />}
                        name="Views"
                        value={workspace.views}
                        onChange={(value) => setWorkspaceVisibility('views', value)}
                        options={workspaceOptions}
                     />
                     <SidebarItemRow
                        icon={<UserCircle className="size-4" />}
                        name="Members"
                        value={workspace.members}
                        onChange={(value) => setWorkspaceVisibility('members', value)}
                        options={workspaceOptions}
                     />
                     <SidebarItemRow
                        icon={<Users className="size-4" />}
                        name="Teams"
                        value={workspace.teams}
                        onChange={(value) => setWorkspaceVisibility('teams', value)}
                        options={workspaceOptions}
                     />
                  </div>
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
}
