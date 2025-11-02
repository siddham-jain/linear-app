import { create } from 'zustand';

interface CommandMenuState {
   isOpen: boolean;

   // Actions
   openCommandMenu: () => void;
   closeCommandMenu: () => void;
   toggleCommandMenu: () => void;
}

export const useCommandMenuStore = create<CommandMenuState>((set) => ({
   // Initial state
   isOpen: false,

   // Actions
   openCommandMenu: () => set({ isOpen: true }),
   closeCommandMenu: () => set({ isOpen: false }),
   toggleCommandMenu: () => set((state) => ({ isOpen: !state.isOpen })),
}));
