import { create } from 'zustand';
import { apiClient } from '@/lib/api-client';
import { Comment, Reaction } from '@/mock-data/comments';
import { User } from '@/mock-data/users';

interface CommentsStore {
   // Data
   comments: Comment[];
   isLoading: boolean;
   error: string | null;

   // Initialization
   fetchComments: (issueId: string) => Promise<void>;

   // Write operations
   addComment: (issueId: string, content: string, author: User, parentId?: string | null) => Promise<void>;
   updateComment: (commentId: string, content: string) => Promise<void>;
   deleteComment: (commentId: string) => Promise<void>;

   // Reactions
   addReaction: (commentId: string, emoji: string, user: User) => Promise<void>;
   removeReaction: (commentId: string, emoji: string, userId: string) => Promise<void>;

   // Read operations
   getCommentsByIssue: (issueId: string) => Comment[];
   getCommentReplies: (commentId: string) => Comment[];

   // Local updates (optimistic)
   addCommentLocal: (comment: Comment) => void;
   updateCommentLocal: (commentId: string, content: string) => void;
   deleteCommentLocal: (commentId: string) => void;
   addReactionLocal: (commentId: string, emoji: string, user: User) => void;
   removeReactionLocal: (commentId: string, emoji: string, userId: string) => void;
}

export const useCommentsStore = create<CommentsStore>((set, get) => ({
   // Initial state
   comments: [],
   isLoading: false,
   error: null,

   // Fetch comments for an issue
   fetchComments: async (issueId: string) => {
      set({ isLoading: true, error: null });
      try {
         const { data, error } = await apiClient.getComments(issueId);
         if (error) {
            set({ error, isLoading: false });
            return;
         }
         if (data && Array.isArray(data)) {
            set({ comments: data, isLoading: false });
         } else {
            set({ comments: [], isLoading: false });
         }
      } catch (err) {
         set({ error: 'Failed to fetch comments', isLoading: false });
      }
   },

   // Add comment
   addComment: async (issueId, content, author, parentId = null) => {
      try {
         const { data, error } = await apiClient.createComment({
            issueId,
            content,
            authorId: author.id,
            parentId,
         });
         if (error) {
            console.error('Failed to create comment:', error);
            return;
         }
         if (data) {
            set((state) => ({
               comments: [...state.comments, data as Comment],
            }));
         }
      } catch (err) {
         console.error('Error creating comment:', err);
      }
   },

   // Update comment
   updateComment: async (commentId, content) => {
      // Optimistic update
      get().updateCommentLocal(commentId, content);

      try {
         const { data, error } = await apiClient.updateComment(commentId, { content });
         if (error) {
            console.error('Failed to update comment:', error);
            // Revert - would need to refetch or store old value
            return;
         }
      } catch (err) {
         console.error('Error updating comment:', err);
      }
   },

   // Delete comment
   deleteComment: async (commentId) => {
      // Optimistic update
      get().deleteCommentLocal(commentId);

      try {
         const { error } = await apiClient.deleteComment(commentId);
         if (error) {
            console.error('Failed to delete comment:', error);
            // Revert would require refetching
            return;
         }
      } catch (err) {
         console.error('Error deleting comment:', err);
      }
   },

   // Add reaction
   addReaction: async (commentId, emoji, user) => {
      // Optimistic update
      get().addReactionLocal(commentId, emoji, user);

      try {
         const { error } = await apiClient.addReaction(commentId, emoji, user.id);
         if (error) {
            console.error('Failed to add reaction:', error);
            // Revert optimistic update
            get().removeReactionLocal(commentId, emoji, user.id);
            return;
         }
      } catch (err) {
         console.error('Error adding reaction:', err);
         get().removeReactionLocal(commentId, emoji, user.id);
      }
   },

   // Remove reaction
   removeReaction: async (commentId, emoji, userId) => {
      // Optimistic update
      get().removeReactionLocal(commentId, emoji, userId);

      try {
         const { error } = await apiClient.removeReaction(commentId, emoji, userId);
         if (error) {
            console.error('Failed to remove reaction:', error);
            // Would need to re-add locally to revert
            return;
         }
      } catch (err) {
         console.error('Error removing reaction:', err);
      }
   },

   // Read operations
   getCommentsByIssue: (issueId) => {
      return get().comments.filter((comment) => comment.issueId === issueId && !comment.parentId);
   },

   getCommentReplies: (commentId) => {
      return get().comments.filter((comment) => comment.parentId === commentId);
   },

   // Local optimistic updates
   addCommentLocal: (comment: Comment) => {
      set((state) => ({
         comments: [...state.comments, comment],
      }));
   },

   updateCommentLocal: (commentId, content) => {
      set((state) => ({
         comments: state.comments.map((comment) =>
            comment.id === commentId
               ? { ...comment, content, updatedAt: new Date().toISOString() }
               : comment
         ),
      }));
   },

   deleteCommentLocal: (commentId) => {
      set((state) => ({
         comments: state.comments.filter((comment) => comment.id !== commentId),
      }));
   },

   addReactionLocal: (commentId, emoji, user) => {
      set((state) => ({
         comments: state.comments.map((comment) => {
            if (comment.id === commentId) {
               const existingReaction = comment.reactions.find((r) => r.emoji === emoji);
               if (existingReaction) {
                  // Check if user already reacted
                  if (existingReaction.users.some((u) => u.id === user.id)) {
                     return comment;
                  }
                  return {
                     ...comment,
                     reactions: comment.reactions.map((r) =>
                        r.emoji === emoji
                           ? { ...r, users: [...r.users, user], count: r.count + 1 }
                           : r
                     ),
                  };
               } else {
                  return {
                     ...comment,
                     reactions: [...comment.reactions, { emoji, users: [user], count: 1 }],
                  };
               }
            }
            return comment;
         }),
      }));
   },

   removeReactionLocal: (commentId, emoji, userId) => {
      set((state) => ({
         comments: state.comments.map((comment) => {
            if (comment.id === commentId) {
               return {
                  ...comment,
                  reactions: comment.reactions
                     .map((r) =>
                        r.emoji === emoji
                           ? {
                                ...r,
                                users: r.users.filter((u) => u.id !== userId),
                                count: r.count - 1,
                             }
                           : r
                     )
                     .filter((r) => r.count > 0),
               };
            }
            return comment;
         }),
      }));
   },
}));
