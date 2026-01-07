import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface ProfitBadgeProps {
    profit: number | { total: number | null, mine: number | null }
    showIcon?: boolean
    label?: string
    className?: string
}

export function ProfitBadge({ profit, showIcon = true, label, className }: ProfitBadgeProps) {
    const profitValue = typeof profit === 'number' ? profit : (profit.mine ?? 0)
    const isProfit = profitValue >= 0

    const formatCurrency = (value: number) => {
        const absValue = Math.abs(value)
        if (absValue >= 1000) {
            return `$${(absValue / 1000).toFixed(1)}k`
        }
        return `$${absValue.toLocaleString()}`
    }

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest whitespace-nowrap',
                isProfit
                    ? 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20'
                    : 'bg-destructive/10 text-destructive',
                className
            )}
        >
            {showIcon && (
                isProfit
                    ? <TrendingUp className="h-3 w-3 stroke-[3]" />
                    : <TrendingDown className="h-3 w-3 stroke-[3]" />
            )}
            {label && <span className="opacity-60 mr-0.5">{label}:</span>}
            {isProfit ? '+' : '-'}{formatCurrency(profitValue)}
        </span>
    )
}
