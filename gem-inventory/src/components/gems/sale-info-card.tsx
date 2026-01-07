import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProfitBadge } from '@/components/ui/profit-badge'
import { Gem, calculateProfit } from '@/types/gem'
import { DollarSign, Calendar, User, Phone, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SaleInfoCardProps {
    gem: Gem
}

export function SaleInfoCard({ gem }: SaleInfoCardProps) {
    if (!gem.sale) return null

    const profit = calculateProfit(gem)

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        })
    }

    return (
        <Card className="rounded-[2.5rem] border-0 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.03)] dark:bg-slate-900 border-slate-50 dark:border-slate-800">
            <CardHeader className="pb-3 border-b border-slate-50 dark:border-slate-800">
                <CardTitle className="text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-primary" />
                        Sales Transaction
                    </span>
                    {profit.mine !== null && <ProfitBadge profit={profit} label={gem.partnershipType === 'PARTNERED' ? 'Share' : undefined} className="scale-90" />}
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                <div className="flex items-center justify-between px-2">
                    <div className="space-y-1">
                        <span className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest">Total Sale Value</span>
                        <p className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">
                            ${gem.sale.soldPrice.toLocaleString()}
                        </p>
                    </div>
                    <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-primary stroke-[2.5]" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
                        <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest">Buyer</span>
                        <p className="text-xs font-bold truncate">{gem.sale.buyerName || 'Private Sale'}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
                        <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest">Contact</span>
                        <p className="text-xs font-bold truncate">{gem.sale.buyerContact || '-'}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 col-span-2 space-y-1">
                        <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest">Sale Date</span>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3 text-primary" />
                            <p className="text-xs font-bold">{formatDate(gem.sale.soldDate)}</p>
                        </div>
                    </div>
                </div>

                {profit.total !== null && (
                    <div className="p-1 rounded-[1.5rem] bg-slate-100/50 dark:bg-slate-800/30">
                        <div className={cn(
                            "flex items-center justify-between p-4 rounded-[1.25rem] shadow-sm",
                            profit.total >= 0
                                ? "bg-emerald-500 text-white shadow-emerald-500/20 shadow-lg"
                                : "bg-destructive text-white shadow-destructive/20"
                        )}>
                            <div className="space-y-0.5">
                                <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Total Profit</span>
                                <p className="text-xl font-black tracking-tight leading-none">
                                    {profit.total >= 0 ? '+' : '-'}${Math.abs(profit.total).toLocaleString()}
                                </p>
                            </div>
                            {gem.partnershipType === 'PARTNERED' && profit.mine !== null && (
                                <div className="text-right space-y-0.5">
                                    <span className="text-[9px] font-black uppercase tracking-widest opacity-60">My Share ({gem.myPercentage}%)</span>
                                    <p className="text-sm font-black tracking-tight leading-none text-emerald-100">
                                        ${profit.mine.toLocaleString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
