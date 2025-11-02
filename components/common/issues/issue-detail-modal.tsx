'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Issue } from '@/mock-data/issues';
import { useIssuesStore } from '@/store/issues-store';
import { Button } from '@/components/ui/button';
import { X, Link2, MoreHorizontal, Trash2, Copy } from 'lucide-react';
import { StatusSelector } from './status-selector';
import { PrioritySelector } from './priority-selector';
import { AssigneeUser } from './assignee-user';
import { LabelBadge } from './label-badge';
import { ProjectBadge } from './project-badge';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { MarkdownEditor } from './markdown-editor';
import { MarkdownRenderer } from './markdown-renderer';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CommentsSection } from './comments-section';
import { users } from '@/mock-data/users';
import { FileUpload } from './file-upload';
import { FileAttachment } from '@/mock-data/issues';
import { Paperclip } from 'lucide-react';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface IssueDetailModalProps {
   issueId: string | null;
   open: boolean;
   onClose: () => void;
}

export function IssueDetailModal({ issueId, open, onClose }: IssueDetailModalProps) {
   const { issues, updateIssue, deleteIssue } = useIssuesStore();
   const [issue, setIssue] = useState<Issue | null>(null);
   const [isEditingTitle, setIsEditingTitle] = useState(false);
   const [title, setTitle] = useState('');
   const [description, setDescription] = useState('');
   const [descriptionMode, setDescriptionMode] = useState<'edit' | 'preview'>('edit');
   const [attachments, setAttachments] = useState<FileAttachment[]>([]);

   useEffect(() => {
      if (issueId) {
         const foundIssue = issues.find((i) => i.id === issueId);
         if (foundIssue) {
            setIssue(foundIssue);
            setTitle(foundIssue.title);
            setDescription(foundIssue.description || '');
            setAttachments(foundIssue.attachments || []);
         }
      }
   }, [issueId, issues]);

   const handleFilesAdded = (newFiles: FileAttachment[]) => {
      const updatedAttachments = [...attachments, ...newFiles];
      setAttachments(updatedAttachments);
      updateIssue(issue!.id, { attachments: updatedAttachments });
   };

   const handleFileRemove = (fileId: string) => {
      const updatedAttachments = attachments.filter((f) => f.id !== fileId);
      setAttachments(updatedAttachments);
      updateIssue(issue!.id, { attachments: updatedAttachments });
   };

   if (!issue) return null;

   const handleTitleSave = () => {
      if (title.trim() !== issue.title) {
         updateIssue(issue.id, { title: title.trim() });
         toast.success('Title updated');
      }
      setIsEditingTitle(false);
   };

   const handleDescriptionBlur = () => {
      if (description !== (issue.description || '')) {
         updateIssue(issue.id, { description });
         toast.success('Description updated');
      }
   };

   const handleCopyLink = () => {
      const url = `${window.location.origin}/issue/${issue.identifier}`;
      navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard');
   };

   const handleDelete = () => {
      deleteIssue(issue.id);
      toast.success('Issue deleted');
      onClose();
   };

   return (
      <Dialog open={open} onOpenChange={onClose}>
         <DialogContent className="max-w-4xl h-[85vh] p-0 gap-0 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 h-14 border-b shrink-0">
               <div className="flex items-center gap-3">
                  <StatusSelector status={issue.status} issueId={issue.id} />
                  <span className="text-sm text-muted-foreground font-medium">
                     {issue.identifier}
                  </span>
                  <Separator orientation="vertical" className="h-4" />
                  <Button
                     variant="ghost"
                     size="sm"
                     className="h-7 px-2 text-xs"
                     onClick={handleCopyLink}
                  >
                     <Link2 className="size-3 mr-1" />
                     Copy link
                  </Button>
               </div>

               <div className="flex items-center gap-1">
                  <DropdownMenu>
                     <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                           <MoreHorizontal className="size-4" />
                        </Button>
                     </DropdownMenuTrigger>
                     <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={handleCopyLink}>
                           <Copy className="size-4 mr-2" />
                           Copy issue link
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                           onClick={handleDelete}
                           className="text-destructive focus:text-destructive"
                        >
                           <Trash2 className="size-4 mr-2" />
                           Delete issue
                        </DropdownMenuItem>
                     </DropdownMenuContent>
                  </DropdownMenu>
                  <Button variant="ghost" size="icon" className="size-8" onClick={onClose}>
                     <X className="size-4" />
                  </Button>
               </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto">
               <div className="max-w-3xl mx-auto px-6 py-6">
                  {/* Title */}
                  <div className="mb-6">
                     {isEditingTitle ? (
                        <Input
                           value={title}
                           onChange={(e) => setTitle(e.target.value)}
                           onBlur={handleTitleSave}
                           onKeyDown={(e) => {
                              if (e.key === 'Enter') handleTitleSave();
                              if (e.key === 'Escape') {
                                 setTitle(issue.title);
                                 setIsEditingTitle(false);
                              }
                           }}
                           className="text-2xl font-semibold border-none px-0 focus-visible:ring-0"
                           autoFocus
                        />
                     ) : (
                        <h1
                           className="text-2xl font-semibold cursor-pointer hover:bg-accent/50 rounded px-2 -mx-2 py-1"
                           onClick={() => setIsEditingTitle(true)}
                        >
                           {issue.title}
                        </h1>
                     )}
                  </div>

                  {/* Properties */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                     <div className="space-y-3">
                        <div className="flex items-center justify-between">
                           <span className="text-sm text-muted-foreground">Status</span>
                           <StatusSelector status={issue.status} issueId={issue.id} />
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-sm text-muted-foreground">Priority</span>
                           <PrioritySelector priority={issue.priority} issueId={issue.id} />
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-sm text-muted-foreground">Assignee</span>
                           <AssigneeUser user={issue.assignee} />
                        </div>
                     </div>
                     <div className="space-y-3">
                        <div className="flex items-center justify-between">
                           <span className="text-sm text-muted-foreground">Labels</span>
                           <LabelBadge label={issue.labels} />
                        </div>
                        {issue.project && (
                           <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Project</span>
                              <ProjectBadge project={issue.project} />
                           </div>
                        )}
                        <div className="flex items-center justify-between">
                           <span className="text-sm text-muted-foreground">Created</span>
                           <span className="text-sm">
                              {format(new Date(issue.createdAt), 'MMM dd, yyyy')}
                           </span>
                        </div>
                     </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Description */}
                  <div className="mb-8">
                     <div className="flex items-center justify-between mb-3">
                        <h2 className="text-sm font-medium text-muted-foreground">Description</h2>
                        <Tabs
                           value={descriptionMode}
                           onValueChange={(val) => setDescriptionMode(val as 'edit' | 'preview')}
                        >
                           <TabsList className="h-7">
                              <TabsTrigger value="edit" className="text-xs h-6">
                                 Edit
                              </TabsTrigger>
                              <TabsTrigger value="preview" className="text-xs h-6">
                                 Preview
                              </TabsTrigger>
                           </TabsList>
                        </Tabs>
                     </div>
                     {descriptionMode === 'edit' ? (
                        <MarkdownEditor
                           value={description}
                           onChange={setDescription}
                           onBlur={handleDescriptionBlur}
                           placeholder="Add description..."
                           height={200}
                        />
                     ) : (
                        <div className="min-h-[200px] p-4 rounded-md border">
                           {description ? (
                              <MarkdownRenderer content={description} />
                           ) : (
                              <p className="text-sm text-muted-foreground">No description</p>
                           )}
                        </div>
                     )}
                  </div>

                  <Separator className="my-6" />

                  {/* Attachments */}
                  <div className="mb-8">
                     <div className="flex items-center gap-2 mb-3">
                        <Paperclip className="size-4 text-muted-foreground" />
                        <h2 className="text-sm font-medium text-muted-foreground">
                           Attachments
                        </h2>
                     </div>
                     <FileUpload
                        files={attachments}
                        onFilesAdded={handleFilesAdded}
                        onFileRemove={handleFileRemove}
                     />
                  </div>

                  <Separator className="my-6" />

                  {/* Comments Section */}
                  <div>
                     <h2 className="text-sm font-medium mb-4 text-muted-foreground">Activity</h2>
                     <CommentsSection issueId={issue.id} currentUser={users[0]} />
                  </div>
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
}
