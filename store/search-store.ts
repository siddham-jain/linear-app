import { create } from 'zustand';

export type SearchTab = 'all' | 'issues' | 'projects' | 'documents';

interface SearchState {
   isSearchOpen: boolean;
   isFullScreenSearchOpen: boolean;
   searchQuery: string;
   activeTab: SearchTab;

   openSearch: () => void;
   closeSearch: () => void;
   toggleSearch: () => void;
   openFullScreenSearch: () => void;
   closeFullScreenSearch: () => void;
   toggleFullScreenSearch: () => void;
   setSearchQuery: (query: string) => void;
   setActiveTab: (tab: SearchTab) => void;
   resetSearch: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
   isSearchOpen: false,
   isFullScreenSearchOpen: false,
   searchQuery: '',
   activeTab: 'all',

   openSearch: () => set({ isSearchOpen: true }),
   closeSearch: () => set({ isSearchOpen: false }),
   toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
   openFullScreenSearch: () => set({ isFullScreenSearchOpen: true }),
   closeFullScreenSearch: () => set({ isFullScreenSearchOpen: false }),
   toggleFullScreenSearch: () => set((state) => ({ isFullScreenSearchOpen: !state.isFullScreenSearchOpen })),
   setSearchQuery: (query: string) => set({ searchQuery: query }),
   setActiveTab: (tab: SearchTab) => set({ activeTab: tab }),
   resetSearch: () =>
      set({ isSearchOpen: false, isFullScreenSearchOpen: false, searchQuery: '', activeTab: 'all' }),
}));
