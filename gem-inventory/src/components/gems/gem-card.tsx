'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Gem, calculateProfit } from '@/types/gem'
import { StatusBadge } from '@/components/ui/status-badge'
import { OwnershipBadge } from '@/components/ui/ownership-badge'
import { ProfitBadge } from '@/components/ui/profit-badge'
import { Gem as GemIcon, DollarSign } from 'lucide-react'
import { cn } from '@/lib/utils'

interface GemCardProps {
    gem: Gem
    className?: string
}

export function GemCard({ gem, className }: GemCardProps) {
    const profit = calculateProfit(gem)
    
    // Helper function to safely format price
    const formatPrice = (price?: number) => {
        if (price === undefined || price === null) return '0';
        return price.toLocaleString();
    }

    return (
        <Link href={`/gems/${gem.id}`}>
            <Card className={cn(
                "group relative overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-3 transition-all active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900/50 shadow-[0_8px_30px_rgb(0,0,0,0.02)]",
                className
            )}>
                <div className="flex items-center gap-4">
                    {/* Gem Image / Thumbnail */}
                    <div className="relative flex-shrink-0 h-24 w-24 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 group-hover:scale-105 transition-transform duration-500">
                        {gem.images && gem.images.length > 0 ? (
                            <img src={gem.images[0]} alt={gem.name} className="h-full w-full object-cover" />
                        ) : (
                            <div className={cn(
                                "h-full w-full flex items-center justify-center bg-gradient-to-br",
                                gem.status === 'SOLD' || gem.status === 'PAID'
                                    ? "from-emerald-500/20 to-emerald-500/5"
                                    : "from-primary/20 to-primary/5"
                            )}>
                                <GemIcon className={cn(
                                    "h-8 w-8 stroke-[1]",
                                    gem.status === 'SOLD' || gem.status === 'PAID'
                                        ? "text-emerald-600/30"
                                        : "text-primary/30"
                                )} />
                            </div>
                        )}
                        <div className="absolute bottom-2 left-2 flex gap-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-white/60" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1 flex flex-col justify-between py-1 h-24">
                        <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-extrabold text-slate-900 dark:text-white truncate tracking-tight text-sm leading-tight">
                                    {gem.name}
                                </h3>
                                <p className="text-[10px] font-black text-primary">
                                    {gem.weight}ct
                                </p>
                            </div>
                            <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                                {gem.code || `#${gem.id.slice(0, 4)}`} · {gem.type || 'Varietal'}
                            </p>
                        </div>

                        <div className="flex items-end justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black uppercase text-muted-foreground/40 tracking-wider">
                                    {gem.status === 'SOLD' || gem.status === 'PAID' ? 'Sold Price' : 'Purchase'}
                                </span>
                                <span className="text-sm font-black text-slate-900 dark:text-slate-100">
                                    ${formatPrice(gem.status === 'SOLD' || gem.status === 'PAID' ? gem.sale?.soldPrice : gem.purchasePrice)}
                                </span>
                            </div>
                            <div className="flex flex-col items-end gap-1.5">
                                <StatusBadge status={gem.status} className="scale-90 origin-right" />
                                {profit !== null && <ProfitBadge profit={profit} className="scale-75 origin-right -mb-1" />}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Micro-interaction accent */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full pointer-events-none" />
            </Card>
        </Link>
    )
}
