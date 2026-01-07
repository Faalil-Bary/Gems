'use client'

import { ChevronLeft, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/components/auth/auth-context'

interface PageHeaderProps {
    title: string
    showBack?: boolean
    action?: React.ReactNode
}


export function PageHeader({ title, showBack = false, action }: PageHeaderProps) {

    const router = useRouter()
    const { logout } = useAuth()

    return (
        <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between px-6 bg-background/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800/50">
            <div className="flex items-center gap-3">
                {showBack && (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="mr-2 -ml-3 h-12 w-12 rounded-2xl hover:bg-slate-50 transition-all active:scale-95"
                        onClick={() => router.back()}
                    >
                        <ChevronLeft className="h-6 w-6 text-slate-900 dark:text-white" />
                        <span className="sr-only">Go back</span>
                    </Button>
                )}
                <h1 className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">
                    {title}
                </h1>
            </div>

            <div className="flex items-center gap-3">
                {action}
                <button
                    onClick={logout}
                    className="md:hidden p-3 rounded-2xl bg-slate-50 text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-all active:scale-95 dark:bg-slate-900"
                    title="Logout"
                >
                    <LogOut className="h-5 w-5" />
                </button>
            </div>

        </header>
    )
}
