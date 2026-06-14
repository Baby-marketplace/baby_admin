'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Store,
  Package,
  ShoppingCart,
  Users,
  Tag,
  Award,
  Star,
  Ticket,
  LogOut,
} from 'lucide-react'
import { clearTokens } from '@/lib/auth'
import { useRouter } from 'next/navigation'

const navItems = [
  { href: '/',            label: 'Dashboard',   icon: LayoutDashboard },
  { href: '/sellers',     label: 'Sellers',      icon: Store },
  { href: '/products',    label: 'Products',     icon: Package },
  { href: '/orders',      label: 'Orders',       icon: ShoppingCart },
  { href: '/users',       label: 'Users',        icon: Users },
  { href: '/categories',  label: 'Categories',   icon: Tag },
  { href: '/brands',      label: 'Brands',       icon: Award },
  { href: '/reviews',     label: 'Reviews',      icon: Star },
  { href: '/coupons',     label: 'Coupons',      icon: Ticket },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  function handleLogout() {
    clearTokens()
    router.push('/login')
  }

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="px-6 py-5 border-b border-slate-700">
        <h1 className="text-xl font-bold text-white">🍼 Baby Admin</h1>
        <p className="text-xs text-slate-400 mt-0.5">Marketplace Dashboard</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-3 py-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  )
}
