'use client'

import { useMemo, useState, useEffect } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Gem, calculateTotalPaid, calculatePendingAmount } from '@/types/gem'
import { PaymentModal } from '@/components/gems/payment-modal'
import {
    Clock,
    DollarSign,
    ArrowRight,
    AlertCircle,
    CheckCircle2,
    Smartphone,
    CreditCard
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default function PaymentsPage() {
    const [paymentModalOpen, setPaymentModalOpen] = useState(false)
    const [selectedGem, setSelectedGem] = useState<Gem | null>(null)
    const [refreshTrigger, setRefreshTrigger] = useState(0)
    const [gems, setGems] = useState<Gem[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchGems = async () => {
            try {
                setLoading(true)
                const response = await fetch('/api/gems')
                if (!response.ok) {
                    throw new Error('Failed to fetch gems')
                }
                const data = await response.json()
                setGems(data.filter(g => g.status === 'SOLD' || g.status === 'PAID'))
                setError(null)
            } catch (err) {
                console.error('Error fetching gems:', err)
                setError('Failed to load gems. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchGems()
    }, [refreshTrigger])

    const unpaidGems = useMemo(() => {
        return gems.filter(g => g.sale?.paymentStatus !== 'PAID').sort((a, b) => {
            return new Date(a.sale!.soldDate).getTime() - new Date(b.sale!.soldDate).getTime()
        })
    }, [gems])

    const paidGems = useMemo(() => {
        return gems.filter(g => g.sale?.paymentStatus === 'PAID').slice(0, 5)
    }, [gems])

    const handleRecordPayment = (gem: Gem) => {
        setSelectedGem(gem)
        setPaymentModalOpen(true)
    }

    const handleSuccess = () => {
        setRefreshTrigger(prev => prev + 1)
    }

    return (
        <div className="flex flex-col min-h-full pb-32 bg-slate-50 dark:bg-slate-950">
            <PageHeader title="Payments Tracking" />

            <div className="p-6 space-y-10 max-w-lg mx-auto w-full">
                {/* Pending Payments Section */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-1 bg-amber-500 rounded-full" />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Outstanding / {unpaidGems.length}</h3>
                        </div>
                    </div>

                    {unpaidGems.length > 0 ? (
                        <div className="space-y-4">
                            {unpaidGems.map((gem) => {
                                const pending = calculatePendingAmount(gem)
                                const total = gem.sale?.soldPrice || 0
                                const progress = (calculateTotalPaid(gem) / total) * 100

                                return (
                                    <div key={gem.id} className="bg-white dark:bg-slate-900 rounded-[2rem] p-5 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex gap-4">
                                                <div className="h-14 w-14 rounded-2xl overflow-hidden shadow-sm">
                                                    <img src={gem.images?.[0] || 'https://via.placeholder.com/150'} className="h-full w-full object-cover" alt="" />
                                                </div>
                                                <div className="min-w-0">
                                                    <h4 className="font-black text-sm text-slate-900 dark:text-white truncate">{gem.name}</h4>
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                                                        Buyer: {gem.sale?.buyerName || 'Unknown'}
                                                    </p>
                                                    <div className="flex items-center gap-1.5 mt-2">
                                                        <Clock className="h-3 w-3 text-amber-500" />
                                                        <span className="text-[10px] font-black text-amber-600 uppercase">Since {new Date(gem.sale!.soldDate).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs font-bold text-muted-foreground/40 uppercase tracking-tighter">Pending</p>
                                                <p className="text-lg font-black text-slate-900 dark:text-slate-100 tracking-tighter">
                                                    ${pending.toLocaleString()}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-amber-500 rounded-full transition-all duration-1000"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>
                                            <div className="flex justify-between text-[9px] font-black text-muted-foreground uppercase opacity-60">
                                                <span>{progress.toFixed(0)}% Collected</span>
                                                <span>Total: ${total.toLocaleString()}</span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleRecordPayment(gem)}
                                            className="w-full h-12 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 active:scale-95 transition-transform"
                                        >
                                            <CreditCard className="h-3.5 w-3.5" />
                                            Record Payment
                                        </button>
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="py-20 flex flex-col items-center justify-center bg-white rounded-[2.5rem] border border-dashed border-slate-200">
                            <CheckCircle2 className="h-10 w-10 text-emerald-500/20 mb-4" />
                            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/40">All Clear</p>
                        </div>
                    )}
                </div>

                {/* Recently Cleared */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-1 bg-emerald-500 rounded-full" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Recently Fully Paid</h3>
                    </div>

                    <div className="space-y-3">
                        {paidGems.map(gem => (
                            <Link key={gem.id} href={`/gems/${gem.id}`} className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-xl overflow-hidden grayscale">
                                        <img src={gem.images?.[0]} className="h-full w-full object-cover" alt="" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-800 dark:text-slate-200">{gem.name}</p>
                                        <p className="text-[9px] font-bold text-muted-foreground uppercase mt-0.5">Clearenced on {new Date(gem.sale!.soldDate).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-black text-emerald-600">${gem.sale?.soldPrice.toLocaleString()}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {selectedGem && (
                <PaymentModal
                    gem={selectedGem}
                    open={paymentModalOpen}
                    onOpenChange={setPaymentModalOpen}
                    onSuccess={handleSuccess}
                />
            )}
        </div>
    )
}
