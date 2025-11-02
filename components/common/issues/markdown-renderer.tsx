'use client';

import { cn } from '@/lib/utils';

interface MarkdownRendererProps {
   content: string;
   className?: string;
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
   // Process content to highlight mentions
   const processedContent = content.replace(
      /@(\w+(?:\s+\w+)*)/g,
      '<span class="mention">@$1</span>'
   );

   return (
      <div
         className={cn(
            'prose prose-sm dark:prose-invert max-w-none',
            'prose-headings:font-semibold',
            'prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline',
            'prose-code:text-sm prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none',
            'prose-pre:bg-muted prose-pre:border prose-pre:border-border',
            'prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground',
            'prose-strong:font-semibold',
            'prose-ul:list-disc prose-ol:list-decimal',
            'prose-li:marker:text-muted-foreground',
            'prose-table:border prose-table:border-border',
            'prose-th:bg-muted prose-th:border prose-th:border-border',
            'prose-td:border prose-td:border-border',
            '[&_.mention]:text-blue-600 [&_.mention]:dark:text-blue-400 [&_.mention]:font-medium [&_.mention]:bg-blue-50 [&_.mention]:dark:bg-blue-950 [&_.mention]:px-1 [&_.mention]:py-0.5 [&_.mention]:rounded',
            className
         )}
         dangerouslySetInnerHTML={{ __html: processedContent }}
      />
   );
}
