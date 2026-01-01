import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface ProfitBadgeProps {
    profit: number
    showIcon?: boolean
    className?: string
}

export function ProfitBadge({ profit, showIcon = true, className }: ProfitBadgeProps) {
    const isProfit = profit >= 0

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
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest',
                isProfit
                    ? 'bg-secondary/10 text-secondary'
                    : 'bg-destructive/10 text-destructive',
                className
            )}
        >
            {showIcon && (
                isProfit
                    ? <TrendingUp className="h-3 w-3 stroke-[3]" />
                    : <TrendingDown className="h-3 w-3 stroke-[3]" />
            )}
            {isProfit ? '+' : '-'}{formatCurrency(profit)}
        </span>
    )
}
