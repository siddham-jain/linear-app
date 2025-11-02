'use client';

import { useCallback, useState } from 'react';
import { Upload, X, File, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { FileAttachment } from '@/mock-data/issues';

interface FileUploadProps {
   onFilesAdded: (files: FileAttachment[]) => void;
   onFileRemove: (fileId: string) => void;
   files: FileAttachment[];
   maxSize?: number; // in MB
   accept?: string;
}

export function FileUpload({
   onFilesAdded,
   onFileRemove,
   files,
   maxSize = 10,
   accept = 'image/*,.pdf,.doc,.docx',
}: FileUploadProps) {
   const [isDragging, setIsDragging] = useState(false);

   const handleFiles = useCallback(
      (fileList: FileList) => {
         const newFiles: FileAttachment[] = [];

         Array.from(fileList).forEach((file) => {
            // Check file size
            if (file.size > maxSize * 1024 * 1024) {
               toast.error(`${file.name} is too large. Max size is ${maxSize}MB`);
               return;
            }

            const fileAttachment: FileAttachment = {
               id: `${Date.now()}-${file.name}`,
               name: file.name,
               size: file.size,
               type: file.type,
               url: URL.createObjectURL(file),
            };

            // Generate preview for images
            if (file.type.startsWith('image/')) {
               fileAttachment.preview = fileAttachment.url;
            }

            newFiles.push(fileAttachment);
         });

         if (newFiles.length > 0) {
            onFilesAdded(newFiles);
            toast.success(`${newFiles.length} file(s) uploaded`);
         }
      },
      [maxSize, onFilesAdded]
   );

   const handleDrop = useCallback(
      (e: React.DragEvent) => {
         e.preventDefault();
         setIsDragging(false);

         if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFiles(e.dataTransfer.files);
         }
      },
      [handleFiles]
   );

   const handleDragOver = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
   }, []);

   const handleDragLeave = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
   }, []);

   const handleFileInput = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
         if (e.target.files && e.target.files.length > 0) {
            handleFiles(e.target.files);
            e.target.value = ''; // Reset input
         }
      },
      [handleFiles]
   );

   const formatFileSize = (bytes: number) => {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
   };

   return (
      <div className="space-y-3">
         {/* Drop zone */}
         <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={cn(
               'relative border-2 border-dashed rounded-md p-6 transition-colors',
               isDragging
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-border/80'
            )}
         >
            <input
               type="file"
               id="file-upload"
               className="sr-only"
               multiple
               accept={accept}
               onChange={handleFileInput}
            />
            <label
               htmlFor="file-upload"
               className="flex flex-col items-center justify-center cursor-pointer"
            >
               <Upload className="size-8 text-muted-foreground mb-2" />
               <p className="text-sm font-medium mb-1">
                  Click to upload or drag and drop
               </p>
               <p className="text-xs text-muted-foreground">
                  Max file size: {maxSize}MB
               </p>
            </label>
         </div>

         {/* File list */}
         {files.length > 0 && (
            <div className="space-y-2">
               {files.map((file) => (
                  <div
                     key={file.id}
                     className="flex items-center gap-3 p-3 rounded-md border bg-card"
                  >
                     {file.preview ? (
                        <div className="size-10 rounded overflow-hidden shrink-0">
                           <img
                              src={file.preview}
                              alt={file.name}
                              className="size-full object-cover"
                           />
                        </div>
                     ) : (
                        <div className="size-10 rounded bg-muted flex items-center justify-center shrink-0">
                           <File className="size-5 text-muted-foreground" />
                        </div>
                     )}
                     <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                           {formatFileSize(file.size)}
                        </p>
                     </div>
                     <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 shrink-0"
                        onClick={() => onFileRemove(file.id)}
                     >
                        <X className="size-4" />
                     </Button>
                  </div>
               ))}
            </div>
         )}
      </div>
   );
}

// Simpler inline file preview component
export function FilePreview({ file }: { file: FileAttachment }) {
   const isImage = file.type.startsWith('image/');

   return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border bg-muted/50 text-sm">
         {isImage ? (
            <ImageIcon className="size-4 text-muted-foreground" />
         ) : (
            <File className="size-4 text-muted-foreground" />
         )}
         <span className="truncate max-w-[200px]">{file.name}</span>
      </div>
   );
}
