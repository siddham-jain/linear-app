import { create } from 'zustand';
import { apiClient } from '@/lib/api-client';
import { Cycle } from '@/mock-data/cycles';

interface CyclesState {
   // Data
   cycles: Cycle[];
   isLoading: boolean;
   error: string | null;

   // Initialization
   fetchCycles: () => Promise<void>;

   // Read operations
   getAllCycles: () => Cycle[];
   getCycleById: (id: string) => Cycle | undefined;
   getCyclesByTeam: (teamId: string) => Cycle[];
   getActiveCycles: () => Cycle[];
   getPastCycles: () => Cycle[];
   getUpcomingCycles: () => Cycle[];

   // Write operations
   addCycle: (cycle: Partial<Cycle>) => Promise<void>;
   updateCycle: (id: string, updates: Partial<Cycle>) => Promise<void>;
   deleteCycle: (id: string) => Promise<void>;
   updateCycleProgress: (cycleId: string, progress: number) => void;

   // Local updates (optimistic)
   updateCycleLocal: (id: string, updates: Partial<Cycle>) => void;
}

export const useCyclesStore = create<CyclesState>((set, get) => ({
   // Initial state
   cycles: [],
   isLoading: false,
   error: null,

   // Fetch all cycles from API
   fetchCycles: async () => {
      set({ isLoading: true, error: null });
      try {
         const { data, error } = await apiClient.getCycles();
         if (error) {
            set({ error, isLoading: false });
            return;
         }
         if (data && Array.isArray(data)) {
            set({ cycles: data, isLoading: false });
         } else {
            set({ cycles: [], isLoading: false });
         }
      } catch (err) {
         set({ error: 'Failed to fetch cycles', isLoading: false });
      }
   },

   // Read operations
   getAllCycles: () => get().cycles,

   getCycleById: (id: string) => {
      return get().cycles.find((cycle) => cycle.id === id);
   },

   getCyclesByTeam: (teamId: string) => {
      return get().cycles.filter((cycle) => cycle.teamId === teamId);
   },

   getActiveCycles: () => {
      const now = new Date();
      return get().cycles.filter((cycle) => {
         const start = new Date(cycle.startDate);
         const end = new Date(cycle.endDate);
         return start <= now && end >= now;
      });
   },

   getPastCycles: () => {
      const now = new Date();
      return get().cycles.filter((cycle) => {
         const end = new Date(cycle.endDate);
         return end < now;
      });
   },

   getUpcomingCycles: () => {
      const now = new Date();
      return get().cycles.filter((cycle) => {
         const start = new Date(cycle.startDate);
         return start > now;
      });
   },

   // Create cycle
   addCycle: async (cycleData: Partial<Cycle>) => {
      try {
         const { data, error } = await apiClient.createCycle(cycleData);
         if (error) {
            console.error('Failed to create cycle:', error);
            return;
         }
         if (data) {
            set((state) => ({
               cycles: [...state.cycles, data as Cycle],
            }));
         }
      } catch (err) {
         console.error('Error creating cycle:', err);
      }
   },

   // Update cycle
   updateCycle: async (id: string, updates: Partial<Cycle>) => {
      // Optimistic update
      get().updateCycleLocal(id, updates);

      try {
         const { data, error } = await apiClient.updateCycle(id, updates);
         if (error) {
            console.error('Failed to update cycle:', error);
            // Revert optimistic update by refetching
            await get().fetchCycles();
            return;
         }
         if (data) {
            // Update with server data
            set((state) => ({
               cycles: state.cycles.map((cycle) =>
                  cycle.id === id ? { ...cycle, ...data } : cycle
               ),
            }));
         }
      } catch (err) {
         console.error('Error updating cycle:', err);
         await get().fetchCycles();
      }
   },

   // Delete cycle
   deleteCycle: async (id: string) => {
      try {
         const { error } = await apiClient.deleteCycle(id);
         if (error) {
            console.error('Failed to delete cycle:', error);
            return;
         }
         set((state) => ({
            cycles: state.cycles.filter((cycle) => cycle.id !== id),
         }));
      } catch (err) {
         console.error('Error deleting cycle:', err);
      }
   },

   // Update progress (local only for now)
   updateCycleProgress: (cycleId: string, progress: number) => {
      set((state) => ({
         cycles: state.cycles.map((cycle) => (cycle.id === cycleId ? { ...cycle, progress } : cycle)),
      }));
   },

   // Local optimistic update
   updateCycleLocal: (id: string, updates: Partial<Cycle>) => {
      set((state) => ({
         cycles: state.cycles.map((cycle) =>
            cycle.id === id ? { ...cycle, ...updates } : cycle
         ),
      }));
   },
}));
