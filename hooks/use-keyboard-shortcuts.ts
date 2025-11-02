import { useEffect } from 'react';

export interface KeyboardShortcut {
   key: string;
   ctrl?: boolean;
   shift?: boolean;
   alt?: boolean;
   meta?: boolean; // Command key on Mac
   handler: () => void;
   description: string;
   category?: string;
}

/**
 * Hook to register keyboard shortcuts
 * @param shortcuts Array of keyboard shortcuts to register
 * @param enabled Whether shortcuts are currently enabled
 */
export function useKeyboardShortcuts(shortcuts: KeyboardShortcut[], enabled = true) {
   useEffect(() => {
      if (!enabled) return;

      const handleKeyDown = (event: KeyboardEvent) => {
         // Don't trigger shortcuts when typing in inputs, textareas, or contenteditable elements
         const target = event.target as HTMLElement;
         if (
            target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.isContentEditable
         ) {
            // Allow Escape key even in inputs
            if (event.key !== 'Escape') return;
         }

         shortcuts.forEach((shortcut) => {
            const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();
            const ctrlMatches = !shortcut.ctrl || event.ctrlKey;
            const shiftMatches = !shortcut.shift || event.shiftKey;
            const altMatches = !shortcut.alt || event.altKey;
            const metaMatches = !shortcut.meta || event.metaKey;

            // Check if all required modifiers are pressed and no extra ones
            const hasExactModifiers =
               (shortcut.ctrl === event.ctrlKey || !shortcut.ctrl) &&
               (shortcut.shift === event.shiftKey || !shortcut.shift) &&
               (shortcut.alt === event.altKey || !shortcut.alt) &&
               (shortcut.meta === event.metaKey || !shortcut.meta);

            if (keyMatches && ctrlMatches && shiftMatches && altMatches && metaMatches) {
               // Prevent default browser behavior for keyboard shortcuts
               event.preventDefault();
               shortcut.handler();
            }
         });
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
   }, [shortcuts, enabled]);
}

/**
 * Format keyboard shortcut for display
 */
export function formatShortcut(shortcut: KeyboardShortcut): string {
   const parts: string[] = [];
   const isMac = typeof window !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0;

   if (shortcut.meta) parts.push(isMac ? '⌘' : 'Ctrl');
   if (shortcut.ctrl && !shortcut.meta) parts.push('Ctrl');
   if (shortcut.alt) parts.push(isMac ? '⌥' : 'Alt');
   if (shortcut.shift) parts.push(isMac ? '⇧' : 'Shift');
   parts.push(shortcut.key.toUpperCase());

   return parts.join(isMac ? '' : '+');
}
