'use client'

import { useMemo, useState, useEffect } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Trip, Gem } from '@/types/gem'
import {
    Calendar,
    MapPin,
    Plus,
    ArrowRight,
    ChevronRight,
    TrendingUp,
    Package,
    Compass
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default function TripsPage() {
    const [trips, setTrips] = useState<Trip[]>([])
    const [gems, setGems] = useState<Gem[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                
                // Fetch trips
                const tripsResponse = await fetch('/api/trips')
                if (!tripsResponse.ok) {
                    throw new Error('Failed to fetch trips')
                }
                const tripsData = await tripsResponse.json()
                setTrips(tripsData)
                
                // Fetch gems
                const gemsResponse = await fetch('/api/gems')
                if (!gemsResponse.ok) {
                    throw new Error('Failed to fetch gems')
                }
                const gemsData = await gemsResponse.json()
                setGems(gemsData)
                
                setError(null)
            } catch (err) {
                console.error('Error fetching data:', err)
                setError('Failed to load data. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const getTripStats = (tripId: string) => {
        const tripGems = gems.filter(g => g.sale?.tripId === tripId)
        const revenue = tripGems.reduce((sum, g) => sum + (g.sale?.soldPrice || 0), 0)
        return {
            count: tripGems.length,
            revenue
        }
    }

    return (
        <div className="flex flex-col min-h-full pb-32 bg-slate-50 dark:bg-slate-950">
            <PageHeader title="Business Trips" />

            <div className="p-6 space-y-8 max-w-lg mx-auto w-full">
                {/* Active/Recent Trips */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-1 bg-primary rounded-full" />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Recent Expeditions</h3>
                        </div>
                        <button className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 active:scale-95 transition-transform">
                            <Plus className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {trips.map(trip => {
                            const stats = getTripStats(trip.id)
                            return (
                                <Link key={trip.id} href={`/gems?tripId=${trip.id}`} className="block group">
                                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 border border-slate-100 dark:border-slate-800 shadow-sm transition-all group-active:scale-[0.98] group-hover:border-primary/20">
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-primary">
                                                    <Compass className="h-3 w-3" />
                                                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Expedition</span>
                                                </div>
                                                <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{trip.name}</h4>
                                                <div className="flex items-center gap-2 text-muted-foreground/60">
                                                    <Calendar className="h-3 w-3" />
                                                    <span className="text-[10px] font-bold">
                                                        {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : 'TBD'} -
                                                        {trip.endDate ? new Date(trip.endDate).toLocaleDateString() : 'TBD'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="h-12 w-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                                                <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-primary transition-colors" />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
                                                <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">Gems Sold</p>
                                                <div className="flex items-center gap-2">
                                                    <Package className="h-3 w-3 text-slate-400" />
                                                    <span className="text-sm font-black text-slate-900 dark:text-white">{stats.count} Items</span>
                                                </div>
                                            </div>
                                            <div className="p-4 rounded-3xl bg-secondary/5 space-y-1 border border-secondary/10">
                                                <p className="text-[8px] font-black text-secondary uppercase tracking-widest">Revenue</p>
                                                <div className="flex items-center gap-2">
                                                    <TrendingUp className="h-3 w-3 text-secondary" />
                                                    <span className="text-sm font-black text-secondary">${stats.revenue.toLocaleString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* Empty State / Footer */}
                <div className="py-10 text-center space-y-4">
                    <div className="h-16 w-16 rounded-[2rem] bg-slate-100 dark:bg-slate-900 mx-auto flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-slate-300" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Planning a new trip?</p>
                        <p className="text-xs font-bold text-muted-foreground/60 max-w-[200px] mx-auto">Track your inventory acquisitions and sales relative to your business travels.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
