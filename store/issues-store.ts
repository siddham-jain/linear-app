import { create } from 'zustand';
import { apiClient } from '@/lib/api-client';
import { Issue } from '@/mock-data/issues';
import { LabelInterface } from '@/mock-data/labels';
import { Priority } from '@/mock-data/priorities';
import { Project } from '@/mock-data/projects';
import { Status } from '@/mock-data/status';
import { User } from '@/mock-data/users';

interface FilterOptions {
   status?: string[];
   assignee?: string[];
   priority?: string[];
   labels?: string[];
   project?: string[];
}

interface IssuesState {
   // Data
   issues: Issue[];
   issuesByStatus: Record<string, Issue[]>;
   isLoading: boolean;
   error: string | null;

   // Initialization
   fetchIssues: () => Promise<void>;

   // Actions
   addIssue: (issue: Partial<Issue>) => Promise<void>;
   updateIssue: (id: string, updatedIssue: Partial<Issue>) => Promise<void>;
   deleteIssue: (id: string) => Promise<void>;

   // Optimistic updates
   updateIssueLocal: (id: string, updatedIssue: Partial<Issue>) => void;

   // Status management
   updateIssueStatus: (issueId: string, newStatus: Status) => Promise<void>;

   // Priority management
   updateIssuePriority: (issueId: string, newPriority: Priority) => Promise<void>;

   // Assignee management
   updateIssueAssignee: (issueId: string, newAssignee: User | null) => Promise<void>;

   // Labels management
   addIssueLabel: (issueId: string, label: LabelInterface) => void;
   removeIssueLabel: (issueId: string, labelId: string) => void;

   // Project management
   updateIssueProject: (issueId: string, newProject: Project | undefined) => Promise<void>;

   // Filters
   filterByStatus: (statusId: string) => Issue[];
   filterByPriority: (priorityId: string) => Issue[];
   filterByAssignee: (userId: string | null) => Issue[];
   filterByLabel: (labelId: string) => Issue[];
   filterByProject: (projectId: string) => Issue[];
   searchIssues: (query: string) => Issue[];
   filterIssues: (filters: FilterOptions) => Issue[];

   // Utility
   getIssueById: (id: string) => Issue | undefined;
   getAllIssues: () => Issue[];
}

const groupIssuesByStatus = (issues: Issue[]): Record<string, Issue[]> => {
   return issues.reduce((acc, issue) => {
      const statusId = issue.status.id;
      if (!acc[statusId]) {
         acc[statusId] = [];
      }
      acc[statusId].push(issue);
      return acc;
   }, {} as Record<string, Issue[]>);
};

