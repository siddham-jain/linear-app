import MainLayout from '@/components/layout/main-layout';
import Cycles from '@/components/common/cycles/cycles';
import { SidebarTrigger } from '@/components/ui/sidebar';

function CyclesHeader() {
   return (
      <div className="w-full flex justify-between items-center border-b py-1.5 px-6 h-10">
         <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="flex items-center gap-1">
               <span className="text-sm font-medium">Cycles</span>
            </div>
         </div>
      </div>
   );
}

export default function CyclesPage() {
   return (
      <MainLayout header={<CyclesHeader />} headersNumber={1}>
         <Cycles />
      </MainLayout>
   );
}
