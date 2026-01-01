'use client'

import { LoginForm } from '@/components/auth/login-form'
import { Gem } from 'lucide-react'

export default function LoginPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 selection:bg-emerald-100 dark:selection:bg-emerald-900/30">
            <div className="w-full max-w-sm space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-emerald-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="relative h-20 w-20 rounded-[2.5rem] bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center shadow-2xl shadow-emerald-500/40 mb-2 transform transition-transform hover:scale-105 active:scale-95 duration-500">
                            <Gem className="h-10 w-10 text-white stroke-[1.5]" />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-slate-50">
                            Gem Inventory
                        </h1>
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600/60 dark:text-emerald-400/50">
                            Precious Assets Management
                        </p>
                    </div>
                </div>

                <div className="relative p-1 rounded-[3rem] bg-white/40 backdrop-blur-xl border border-white/20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:bg-slate-900/40 dark:border-slate-800/50 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
                    <div className="p-10">
                        <LoginForm />
                    </div>
                </div>
            </div>
        </div>
    )
}
