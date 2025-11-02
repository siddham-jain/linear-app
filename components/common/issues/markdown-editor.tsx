'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';
import '@uiw/react-md-editor/markdown-editor.css';

// Import the MD editor dynamically to avoid SSR issues
const MDEditor = dynamic(() => import('@uiw/react-md-editor'), {
   ssr: false,
});

interface MarkdownEditorProps {
   value: string;
   onChange: (value: string) => void;
   onBlur?: () => void;
   placeholder?: string;
   className?: string;
   height?: number;
}

export function MarkdownEditor({
   value,
   onChange,
   onBlur,
   placeholder = 'Add description...',
   className,
   height = 300,
}: MarkdownEditorProps) {
   const [isFocused, setIsFocused] = useState(false);

   return (
      <div
         className={cn(
            'rounded-md border transition-colors',
            isFocused ? 'border-ring' : 'border-border',
            className
         )}
         data-color-mode="auto"
      >
         <MDEditor
            value={value}
            onChange={(val) => onChange(val || '')}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
               setIsFocused(false);
               onBlur?.();
            }}
            preview="edit"
            height={height}
            visibleDragbar={false}
            textareaProps={{
               placeholder,
            }}
            previewOptions={{
               rehypePlugins: [],
            }}
         />
      </div>
   );
}
