'use client'

import React, { useState, useEffect } from 'react'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/ui/primary-button'
import { useFilters, DateRangeOption } from './filter-context'
import { Filter, X, ChevronRight, Calendar, MapPin, Tag, CreditCard } from 'lucide-react'
import { Trip, GemStatus, PaymentStatus } from '@/types/gem'
import { cn } from '@/lib/utils'
import { fetchTripsAndUpdateCache } from '@/lib/mock-data'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function FilterBottomSheet() {
    const { filters, setFilters, resetFilters, activeFilterCount } = useFilters()
    const [open, setOpen] = useState(false)
    const [trips, setTrips] = useState<Trip[]>([])

    // Fetch trips when the component mounts or when the drawer opens
    useEffect(() => {
        if (open) {
            fetchTripsAndUpdateCache().then(fetchedTrips => {
                setTrips(fetchedTrips)
            })
        }
    }, [open])

    // Local state for the form during editing
    const [localFilters, setLocalFilters] = useState(filters)

    useEffect(() => {
        if (open) {
            setLocalFilters(filters)
        }
    }, [open, filters])

    const handleApply = () => {
        setFilters(localFilters)
        setOpen(false)
    }

    const handleReset = () => {
        resetFilters()
        setOpen(false)
    }

    const dateRangeOptions: { value: DateRangeOption; label: string }[] = [
        { value: 'MONTH', label: 'Current Month' },
        { value: 'LAST_2_MONTHS', label: 'Last 2 Months' },
        { value: 'LAST_3_MONTHS', label: 'Last 3 Months' },
        { value: 'CUSTOM', label: 'Custom Month' },
    ]

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ]

    const currentYear = new Date().getFullYear()
    const years = Array.from({ length: 5 }, (_, i) => currentYear - i)

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl h-10 px-4 border-slate-200 shadow-sm flex items-center gap-2 bg-white dark:bg-slate-900 dark:border-slate-800 active:scale-95 transition-all"
                >
                    <Filter className="h-4 w-4" />
                    <span className="font-bold tracking-tight">Filters</span>
                    {activeFilterCount > 0 && (
                        <span className="ml-1 h-5 w-5 rounded-lg bg-emerald-600 text-white text-[10px] flex items-center justify-center font-black">
                            {activeFilterCount}
                        </span>
                    )}
                </Button>
            </DrawerTrigger>
            <DrawerContent className="rounded-t-[2.5rem] p-6 max-h-[90vh] pb-10 border-t-emerald-500/20">
                <div className="mx-auto w-full max-w-sm overflow-y-auto px-0 pb-0 no-scrollbar">
                    <DrawerHeader className="px-0 pb-6">
                        <div className="flex items-center justify-between">
                            <DrawerTitle className="text-2xl font-black tracking-tighter flex items-center gap-3">
                                <div className="p-2 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20">
                                    <Filter className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                Filter Gems
                            </DrawerTitle>
                            <Button variant="ghost" size="sm" onClick={() => setOpen(false)} className="rounded-xl">
                                <X className="h-5 w-5" />
                            </Button>
                        </div>
                    </DrawerHeader>

                    <div className="space-y-10 py-2">
                        {/* Date Range Selector */}
                        <section className="space-y-4">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                <Calendar className="h-3.5 w-3.5" />
                                Time Period
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                {dateRangeOptions.map((opt) => (
                                    <button
                                        key={opt.value}
                                        onClick={() => setLocalFilters({ ...localFilters, dateRange: opt.value })}
                                        className={cn(
                                            "px-4 py-3 rounded-2xl text-[11px] font-black tracking-tight border transition-all active:scale-95",
                                            localFilters.dateRange === opt.value
                                                ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                                                : "bg-white border-slate-200 text-slate-700 hover:border-emerald-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
                                        )}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Custom Date Inputs (if CUSTOM) */}
                        {localFilters.dateRange === 'CUSTOM' && (
                            <section className="animate-in slide-in-from-top-2 duration-300">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Month</label>
                                        <Select
                                            value={localFilters.month?.toString()}
                                            onValueChange={(val) => setLocalFilters({ ...localFilters, month: parseInt(val) })}
                                        >
                                            <SelectTrigger className="rounded-2xl border-slate-100 bg-slate-50 h-14 font-black tracking-tighter dark:bg-slate-800/50 dark:border-slate-800">
                                                <SelectValue placeholder="Select month" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-2xl">
                                                {months.map((month, i) => (
                                                    <SelectItem key={i} value={i.toString()} className="font-bold text-sm">{month}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Year</label>
                                        <Select
                                            value={localFilters.year?.toString()}
                                            onValueChange={(val) => setLocalFilters({ ...localFilters, year: parseInt(val) })}
                                        >
                                            <SelectTrigger className="rounded-2xl border-slate-100 bg-slate-50 h-14 font-black tracking-tighter dark:bg-slate-800/50 dark:border-slate-800">
                                                <SelectValue placeholder="Select year" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-2xl">
                                                {years.map(y => (
                                                    <SelectItem key={y} value={y.toString()} className="font-bold text-sm">{y}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* Trip Selector */}
                        <section className="space-y-4">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                <MapPin className="h-3.5 w-3.5" />
                                Business Trip
                            </h3>
                            <Select
                                value={localFilters.tripId || 'all'}
                                onValueChange={(val) => setLocalFilters({ ...localFilters, tripId: val === 'all' ? undefined : val })}
                            >
                                <SelectTrigger className="rounded-2xl border-slate-100 bg-slate-50 h-14 font-black tracking-tighter dark:bg-slate-800/50 dark:border-slate-800">
                                    <SelectValue placeholder="All Trips" />
                                </SelectTrigger>
                                <SelectContent className="rounded-2xl">
                                    <SelectItem value="all" className="font-bold text-sm">All Trips</SelectItem>
                                    {trips.map(trip => (
                                        <SelectItem key={trip.id} value={trip.id} className="font-bold text-sm">{trip.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </section>

                        {/* Status Filters */}
                        <div className="grid grid-cols-2 gap-8">
                            <section className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                    <Tag className="h-3.5 w-3.5" />
                                    Gem Status
                                </h3>
                                <div className="flex flex-col gap-2">
                                    {[
                                        { label: 'All', value: undefined },
                                        { label: 'Available', value: 'AVAILABLE' },
                                        { label: 'Sold', value: 'SOLD' },
                                    ].map((opt) => (
                                        <button
                                            key={opt.label}
                                            onClick={() => setLocalFilters({ ...localFilters, gemStatus: opt.value as any })}
                                            className={cn(
                                                "flex items-center justify-between px-4 py-3.5 rounded-2xl text-[11px] font-black tracking-tight border transition-all active:scale-95",
                                                localFilters.gemStatus === opt.value
                                                    ? "bg-emerald-50 border-emerald-600 text-emerald-700 dark:bg-emerald-900/40"
                                                    : "bg-white border-slate-100 text-slate-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
                                            )}
                                        >
                                            {opt.label}
                                            {localFilters.gemStatus === opt.value && <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 shadow-[0_0_8px_rgba(5,150,105,0.6)]" />}
                                        </button>
                                    ))}
                                </div>
                            </section>

                            <section className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                    <CreditCard className="h-3.5 w-3.5" />
                                    Payment
                                </h3>
                                <div className="flex flex-col gap-2">
                                    {[
                                        { label: 'All', value: undefined },
                                        { label: 'Paid', value: 'PAID' },
                                        { label: 'Unpaid', value: 'UNPAID' },
                                    ].map((opt) => (
                                        <button
                                            key={opt.label}
                                            onClick={() => setLocalFilters({ ...localFilters, paymentStatus: opt.value as any })}
                                            className={cn(
                                                "flex items-center justify-between px-4 py-3.5 rounded-2xl text-[11px] font-black tracking-tight border transition-all active:scale-95",
                                                localFilters.paymentStatus === opt.value
                                                    ? "bg-emerald-50 border-emerald-600 text-emerald-700 dark:bg-emerald-900/40"
                                                    : "bg-white border-slate-100 text-slate-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
                                            )}
                                        >
                                            {opt.label}
                                            {localFilters.paymentStatus === opt.value && <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 shadow-[0_0_8px_rgba(5,150,105,0.6)]" />}
                                        </button>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-12 mb-4">
                        <PrimaryButton variant="outline" onClick={handleReset}>
                            Reset
                        </PrimaryButton>
                        <PrimaryButton onClick={handleApply}>
                            Results
                        </PrimaryButton>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    )
}
