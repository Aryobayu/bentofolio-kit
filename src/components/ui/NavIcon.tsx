import {
  LayoutGrid,
  FolderKanban,
  Globe,
} from "lucide-react";
import {
  AnimatedCompassIcon,
  AnimatedLayersIcon,
} from "@/components/icons/AnimatedIcons";

interface NavIconProps {
  key: string;
  active?: boolean;
  className?: string;
}

export function NavIcon({ key: iconKey, active, className = "w-4 h-4" }: NavIconProps) {
  switch (iconKey) {
    case "grid":
      return <LayoutGrid className={className} />;
    case "folder":
      return <FolderKanban className={className} />;
    case "compass":
      return <AnimatedCompassIcon className={className} active={active} />;
    case "globe":
      return <Globe className={className} />;
    case "layers":
      return <AnimatedLayersIcon className={className} active={active} />;
    default:
      return <LayoutGrid className={className} />;
  }
}