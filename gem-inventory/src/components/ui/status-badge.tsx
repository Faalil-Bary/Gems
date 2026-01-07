import { Badge } from '@/components/ui/badge'
import { GemStatus } from '@/types/gem'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
    status: GemStatus
    className?: string
}

const statusConfig: Record<GemStatus, { label: string; className: string }> = {
    AVAILABLE: {
        label: 'In Hand',
        className: 'bg-primary text-primary-foreground ring-primary/20 shadow-primary/10'
    },
    SOLD: {
        label: 'Sold',
        className: 'bg-emerald-600 text-white ring-emerald-600/20 shadow-emerald-600/10'
    },
    PENDING_PAYMENT: {
        label: 'Payment Pending',
        className: 'bg-amber-500 text-white ring-amber-500/20 shadow-amber-500/10'
    },
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    const config = statusConfig[status]

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-xl text-[9px] font-black uppercase tracking-widest px-2.5 py-1 shadow-sm ring-1 ring-inset',
                config.className,
                className
            )}
        >
            <span className={cn(
                "w-1.5 h-1.5 rounded-full bg-white/40 mr-1.5",
                (status === 'AVAILABLE' || status === 'SOLD') && "animate-pulse"
            )} />
            {config.label}
        </span>
    )
}
