import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  Clock,
  Feather,
  FileText,
  Languages,
  LayoutDashboard,
  Mail,
  MapPin,
  Settings,
  ShieldCheck,
  Users,
  type LucideProps,
} from 'lucide-react'
import type { AdminNavIconKey } from '@/lib/admin/navigation'

const ICON_MAP = {
  dashboard: LayoutDashboard,
  stats: BarChart3,
  articles: FileText,
  horaires: Clock,
  bibliotheque: BookOpen,
  poesies: Feather,
  actualites: CalendarDays,
  lieux: MapPin,
  messages: Mail,
  notifications: Bell,
  users: Users,
  translations: Languages,
  settings: Settings,
  security: ShieldCheck,
} as const

export function AdminNavIcon({
  name,
  size = 18,
  strokeWidth = 1.75,
  ...props
}: { name: AdminNavIconKey } & LucideProps) {
  const Icon = ICON_MAP[name]
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />
}
