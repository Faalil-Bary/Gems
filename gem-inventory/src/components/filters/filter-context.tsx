'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { GemStatus, PaymentStatus } from '@/types/gem'

export type DateRangeOption = 'MONTH' | 'LAST_2_MONTHS' | 'LAST_3_MONTHS' | 'CUSTOM'

export interface Filters {
    dateRange: DateRangeOption
    month?: number // 0-11
    year?: number
    tripId?: string
    gemStatus?: GemStatus
    paymentStatus?: PaymentStatus
}

interface FilterContextType {
    filters: Filters
    setFilters: (filters: Filters) => void
    resetFilters: () => void
    activeFilterCount: number
}

const defaultFilters: Filters = {
    dateRange: 'MONTH',
    month: new Date().getMonth(),
    year: new Date().getFullYear(),
}

const FilterContext = createContext<FilterContextType | undefined>(undefined)

export function FilterProvider({ children }: { children: React.ReactNode }) {
    const [filters, setFiltersState] = useState<Filters>(defaultFilters)

    // Persist filters if needed - for now just session based but could use localStorage
    useEffect(() => {
        const saved = localStorage.getItem('gem_inventory_filters')
        if (saved) {
            try {
                setFiltersState(JSON.parse(saved))
            } catch (e) {
                console.error('Failed to parse saved filters', e)
            }
        }
    }, [])

    const setFilters = (newFilters: Filters) => {
        setFiltersState(newFilters)
        localStorage.setItem('gem_inventory_filters', JSON.stringify(newFilters))
    }

    const resetFilters = () => {
        setFilters(defaultFilters)
    }

    const activeFilterCount = Object.keys(filters).reduce((count, key) => {
        const val = filters[key as keyof Filters]
        if (key === 'dateRange' && val === 'MONTH') {
            const today = new Date()
            if (filters.month === today.getMonth() && filters.year === today.getFullYear()) return count
        }
        if (val !== undefined && val !== null && val !== '') {
            // If it's the default month/year, don't count it if dateRange is MONTH
            if (key === 'month' || key === 'year') {
                if (filters.dateRange === 'MONTH') return count
            }
            return count + 1
        }
        return count
    }, 0)

    return (
        <FilterContext.Provider value={{ filters, setFilters, resetFilters, activeFilterCount }}>
            {children}
        </FilterContext.Provider>
    )
}

export function useFilters() {
    const context = useContext(FilterContext)
    if (context === undefined) {
        throw new Error('useFilters must be used within a FilterProvider')
    }
    return context
}
