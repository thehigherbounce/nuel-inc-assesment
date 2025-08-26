import {
  Home,
  User,
  Settings,
  Menu,
  X,
  ChevronDown,
  Loader2,
  Sun,
  Moon,
  Monitor,
  type LucideIcon,
} from 'lucide-react'

export type IconProps = React.ComponentProps<LucideIcon>

export { Home, User, Settings, Menu, X, ChevronDown, Loader2, Sun, Moon, Monitor }

// Icons object for backward compatibility
export const Icons = {
  home: Home,
  user: User,
  settings: Settings,
  menu: Menu,
  x: X,
  chevronDown: ChevronDown,
  spinner: Loader2,
  sun: Sun,
  moon: Moon,
  monitor: Monitor,
}
