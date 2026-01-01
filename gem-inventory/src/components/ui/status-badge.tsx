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
        className: 'bg-secondary text-white ring-secondary/20 shadow-secondary/10'
    },
    CONSIGNMENT: {
        label: 'Consignment',
        className: 'bg-primary text-white ring-primary/20 shadow-primary/10'
    },
    SOLD: {
        label: 'Sold (Pending)',
        className: 'bg-accent text-accent-foreground ring-accent/20 shadow-accent/10'
    },
    PAID: {
        label: 'Fully Paid',
        className: 'bg-slate-900 text-white ring-slate-900/20 shadow-slate-900/10'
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
