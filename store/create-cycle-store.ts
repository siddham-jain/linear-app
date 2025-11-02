import { create } from 'zustand';

interface CreateCycleState {
   isOpen: boolean;
   openModal: () => void;
   closeModal: () => void;
}

export const useCreateCycleStore = create<CreateCycleState>((set) => ({
   isOpen: false,
   openModal: () => set({ isOpen: true }),
   closeModal: () => set({ isOpen: false }),
}));
