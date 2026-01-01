'use client'

import Link from 'next/link'
import { useState, useMemo, useEffect } from 'react'
import { PrimaryButton } from '@/components/ui/primary-button'
import { PageHeader } from '@/components/layout/page-header'
import { KPIStatCard } from '@/components/dashboard/kpi-stat-card'
import { ActiveFilterChips } from '@/components/filters/active-filter-chips'
import { useFilters } from '@/components/filters/filter-context'
import { ProfitBadge } from '@/components/ui/profit-badge'
import { api } from '@/lib/api'
import { calculateProfit } from '@/types/gem'
import {
  Package,
  DollarSign,
  TrendingUp,
  PlusCircle,
  Clock,
  Wallet,
} from 'lucide-react'
import { MonthSelector } from '@/components/dashboard/month-selector'

export default function DashboardPage() {
  const { filters } = useFilters()
  const [stats, setStats] = useState<any>(null)
  const [recentSales, setRecentSales] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const [summaryData, salesData] = await Promise.all([
          api.dashboard.getSummary(),
          api.dashboard.getRecentSales(5)
        ])
        setStats(summaryData)
        setRecentSales(salesData)
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [filters])

  const formatCurrency = (value: number) => {
    if (value === undefined || value === null) return '$0'
    const abs = Math.abs(value)
    if (abs >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`
    }
    return `$${value.toLocaleString()}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="flex flex-col min-h-full pb-32">
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md pb-2">
        <PageHeader title="Command Center" />
        <MonthSelector />
      </div>

      <div className="px-4 py-2">
        <ActiveFilterChips />
      </div>

      <div className="flex-1 space-y-8">
        {/* KPI Stats - Responsive Layout */}
        <div className="w-full px-4">
          {loading ? (
            <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-32 bg-slate-100 animate-pulse rounded-[2rem] sm:rounded-xl" />
              ))}
            </div>
          ) : (
            <>
              {/* Mobile View - Horizontal Scroll */}
              <div className="flex overflow-x-auto gap-4 no-scrollbar snap-x snap-mandatory sm:hidden">
                <KPIStatCard
                  title="Available"
                  value={stats?.gemsInHand || 0}
                  icon={Package}
                  gradient="blue"
                  subValue="In Stock Items"
                  className="flex-shrink-0 w-[80%] snap-center"
                />
                <KPIStatCard
                  title="Revenue"
                  value={formatCurrency(stats?.totalRevenue)}
                  icon={DollarSign}
                  gradient="amber"
                  subValue="Total Sales"
                  className="flex-shrink-0 w-[80%] snap-center"
                />
                <KPIStatCard
                  title="Profit"
                  value={formatCurrency(stats?.totalProfit)}
                  icon={TrendingUp}
                  gradient={(stats?.totalProfit || 0) >= 0 ? 'green' : 'rose'}
                  subValue="Net Monthly Earnings"
                  className="flex-shrink-0 w-[80%] snap-center"
                />
                <KPIStatCard
                  title="Outstanding"
                  value={formatCurrency(stats?.pendingPayments)}
                  icon={Wallet}
                  gradient="slate"
                  subValue="Unpaid Receivables"
                  className="flex-shrink-0 w-[80%] snap-center"
                />
              </div>
              
              {/* Tablet/Desktop View - Grid Layout */}
              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPIStatCard
                  title="Available"
                  value={stats?.gemsInHand || 0}
                  icon={Package}
                  gradient="blue"
                  subValue="In Stock Items"
                  className="sm:rounded-xl lg:h-28"
                />
                <KPIStatCard
                  title="Revenue"
                  value={formatCurrency(stats?.totalRevenue)}
                  icon={DollarSign}
                  gradient="amber"
                  subValue="Total Sales"
                  className="sm:rounded-xl lg:h-28"
                />
                <KPIStatCard
                  title="Profit"
                  value={formatCurrency(stats?.totalProfit)}
                  icon={TrendingUp}
                  gradient={(stats?.totalProfit || 0) >= 0 ? 'green' : 'rose'}
                  subValue="Net Monthly Earnings"
                  className="sm:rounded-xl lg:h-28"
                />
                <KPIStatCard
                  title="Outstanding"
                  value={formatCurrency(stats?.pendingPayments)}
                  icon={Wallet}
                  gradient="slate"
                  subValue="Unpaid Receivables"
                  className="sm:rounded-xl lg:h-28"
                />
              </div>
            </>
          )}
          
          {/* Scroll Indicator - Mobile Only */}
          <div className="flex justify-center gap-1 mt-4 sm:hidden">
            <div className="h-1 w-8 rounded-full bg-primary/20" />
            <div className="h-1 w-2 rounded-full bg-primary/10" />
            <div className="h-1 w-2 rounded-full bg-primary/10" />
          </div>
        </div>

        {/* Business Overview Section */}
        <div className="px-4 space-y-6">
          {loading ? (
            <div className="space-y-4 sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-24 bg-slate-50 animate-pulse rounded-[2rem] sm:rounded-xl" />
              ))}
            </div>
          ) : recentSales.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-1 rounded-full bg-primary" />
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Recent Sales</h2>
                </div>
                <Link href="/gems" className="text-[10px] font-black uppercase text-primary tracking-widest">View All</Link>
              </div>
              
              {/* Responsive Grid Layout */}
              <div className="space-y-3 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0 lg:grid-cols-3">
                {recentSales.map((gem: any) => {
                  const profit = calculateProfit(gem as any)
                  return (
                    <Link
                      key={gem.id}
                      href={`/gems/${gem.id}`}
                      className="group block p-4 rounded-[2rem] bg-white border border-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.02)] active:scale-[0.98] transition-all dark:bg-slate-900 dark:border-slate-800 sm:rounded-xl lg:hover:shadow-lg lg:hover:scale-[1.02] lg:active:scale-[0.98]"
                    >
                      <div className="flex items-center justify-between">
                        <div className="min-w-0 flex-1">
                          <p className="font-extrabold text-slate-900 dark:text-slate-50 truncate tracking-tight">{gem.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60">
                              {gem.sale && formatDate(gem.sale.soldDate)}
                            </p>
                            <span className="h-1 w-1 rounded-full bg-slate-200" />
                            <p className="text-[10px] font-black text-primary">
                              ${gem.sale?.soldPrice.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        {profit !== null && (
                          <div className="flex flex-col items-end gap-1">
                            <ProfitBadge profit={profit} className="px-3 py-1 rounded-xl text-[10px] font-black" />
                            <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest px-1">Net Profit</span>
                          </div>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-center bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-100 dark:bg-slate-900/40 dark:border-slate-800 sm:rounded-xl">
              <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center shadow-sm mb-4 dark:bg-slate-800">
                <Clock className="h-6 w-6 text-muted-foreground/40" />
              </div>
              <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">No recent activity</p>
            </div>
          )}
        </div>
      </div>

      {/* Modern Sticky Bottom CTA */}
      <div className="fixed bottom-24 left-0 right-0 px-6 z-30 pointer-events-none">
        <Link href="/gems/new" className="pointer-events-auto">
          <PrimaryButton className="w-full h-16 rounded-2xl shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 bg-primary text-white hover:bg-primary/95 transition-all active:scale-95 group">
            <div className="h-8 w-8 rounded-xl bg-white/20 flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
              <PlusCircle className="h-5 w-5" />
            </div>
            <span className="text-sm font-black uppercase tracking-[0.2em]">Add New Gem</span>
          </PrimaryButton>
        </Link>
      </div>
    </div>
  )
}
