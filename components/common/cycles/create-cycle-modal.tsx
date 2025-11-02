'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useState, useCallback, useEffect } from 'react';
import { Cycle } from '@/mock-data/cycles';
import { useCyclesStore } from '@/store/cycles-store';
import { useCreateCycleStore } from '@/store/create-cycle-store';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { teams } from '@/mock-data/teams';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface CreateCycleModalProps {
   children: React.ReactNode;
}

export function CreateCycleModal({ children }: CreateCycleModalProps) {
   const [createMore, setCreateMore] = useState<boolean>(false);
   const { isOpen, openModal, closeModal } = useCreateCycleStore();
   const { addCycle, getAllCycles } = useCyclesStore();

   const createDefaultData = useCallback((): Cycle => {
      const allCycles = getAllCycles();
      const maxNumber = allCycles.length > 0 ? Math.max(...allCycles.map((c) => c.number)) : 0;

      return {
         id: uuidv4(),
         number: maxNumber + 1,
         name: '',
         teamId: teams[0]?.id || '',
         startDate: new Date().toISOString().split('T')[0],
         endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
         progress: 0,
      };
   }, [getAllCycles]);

   const [cycleForm, setCycleForm] = useState<Cycle>(createDefaultData());

   useEffect(() => {
      if (isOpen) {
         setCycleForm(createDefaultData());
      }
   }, [isOpen, createDefaultData]);

   const handleCreate = () => {
      if (!cycleForm.name.trim()) {
         toast.error('Cycle name is required');
         return;
      }

      if (!cycleForm.teamId) {
         toast.error('Please select a team');
         return;
      }

      if (new Date(cycleForm.startDate) >= new Date(cycleForm.endDate)) {
         toast.error('End date must be after start date');
         return;
      }

      addCycle(cycleForm);
      toast.success('Cycle created successfully');

      if (!createMore) {
         closeModal();
      }
      setCycleForm(createDefaultData());
   };

   return (
      <Dialog open={isOpen} onOpenChange={(value) => (value ? openModal() : closeModal())}>
         <DialogTrigger asChild>{children}</DialogTrigger>
         <DialogContent className="w-full sm:max-w-[600px] p-0 shadow-xl">
            <DialogHeader className="px-6 pt-6">
               <DialogTitle className="text-lg font-semibold">Create Cycle</DialogTitle>
            </DialogHeader>

            <div className="px-6 pb-6 space-y-4">
               {/* Cycle Name */}
               <div className="space-y-2">
                  <Label htmlFor="cycle-name">Cycle Name</Label>
                  <Input
                     id="cycle-name"
                     placeholder={`Sprint ${cycleForm.number} - ...`}
                     value={cycleForm.name}
                     onChange={(e) => setCycleForm({ ...cycleForm, name: e.target.value })}
                     autoFocus
                  />
               </div>

               {/* Team Selector */}
               <div className="space-y-2">
                  <Label htmlFor="team">Team</Label>
                  <select
                     id="team"
                     value={cycleForm.teamId}
                     onChange={(e) => setCycleForm({ ...cycleForm, teamId: e.target.value })}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                     {teams.map((team) => (
                        <option key={team.id} value={team.id}>
                           {team.icon} {team.name}
                        </option>
                     ))}
                  </select>
               </div>

               {/* Date Range */}
               <div className="grid grid-cols-2 gap-4">
                  {/* Start Date */}
                  <div className="space-y-2">
                     <Label>Start Date</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                           <Button
                              variant="outline"
                              className={cn(
                                 'w-full justify-start text-left font-normal',
                                 !cycleForm.startDate && 'text-muted-foreground'
                              )}
                           >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {cycleForm.startDate
                                 ? format(new Date(cycleForm.startDate), 'PPP')
                                 : 'Pick a date'}
                           </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                           <Calendar
                              mode="single"
                              selected={new Date(cycleForm.startDate)}
                              onSelect={(date) => {
                                 if (date) {
                                    setCycleForm({
                                       ...cycleForm,
                                       startDate: date.toISOString().split('T')[0],
                                    });
                                 }
                              }}
                              initialFocus
                           />
                        </PopoverContent>
                     </Popover>
                  </div>

                  {/* End Date */}
                  <div className="space-y-2">
                     <Label>End Date</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                           <Button
                              variant="outline"
                              className={cn(
                                 'w-full justify-start text-left font-normal',
                                 !cycleForm.endDate && 'text-muted-foreground'
                              )}
                           >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {cycleForm.endDate ? format(new Date(cycleForm.endDate), 'PPP') : 'Pick a date'}
                           </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                           <Calendar
                              mode="single"
                              selected={new Date(cycleForm.endDate)}
                              onSelect={(date) => {
                                 if (date) {
                                    setCycleForm({
                                       ...cycleForm,
                                       endDate: date.toISOString().split('T')[0],
                                    });
                                 }
                              }}
                              initialFocus
                           />
                        </PopoverContent>
                     </Popover>
                  </div>
               </div>

               {/* Cycle Number Info */}
               <div className="text-xs text-muted-foreground">
                  This will be Cycle {cycleForm.number}
               </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t">
               <div className="flex items-center gap-2">
                  <Switch id="create-more" checked={createMore} onCheckedChange={setCreateMore} />
                  <Label htmlFor="create-more" className="text-sm cursor-pointer">
                     Create more
                  </Label>
               </div>
               <div className="flex items-center gap-2">
                  <Button variant="ghost" onClick={() => closeModal()}>
                     Cancel
                  </Button>
                  <Button onClick={handleCreate}>Create Cycle</Button>
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
}
