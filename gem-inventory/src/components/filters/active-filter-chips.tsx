'use client'

import { useFilters } from './filter-context'
import { X, Calendar, MapPin, Tag, CreditCard } from 'lucide-react';
import { getTrips, fetchTripsAndUpdateCache } from '@/lib/mock-data'
import { useState, useEffect } from 'react'
import { Trip } from '@/types/gem'

export function ActiveFilterChips() {
    const { filters, setFilters, activeFilterCount } = useFilters()
    const [trips, setTrips] = useState<Trip[]>([])
    
    useEffect(() => {
        fetchTripsAndUpdateCache().then(fetchedTrips => {
            setTrips(fetchedTrips)
        })
    }, [])

    if (activeFilterCount === 0) return null

    const removeFilter = (key: string) => {
        const newFilters = { ...filters }
        if (key === 'dateRange') {
            newFilters.dateRange = 'MONTH'
            newFilters.month = new Date().getMonth()
            newFilters.year = new Date().getFullYear()
        } else {
            delete (newFilters as any)[key]
        }
        setFilters(newFilters)
    }

    const chips: { key: string; label: string; icon: any }[] = []

    // Date Range
    if (filters.dateRange !== 'MONTH' ||
        (filters.dateRange === 'MONTH' &&
            (filters.month !== new Date().getMonth() || filters.year !== new Date().getFullYear()))) {
        let label = 'Current Month'
        if (filters.dateRange === 'LAST_2_MONTHS') label = 'Last 2 Months'
        if (filters.dateRange === 'LAST_3_MONTHS') label = 'Last 3 Months'
        if (filters.dateRange === 'CUSTOM') {
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
            label = `${monthNames[filters.month || 0]} ${filters.year}`
        }
        chips.push({ key: 'dateRange', label, icon: Calendar })
    }

    // Trip
    if (filters.tripId) {
        const trip = trips.find(t => t.id === filters.tripId)
        if (trip) {
            chips.push({ key: 'tripId', label: trip.name, icon: MapPin })
        }
    }

    // Status
    if (filters.gemStatus) {
        chips.push({ key: 'gemStatus', label: filters.gemStatus === 'AVAILABLE' ? 'Available' : 'Sold', icon: Tag })
    }

    // Payment Status
    if (filters.paymentStatus) {
        chips.push({ key: 'paymentStatus', label: filters.paymentStatus.charAt(0) + filters.paymentStatus.slice(1).toLowerCase(), icon: CreditCard })
    }

    return (
        <div className="flex flex-wrap gap-2 px-4 py-3 bg-slate-50/30 dark:bg-slate-900/20 overflow-x-auto no-scrollbar border-b border-slate-100 dark:border-slate-800/50">
            {chips.map((chip) => (
                <button
                    key={chip.key}
                    onClick={() => removeFilter(chip.key)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-[11px] font-black text-slate-700 shadow-sm whitespace-nowrap active:scale-95 hover:border-blue-200 transition-all dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                >
                    <div className="p-1 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                        <chip.icon className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="tracking-tight">{chip.label}</span>
                    <div className="ml-1 p-1 rounded-full bg-slate-100 dark:bg-slate-700 group">
                        <X className="h-2.5 w-2.5 text-slate-400 group-hover:text-rose-500" />
                    </div>
                </button>
            ))}
        </div>
    )
}
