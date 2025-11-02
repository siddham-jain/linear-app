'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { useState, useCallback, useEffect } from 'react';
import { Project, Milestone } from '@/mock-data/projects';
import { useProjectsStore } from '@/store/projects-store';
import { useCreateProjectStore } from '@/store/create-project-store';
import { useLabelsStore, Label } from '@/store/labels-store';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { status } from '@/mock-data/status';
import { priorities } from '@/mock-data/priorities';
import { users } from '@/mock-data/users';
import { Cuboid, X, Plus, Calendar as CalendarIcon, Users, Tag, Link2, User, Circle, CircleDot, CircleCheck, CircleX, CircleMinus, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface CreateProjectModalProps {
   children: React.ReactNode;
}

const WORKSPACE_NAME = 'lndev-ui';
const WORKSPACE_INITIALS = WORKSPACE_NAME.substring(0, 3).toUpperCase();

const LABEL_COLORS = [
   { name: 'Grey', value: '#9e9fa4' },
   { name: 'Dark Grey', value: '#6b6f76' },
   { name: 'Purple', value: '#8b5cf6' },
   { name: 'Teal', value: '#14b8a6' },
   { name: 'Green', value: '#22c55e' },
   { name: 'Yellow', value: '#eab308' },
   { name: 'Orange', value: '#f97316' },
   { name: 'Pink', value: '#ec4899' },
   { name: 'Red', value: '#ef4444' },
];

export function CreateProjectModal({ children }: CreateProjectModalProps) {
   const { isOpen, editingProjectId, openModal, closeModal } = useCreateProjectStore();
   const { addProject, updateProject, getProjectById, projects } = useProjectsStore();
   const { labels, addLabel } = useLabelsStore();

   const createDefaultData = useCallback((): Project => {
      return {
         id: uuidv4(),
         name: '',
         summary: '',
         description: '',
         status: status[0],
         icon: Cuboid,
         percentComplete: 0,
         startDate: new Date().toISOString().split('T')[0],
         targetDate: '',
         lead: users[0],
         members: [],
         priority: priorities[0],
         health: { id: 'on-track', name: 'On Track', color: '#00FF00', description: 'The project is on track' },
         labels: [],
         dependencies: [],
         milestones: [],
      };
   }, []);

   const [projectForm, setProjectForm] = useState<Project>(createDefaultData());
   const [showStatusPicker, setShowStatusPicker] = useState(false);
   const [showPriorityPicker, setShowPriorityPicker] = useState(false);
   const [showLeadPicker, setShowLeadPicker] = useState(false);
   const [showStartPicker, setShowStartPicker] = useState(false);
   const [showTargetPicker, setShowTargetPicker] = useState(false);
   const [showDependenciesPicker, setShowDependenciesPicker] = useState(false);
   const [hoveredDependencyType, setHoveredDependencyType] = useState<'blocked' | 'blocking' | null>(null);
   const [showLabelsPicker, setShowLabelsPicker] = useState(false);
   const [labelSearchTerm, setLabelSearchTerm] = useState('');
   const [showColorPicker, setShowColorPicker] = useState(false);
   const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
   const [newMilestoneName, setNewMilestoneName] = useState('');
   const [showAddMilestone, setShowAddMilestone] = useState(false);

   useEffect(() => {
      if (isOpen) {
         if (editingProjectId) {
            const project = getProjectById(editingProjectId);
            if (project) {
               setProjectForm(project);
            }
         } else {
            setProjectForm(createDefaultData());
         }
      }
   }, [isOpen, editingProjectId, getProjectById, createDefaultData]);

   const handleSave = () => {
      if (!projectForm.name.trim()) {
         toast.error('Project name is required');
         return;
      }

      const projectToSave = {
         ...projectForm,
         labels: selectedLabels,
      };

      if (editingProjectId) {
         updateProject(editingProjectId, projectToSave);
         toast.success('Project updated successfully');
      } else {
         addProject(projectToSave);
         toast.success('Project created successfully');
      }

      // Reset state
      setSelectedLabels([]);
      setLabelSearchTerm('');
      setShowColorPicker(false);
      closeModal();
   };

   const addMilestone = () => {
      if (newMilestoneName.trim()) {
         const newMilestone: Milestone = {
            id: uuidv4(),
            name: newMilestoneName,
         };
         setProjectForm({
            ...projectForm,
            milestones: [...(projectForm.milestones || []), newMilestone],
         });
         setNewMilestoneName('');
         setShowAddMilestone(false);
      }
   };

   const removeMilestone = (milestoneId: string) => {
      setProjectForm({
         ...projectForm,
         milestones: projectForm.milestones?.filter((m) => m.id !== milestoneId),
      });
   };

   const getStatusIcon = (statusName: string) => {
      const statusIcons: Record<string, { icon: React.ReactNode; color: string }> = {
         'Backlog': { icon: <CircleDot className="w-4 h-4" />, color: '#ff7a59' },
         'Planned': { icon: <Circle className="w-4 h-4" />, color: '#9e9fa4' },
         'In Progress': { icon: <CircleDot className="w-4 h-4" />, color: '#f2994a' },
         'Completed': { icon: <CircleCheck className="w-4 h-4" />, color: '#5e6ad2' },
         'Canceled': { icon: <CircleX className="w-4 h-4" />, color: '#6b6f76' },
      };
      return statusIcons[statusName] || { icon: <Circle className="w-4 h-4" />, color: '#9e9fa4' };
   };

   const getPriorityColor = (priorityName: string) => {
      const priorityColors: Record<string, string> = {
         'No priority': '#6b6f76',
         'Urgent': '#ff6b4a',
         'High': '#f2994a',
         'Medium': '#f5ce42',
         'Low': '#9e9fa4',
      };
      return priorityColors[priorityName] || '#9e9fa4';
   };

   return (
      <Dialog open={isOpen} onOpenChange={(value) => (value ? openModal() : closeModal())}>
         <DialogTrigger asChild>{children}</DialogTrigger>
         <DialogContent className="max-w-[1000px] sm:max-w-[1000px] h-[85vh] p-0 bg-[#17171a] border-[#2e2f34] overflow-hidden">
            {/* Header with breadcrumb */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#2e2f34]">
               <div className="flex items-center gap-2 text-sm">
                  <button
                     type="button"
                     disabled
                     className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-[#2e2f34] transition-colors cursor-default"
                  >
                     <span className="flex items-center justify-center w-3.5 h-3.5">
                        <span className="text-[9px] font-semibold text-[#9e9fa4]">{WORKSPACE_INITIALS}</span>
                     </span>
                     <span className="text-[#9e9fa4] text-xs font-medium">{WORKSPACE_INITIALS}</span>
                  </button>
                  <span className="text-[#6b6f76]">›</span>
                  <span className="text-[#ffffff] text-xs">New project</span>
               </div>
            </div>

            {/* Main content */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
               {/* Icon and Name section */}
               <div className="flex gap-3">
                  <div className="flex-shrink-0">
                     <div className="w-10 h-10 rounded bg-[#2e2f34] flex items-center justify-center text-[#6b6f76] hover:text-[#ffffff] cursor-pointer transition-colors">
                        <Cuboid className="w-5 h-5" />
                     </div>
                  </div>
                  <div className="flex-1 space-y-1.5">
                     <input
                        type="text"
                        placeholder="Project name"
                        value={projectForm.name}
                        onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                        className="w-full bg-transparent text-xl font-semibold text-[#ffffff] placeholder:text-[#6b6f76] outline-none border-none"
                        autoFocus
                     />
                     <input
                        type="text"
                        placeholder="Add a short summary..."
                        value={projectForm.summary || ''}
                        onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
                        className="w-full bg-transparent text-xs text-[#9e9fa4] placeholder:text-[#6b6f76] outline-none border-none"
                     />
                  </div>
               </div>

               {/* Horizontal pills */}
               <div className="flex flex-wrap gap-1.5">
                  {/* Status/Backlog */}
                  <Popover open={showStatusPicker} onOpenChange={setShowStatusPicker}>
                     <PopoverTrigger asChild>
                        <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                           <span style={{ color: getStatusIcon(projectForm.status.name).color }}>
                              {getStatusIcon(projectForm.status.name).icon}
                           </span>
                           {projectForm.status.name}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-64 p-2 bg-[#17171a] border-[#2e2f34]">
                        {status.map((s) => {
                           const { icon, color } = getStatusIcon(s.name);
                           return (
                              <button
                                 key={s.id}
                                 onClick={() => {
                                    setProjectForm({ ...projectForm, status: s });
                                    setShowStatusPicker(false);
                                 }}
                                 className="w-full px-3 py-2 text-left text-sm text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center gap-2"
                              >
                                 <span style={{ color }}>{icon}</span>
                                 {s.name}
                              </button>
                           );
                        })}
                     </PopoverContent>
                  </Popover>

                  {/* Priority */}
                  <Popover open={showPriorityPicker} onOpenChange={setShowPriorityPicker}>
                     <PopoverTrigger asChild>
                        <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                           <span style={{ color: getPriorityColor(projectForm.priority.name) }}>
                              <projectForm.priority.icon className="w-3.5 h-3.5" />
                           </span>
                           {projectForm.priority.name}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-48 p-2 bg-[#17171a] border-[#2e2f34]">
                        {priorities.map((p) => {
                           const PriorityIcon = p.icon;
                           return (
                              <button
                                 key={p.id}
                                 onClick={() => {
                                    setProjectForm({ ...projectForm, priority: p });
                                    setShowPriorityPicker(false);
                                 }}
                                 className="w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center gap-1.5"
                              >
                                 <span className="text-[#6b6f76]">
                                    <PriorityIcon className="w-3.5 h-3.5" />
                                 </span>
                                 {p.name}
                              </button>
                           );
                        })}
                     </PopoverContent>
                  </Popover>

                  {/* Lead */}
                  <Popover open={showLeadPicker} onOpenChange={setShowLeadPicker}>
                     <PopoverTrigger asChild>
                        <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                           <User className="w-3.5 h-3.5" />
                           Lead
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-48 p-2 bg-[#17171a] border-[#2e2f34]">
                        {users.map((u) => (
                           <button
                              key={u.id}
                              onClick={() => {
                                 setProjectForm({ ...projectForm, lead: u });
                                 setShowLeadPicker(false);
                              }}
                              className="w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded"
                           >
                              {u.name}
                           </button>
                        ))}
                     </PopoverContent>
                  </Popover>

                  {/* Members */}
                  <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                     <Users className="w-3.5 h-3.5" />
                     Members
                  </button>

                  {/* Start Date */}
                  <Popover open={showStartPicker} onOpenChange={setShowStartPicker}>
                     <PopoverTrigger asChild>
                        <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                           <CalendarIcon className="w-3.5 h-3.5" />
                           Start
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-[#17171a] border-[#2e2f34]">
                        <Calendar
                           mode="single"
                           selected={projectForm.startDate ? new Date(projectForm.startDate) : undefined}
                           onSelect={(date) => {
                              if (date) {
                                 setProjectForm({
                                    ...projectForm,
                                    startDate: date.toISOString().split('T')[0],
                                 });
                                 setShowStartPicker(false);
                              }
                           }}
                           className="rounded-md"
                        />
                     </PopoverContent>
                  </Popover>

                  {/* Target Date */}
                  <Popover open={showTargetPicker} onOpenChange={setShowTargetPicker}>
                     <PopoverTrigger asChild>
                        <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                           <CalendarIcon className="w-3.5 h-3.5" />
                           Target
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-[#17171a] border-[#2e2f34]">
                        <Calendar
                           mode="single"
                           selected={projectForm.targetDate ? new Date(projectForm.targetDate) : undefined}
                           onSelect={(date) => {
                              if (date) {
                                 setProjectForm({
                                    ...projectForm,
                                    targetDate: date.toISOString().split('T')[0],
                                 });
                                 setShowTargetPicker(false);
                              }
                           }}
                           className="rounded-md"
                        />
                     </PopoverContent>
                  </Popover>

                  {/* Labels */}
                  <Popover open={showLabelsPicker} onOpenChange={setShowLabelsPicker}>
                     <PopoverTrigger asChild>
                        <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                           <Tag className="w-3.5 h-3.5" />
                           Labels
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-96 p-3 bg-[#17171a] border-[#2e2f34]">
                        {/* Input field */}
                        <input
                           type="text"
                           placeholder="Add labels..."
                           value={labelSearchTerm}
                           onChange={(e) => {
                              setLabelSearchTerm(e.target.value);
                              setShowColorPicker(e.target.value.length > 0);
                           }}
                           className="w-full px-2 py-1.5 bg-transparent text-xs text-[#ffffff] placeholder:text-[#6b6f76] outline-none border-none mb-2"
                           autoFocus
                        />

                        {/* Show color picker when typing */}
                        {showColorPicker && labelSearchTerm.length > 0 ? (
                           <div>
                              <div className="text-xs text-[#9e9fa4] mb-2 px-2">Pick a color for label</div>
                              <div className="space-y-1">
                                 {LABEL_COLORS.map((color) => (
                                    <button
                                       key={color.name}
                                       onClick={() => {
                                          const newLabel: Label = {
                                             id: uuidv4(),
                                             name: labelSearchTerm,
                                             color: color.value,
                                          };
                                          addLabel(newLabel);
                                          setSelectedLabels([...selectedLabels, newLabel.id]);
                                          setLabelSearchTerm('');
                                          setShowColorPicker(false);
                                       }}
                                       className="w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center gap-2"
                                    >
                                       <div
                                          className="w-3 h-3 rounded-full"
                                          style={{ backgroundColor: color.value }}
                                       />
                                       {color.name}
                                    </button>
                                 ))}
                              </div>
                           </div>
                        ) : (
                           <div>
                              {/* Existing labels */}
                              {labels.length > 0 && (
                                 <div className="space-y-1 mb-2">
                                    {labels.map((label) => (
                                       <button
                                          key={label.id}
                                          onClick={() => {
                                             const isSelected = selectedLabels.includes(label.id);
                                             if (isSelected) {
                                                setSelectedLabels(selectedLabels.filter(id => id !== label.id));
                                             } else {
                                                setSelectedLabels([...selectedLabels, label.id]);
                                             }
                                          }}
                                          className={cn(
                                             "w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center gap-2",
                                             selectedLabels.includes(label.id) && "bg-[#2e2f34]"
                                          )}
                                       >
                                          <div
                                             className="w-3 h-3 rounded-full"
                                             style={{ backgroundColor: label.color }}
                                          />
                                          {label.name}
                                       </button>
                                    ))}
                                 </div>
                              )}

                              {/* Create new label hint */}
                              <div className="flex items-center gap-1.5 px-2 py-1.5 text-[#6b6f76] text-xs">
                                 <Plus className="w-3 h-3" />
                                 Start typing to create a new label
                              </div>
                           </div>
                        )}
                     </PopoverContent>
                  </Popover>

                  {/* Dependencies */}
                  <Popover open={showDependenciesPicker} onOpenChange={setShowDependenciesPicker}>
                     <PopoverTrigger asChild>
                        <button className="px-2 py-1 rounded-md bg-[#2e2f34] hover:bg-[#3a3b40] text-xs text-[#9e9fa4] flex items-center gap-1.5 transition-colors">
                           <Link2 className="w-3.5 h-3.5" />
                           Dependencies
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-80 p-2 bg-[#17171a] border-[#2e2f34]">
                        <div className="space-y-1">
                           {/* Blocked by */}
                           <div
                              className="relative group"
                              onMouseEnter={() => setHoveredDependencyType('blocked')}
                              onMouseLeave={() => setHoveredDependencyType(null)}
                           >
                              <button className="w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center justify-between">
                                 <div className="flex items-center gap-1.5">
                                    <CircleMinus className="w-3.5 h-3.5" />
                                    Blocked by...
                                 </div>
                                 <ChevronRight className="w-3 h-3" />
                              </button>

                              {/* Submenu for Blocked by */}
                              {hoveredDependencyType === 'blocked' && (
                                 <div className="absolute left-full top-0 ml-1 w-64 p-2 bg-[#17171a] border border-[#2e2f34] rounded-md shadow-lg z-50">
                                    {projects.slice(0, 10).map((project) => {
                                       const ProjectIcon = project.icon;
                                       return (
                                          <button
                                             key={project.id}
                                             className="w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center gap-1.5"
                                             onClick={() => {
                                                // Handle adding blocked by dependency
                                                setShowDependenciesPicker(false);
                                             }}
                                          >
                                             <ProjectIcon className="w-3.5 h-3.5" />
                                             {project.name}
                                          </button>
                                       );
                                    })}
                                 </div>
                              )}
                           </div>

                           {/* Blocking */}
                           <div
                              className="relative group"
                              onMouseEnter={() => setHoveredDependencyType('blocking')}
                              onMouseLeave={() => setHoveredDependencyType(null)}
                           >
                              <button className="w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center justify-between">
                                 <div className="flex items-center gap-1.5">
                                    <CircleDot className="w-3.5 h-3.5" />
                                    Blocking...
                                 </div>
                                 <ChevronRight className="w-3 h-3" />
                              </button>

                              {/* Submenu for Blocking */}
                              {hoveredDependencyType === 'blocking' && (
                                 <div className="absolute left-full top-0 ml-1 w-64 p-2 bg-[#17171a] border border-[#2e2f34] rounded-md shadow-lg z-50">
                                    {projects.slice(0, 10).map((project) => {
                                       const ProjectIcon = project.icon;
                                       return (
                                          <button
                                             key={project.id}
                                             className="w-full px-2 py-1.5 text-left text-xs text-[#9e9fa4] hover:bg-[#2e2f34] rounded flex items-center gap-1.5"
                                             onClick={() => {
                                                // Handle adding blocking dependency
                                                setShowDependenciesPicker(false);
                                             }}
                                          >
                                             <ProjectIcon className="w-3.5 h-3.5" />
                                             {project.name}
                                          </button>
                                       );
                                    })}
                                 </div>
                              )}
                           </div>
                        </div>
                     </PopoverContent>
                  </Popover>
               </div>

               {/* Description */}
               <div>
                  <textarea
                     placeholder="Write a description, a project brief, or collect ideas..."
                     value={projectForm.description || ''}
                     onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                     className="w-full h-64 bg-transparent text-[#9e9fa4] placeholder:text-[#6b6f76] outline-none border-none resize-none text-xs"
                  />
               </div>

               {/* Milestones section */}
               <div className="border-t border-[#2e2f34] pt-4">
                  <div className="flex items-center justify-between mb-3">
                     <h3 className="text-xs font-medium text-[#ffffff]">Milestones</h3>
                     <button
                        onClick={() => setShowAddMilestone(true)}
                        className="w-5 h-5 rounded flex items-center justify-center hover:bg-[#2e2f34] text-[#6b6f76] hover:text-[#ffffff] transition-colors"
                     >
                        <Plus className="w-3.5 h-3.5" />
                     </button>
                  </div>

                  {/* Existing milestones */}
                  {projectForm.milestones && projectForm.milestones.length > 0 && (
                     <div className="space-y-1.5 mb-3">
                        {projectForm.milestones.map((milestone) => (
                           <div
                              key={milestone.id}
                              className="flex items-center justify-between px-2 py-1.5 bg-[#2e2f34] rounded-md"
                           >
                              <span className="text-xs text-[#9e9fa4]">{milestone.name}</span>
                              <button
                                 onClick={() => removeMilestone(milestone.id)}
                                 className="text-[#6b6f76] hover:text-[#ffffff] transition-colors"
                              >
                                 <X className="w-3.5 h-3.5" />
                              </button>
                           </div>
                        ))}
                     </div>
                  )}

                  {/* Add milestone input */}
                  {showAddMilestone && (
                     <div className="flex gap-1.5">
                        <input
                           type="text"
                           placeholder="Milestone name"
                           value={newMilestoneName}
                           onChange={(e) => setNewMilestoneName(e.target.value)}
                           onKeyDown={(e) => {
                              if (e.key === 'Enter') addMilestone();
                              if (e.key === 'Escape') {
                                 setShowAddMilestone(false);
                                 setNewMilestoneName('');
                              }
                           }}
                           className="flex-1 px-2 py-1.5 bg-[#2e2f34] text-xs text-[#ffffff] placeholder:text-[#6b6f76] rounded-md outline-none"
                           autoFocus
                        />
                        <Button
                           onClick={addMilestone}
                           size="sm"
                           className="bg-[#5e6ad2] hover:bg-[#505ac0] text-white text-xs h-7"
                        >
                           Add
                        </Button>
                        <Button
                           onClick={() => {
                              setShowAddMilestone(false);
                              setNewMilestoneName('');
                           }}
                           size="sm"
                           variant="ghost"
                           className="text-[#9e9fa4] hover:text-[#ffffff] text-xs h-7"
                        >
                           Cancel
                        </Button>
                     </div>
                  )}
               </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-[#2e2f34]">
               <Button onClick={closeModal} variant="ghost" className="text-[#9e9fa4] hover:text-[#ffffff] text-xs h-8">
                  Cancel
               </Button>
               <Button onClick={handleSave} className="bg-[#5e6ad2] hover:bg-[#505ac0] text-white text-xs h-8">
                  Create project
               </Button>
            </div>
         </DialogContent>
      </Dialog>
   );
}
