import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Workspace {
   id: string;
   name: string;
   icon: string;
   color: string;
}

interface WorkspaceState {
   currentWorkspace: Workspace;
   setWorkspace: (workspace: Workspace) => void;
   getWorkspacePrefix: () => string;
   getWorkspaceInitial: () => string;
}

const defaultWorkspace: Workspace = {
   id: 'lndev-ui',
   name: 'lndev-ui',
   icon: 'LN',
   color: '#f97316', // orange-500
};

export const useWorkspaceStore = create<WorkspaceState>()(
   persist(
      (set, get) => ({
         currentWorkspace: defaultWorkspace,

         setWorkspace: (workspace: Workspace) => {
            set({ currentWorkspace: workspace });
         },

         getWorkspacePrefix: () => {
            const workspace = get().currentWorkspace;
            return workspace.name.substring(0, 3).toUpperCase();
         },

         getWorkspaceInitial: () => {
            const workspace = get().currentWorkspace;
            return workspace.icon || workspace.name.substring(0, 2).toUpperCase();
         },
      }),
      {
         name: 'workspace-storage',
      }
   )
);
