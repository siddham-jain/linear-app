'use client';

import { useEffect } from 'react';
import { useIssuesStore } from '@/store/issues-store';
import { useProjectsStore } from '@/store/projects-store';
import { useTeamsStore } from '@/store/teams-store';
import { useCyclesStore } from '@/store/cycles-store';

/**
 * Component that initializes all stores by fetching data from the API on mount.
 * This should be included once in the app layout.
 */
export function StoreInitializer() {
   useEffect(() => {
      // Fetch all initial data
      const fetchAllData = async () => {
         await Promise.all([
            useIssuesStore.getState().fetchIssues(),
            useProjectsStore.getState().fetchProjects(),
            useTeamsStore.getState().fetchTeams(),
            useCyclesStore.getState().fetchCycles(),
         ]);
      };

      fetchAllData();
   }, []);

   // This component doesn't render anything
   return null;
}
