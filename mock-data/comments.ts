import { User } from './users';

export interface Reaction {
   emoji: string;
   users: User[];
   count: number;
}

export interface Comment {
   id: string;
   issueId: string;
   author: User;
   content: string;
   createdAt: string;
   updatedAt: string;
   parentId: string | null; // For threading
   reactions: Reaction[];
}

export const mockComments: Comment[] = [];
