// API Client for making requests to the Next.js API routes

class APIClient {
   private baseUrl: string;

   constructor(baseUrl: string = '/api') {
      this.baseUrl = baseUrl;
   }

   private async request<T>(
      endpoint: string,
      options?: RequestInit
   ): Promise<{ data?: T; error?: string }> {
      try {
         const response = await fetch(`${this.baseUrl}${endpoint}`, {
            headers: {
               'Content-Type': 'application/json',
               ...options?.headers,
            },
            ...options,
         });

         const data = await response.json();

         if (!response.ok) {
            return { error: data.error || 'An error occurred' };
         }

         return { data };
      } catch (error) {
         console.error('API request failed:', error);
         return { error: 'Network error' };
      }
   }

   // Issues
   async getIssues(params?: Record<string, string>) {
      const queryString = params
         ? '?' + new URLSearchParams(params).toString()
         : '';
      return this.request(`/issues${queryString}`);
   }

   async getIssue(id: string) {
      return this.request(`/issues/${id}`);
   }

   async createIssue(data: Record<string, unknown>) {
      return this.request(`/issues`, {
         method: 'POST',
         body: JSON.stringify(data),
      });
   }

   async updateIssue(id: string, data: Record<string, unknown>) {
      return this.request(`/issues/${id}`, {
         method: 'PATCH',
         body: JSON.stringify(data),
      });
   }

   async deleteIssue(id: string) {
      return this.request(`/issues/${id}`, {
         method: 'DELETE',
      });
   }

   // Projects
   async getProjects() {
      return this.request('/projects');
   }

   async getProject(id: string) {
      return this.request(`/projects/${id}`);
   }

   async createProject(data: Record<string, unknown>) {
      return this.request('/projects', {
         method: 'POST',
         body: JSON.stringify(data),
      });
   }

   async updateProject(id: string, data: Record<string, unknown>) {
      return this.request(`/projects/${id}`, {
         method: 'PATCH',
         body: JSON.stringify(data),
      });
   }

   async deleteProject(id: string) {
      return this.request(`/projects/${id}`, {
         method: 'DELETE',
      });
   }

   // Teams
   async getTeams() {
      return this.request('/teams');
   }

   async getTeam(id: string) {
      return this.request(`/teams/${id}`);
   }

   async createTeam(data: Record<string, unknown>) {
      return this.request('/teams', {
         method: 'POST',
         body: JSON.stringify(data),
      });
   }

   async updateTeam(id: string, data: Record<string, unknown>) {
      return this.request(`/teams/${id}`, {
         method: 'PATCH',
         body: JSON.stringify(data),
      });
   }

   async deleteTeam(id: string) {
      return this.request(`/teams/${id}`, {
         method: 'DELETE',
      });
   }

   // Cycles
   async getCycles() {
      return this.request('/cycles');
   }

   async getCycle(id: string) {
      return this.request(`/cycles/${id}`);
   }

   async createCycle(data: Record<string, unknown>) {
      return this.request('/cycles', {
         method: 'POST',
         body: JSON.stringify(data),
      });
   }

   async updateCycle(id: string, data: Record<string, unknown>) {
      return this.request(`/cycles/${id}`, {
         method: 'PATCH',
         body: JSON.stringify(data),
      });
   }

   async deleteCycle(id: string) {
      return this.request(`/cycles/${id}`, {
         method: 'DELETE',
      });
   }

   // Comments
   async getComments(issueId: string) {
      return this.request(`/comments?issueId=${issueId}`);
   }

   async createComment(data: Record<string, unknown>) {
      return this.request('/comments', {
         method: 'POST',
         body: JSON.stringify(data),
      });
   }

   async updateComment(id: string, data: Record<string, unknown>) {
      return this.request(`/comments/${id}`, {
         method: 'PATCH',
         body: JSON.stringify(data),
      });
   }

   async deleteComment(id: string) {
      return this.request(`/comments/${id}`, {
         method: 'DELETE',
      });
   }

   async addReaction(commentId: string, emoji: string, userId: string) {
      return this.request(`/comments/${commentId}/reactions`, {
         method: 'POST',
         body: JSON.stringify({ emoji, userId }),
      });
   }

   async removeReaction(commentId: string, emoji: string, userId: string) {
      return this.request(`/comments/${commentId}/reactions`, {
         method: 'DELETE',
         body: JSON.stringify({ emoji, userId }),
      });
   }

   // Users
   async getUsers() {
      return this.request('/users');
   }

   // Statuses
   async getStatuses() {
      return this.request('/statuses');
   }

   // Priorities
   async getPriorities() {
      return this.request('/priorities');
   }

   // Labels
   async getLabels() {
      return this.request('/labels');
   }

   // Notifications
   async getNotifications() {
      return this.request('/notifications');
   }

   async markNotificationRead(id: string) {
      return this.request(`/notifications/${id}/read`, {
         method: 'PATCH',
      });
   }

   async markAllNotificationsRead() {
      return this.request('/notifications/read-all', {
         method: 'PATCH',
      });
   }
}

export const apiClient = new APIClient();
