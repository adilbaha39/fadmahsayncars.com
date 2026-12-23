import {
  ArrowRight,
  Banknote,
  CalendarX,
  CreditCard,
  Globe,
  Headset,
  IdCard,
  Infinity as InfinityIcon,
  Mail,
  MapPinned,
  MessageCircle,
  Percent,
  Phone,
  Plane,
  PlaneLanding,
  Settings,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
  "arrow-right": ArrowRight,
  "shield-halved": ShieldCheck,
  plane: Plane,
  "plane-arrival": PlaneLanding,
  phone: Phone,
  headset: Headset,
  users: Users,
  percent: Percent,
  "money-bill-wave": Banknote,
  "map-location-dot": MapPinned,
  infinity: InfinityIcon,
  "id-card": IdCard,
  globe: Globe,
  gears: Settings,
  envelope: Mail,
  "credit-card": CreditCard,
  "calendar-xmark": CalendarX,
};

/** Replaces the Font Awesome CSS (no external stylesheet needed). */
export default function Icon({ name, className = "" }: { name: string; className?: string }) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;
  return <Cmp className={className} aria-hidden="true" />;
}
