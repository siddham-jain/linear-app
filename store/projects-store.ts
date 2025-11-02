import { create } from 'zustand';
import { apiClient } from '@/lib/api-client';
import { Project } from '@/mock-data/projects';

interface ProjectsState {
   // Data
   projects: Project[];
   isLoading: boolean;
   error: string | null;

   // Initialization
   fetchProjects: () => Promise<void>;

   // Read operations
   getAllProjects: () => Project[];
   getProjectById: (id: string) => Project | undefined;

   // Write operations
   addProject: (project: Partial<Project>) => Promise<void>;
   updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
   deleteProject: (id: string) => Promise<void>;

   // Local updates (optimistic)
   updateProjectLocal: (id: string, updates: Partial<Project>) => void;
}

export const useProjectsStore = create<ProjectsState>((set, get) => ({
   // Initial state
   projects: [],
   isLoading: false,
   error: null,

   // Fetch all projects from API
   fetchProjects: async () => {
      set({ isLoading: true, error: null });
      try {
         const { data, error } = await apiClient.getProjects();
         if (error) {
            set({ error, isLoading: false });
            return;
         }
         if (data && Array.isArray(data)) {
            set({ projects: data, isLoading: false });
         } else {
            set({ projects: [], isLoading: false });
         }
      } catch (err) {
         set({ error: 'Failed to fetch projects', isLoading: false });
      }
   },

   // Read operations
   getAllProjects: () => get().projects,

   getProjectById: (id: string) => {
      return get().projects.find((project) => project.id === id);
   },

   // Create project
   addProject: async (projectData: Partial<Project>) => {
      try {
         const { data, error } = await apiClient.createProject(projectData);
         if (error) {
            console.error('Failed to create project:', error);
            return;
         }
         if (data) {
            set((state) => ({
               projects: [...state.projects, data as Project],
            }));
         }
      } catch (err) {
         console.error('Error creating project:', err);
      }
   },

   // Update project
   updateProject: async (id: string, updates: Partial<Project>) => {
      // Optimistic update
      get().updateProjectLocal(id, updates);

      try {
         const { data, error } = await apiClient.updateProject(id, updates);
         if (error) {
            console.error('Failed to update project:', error);
            // Revert optimistic update by refetching
            await get().fetchProjects();
            return;
         }
         if (data) {
            // Update with server data
            set((state) => ({
               projects: state.projects.map((project) =>
                  project.id === id ? { ...project, ...data } : project
               ),
            }));
         }
      } catch (err) {
         console.error('Error updating project:', err);
         await get().fetchProjects();
      }
   },

   // Delete project
   deleteProject: async (id: string) => {
      try {
         const { error } = await apiClient.deleteProject(id);
         if (error) {
            console.error('Failed to delete project:', error);
            return;
         }
         set((state) => ({
            projects: state.projects.filter((project) => project.id !== id),
         }));
      } catch (err) {
         console.error('Error deleting project:', err);
      }
   },

   // Local optimistic update
   updateProjectLocal: (id: string, updates: Partial<Project>) => {
      set((state) => ({
         projects: state.projects.map((project) =>
            project.id === id ? { ...project, ...updates } : project
         ),
      }));
   },
}));