export const useIssuesStore = create<IssuesState>((set, get) => ({
   // Initial state
   issues: [],
   issuesByStatus: {},
   isLoading: false,
   error: null,

   // Fetch all issues from API
   fetchIssues: async () => {
      set({ isLoading: true, error: null });
      try {
         const { data, error } = await apiClient.getIssues();
         if (error) {
            set({ error, isLoading: false });
            return;
         }
         if (data && Array.isArray(data)) {
            const sortedIssues = data.sort((a: Issue, b: Issue) => a.rank.localeCompare(b.rank));
            set({
               issues: sortedIssues,
               issuesByStatus: groupIssuesByStatus(sortedIssues),
               isLoading: false,
            });
         } else {
            set({ issues: [], issuesByStatus: {}, isLoading: false });
         }
      } catch (err) {
         set({ error: 'Failed to fetch issues', isLoading: false });
      }
   },

   // Create new issue
   addIssue: async (issueData: Partial<Issue>) => {
      try {
         const { data, error } = await apiClient.createIssue(issueData);
         if (error) {
            console.error('Failed to create issue:', error);
            throw new Error(error);
         }
         if (data) {
            const newIssues = [...get().issues, data as Issue];
            set({
               issues: newIssues,
               issuesByStatus: groupIssuesByStatus(newIssues),
            });
         }
      } catch (err) {
         console.error('Error creating issue:', err);
         throw err;
      }
   },

   // Update issue
   updateIssue: async (id: string, updatedIssue: Partial<Issue>) => {
      // Optimistic update
      get().updateIssueLocal(id, updatedIssue);

      try {
         const { data, error } = await apiClient.updateIssue(id, updatedIssue);
         if (error) {
            console.error('Failed to update issue:', error);
            // Revert optimistic update by refetching
            await get().fetchIssues();
            return;
         }
         if (data) {
            // Update with server data
            const newIssues = get().issues.map((issue) =>
               issue.id === id ? { ...issue, ...data } : issue
            );
            set({
               issues: newIssues,
               issuesByStatus: groupIssuesByStatus(newIssues),
            });
         }
      } catch (err) {
         console.error('Error updating issue:', err);
         await get().fetchIssues();
      }
   },

   // Delete issue
   deleteIssue: async (id: string) => {
      try {
         const { error } = await apiClient.deleteIssue(id);
         if (error) {
            console.error('Failed to delete issue:', error);
            return;
         }
         const newIssues = get().issues.filter((issue) => issue.id !== id);
         set({
            issues: newIssues,
            issuesByStatus: groupIssuesByStatus(newIssues),
         });
      } catch (err) {
         console.error('Error deleting issue:', err);
      }
   },

   // Local optimistic update
   updateIssueLocal: (id: string, updatedIssue: Partial<Issue>) => {
      const newIssues = get().issues.map((issue) =>
         issue.id === id ? { ...issue, ...updatedIssue } : issue
      );
      set({
         issues: newIssues,
         issuesByStatus: groupIssuesByStatus(newIssues),
      });
   },

   // Update status
   updateIssueStatus: async (issueId: string, newStatus: Status) => {
      await get().updateIssue(issueId, { statusId: newStatus.id });
   },

   // Update priority
   updateIssuePriority: async (issueId: string, newPriority: Priority) => {
      await get().updateIssue(issueId, { priorityId: newPriority.id });
   },

   // Update assignee
   updateIssueAssignee: async (issueId: string, newAssignee: User | null) => {
      await get().updateIssue(issueId, {
         assigneeId: newAssignee?.id || null,
      });
   },

   // Add label (client-side only for now)
   addIssueLabel: (issueId: string, label: LabelInterface) => {
      const issue = get().issues.find((i) => i.id === issueId);
      if (issue && !issue.labels.find((l) => l.id === label.id)) {
         get().updateIssueLocal(issueId, {
            labels: [...issue.labels, label],
         });
      }
   },

   // Remove label (client-side only for now)
   removeIssueLabel: (issueId: string, labelId: string) => {
      const issue = get().issues.find((i) => i.id === issueId);
      if (issue) {
         get().updateIssueLocal(issueId, {
            labels: issue.labels.filter((l) => l.id !== labelId),
         });
      }
   },

   // Update project
   updateIssueProject: async (issueId: string, newProject: Project | undefined) => {
      await get().updateIssue(issueId, {
         projectId: newProject?.id || null,
      });
   },

   // Filter methods (client-side filtering)
   filterByStatus: (statusId: string) => {
      return get().issues.filter((issue) => issue.status.id === statusId);
   },

   filterByPriority: (priorityId: string) => {
      return get().issues.filter((issue) => issue.priority.id === priorityId);
   },

   filterByAssignee: (userId: string | null) => {
      return get().issues.filter((issue) =>
         userId === null ? !issue.assignee : issue.assignee?.id === userId
      );
   },

   filterByLabel: (labelId: string) => {
      return get().issues.filter((issue) =>
         issue.labels.some((label) => label.id === labelId)
      );
   },

   filterByProject: (projectId: string) => {
      return get().issues.filter((issue) => issue.project?.id === projectId);
   },

   searchIssues: (query: string) => {
      const lowerQuery = query.toLowerCase();
      return get().issues.filter(
         (issue) =>
            issue.title.toLowerCase().includes(lowerQuery) ||
            issue.identifier.toLowerCase().includes(lowerQuery) ||
            issue.description?.toLowerCase().includes(lowerQuery)
      );
   },

   filterIssues: (filters: FilterOptions) => {
      let filtered = get().issues;

      if (filters.status && filters.status.length > 0) {
         filtered = filtered.filter((issue) => filters.status!.includes(issue.status.id));
      }

      if (filters.assignee && filters.assignee.length > 0) {
         filtered = filtered.filter((issue) =>
            filters.assignee!.includes(issue.assignee?.id || 'unassigned')
         );
      }

      if (filters.priority && filters.priority.length > 0) {
         filtered = filtered.filter((issue) => filters.priority!.includes(issue.priority.id));
      }

      if (filters.labels && filters.labels.length > 0) {
         filtered = filtered.filter((issue) =>
            issue.labels.some((label) => filters.labels!.includes(label.id))
         );
      }

      if (filters.project && filters.project.length > 0) {
         filtered = filtered.filter((issue) =>
            filters.project!.includes(issue.project?.id || '')
         );
      }

      return filtered;
   },

   // Utilities
   getIssueById: (id: string) => {
      return get().issues.find((issue) => issue.id === id);
   },

   getAllIssues: () => {
      return get().issues;
   },
}));
