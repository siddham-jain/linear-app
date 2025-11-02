'use client';

import { useState, useRef, useEffect } from 'react';
import { User } from '@/mock-data/users';
import { users } from '@/mock-data/users';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface MentionsInputProps {
   value: string;
   onChange: (value: string) => void;
   onKeyDown?: (e: React.KeyboardEvent) => void;
   placeholder?: string;
   className?: string;
}

export function MentionsInput({
   value,
   onChange,
   onKeyDown,
   placeholder,
   className,
}: MentionsInputProps) {
   const [showMentions, setShowMentions] = useState(false);
   const [mentionSearch, setMentionSearch] = useState('');
   const [selectedIndex, setSelectedIndex] = useState(0);
   const [cursorPosition, setCursorPosition] = useState(0);
   const textareaRef = useRef<HTMLTextAreaElement>(null);
   const mentionsRef = useRef<HTMLDivElement>(null);

   const filteredUsers = users.filter((user) =>
      user.name.toLowerCase().includes(mentionSearch.toLowerCase())
   );

   const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      const cursorPos = e.target.selectionStart || 0;
      setCursorPosition(cursorPos);
      onChange(newValue);

      // Check for @ symbol
      const textBeforeCursor = newValue.substring(0, cursorPos);
      const lastAtIndex = textBeforeCursor.lastIndexOf('@');

      if (lastAtIndex !== -1) {
         const textAfterAt = textBeforeCursor.substring(lastAtIndex + 1);
         // Show mentions if @ is the last char or followed by word characters
         if (!textAfterAt.includes(' ')) {
            setMentionSearch(textAfterAt);
            setShowMentions(true);
            setSelectedIndex(0);
            return;
         }
      }

      setShowMentions(false);
   };

   const insertMention = (user: User) => {
      const textBeforeCursor = value.substring(0, cursorPosition);
      const textAfterCursor = value.substring(cursorPosition);
      const lastAtIndex = textBeforeCursor.lastIndexOf('@');

      if (lastAtIndex !== -1) {
         const newText =
            value.substring(0, lastAtIndex) +
            `@${user.name} ` +
            textAfterCursor;
         onChange(newText);
         setShowMentions(false);

         // Set cursor position after mention
         setTimeout(() => {
            if (textareaRef.current) {
               const newPos = lastAtIndex + user.name.length + 2;
               textareaRef.current.setSelectionRange(newPos, newPos);
               textareaRef.current.focus();
            }
         }, 0);
      }
   };

   const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (showMentions && filteredUsers.length > 0) {
         if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev) =>
               prev < filteredUsers.length - 1 ? prev + 1 : 0
            );
         } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev) =>
               prev > 0 ? prev - 1 : filteredUsers.length - 1
            );
         } else if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            insertMention(filteredUsers[selectedIndex]);
            return;
         } else if (e.key === 'Escape') {
            e.preventDefault();
            setShowMentions(false);
            return;
         }
      }

      onKeyDown?.(e);
   };

   // Close mentions dropdown when clicking outside
   useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
         if (
            mentionsRef.current &&
            !mentionsRef.current.contains(event.target as Node) &&
            !textareaRef.current?.contains(event.target as Node)
         ) {
            setShowMentions(false);
         }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
   }, []);

   return (
      <div className="relative">
         <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={cn(
               'w-full rounded-md border border-border/50 bg-background px-3 py-2 pr-12 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-border transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 resize-none min-h-[42px] max-h-[200px]',
               className
            )}
            style={{
               height: 'auto',
               minHeight: '42px',
            }}
            onInput={(e) => {
               const target = e.target as HTMLTextAreaElement;
               target.style.height = 'auto';
               target.style.height = target.scrollHeight + 'px';
            }}
         />

         {showMentions && filteredUsers.length > 0 && (
            <div
               ref={mentionsRef}
               className="absolute z-50 mt-1 w-64 rounded-md border border-border bg-popover p-1 shadow-md"
            >
               {filteredUsers.map((user, index) => (
                  <button
                     key={user.id}
                     type="button"
                     onClick={() => insertMention(user)}
                     className={cn(
                        'w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer',
                        index === selectedIndex && 'bg-accent text-accent-foreground'
                     )}
                  >
                     <Avatar className="size-6">
                        <AvatarImage src={user.avatarUrl} />
                        <AvatarFallback className="text-xs">{user.name[0]}</AvatarFallback>
                     </Avatar>
                     <div className="flex flex-col items-start">
                        <span className="font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                     </div>
                  </button>
               ))}
            </div>
         )}
      </div>
   );
}
