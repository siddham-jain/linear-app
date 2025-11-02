import { create } from 'zustand';

interface CreateProjectState {
   isOpen: boolean;
   editingProjectId: string | null;
   openModal: (projectId?: string) => void;
   closeModal: () => void;
}

export const useCreateProjectStore = create<CreateProjectState>((set) => ({
   isOpen: false,
   editingProjectId: null,
   openModal: (projectId?: string) => set({ isOpen: true, editingProjectId: projectId || null }),
   closeModal: () => set({ isOpen: false, editingProjectId: null }),
}));
