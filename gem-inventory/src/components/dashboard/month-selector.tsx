'use client'

import { cn } from '@/lib/utils'
import { useFilters } from '@/components/filters/filter-context'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'

export function MonthSelector() {
    const { filters, setFilters } = useFilters()
    const scrollRef = useRef<HTMLDivElement>(null)

    const dateRangeOptions = [
        { value: 'MONTH', label: 'This Month' },
        { value: 'LAST_2_MONTHS', label: 'Last 2 Months' },
        { value: 'LAST_3_MONTHS', label: 'Last 3 Months' },
        { value: 'CUSTOM', label: 'Specific Month' },
    ]

    const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ]

    const currentMonth = new Date().getMonth()

    return (
        <div className="flex flex-col gap-2 px-4 py-2">
            <div
                ref={scrollRef}
                className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth"
            >
                {dateRangeOptions.map((opt) => (
                    <button
                        key={opt.value}
                        onClick={() => setFilters({ ...filters, dateRange: opt.value as any })}
                        className={cn(
                            "flex-shrink-0 px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all",
                            filters.dateRange === opt.value
                                ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                                : "bg-white border border-slate-100 text-slate-500 dark:bg-slate-900 dark:border-slate-800"
                        )}
                    >
                        {opt.label}
                    </button>
                ))}
            </div>

            {filters.dateRange === 'CUSTOM' && (
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 animate-in fade-in slide-in-from-top-1">
                    {months.map((month, i) => (
                        <button
                            key={month}
                            onClick={() => setFilters({ ...filters, month: i, year: new Date().getFullYear() })}
                            className={cn(
                                "flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl text-[10px] font-black uppercase transition-all border",
                                filters.month === i
                                    ? "bg-secondary border-secondary text-white shadow-lg shadow-secondary/20 scale-105"
                                    : "bg-slate-50 border-slate-100 text-slate-400 dark:bg-slate-800/50 dark:border-slate-800"
                            )}
                        >
                            {month}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
