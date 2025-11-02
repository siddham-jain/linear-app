import { AlertCircle, RefreshCw, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface ErrorStateProps {
   title?: string;
   message?: string;
   onRetry?: () => void;
   variant?: 'inline' | 'page' | 'card';
}

/**
 * Generic error state component
 */
export function ErrorState({
   title = 'Something went wrong',
   message = 'An error occurred while loading data. Please try again.',
   onRetry,
   variant = 'inline'
}: ErrorStateProps) {

   if (variant === 'inline') {
      return (
         <Alert variant="destructive" className="my-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>{title}</AlertTitle>
            <AlertDescription className="flex items-center justify-between">
               <span>{message}</span>
               {onRetry && (
                  <Button
                     variant="outline"
                     size="sm"
                     onClick={onRetry}
                     className="ml-4"
                  >
                     <RefreshCw className="h-3 w-3 mr-1" />
                     Retry
                  </Button>
               )}
            </AlertDescription>
         </Alert>
      );
   }

   if (variant === 'card') {
      return (
         <div className="flex flex-col items-center justify-center p-8 rounded-lg border border-destructive/50 bg-destructive/10">
            <XCircle className="h-12 w-12 text-destructive mb-4" />
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground mb-4 text-center max-w-md">{message}</p>
            {onRetry && (
               <Button onClick={onRetry} variant="outline" size="sm">
                  <RefreshCw className="h-3 w-3 mr-2" />
                  Try Again
               </Button>
            )}
         </div>
      );
   }

   // Page variant - centered full page
   return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
         <div className="flex flex-col items-center max-w-md text-center">
            <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
               <XCircle className="h-8 w-8 text-destructive" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">{title}</h2>
            <p className="text-muted-foreground mb-6">{message}</p>
            {onRetry && (
               <Button onClick={onRetry} size="lg">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Try Again
               </Button>
            )}
         </div>
      </div>
   );
}

/**
 * API Error state - specialized for API errors
 */
export function ApiErrorState({
   error,
   onRetry
}: {
   error: string;
   onRetry?: () => void;
}) {
   return (
      <ErrorState
         title="Failed to load data"
         message={error || 'An error occurred while fetching data from the server.'}
         onRetry={onRetry}
         variant="card"
      />
   );
}

/**
 * Empty state component
 */
export function EmptyState({
   icon: Icon,
   title,
   message,
   action,
}: {
   icon?: React.ComponentType<{ className?: string }>;
   title: string;
   message: string;
   action?: React.ReactNode;
}) {
   return (
      <div className="flex flex-col items-center justify-center p-8 rounded-lg border border-dashed">
         {Icon && (
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
               <Icon className="h-8 w-8 text-muted-foreground" />
            </div>
         )}
         <h3 className="text-lg font-semibold mb-2">{title}</h3>
         <p className="text-sm text-muted-foreground mb-4 text-center max-w-md">{message}</p>
         {action}
      </div>
   );
}
