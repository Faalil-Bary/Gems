'use client'

import { useState, useMemo, useEffect } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { GemCard } from '@/components/gems/gem-card'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Tabs,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { StatusBadge } from '@/components/ui/status-badge'
import { OwnershipBadge } from '@/components/ui/ownership-badge'
import { ProfitBadge } from '@/components/ui/profit-badge'
import { api } from '@/lib/api'
import { AcquisitionType, GemStatus, calculateProfit } from '@/types/gem'
import { Search, MapPin, Plus, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { FilterBottomSheet } from '@/components/filters/filter-bottom-sheet'
import { ActiveFilterChips } from '@/components/filters/active-filter-chips'
import { useFilters } from '@/components/filters/filter-context'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/ui/primary-button'

type TabValue = 'all' | 'available' | 'sold'

export default function GemListPage() {
    const { filters } = useFilters()
    const [search, setSearch] = useState('')
    const [ownershipFilter, setOwnershipFilter] = useState<AcquisitionType | 'ALL'>('ALL')
    const [activeTab, setActiveTab] = useState<TabValue>('all')
    const [gems, setGems] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true)
                setError(null)
                const gemsData = await api.gems.getAll()
                setGems(gemsData)
            } catch (error: any) {
                console.error('Failed to load gems:', error)
                setError(error.message || 'Failed to connect to the server')
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [filters])

    const filteredGems = useMemo(() => {
        return gems.filter((gem) => {
            const matchesSearch = gem.name.toLowerCase().includes(search.toLowerCase()) ||
                gem.type?.toLowerCase().includes(search.toLowerCase()) ||
                gem.code?.toLowerCase().includes(search.toLowerCase())
            const matchesOwnership = ownershipFilter === 'ALL' || gem.acquisitionType === ownershipFilter
            const matchesTab =
                activeTab === 'all' ||
                (activeTab === 'available' && gem.status === 'AVAILABLE') ||
                (activeTab === 'sold' && gem.status === 'SOLD')
            return matchesSearch && matchesOwnership && matchesTab
        })
    }, [gems, search, ownershipFilter, activeTab])

    const tabCounts = useMemo(() => ({
        all: gems.length,
        available: gems.filter(g => g.status === 'AVAILABLE').length,
        sold: gems.filter(g => g.status === 'SOLD').length,
    }), [gems])

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                    <AlertCircle className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                    <h3 className="text-lg font-black tracking-tight">Data Sync Failed</h3>
                    <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                        {error}. Please check your connection and try again.
                    </p>
                </div>
                <Button variant="outline" onClick={() => window.location.reload()} className="rounded-2xl px-8 h-12 font-bold">
                    Retry Synchronization
                </Button>
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-full pb-32">
            <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md pb-2 border-b border-slate-100 dark:border-slate-800/50">
                <div className="max-w-7xl mx-auto w-full">
                    <PageHeader
                        title="Gem Collection"
                        action={
                            <Link href="/gems/new">
                                <PrimaryButton className="h-10 px-4 rounded-xl text-[10px] w-auto">
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add Gem
                                </PrimaryButton>
                            </Link>
                        }
                    />

                    <div className="px-4 pb-2">
                        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabValue)}>
                            <TabsList className="grid w-full grid-cols-3 h-11 bg-slate-100 dark:bg-slate-900/50 p-1 rounded-2xl">
                                <TabsTrigger value="all" className="rounded-xl text-[9px] font-black uppercase tracking-wider h-full data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 shadow-none">
                                    All {tabCounts.all}
                                </TabsTrigger>
                                <TabsTrigger value="available" className="rounded-xl text-[9px] font-black uppercase tracking-wider h-full data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 shadow-none">
                                    In Hand {tabCounts.available}
                                </TabsTrigger>
                                <TabsTrigger value="sold" className="rounded-xl text-[9px] font-black uppercase tracking-wider h-full data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 shadow-none">
                                    Sold {tabCounts.sold}
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto w-full p-4 space-y-4">
                {/* Search & Filters */}
                <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                        <Input
                            placeholder="Search by code, name, or variety..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-11 h-14 rounded-[1.5rem] border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 font-medium shadow-sm focus-visible:ring-primary/20"
                        />
                    </div>
                    <FilterBottomSheet />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                    <Select
                        value={ownershipFilter}
                        onValueChange={(value) => setOwnershipFilter(value as AcquisitionType | 'ALL')}
                    >
                        <SelectTrigger className="w-auto h-10 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-slate-100 bg-white dark:bg-slate-900 dark:border-slate-800 shadow-sm gap-2">
                            <SelectValue placeholder="Ownership" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl">
                            <SelectItem value="ALL">All Ownership</SelectItem>
                            <SelectItem value="BOUGHT">Bought</SelectItem>
                            <SelectItem value="CONSIGNMENT">Consignment</SelectItem>
                        </SelectContent>
                    </Select>
                    <ActiveFilterChips />
                </div>

                {/* Mobile/Tablet: Card List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:hidden">
                    {filteredGems.length === 0 ? (
                        <div className="text-center py-20 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl sm:rounded-xl sm:col-span-2 lg:col-span-3">
                            <p className="text-sm font-medium text-muted-foreground">No gems match your criteria</p>
                        </div>
                    ) : (
                        filteredGems.map((gem) => (
                            <div key={gem.id} className="sm:rounded-xl sm:overflow-hidden">
                                <GemCard gem={gem} />
                            </div>
                        ))
                    )}
                </div>

                {/* Desktop: Table View */}
                <div className="hidden lg:block rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-950 shadow-sm">
                    <Table>
                        <TableHeader className="bg-slate-50 dark:bg-slate-900">
                            <TableRow className="border-slate-100 dark:border-slate-800">
                                <TableHead className="text-[10px] uppercase font-black tracking-widest px-6 h-12 w-20">Code</TableHead>
                                <TableHead className="text-[10px] uppercase font-black tracking-widest px-6 h-12">Name</TableHead>
                                <TableHead className="text-[10px] uppercase font-black tracking-widest h-12">Variety</TableHead>
                                <TableHead className="text-[10px] uppercase font-black tracking-widest h-12">Weight</TableHead>
                                <TableHead className="text-[10px] uppercase font-black tracking-widest h-12">Ownership</TableHead>
                                <TableHead className="text-[10px] uppercase font-black tracking-widest h-12">Status</TableHead>
                                <TableHead className="text-right text-[10px] uppercase font-black tracking-widest px-6 h-12">Price</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredGems.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-20 text-muted-foreground font-medium">
                                        No gems found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredGems.map((gem) => {
                                    const profit = calculateProfit(gem)
                                    return (
                                        <TableRow key={gem.id} className="border-slate-50 dark:border-slate-900 hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer">
                                            <TableCell className="px-6 py-4">
                                                <span className="font-mono text-xs font-bold text-slate-500">{gem.code}</span>
                                            </TableCell>
                                            <TableCell className="px-6 py-4">
                                                <Link href={`/gems/${gem.id}`} className="font-black text-slate-900 dark:text-slate-100 hover:underline tracking-tight">
                                                    {gem.name}
                                                </Link>
                                            </TableCell>
                                            <TableCell className="text-sm font-bold text-slate-500">{gem.type || '-'}</TableCell>
                                            <TableCell className="text-sm font-bold text-slate-600">{gem.weight ? `${gem.weight}ct` : '-'}</TableCell>
                                            <TableCell>
                                                {gem.acquisitionType === 'CONSIGNMENT' && gem.ownerName ? (
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-bold text-slate-900 dark:text-white">{gem.ownerName}</span>
                                                        <span className="text-[10px] font-bold text-muted-foreground uppercase">Consignment</span>
                                                    </div>
                                                ) : gem.partnershipType === 'PARTNERED' ? (
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-bold text-slate-900 dark:text-white">Partnership</span>
                                                        <span className="text-[10px] font-bold text-muted-foreground">{gem.myPercentage}% Share</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white">Owned</span>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge status={gem.status} className="scale-90 origin-left" />
                                            </TableCell>
                                            <TableCell className="text-right px-6 font-black tracking-tighter">
                                                <div className="flex flex-col items-end">
                                                    <span>
                                                        {gem.status === 'SOLD' && gem.sale
                                                            ? `$${gem.sale.soldPrice.toLocaleString()}`
                                                            : gem.purchasePrice
                                                                ? `$${gem.purchasePrice.toLocaleString()}`
                                                                : '-'}
                                                    </span>
                                                    {profit.total !== null && <ProfitBadge profit={profit.total} className="scale-75 origin-right -mt-1" />}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    )
}



