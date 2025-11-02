'use client';

import { useState, useEffect, useMemo } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useSearchStore, SearchTab } from '@/store/search-store';
import { useIssuesStore } from '@/store/issues-store';
import { useProjectsStore } from '@/store/projects-store';
import { Search, X, SlidersHorizontal, Circle, CheckCircle2, Timer, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { status } from '@/mock-data/status';
import { priorities } from '@/mock-data/priorities';

const tabs: { id: SearchTab; label: string }[] = [
   { id: 'all', label: 'All' },
   { id: 'issues', label: 'Issues' },
   { id: 'projects', label: 'Projects' },
   { id: 'documents', label: 'Documents' },
];

export function SearchModal() {
   const { isSearchOpen, closeSearch, searchQuery, setSearchQuery, activeTab, setActiveTab } =
      useSearchStore();
   const { issues } = useIssuesStore();
   const { projects } = useProjectsStore();

   const [localQuery, setLocalQuery] = useState(searchQuery);

   // Sync local query with store query
   useEffect(() => {
      setLocalQuery(searchQuery);
   }, [searchQuery]);

   // Update store query when local query changes
   useEffect(() => {
      const timer = setTimeout(() => {
         setSearchQuery(localQuery);
      }, 150);

      return () => clearTimeout(timer);
   }, [localQuery, setSearchQuery]);

   // Reset when modal closes
   useEffect(() => {
      if (!isSearchOpen) {
         setLocalQuery('');
      }
   }, [isSearchOpen]);

   // Filter results based on search query and active tab
   const searchResults = useMemo(() => {
      if (!localQuery.trim()) {
         return {
            issues: [],
            projects: [],
            documents: [],
         };
      }

      const query = localQuery.toLowerCase();

      // Filter issues
      const filteredIssues = issues.filter(
         (issue) =>
            issue.title.toLowerCase().includes(query) ||
            issue.identifier.toLowerCase().includes(query) ||
            issue.description?.toLowerCase().includes(query)
      );

      // Filter projects
      const filteredProjects = projects.filter(
         (project) =>
            project.name.toLowerCase().includes(query) ||
            project.description?.toLowerCase().includes(query)
      );

      return {
         issues: filteredIssues,
         projects: filteredProjects,
         documents: [], // Placeholder for documents
      };
   }, [localQuery, issues, projects]);

   // Get results for current tab
   const currentResults = useMemo(() => {
      switch (activeTab) {
         case 'issues':
            return searchResults.issues;
         case 'projects':
            return searchResults.projects;
         case 'documents':
            return searchResults.documents;
         case 'all':
         default:
            return [
               ...searchResults.issues.slice(0, 5),
               ...searchResults.projects.slice(0, 5),
               ...searchResults.documents.slice(0, 5),
            ];
      }
   }, [activeTab, searchResults]);

   const handleClear = () => {
      setLocalQuery('');
      setSearchQuery('');
   };

   const getStatusIcon = (statusId: string) => {
      switch (statusId) {
         case 'backlog':
            return <Circle className="size-3.5 text-muted-foreground" />;
         case 'todo':
            return <Circle className="size-3.5 text-muted-foreground" />;
         case 'in-progress':
            return <Timer className="size-3.5 text-blue-500" />;
         case 'done':
            return <CheckCircle2 className="size-3.5 text-green-500" />;
         case 'canceled':
            return <AlertCircle className="size-3.5 text-muted-foreground" />;
         default:
            return <Circle className="size-3.5 text-muted-foreground" />;
      }
   };

   return (
      <Dialog open={isSearchOpen} onOpenChange={closeSearch}>
         <DialogContent
            hideCloseButton
            className="!top-[15%] !translate-y-0 max-w-2xl p-0 gap-0 bg-background border-border"
         >
            {/* Search Input */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
               <Search className="size-4 text-muted-foreground shrink-0" />
               <Input
                  type="text"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="Search by describing your issue..."
                  className="flex-1 border-none bg-transparent text-sm placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto"
                  autoFocus
               />
               {localQuery && (
                  <Button
                     variant="ghost"
                     size="icon"
                     className="h-6 w-6 shrink-0 rounded-sm hover:bg-muted"
                     onClick={handleClear}
                  >
                     <X className="size-3.5 text-muted-foreground" />
                  </Button>
               )}
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 px-4 py-2 border-b border-border">
               {tabs.map((tab) => (
                  <Button
                     key={tab.id}
                     variant="ghost"
                     size="sm"
                     className={cn(
                        'h-7 px-3 text-xs font-medium',
                        activeTab === tab.id
                           ? 'bg-muted text-foreground'
                           : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                     )}
                     onClick={() => setActiveTab(tab.id)}
                  >
                     {tab.label}
                  </Button>
               ))}
               <div className="ml-auto">
                  <Button variant="ghost" size="sm" className="h-7 px-3 text-xs gap-1.5 text-muted-foreground">
                     <SlidersHorizontal className="size-3.5" />
                     Filter
                  </Button>
               </div>
            </div>

            {/* Results */}
            <div className="max-h-[400px] overflow-y-auto">
               {!localQuery ? (
                  <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                     <Search className="size-12 text-muted-foreground/30 mb-3" />
                     <p className="text-sm text-muted-foreground">
                        Start typing to search across your workspace
                     </p>
                  </div>
               ) : currentResults.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                     <p className="text-sm text-muted-foreground">No results found for &ldquo;{localQuery}&rdquo;</p>
                  </div>
               ) : (
                  <div className="py-2">
                     {/* Issues Section */}
                     {(activeTab === 'all' || activeTab === 'issues') && searchResults.issues.length > 0 && (
                        <div className="mb-2">
                           {activeTab === 'all' && (
                              <div className="px-4 py-1.5 text-xs font-medium text-muted-foreground">
                                 Issues
                              </div>
                           )}
                           {searchResults.issues.slice(0, activeTab === 'all' ? 5 : undefined).map((issue) => {
                              const issueStatus = status.find((s) => s.id === issue.statusId);
                              const issuePriority = priorities.find((p) => p.id === issue.priorityId);

                              return (
                                 <button
                                    key={issue.identifier}
                                    className="w-full px-4 py-2 hover:bg-muted/50 transition-colors text-left flex items-center gap-3"
                                    onClick={() => closeSearch()}
                                 >
                                    {issueStatus && getStatusIcon(issueStatus.id)}
                                    <div className="flex-1 min-w-0">
                                       <div className="flex items-center gap-2">
                                          <span className="text-xs text-muted-foreground font-mono">
                                             {issue.identifier}
                                          </span>
                                          <span className="text-sm truncate">{issue.title}</span>
                                       </div>
                                       {issue.description && (
                                          <p className="text-xs text-muted-foreground truncate">
                                             {issue.description}
                                          </p>
                                       )}
                                    </div>
                                    {issuePriority && (
                                       <issuePriority.icon className="size-3.5 text-muted-foreground shrink-0" />
                                    )}
                                 </button>
                              );
                           })}
                        </div>
                     )}

                     {/* Projects Section */}
                     {(activeTab === 'all' || activeTab === 'projects') && searchResults.projects.length > 0 && (
                        <div className="mb-2">
                           {activeTab === 'all' && (
                              <div className="px-4 py-1.5 text-xs font-medium text-muted-foreground">
                                 Projects
                              </div>
                           )}
                           {searchResults.projects.slice(0, activeTab === 'all' ? 5 : undefined).map((project) => (
                              <button
                                 key={project.id}
                                 className="w-full px-4 py-2 hover:bg-muted/50 transition-colors text-left flex items-center gap-3"
                                 onClick={() => closeSearch()}
                              >
                                 <project.icon className="size-4 text-muted-foreground shrink-0" />
                                 <div className="flex-1 min-w-0">
                                    <div className="text-sm truncate">{project.name}</div>
                                    {project.description && (
                                       <p className="text-xs text-muted-foreground truncate">
                                          {project.description}
                                       </p>
                                    )}
                                 </div>
                              </button>
                           ))}
                        </div>
                     )}

                     {/* Documents Section */}
                     {(activeTab === 'all' || activeTab === 'documents') &&
                        searchResults.documents.length > 0 && (
                           <div className="mb-2">
                              {activeTab === 'all' && (
                                 <div className="px-4 py-1.5 text-xs font-medium text-muted-foreground">
                                    Documents
                                 </div>
                              )}
                              {/* Placeholder for documents */}
                           </div>
                        )}
                  </div>
               )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2 border-t border-border">
               <p className="text-xs text-muted-foreground">
                  Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px]">ESC</kbd> to close
               </p>
            </div>
         </DialogContent>
      </Dialog>
   );
}
