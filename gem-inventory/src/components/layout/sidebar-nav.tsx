'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Gem, CreditCard, Compass, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/components/auth/auth-context'

const navItems = [
    {
        href: '/',
        label: 'Dashboard',
        icon: LayoutDashboard,
    },
    {
        href: '/gems',
        label: 'Gems',
        icon: Gem,
    },
    {
        href: '/payments',
        label: 'Payments',
        icon: CreditCard,
    },
    {
        href: '/trips',
        label: 'Trips',
        icon: Compass,
    },
]

export function SidebarNav() {
    const pathname = usePathname()
    const { logout } = useAuth()

    return (
        <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r border-slate-100 bg-white dark:bg-slate-950 dark:border-slate-800">
            <div className="flex flex-col flex-1 min-h-0">
                <div className="flex items-center h-20 px-8 border-b border-slate-50 dark:border-slate-800">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 mr-3">
                        <Gem className="h-6 w-6 text-white stroke-[1.5]" />
                    </div>
                    <span className="text-xl font-black tracking-tighter">GEMS</span>
                </div>
                <nav className="flex-1 px-4 py-8 space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href ||
                            (item.href !== '/' && pathname.startsWith(item.href))

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all',
                                    isActive
                                        ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10 dark:bg-slate-50 dark:text-slate-900'
                                        : 'text-muted-foreground hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-900 dark:hover:text-slate-50'
                                )}
                            >
                                <item.icon className={cn("h-4 w-4 stroke-[2]", isActive ? "text-primary dark:text-primary" : "text-slate-400")} />
                                <span>{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>
                <div className="p-6 border-t border-slate-50 dark:border-slate-800">
                    <button
                        onClick={logout}
                        className="flex items-center gap-4 w-full px-4 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest text-rose-600 hover:bg-rose-50 transition-all dark:text-rose-400 dark:hover:bg-rose-950/30"
                    >
                        <LogOut className="h-4 w-4 stroke-[2]" />
                        <span>Log Out</span>
                    </button>
                    <div className="mt-6 px-4">
                        <p className="text-[8px] font-black text-muted-foreground/30 uppercase tracking-[0.3em]">Version 2.0.4 Limited</p>
                    </div>
                </div>
            </div>
        </aside>
    )
}
