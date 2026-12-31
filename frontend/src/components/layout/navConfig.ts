export interface NavItem {
  label: string
  href: string
}

export interface NavLink {
  label: string
  href?: string
}

export const navConfig: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Resources', href: '/knowledge' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
]

export const authLinks = {
  login: { label: 'Sign In', href: '/login' },
  register: { label: 'Get Started', href: '/register' },
}

export const userMenuLinks: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard/founder' },
  { label: 'MFA Settings', href: '/mfa/setup' },
  { label: 'Devices', href: '/devices' },
  { label: 'Sessions', href: '/sessions' },
]
