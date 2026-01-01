'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Gem, CreditCard, Compass } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
    {
        href: '/',
        label: 'Home',
        icon: LayoutDashboard,
    },
    {
        href: '/gems',
        label: 'Stock',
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

export function MobileBottomNav() {
    const pathname = usePathname()

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:hidden pointer-events-none">
            <div className="flex h-16 items-center justify-around bg-slate-900 dark:bg-slate-900 border border-white/10 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] pointer-events-auto backdrop-blur-xl">
                {navItems.map((item) => {
                    const isActive = pathname === item.href ||
                        (item.href !== '/' && pathname.startsWith(item.href))

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex flex-1 flex-col items-center justify-center gap-1 transition-all duration-300 relative',
                                isActive
                                    ? 'text-white scale-110'
                                    : 'text-slate-500 hover:text-slate-300'
                            )}
                        >
                            <item.icon className={cn('h-5 w-5 stroke-[2]', isActive && 'text-primary')} />
                            <span className={cn(
                                'text-[8px] font-black uppercase tracking-widest',
                                isActive ? 'opacity-100' : 'opacity-40'
                            )}>
                                {item.label}
                            </span>
                            {isActive && (
                                <div className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary animate-pulse" />
                            )}
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
