import { create } from 'zustand';

interface IssueDetailStore {
   isOpen: boolean;
   issueId: string | null;
   openIssue: (issueId: string) => void;
   closeIssue: () => void;
}

export const useIssueDetailStore = create<IssueDetailStore>((set) => ({
   isOpen: false,
   issueId: null,
   openIssue: (issueId: string) => set({ isOpen: true, issueId }),
   closeIssue: () => set({ isOpen: false, issueId: null }),
}));
