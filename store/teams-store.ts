import { create } from 'zustand';
import { apiClient } from '@/lib/api-client';
import { Team } from '@/mock-data/teams';

interface TeamsState {
   // Data
   teams: Team[];
   isLoading: boolean;
   error: string | null;

   // Initialization
   fetchTeams: () => Promise<void>;

   // Read operations
   getAllTeams: () => Team[];
   getTeamById: (id: string) => Team | undefined;

   // Write operations
   addTeam: (team: Partial<Team>) => Promise<void>;
   updateTeam: (id: string, updates: Partial<Team>) => Promise<void>;
   deleteTeam: (id: string) => Promise<void>;
   toggleJoined: (id: string) => void;

   // Local updates (optimistic)
   updateTeamLocal: (id: string, updates: Partial<Team>) => void;
}

export const useTeamsStore = create<TeamsState>((set, get) => ({
   // Initial state
   teams: [],
   isLoading: false,
   error: null,

   // Fetch all teams from API
   fetchTeams: async () => {
      set({ isLoading: true, error: null });
      try {
         const { data, error } = await apiClient.getTeams();
         if (error) {
            set({ error, isLoading: false });
            return;
         }
         if (data && Array.isArray(data)) {
            set({ teams: data, isLoading: false });
         } else {
            set({ teams: [], isLoading: false });
         }
      } catch (err) {
         set({ error: 'Failed to fetch teams', isLoading: false });
      }
   },

   // Read operations
   getAllTeams: () => get().teams,

   getTeamById: (id: string) => {
      return get().teams.find((team) => team.id === id);
   },

   // Create team
   addTeam: async (teamData: Partial<Team>) => {
      try {
         const { data, error } = await apiClient.createTeam(teamData);
         if (error) {
            console.error('Failed to create team:', error);
            return;
         }
         if (data) {
            set((state) => ({
               teams: [...state.teams, data as Team],
            }));
         }
      } catch (err) {
         console.error('Error creating team:', err);
      }
   },

   // Update team
   updateTeam: async (id: string, updates: Partial<Team>) => {
      // Optimistic update
      get().updateTeamLocal(id, updates);

      try {
         const { data, error } = await apiClient.updateTeam(id, updates);
         if (error) {
            console.error('Failed to update team:', error);
            // Revert optimistic update by refetching
            await get().fetchTeams();
            return;
         }
         if (data) {
            // Update with server data
            set((state) => ({
               teams: state.teams.map((team) =>
                  team.id === id ? { ...team, ...data } : team
               ),
            }));
         }
      } catch (err) {
         console.error('Error updating team:', err);
         await get().fetchTeams();
      }
   },

   // Delete team
   deleteTeam: async (id: string) => {
      try {
         const { error } = await apiClient.deleteTeam(id);
         if (error) {
            console.error('Failed to delete team:', error);
            return;
         }
         set((state) => ({
            teams: state.teams.filter((team) => team.id !== id),
         }));
      } catch (err) {
         console.error('Error deleting team:', err);
      }
   },

   // Toggle joined status (local only for now)
   toggleJoined: (id: string) => {
      set((state) => ({
         teams: state.teams.map((team) => (team.id === id ? { ...team, joined: !team.joined } : team)),
      }));
   },

   // Local optimistic update
   updateTeamLocal: (id: string, updates: Partial<Team>) => {
      set((state) => ({
         teams: state.teams.map((team) =>
            team.id === id ? { ...team, ...updates } : team
         ),
      }));
   },
}));
