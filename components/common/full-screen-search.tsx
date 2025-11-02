'use client';

import { useState, useEffect, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useSearchStore, SearchTab } from '@/store/search-store';
import { useIssuesStore } from '@/store/issues-store';
import { useProjectsStore } from '@/store/projects-store';
import { Search, SlidersHorizontal, Circle, CheckCircle2, Timer, AlertCircle, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import { status } from '@/mock-data/status';
import { priorities } from '@/mock-data/priorities';
import { useCreateIssueStore } from '@/store/create-issue-store';

const tabs: { id: SearchTab; label: string }[] = [
   { id: 'all', label: 'All' },
   { id: 'issues', label: 'Issues' },
   { id: 'projects', label: 'Projects' },
   { id: 'documents', label: 'Documents' },
];

export function FullScreenSearch() {
   const { searchQuery, setSearchQuery, activeTab, setActiveTab, closeFullScreenSearch } = useSearchStore();
   const { issues } = useIssuesStore();
   const { projects } = useProjectsStore();
   const { openModal } = useCreateIssueStore();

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

   // Close on ESC key
   useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
         if (e.key === 'Escape') {
            closeFullScreenSearch();
         }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
   }, [closeFullScreenSearch]);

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
               ...searchResults.issues.slice(0, 10),
               ...searchResults.projects.slice(0, 10),
               ...searchResults.documents.slice(0, 10),
            ];
      }
   }, [activeTab, searchResults]);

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

   // If user starts typing but no results, offer to create new issue
   const handleCreateFromSearch = () => {
      closeFullScreenSearch();
      openModal();
      // Could pass the search query as the initial title
   };

   return (
      <div className="w-full h-full flex flex-col bg-background">
         {/* Search Header */}
         <div className="w-full border-b border-border">
            <div className="flex items-center gap-3 px-6 py-3">
               <Search className="size-4 text-muted-foreground shrink-0" />
               <Input
                  type="text"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="Search by describing your issue..."
                  className="flex-1 border-none bg-transparent text-sm placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto"
                  autoFocus
               />
            </div>

            {/* Tabs */}
            <div className="flex items-center justify-between px-6 py-2">
               <div className="flex items-center gap-1">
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
                  <Button variant="ghost" size="sm" className="h-7 px-3 text-xs gap-1.5 text-muted-foreground ml-2">
                     <SlidersHorizontal className="size-3.5" />
                     Filter
                  </Button>
               </div>
               <Button variant="ghost" size="sm" className="h-7 px-3 text-xs gap-1.5 text-muted-foreground">
                  <LayoutGrid className="size-3.5" />
                  Display
               </Button>
            </div>
         </div>

         {/* Results */}
         <div className="flex-1 overflow-y-auto">
            {!localQuery ? (
               <div className="flex flex-col items-center justify-center h-full px-4 text-center">
                  <Search className="size-16 text-muted-foreground/30 mb-4" />
                  <h3 className="text-lg font-medium mb-2">Search or create issues</h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                     Start typing to search across your workspace or describe a new issue to create it
                  </p>
               </div>
            ) : currentResults.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full px-4 text-center">
                  <p className="text-sm text-muted-foreground mb-4">
                     No results found for &ldquo;{localQuery}&rdquo;
                  </p>
                  <Button onClick={handleCreateFromSearch} size="sm">
                     Create new issue: {localQuery}
                  </Button>
               </div>
            ) : (
               <div className="py-2">
                  {/* Issues Section */}
                  {(activeTab === 'all' || activeTab === 'issues') && searchResults.issues.length > 0 && (
                     <div className="mb-4">
                        {activeTab === 'all' && (
                           <div className="px-6 py-2 text-xs font-medium text-muted-foreground">Issues</div>
                        )}
                        {searchResults.issues.slice(0, activeTab === 'all' ? 10 : undefined).map((issue) => {
                           const issueStatus = status.find((s) => s.id === issue.statusId);
                           const issuePriority = priorities.find((p) => p.id === issue.priorityId);

                           return (
                              <button
                                 key={issue.identifier}
                                 className="w-full px-6 py-2.5 hover:bg-muted/50 transition-colors text-left flex items-center gap-3"
                                 onClick={() => {
                                    // Navigate to issue detail
                                 }}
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
                                       <p className="text-xs text-muted-foreground truncate mt-0.5">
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
                     <div className="mb-4">
                        {activeTab === 'all' && (
                           <div className="px-6 py-2 text-xs font-medium text-muted-foreground">Projects</div>
                        )}
                        {searchResults.projects.slice(0, activeTab === 'all' ? 10 : undefined).map((project) => (
                           <button
                              key={project.id}
                              className="w-full px-6 py-2.5 hover:bg-muted/50 transition-colors text-left flex items-center gap-3"
                              onClick={() => {
                                 // Navigate to project detail
                              }}
                           >
                              <project.icon className="size-4 text-muted-foreground shrink-0" />
                              <div className="flex-1 min-w-0">
                                 <div className="text-sm truncate">{project.name}</div>
                                 {project.description && (
                                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                                       {project.description}
                                    </p>
                                 )}
                              </div>
                           </button>
                        ))}
                     </div>
                  )}

                  {/* Documents Section */}
                  {(activeTab === 'all' || activeTab === 'documents') && searchResults.documents.length > 0 && (
                     <div className="mb-4">
                        {activeTab === 'all' && (
                           <div className="px-6 py-2 text-xs font-medium text-muted-foreground">Documents</div>
                        )}
                        {/* Placeholder for documents */}
                     </div>
                  )}
               </div>
            )}
         </div>
      </div>
   );
}
