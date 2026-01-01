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
import { Ownership, GemStatus, calculateProfit } from '@/types/gem'
import { Search, MapPin } from 'lucide-react'
import Link from 'next/link'
import { FilterBottomSheet } from '@/components/filters/filter-bottom-sheet'
import { ActiveFilterChips } from '@/components/filters/active-filter-chips'
import { useFilters } from '@/components/filters/filter-context'

type TabValue = 'all' | 'available' | 'sold'

export default function GemListPage() {
    const { filters } = useFilters()
    const [search, setSearch] = useState('')
    const [ownershipFilter, setOwnershipFilter] = useState<Ownership | 'ALL'>('ALL')
    const [activeTab, setActiveTab] = useState<TabValue>('all')
    const [gems, setGems] = useState<any[]>([])
    const [trips, setTrips] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true)
                const [gemsData, tripsData] = await Promise.all([
                    api.gems.getAll(),
                    api.trips.getAll()
                ])
                setGems(gemsData)
                setTrips(tripsData)
            } catch (error) {
                console.error('Failed to load gems or trips:', error)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [filters])

    const filteredGems = useMemo(() => {
        return gems.filter((gem) => {
            const matchesSearch = gem.name.toLowerCase().includes(search.toLowerCase()) ||
                gem.type?.toLowerCase().includes(search.toLowerCase())
            const matchesOwnership = ownershipFilter === 'ALL' || gem.ownership === ownershipFilter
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

    return (
        <div className="flex flex-col min-h-full pb-32">
            <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md pb-2">
                <PageHeader title="Gem Collection" />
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

            <div className="p-4 space-y-4">
                {/* Search & Filters */}
                <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                        <Input
                            placeholder="Search gems..."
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
                        onValueChange={(value) => setOwnershipFilter(value as Ownership | 'ALL')}
                    >
                        <SelectTrigger className="w-auto h-10 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-slate-100 bg-white dark:bg-slate-900 dark:border-slate-800 shadow-sm gap-2">
                            <SelectValue placeholder="Ownership" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl">
                            <SelectItem value="ALL">All Ownership</SelectItem>
                            <SelectItem value="SELF">Self</SelectItem>
                            <SelectItem value="PARTNER">Partner</SelectItem>
                            <SelectItem value="CONSIGNMENT">Consignment</SelectItem>
                        </SelectContent>
                    </Select>
                    <ActiveFilterChips />
                </div>

                {/* Mobile/Tablet: Card List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden">
                    {filteredGems.length === 0 ? (
                        <div className="text-center py-20 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl sm:rounded-xl sm:col-span-2">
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
                                    <TableCell colSpan={6} className="text-center py-20 text-muted-foreground font-medium">
                                        No gems found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredGems.map((gem) => {
                                    const profit = calculateProfit(gem)
                                    return (
                                        <TableRow key={gem.id} className="border-slate-50 dark:border-slate-900 hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer">
                                            <TableCell className="px-6 py-4">
                                                <Link href={`/gems/${gem.id}`} className="font-black text-slate-900 dark:text-slate-100 hover:underline tracking-tight">
                                                    {gem.name}
                                                </Link>
                                                {gem.sale?.tripId && (
                                                    <p className="text-[9px] font-bold text-blue-500 uppercase flex items-center gap-1 mt-0.5">
                                                        <MapPin className="h-2 w-2" />
                                                        {trips.find(t => t.id === gem.sale?.tripId)?.name}
                                                    </p>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-sm font-bold text-slate-500">{gem.type || '-'}</TableCell>
                                            <TableCell className="text-sm font-bold text-slate-600">{gem.weight ? `${gem.weight}ct` : '-'}</TableCell>
                                            <TableCell>
                                                <OwnershipBadge ownership={gem.ownership} className="scale-90 origin-left" />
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
                                                    {profit !== null && <ProfitBadge profit={profit} className="scale-75 origin-right -mt-1" />}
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
