'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useState, useCallback, useEffect } from 'react';
import { Team } from '@/mock-data/teams';
import { useTeamsStore } from '@/store/teams-store';
import { useCreateTeamStore } from '@/store/create-team-store';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

interface CreateTeamModalProps {
   children: React.ReactNode;
}

const TEAM_COLORS = [
   '#FF0000',
   '#00FF00',
   '#0000FF',
   '#FFFF00',
   '#FF00FF',
   '#00FFFF',
   '#FFA500',
   '#800080',
   '#FFC0CB',
   '#00CED1',
];

export function CreateTeamModal({ children }: CreateTeamModalProps) {
   const [createMore, setCreateMore] = useState<boolean>(false);
   const { isOpen, editingTeamId, openModal, closeModal } = useCreateTeamStore();
   const { addTeam, updateTeam, getTeamById } = useTeamsStore();

   const createDefaultData = useCallback((): Team => {
      return {
         id: uuidv4(),
         name: '',
         icon: '🚀',
         joined: true,
         color: TEAM_COLORS[0],
         members: [],
         projects: [],
      };
   }, []);

   const [teamForm, setTeamForm] = useState<Team>(createDefaultData());

   useEffect(() => {
      if (isOpen) {
         if (editingTeamId) {
            const team = getTeamById(editingTeamId);
            if (team) {
               setTeamForm(team);
            }
         } else {
            setTeamForm(createDefaultData());
         }
      }
   }, [isOpen, editingTeamId, getTeamById, createDefaultData]);

   const handleSave = () => {
      if (!teamForm.name.trim()) {
         toast.error('Team name is required');
         return;
      }

      if (!teamForm.icon.trim()) {
         toast.error('Team icon is required');
         return;
      }

      if (editingTeamId) {
         updateTeam(editingTeamId, teamForm);
         toast.success('Team updated successfully');
         closeModal();
      } else {
         addTeam(teamForm);
         toast.success('Team created successfully');

         if (!createMore) {
            closeModal();
         }
         setTeamForm(createDefaultData());
      }
   };

   return (
      <Dialog open={isOpen} onOpenChange={(value) => (value ? openModal() : closeModal())}>
         <DialogTrigger asChild>{children}</DialogTrigger>
         <DialogContent className="w-full sm:max-w-[600px] p-0 shadow-xl">
            <DialogHeader className="px-6 pt-6">
               <DialogTitle className="text-lg font-semibold">
                  {editingTeamId ? 'Edit Team' : 'Create Team'}
               </DialogTitle>
            </DialogHeader>

            <div className="px-6 pb-6 space-y-4">
               {/* Team Name */}
               <div className="space-y-2">
                  <Label htmlFor="team-name">Team Name</Label>
                  <Input
                     id="team-name"
                     placeholder="Enter team name..."
                     value={teamForm.name}
                     onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                     autoFocus
                  />
               </div>

               {/* Team Icon/Emoji */}
               <div className="space-y-2">
                  <Label htmlFor="team-icon">Team Icon (Emoji)</Label>
                  <Input
                     id="team-icon"
                     placeholder="🚀"
                     value={teamForm.icon}
                     onChange={(e) => setTeamForm({ ...teamForm, icon: e.target.value })}
                     maxLength={2}
                  />
                  <p className="text-xs text-muted-foreground">Enter an emoji to represent your team</p>
               </div>

               {/* Team Color */}
               <div className="space-y-2">
                  <Label htmlFor="team-color">Team Color</Label>
                  <div className="flex items-center gap-2">
                     <input
                        id="team-color"
                        type="color"
                        value={teamForm.color}
                        onChange={(e) => setTeamForm({ ...teamForm, color: e.target.value })}
                        className="h-10 w-20 rounded-md border border-input cursor-pointer"
                     />
                     <Input
                        value={teamForm.color}
                        onChange={(e) => setTeamForm({ ...teamForm, color: e.target.value })}
                        placeholder="#FF0000"
                        className="flex-1"
                     />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                     {TEAM_COLORS.map((color) => (
                        <button
                           key={color}
                           type="button"
                           onClick={() => setTeamForm({ ...teamForm, color })}
                           className="size-8 rounded-md border-2 hover:scale-110 transition-transform"
                           style={{
                              backgroundColor: color,
                              borderColor: teamForm.color === color ? '#000' : 'transparent',
                           }}
                           title={color}
                        />
                     ))}
                  </div>
               </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t">
               {!editingTeamId && (
                  <div className="flex items-center gap-2">
                     <Switch id="create-more" checked={createMore} onCheckedChange={setCreateMore} />
                     <Label htmlFor="create-more" className="text-sm cursor-pointer">
                        Create more
                     </Label>
                  </div>
               )}
               {editingTeamId && <div />}
               <div className="flex items-center gap-2">
                  <Button variant="ghost" onClick={() => closeModal()}>
                     Cancel
                  </Button>
                  <Button onClick={handleSave}>{editingTeamId ? 'Save Changes' : 'Create Team'}</Button>
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
}
