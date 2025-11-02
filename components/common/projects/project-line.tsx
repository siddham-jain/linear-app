import { Project } from '@/mock-data/projects';
import { HealthPopover } from './health-popover';
import { PrioritySelector } from './priority-selector';
import { LeadSelector } from './lead-selector';
import { StatusWithPercent } from './status-with-percent';
import { DatePicker } from './date-picker';
import { getIconComponent } from '@/lib/icon-mapper';

interface ProjectLineProps {
   project: Project;
}

export default function ProjectLine({ project }: ProjectLineProps) {
   // Format the subtitle to show status and date like Linear
   const formattedDate = new Date(project.startDate).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
   });
   const subtitle = `${project.status.name} ${formattedDate}`;

   // Get the icon component - handles both component and string formats
   const IconComponent = typeof project.icon === 'string'
      ? getIconComponent(project.icon)
      : project.icon;

   return (
      <div className="w-full flex items-center py-1.5 px-6 border-b hover:bg-sidebar/20 border-border/30 text-[13px] transition-all duration-100">
         <div className="w-[60%] sm:w-[70%] xl:w-[46%] flex items-center gap-2.5">
            <div className="relative">
               <div className="inline-flex size-5 items-center justify-center shrink-0">
                  <IconComponent className="size-4 text-muted-foreground/70" />
               </div>
            </div>
            <div className="flex items-center gap-2 overflow-hidden">
               <span className="font-medium text-foreground truncate">{project.name}</span>
               <span className="text-muted-foreground/60 text-xs truncate flex items-center gap-1.5">
                  <span className={`size-1.5 rounded-full shrink-0 ${
                     project.health.id === 'on-track' ? 'bg-green-500' :
                     project.health.id === 'at-risk' ? 'bg-amber-500' :
                     project.health.id === 'off-track' ? 'bg-red-500' :
                     'bg-muted-foreground/40'
                  }`} />
                  {subtitle}
               </span>
            </div>
         </div>

         <div className="w-[20%] sm:w-[10%] xl:w-[13%]">
            <HealthPopover project={project} />
         </div>

         <div className="hidden w-[10%] sm:block">
            <PrioritySelector priority={project.priority} />
         </div>
         <div className="hidden xl:block xl:w-[13%]">
            <LeadSelector lead={project.lead} />
         </div>

         <div className="hidden xl:block xl:w-[13%]">
            <DatePicker date={project.startDate ? new Date(project.startDate) : undefined} />
         </div>

         <div className="w-[20%] sm:w-[10%]">
            <StatusWithPercent status={project.status} percentComplete={project.percentComplete} />
         </div>
      </div>
   );
}
