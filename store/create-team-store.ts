import { create } from 'zustand';

interface CreateTeamState {
   isOpen: boolean;
   editingTeamId: string | null;
   openModal: (teamId?: string) => void;
   closeModal: () => void;
}

export const useCreateTeamStore = create<CreateTeamState>((set) => ({
   isOpen: false,
   editingTeamId: null,
   openModal: (teamId?: string) => set({ isOpen: true, editingTeamId: teamId || null }),
   closeModal: () => set({ isOpen: false, editingTeamId: null }),
}));
