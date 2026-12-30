import ChartBar from 'reicon-react/icons/ChartBar'
import Bell from 'reicon-react/icons/Bell'
import BookOpen from 'reicon-react/icons/BookOpen'
import CalendarDays from 'reicon-react/icons/CalendarDays'
import Clock from 'reicon-react/icons/Clock'
import Feather from 'reicon-react/icons/Feather'
import FileText from 'reicon-react/icons/FileText'
import Translate from 'reicon-react/icons/Translate'
import Category from 'reicon-react/icons/Category'
import Envelope from 'reicon-react/icons/Envelope'
import MapPoint from 'reicon-react/icons/MapPoint'
import Search from 'reicon-react/icons/Search'
import Settings from 'reicon-react/icons/Settings'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import Users from 'reicon-react/icons/Users'
import type { IconProps } from 'reicon-react/createIcon'
import type { AdminNavIconKey } from '@/lib/admin/navigation'

const ICON_MAP = {
  dashboard: Category,
  stats: ChartBar,
  articles: FileText,
  horaires: Clock,
  bibliotheque: BookOpen,
  poesies: Feather,
  actualites: CalendarDays,
  lieux: MapPoint,
  messages: Envelope,
  notifications: Bell,
  users: Users,
  translations: Translate,
  seo: Search,
  settings: Settings,
  security: ShieldCheck,
} as const

export function AdminNavIcon({
  name,
  size = 18,
  strokeWidth = 1.75,
  ...props
}: { name: AdminNavIconKey } & IconProps) {
  const Icon = ICON_MAP[name]
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />
}
