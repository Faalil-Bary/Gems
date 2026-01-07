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
    <div className="flex flex-col min-h-screen bg-background">
      <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
          <PageHeader title="Intelligence Hub" />
          <MonthSelector />
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-6">
        <ActiveFilterChips />
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 space-y-12 pb-24 md:pb-12">
        {/* KPI Stats Section */}
        <section>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-32 bg-muted/50 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPIStatCard
                title="Available"
                value={stats?.gemsInHand || 0}
                icon={Package}
                gradient="blue"
                subValue="In Stock Items"
                className="rounded-2xl"
              />
              <KPIStatCard
                title="Revenue"
                value={formatCurrency(stats?.totalRevenue)}
                icon={DollarSign}
                gradient="blue"
                subValue="Total Sales"
                className="rounded-2xl"
              />
              <KPIStatCard
                title="Profit"
                value={formatCurrency(stats?.totalProfit)}
                icon={TrendingUp}
                gradient={(stats?.totalProfit || 0) >= 0 ? 'emerald' : 'rose'}
                subValue="Net Monthly Earnings"
                className="rounded-2xl"
              />
              <KPIStatCard
                title="Outstanding"
                value={formatCurrency(stats?.pendingPayments)}
                icon={Wallet}
                gradient="slate"
                subValue="Unpaid Receivables"
                className="rounded-2xl"
              />
            </div>
          )}
        </section>

        {/* Business Overview Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1.5 rounded-full bg-primary" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Recent Activity</h2>
            </div>
            <Link href="/gems" className="text-xs font-bold text-primary hover:underline">View All Inventory</Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-muted/30 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : recentSales.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentSales.map((gem: any) => {
                const profit = calculateProfit(gem as any)
                return (
                  <Link
                    key={gem.id}
                    href={`/gems/${gem.id}`}
                    className="group block p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md hover:border-primary/20 transition-all active:scale-[0.99]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-foreground truncate text-lg tracking-tight">{gem.name}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <p className="text-xs font-medium text-muted-foreground uppercase">
                            {gem.sale && formatDate(gem.sale.soldDate)}
                          </p>
                          <span className="h-1 w-1 rounded-full bg-border" />
                          <p className="text-sm font-bold text-primary">
                            ${gem.sale?.soldPrice.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      {profit.mine !== null && (
                        <div className="flex flex-col items-end gap-1.5">
                          <ProfitBadge profit={profit.mine} className="px-3 py-1 rounded-lg text-[10px] font-bold" />
                          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">My Share</span>
                        </div>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-muted/20 rounded-3xl border-2 border-dashed border-border/50">
              <div className="h-16 w-16 rounded-2xl bg-background flex items-center justify-center shadow-sm mb-4 border border-border">
                <Clock className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">No recent transactions to display</p>
            </div>
          )}
        </section>
      </main>

      {/* Floating Action Button - Mobile & Tablet Only */}
      <div className="lg:hidden fixed bottom-[calc(5rem+safe-bottom)] right-6 z-40">
        <Link href="/gems/new">
          <button className="h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group">
            <PlusCircle className="h-8 w-8 group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </Link>
      </div>
    </div>
  )
}
