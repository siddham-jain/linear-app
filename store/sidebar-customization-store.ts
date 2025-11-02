import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type SidebarVisibility = 'always' | 'more' | 'never' | 'badged';

export interface SidebarItem {
   id: string;
   name: string;
   visibility: SidebarVisibility;
}

export interface SidebarCustomizationState {
   // Personal section
   personal: {
      inbox: SidebarVisibility;
      myIssues: SidebarVisibility;
      drafts: SidebarVisibility; // Can be: always, never, badged
   };

   // Workspace section
   workspace: {
      teams: SidebarVisibility;
      projects: SidebarVisibility;
      members: SidebarVisibility;
      views: SidebarVisibility;
   };

   badgeStyle: 'count' | 'dot';
   isModalOpen: boolean;

   // Actions
   setPersonalVisibility: (item: keyof SidebarCustomizationState['personal'], visibility: SidebarVisibility) => void;
   setWorkspaceVisibility: (item: keyof SidebarCustomizationState['workspace'], visibility: SidebarVisibility) => void;
   setBadgeStyle: (style: 'count' | 'dot') => void;
   openModal: () => void;
   closeModal: () => void;
   resetToDefaults: () => void;
}

const defaultState = {
   personal: {
      inbox: 'always' as SidebarVisibility,
      myIssues: 'always' as SidebarVisibility,
      drafts: 'badged' as SidebarVisibility,
   },
   workspace: {
      teams: 'always' as SidebarVisibility,
      projects: 'always' as SidebarVisibility,
      members: 'always' as SidebarVisibility,
      views: 'always' as SidebarVisibility,
   },
   badgeStyle: 'count' as 'count' | 'dot',
   isModalOpen: false,
};

export const useSidebarCustomizationStore = create<SidebarCustomizationState>()(
   persist(
      (set) => ({
         ...defaultState,

         setPersonalVisibility: (item, visibility) =>
            set((state) => ({
               personal: {
                  ...state.personal,
                  [item]: visibility,
               },
            })),

         setWorkspaceVisibility: (item, visibility) =>
            set((state) => ({
               workspace: {
                  ...state.workspace,
                  [item]: visibility,
               },
            })),

         setBadgeStyle: (style) => set({ badgeStyle: style }),

         openModal: () => set({ isModalOpen: true }),
         closeModal: () => set({ isModalOpen: false }),

         resetToDefaults: () => set(defaultState),
      }),
      {
         name: 'sidebar-customization',
      }
   )
);
