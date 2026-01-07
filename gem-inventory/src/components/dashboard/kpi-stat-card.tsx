import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface KPIStatCardProps {
    title: string
    value: string | number
    icon: LucideIcon
    subValue?: string
    gradient?: 'blue' | 'green' | 'purple' | 'amber' | 'rose' | 'slate' | 'emerald'
    className?: string
}

const gradientClasses = {
    blue: 'from-primary/10 via-primary/5 to-transparent border-primary/20 bg-primary/5 dark:border-primary/30',
    green: 'from-secondary/10 via-secondary/5 to-transparent border-secondary/20 bg-secondary/5 dark:border-secondary/30',
    purple: 'from-purple-500/10 via-purple-500/5 to-transparent border-purple-200/30 bg-purple-500/5 dark:border-purple-800/20',
    amber: 'from-accent/20 via-accent/10 to-transparent border-accent/20 bg-accent/5 dark:border-accent/30',
    rose: 'from-rose-500/10 via-rose-500/5 to-transparent border-rose-200/30 bg-rose-500/5 dark:border-rose-800/20',
    slate: 'from-slate-500/10 via-slate-500/5 to-transparent border-slate-200/30 bg-slate-500/5 dark:border-slate-800/20',
    emerald: 'from-emerald-500/10 via-emerald-500/5 to-transparent border-emerald-200/30 bg-emerald-500/5 dark:border-emerald-800/20',
}

const iconClasses = {
    blue: 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground',
    green: 'bg-secondary/10 text-secondary dark:bg-secondary/20 dark:text-secondary-foreground',
    purple: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    amber: 'bg-accent/20 text-accent-foreground dark:bg-accent/30 dark:text-accent',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400',
    slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
}

export function KPIStatCard({
    title,
    value,
    icon: Icon,
    subValue,
    gradient = 'blue',
    className
}: KPIStatCardProps) {
    return (
        <div
            className={cn(
                'relative overflow-hidden rounded-[2rem] border bg-card p-5 premium-shadow transition-all active:scale-[0.98]',
                'bg-gradient-to-br backdrop-blur-sm',
                gradientClasses[gradient],
                className
            )}
        >
            <div className="flex flex-col gap-4 relative z-10">
                <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                        {title}
                    </p>
                    <div className={cn('rounded-xl p-2 shadow-sm border border-white/40 dark:border-white/5', iconClasses[gradient])}>
                        <Icon className="h-4 w-4 stroke-[2.5]" />
                    </div>
                </div>

                <div className="space-y-1">
                    <p className="text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
                        {value}
                    </p>
                    {subValue && (
                        <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest mt-1">
                            {subValue}
                        </p>
                    )}
                </div>
            </div>

            {/* Premium decorative accent */}
            <div className="absolute -right-4 -top-4 h-24 w-24 bg-gradient-to-br from-white/20 to-transparent blur-2xl dark:from-white/5 pointer-events-none rounded-full" />
        </div>
    )
}
