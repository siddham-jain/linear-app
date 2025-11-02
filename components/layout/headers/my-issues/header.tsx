import HeaderNav, { TabType } from './header-nav';
import HeaderOptions from './header-options';

interface HeaderProps {
   activeTab: TabType;
   onTabChange: (tab: TabType) => void;
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
   return (
      <div className="w-full flex flex-col items-center">
         <HeaderNav activeTab={activeTab} onTabChange={onTabChange} />
         <HeaderOptions />
      </div>
   );
}
