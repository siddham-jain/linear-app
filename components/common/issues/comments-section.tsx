'use client';

import { useState, useEffect } from 'react';
import { Comment } from '@/mock-data/comments';
import { useCommentsStore } from '@/store/comments-store';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { Smile, MoreHorizontal, Reply, Trash2, Edit, Send } from 'lucide-react';
import { MarkdownRenderer } from './markdown-renderer';
import { MarkdownEditor } from './markdown-editor';
import { MentionsInput } from './mentions-input';
import { toast } from 'sonner';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover';
import { User } from '@/mock-data/users';

interface CommentsSectionProps {
   issueId: string;
   currentUser: User;
}

const EMOJI_OPTIONS = ['👍', '👎', '😄', '🎉', '😕', '❤️', '🚀', '👀'];

function CommentItem({ comment, currentUser, level = 0 }: { comment: Comment; currentUser: User; level?: number }) {
   const { updateComment, deleteComment, addReaction, removeReaction, getCommentReplies } =
      useCommentsStore();
   const [isEditing, setIsEditing] = useState(false);
   const [editedContent, setEditedContent] = useState(comment.content);
   const [showReplyForm, setShowReplyForm] = useState(false);
   const replies = getCommentReplies(comment.id);

   const handleSave = () => {
      if (editedContent.trim()) {
         updateComment(comment.id, editedContent);
         setIsEditing(false);
         toast.success('Comment updated');
      }
   };

   const handleDelete = () => {
      deleteComment(comment.id);
      toast.success('Comment deleted');
   };

   const handleReaction = (emoji: string) => {
      const userReaction = comment.reactions
         .find((r) => r.emoji === emoji)
         ?.users.find((u) => u.id === currentUser.id);

      if (userReaction) {
         removeReaction(comment.id, emoji, currentUser.id);
      } else {
         addReaction(comment.id, emoji, currentUser);
      }
   };

   const isAuthor = comment.author.id === currentUser.id;

   return (
      <div className={level > 0 ? 'ml-12 mt-3' : ''}>
         <div className="flex gap-3 group">
            <Avatar className="size-7 shrink-0">
               <AvatarImage src={comment.author.avatarUrl} />
               <AvatarFallback className="text-xs">{comment.author.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
               <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium">{comment.author.name}</span>
                  <span className="text-xs text-muted-foreground">
                     {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                  </span>
                  {comment.updatedAt !== comment.createdAt && (
                     <span className="text-xs text-muted-foreground">(edited)</span>
                  )}
               </div>

               {isEditing ? (
                  <div className="space-y-2">
                     <MarkdownEditor
                        value={editedContent}
                        onChange={setEditedContent}
                        height={150}
                     />
                     <div className="flex gap-2">
                        <Button size="sm" onClick={handleSave}>
                           Save
                        </Button>
                        <Button
                           size="sm"
                           variant="ghost"
                           onClick={() => {
                              setIsEditing(false);
                              setEditedContent(comment.content);
                           }}
                        >
                           Cancel
                        </Button>
                     </div>
                  </div>
               ) : (
                  <>
                     <div className="prose prose-sm dark:prose-invert max-w-none mb-2">
                        <MarkdownRenderer content={comment.content} />
                     </div>

                     {/* Reactions */}
                     {comment.reactions.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                           {comment.reactions.map((reaction) => {
                              const hasReacted = reaction.users.some(
                                 (u) => u.id === currentUser.id
                              );
                              return (
                                 <Button
                                    key={reaction.emoji}
                                    variant={hasReacted ? 'secondary' : 'ghost'}
                                    size="sm"
                                    className="h-6 px-2 text-xs"
                                    onClick={() => handleReaction(reaction.emoji)}
                                 >
                                    <span>{reaction.emoji}</span>
                                    <span className="ml-1">{reaction.count}</span>
                                 </Button>
                              );
                           })}
                        </div>
                     )}

                     {/* Actions */}
                     <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Popover>
                           <PopoverTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                                 <Smile className="size-3" />
                              </Button>
                           </PopoverTrigger>
                           <PopoverContent className="w-auto p-2">
                              <div className="flex gap-1">
                                 {EMOJI_OPTIONS.map((emoji) => (
                                    <Button
                                       key={emoji}
                                       variant="ghost"
                                       size="sm"
                                       className="h-8 w-8 p-0 text-lg"
                                       onClick={() => handleReaction(emoji)}
                                    >
                                       {emoji}
                                    </Button>
                                 ))}
                              </div>
                           </PopoverContent>
                        </Popover>

                        <Button
                           variant="ghost"
                           size="sm"
                           className="h-6 px-2 text-xs"
                           onClick={() => setShowReplyForm(!showReplyForm)}
                        >
                           <Reply className="size-3" />
                        </Button>

                        {isAuthor && (
                           <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                 <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                    <MoreHorizontal className="size-3" />
                                 </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                 <DropdownMenuItem onClick={() => setIsEditing(true)}>
                                    <Edit className="size-3 mr-2" />
                                    Edit
                                 </DropdownMenuItem>
                                 <DropdownMenuItem
                                    onClick={handleDelete}
                                    className="text-destructive focus:text-destructive"
                                 >
                                    <Trash2 className="size-3 mr-2" />
                                    Delete
                                 </DropdownMenuItem>
                              </DropdownMenuContent>
                           </DropdownMenu>
                        )}
                     </div>
                  </>
               )}

               {/* Reply form */}
               {showReplyForm && (
                  <div className="mt-3">
                     <CommentForm
                        issueId={comment.issueId}
                        currentUser={currentUser}
                        parentId={comment.id}
                        onCancel={() => setShowReplyForm(false)}
                        placeholder="Write a reply..."
                     />
                  </div>
               )}

               {/* Nested replies */}
               {replies.length > 0 && (
                  <div className="mt-3 space-y-3">
                     {replies.map((reply) => (
                        <CommentItem
                           key={reply.id}
                           comment={reply}
                           currentUser={currentUser}
                           level={level + 1}
                        />
                     ))}
                  </div>
               )}
            </div>
         </div>
      </div>
   );
}

function CommentForm({
   issueId,
   currentUser,
   parentId = null,
   onCancel,
   placeholder = 'Add a comment...',
}: {
   issueId: string;
   currentUser: User;
   parentId?: string | null;
   onCancel?: () => void;
   placeholder?: string;
}) {
   const { addComment } = useCommentsStore();
   const [content, setContent] = useState('');

   const handleSubmit = async () => {
      if (content.trim()) {
         await addComment(issueId, content, currentUser, parentId);
         setContent('');
         toast.success(parentId ? 'Reply added' : 'Comment added');
         onCancel?.();
      }
   };

   const handleKeyDown = (e: React.KeyboardEvent) => {
      // Submit on Cmd/Ctrl + Enter
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
         e.preventDefault();
         handleSubmit();
      }
   };

   return (
      <div className="flex gap-3">
         <Avatar className="size-7 shrink-0">
            <AvatarImage src={currentUser.avatarUrl} />
            <AvatarFallback className="text-xs">{currentUser.name[0]}</AvatarFallback>
         </Avatar>
         <div className="flex-1">
            <div className="relative">
               <MentionsInput
                  value={content}
                  onChange={setContent}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholder}
                  className="text-sm py-2"
               />
               <Button
                  size="icon"
                  onClick={handleSubmit}
                  disabled={!content.trim()}
                  className="absolute bottom-2 right-2 size-9 rounded-md"
               >
                  <Send className="size-4" />
               </Button>
            </div>
         </div>
      </div>
   );
}

export function CommentsSection({ issueId, currentUser }: CommentsSectionProps) {
   const { getCommentsByIssue, fetchComments, isLoading } = useCommentsStore();
   const comments = getCommentsByIssue(issueId);

   // Fetch comments when component mounts or issueId changes
   useEffect(() => {
      fetchComments(issueId);
   }, [issueId, fetchComments]);

   return (
      <div className="space-y-6">
         <CommentForm issueId={issueId} currentUser={currentUser} />

         {isLoading ? (
            <div className="text-center py-8">
               <p className="text-sm text-muted-foreground">Loading comments...</p>
            </div>
         ) : comments.length > 0 ? (
            <div className="space-y-4">
               {comments.map((comment) => (
                  <CommentItem key={comment.id} comment={comment} currentUser={currentUser} />
               ))}
            </div>
         ) : (
            <div className="text-center py-8 border border-dashed rounded-md">
               <p className="text-sm text-muted-foreground">No comments yet. Be the first to comment!</p>
            </div>
         )}
      </div>
   );
}
