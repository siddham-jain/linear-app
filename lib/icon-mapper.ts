import {
   Accessibility,
   Bell,
   Blocks,
   Bomb,
   BrickWall,
   Cuboid,
   FormInput,
   Globe,
   Grid2X2,
   HelpCircle,
   LayoutDashboard,
   Layers,
   Loader,
   Lock,
   LucideIcon,
   Play,
   Settings,
   Shapes,
   Table,
   TrafficCone,
   Vault,
   Wallpaper,
   Folder,
} from 'lucide-react';

// Map of icon names to actual icon components
const iconMap: Record<string, LucideIcon> = {
   Accessibility,
   Bell,
   Blocks,
   Bomb,
   BrickWall,
   Cuboid,
   FormInput,
   Globe,
   Grid2X2,
   HelpCircle,
   LayoutDashboard,
   Layers,
   Loader,
   Lock,
   Play,
   Settings,
   Shapes,
   Table,
   TrafficCone,
   Vault,
   Wallpaper,
   Folder,
};

/**
 * Converts an icon name string to the actual icon component
 * @param iconName - The name of the icon (e.g., "Layers", "Cuboid")
 * @returns The corresponding icon component, or Folder as fallback
 */
export function getIconComponent(iconName: string | undefined): LucideIcon {
   if (!iconName) return Folder;
   return iconMap[iconName] || Folder;
}
