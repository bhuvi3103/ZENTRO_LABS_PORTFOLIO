import {
  Cpu,
  Globe,
  Megaphone,
  Palette,
  Search,
  Share2,
  ShoppingBag,
  Workflow,
} from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

const ICON_MAP = {
  Globe,
  ShoppingBag,
  Share2,
  Megaphone,
  Search,
  Palette,
  Workflow,
  Cpu,
};

export function ServiceIcon({ name, className = 'h-5 w-5' }: ServiceIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
