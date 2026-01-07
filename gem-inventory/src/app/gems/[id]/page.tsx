'use client'

import { use, useState, useMemo, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/ui/status-badge'
import { OwnershipBadge } from '@/components/ui/ownership-badge'
import { ProfitBadge } from '@/components/ui/profit-badge'
import { SaleInfoCard } from '@/components/gems/sale-info-card'
import { SellGemModal } from '@/components/gems/sell-gem-modal'
import { PaymentModal } from '@/components/gems/payment-modal'
import { api } from '@/lib/api'
import { calculateProfit, calculateTotalPaid, calculatePendingAmount } from '@/types/gem'
import {
    Pencil,
    DollarSign,
    Gem,
    Palette,
    Scale,
    Calendar,
    FileText,
    User,
    MapPin,
    CreditCard,
    ArrowRight,
    Trash2
} from 'lucide-react'
import Link from 'next/link'

interface GemDetailsPageProps {
    params: Promise<{ id: string }>
}

export default function GemDetailsPage({ params }: GemDetailsPageProps) {
    const { id } = use(params)
    const router = useRouter()
    const [paymentModalOpen, setPaymentModalOpen] = useState(false)
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
    const [gem, setGem] = useState<any>(null)
    const [trips, setTrips] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true)
                const [gemData, tripsData] = await Promise.all([
                    api.gems.getOne(id),
                    api.trips.getAll()
                ])
                setGem(gemData)
                setTrips(tripsData)
            } catch (error) {
                console.error('Failed to load gem details:', error)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [id])

    const profit = useMemo(() => gem ? calculateProfit(gem as any) : null, [gem])
    const totalPaid = useMemo(() => gem ? calculateTotalPaid(gem as any) : 0, [gem])
    const pendingAmount = useMemo(() => gem ? calculatePendingAmount(gem as any) : 0, [gem])
    const trip = useMemo(() => gem?.sale?.tripId ? trips.find(t => t.id === gem.sale!.tripId) : null, [gem, trips])

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        })
    }

    const refreshData = async () => {
        const updatedGem = await api.gems.getOne(id)
        if (updatedGem) setGem({ ...updatedGem })
        router.refresh()
    }

    const handleDelete = async () => {
        try {
            await api.gems.delete(id)
            router.push('/gems')
            router.refresh()
        } catch (error) {
            console.error('Failed to delete gem:', error)
            alert('Failed to delete gem. Please try again.')
        }
    }

    if (loading) return (
        <div className="flex flex-col min-h-screen bg-slate-50/50 items-center justify-center">
            <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="mt-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Loading Brilliance...</p>
        </div>
    )

    if (!gem) notFound()

    return (
        <div className="flex flex-col min-h-full pb-48 bg-slate-50/50 dark:bg-slate-950/50">
            <PageHeader title={gem.name} showBack />

            {/* Image Gallery / Hero Section - Constrained Height */}
            <div className="relative w-full max-h-80 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 overflow-hidden group">
                <div className="flex overflow-x-auto h-full max-h-80 no-scrollbar snap-x snap-mandatory">
                    {gem.images && gem.images.length > 0 ? (
                        gem.images.map((img: string, i: number) => (
                            <div key={i} className="flex-shrink-0 w-full h-full snap-center">
                                <img src={img} alt={`${gem.name} ${i + 1}`} className="w-full h-full max-h-80 object-contain bg-slate-50 dark:bg-slate-900" />
                            </div>
                        ))
                    ) : (
                        <div className="flex-shrink-0 w-full h-48 snap-center flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/5">
                            <Gem className="h-16 w-16 text-primary/10 stroke-[0.5] mb-3" />
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">No Images Available</p>
                        </div>
                    )}
                </div>

                {/* Image Overlay Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <StatusBadge status={gem.status} className="shadow-2xl" />
                </div>

                {gem.images && gem.images.length > 1 && (
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 p-1.5 rounded-full bg-black/10 backdrop-blur-md">
                        {gem.images.map((_: any, i: number) => (
                            <div key={i} className="h-1.5 w-1.5 rounded-full bg-white shadow-sm" />
                        ))}
                    </div>
                )}
            </div>

            <div className="p-6 space-y-8 max-w-lg mx-auto w-full">
                {/* Header Info */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">
                            {gem.type || 'Varietal'}
                        </p>
                        <p className="text-2xl font-black tracking-tight">
                            {gem.weight}ct
                        </p>
                    </div>
                    <h1 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">
                        {gem.name}
                    </h1>
                    <p className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">
                        {gem.code || `#G-${String(gem.id).slice(0, 6)}`} · {gem.location || 'In Hand'}
                    </p>
                </div>

                {/* Financial Overview (if sold) */}
                {gem.status === 'SOLD' && gem.sale && (
                    <div className="space-y-4">
                        <SaleInfoCard gem={gem} />

                        {/* Payment Progress Bar */}
                        <div className="p-6 rounded-[2.5rem] bg-white border border-slate-50 shadow-[0_10px_40px_rgba(0,0,0,0.03)] dark:bg-slate-900 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Payment Status</h3>
                                <div className={cn(
                                    "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                                    gem.sale.paymentStatus === 'PAID' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                )}>
                                    {gem.sale.paymentStatus}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1">
                                    <div
                                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000"
                                        style={{ width: `${Math.min(100, (totalPaid / gem.sale.soldPrice) * 100)}%` }}
                                    />
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">Received</span>
                                        <span className="text-2xl font-black tracking-tight">${totalPaid.toLocaleString()}</span>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">Balance</span>
                                        <span className="text-xl font-black tracking-tight text-amber-600">${pendingAmount.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 rounded-[2rem] bg-white border border-slate-50 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-2">
                        <div className="flex items-center gap-2">
                            <Scale className="h-3.5 w-3.5 text-primary" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Specification</span>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-black tracking-tight">{gem.weight} Carats</p>
                            <p className="text-[10px] font-bold text-muted-foreground/60">{gem.color || 'Natural Color'}</p>
                        </div>
                    </div>

                    <div className="p-5 rounded-[2rem] bg-white border border-slate-50 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-2">
                        <div className="flex items-center gap-2">
                            <User className="h-3.5 w-3.5 text-primary" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Ownership</span>
                        </div>
                        <div className="space-y-1">
                            <OwnershipBadge acquisitionType={gem.acquisitionType} partnershipType={gem.partnershipType} />
                            {gem.acquisitionType === 'CONSIGNMENT' && gem.ownerName && (
                                <p className="text-[10px] font-bold text-muted-foreground/60">{gem.ownerName}</p>
                            )}
                            {gem.partnershipType === 'PARTNERED' && (
                                <p className="text-[10px] font-bold text-muted-foreground/60">{gem.myPercentage}% Share</p>
                            )}
                            <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800">
                                <p className="text-[10px] font-black text-muted-foreground uppercase">Cost Basis</p>
                                <p className="text-sm font-black text-slate-900 dark:text-white">${gem.purchasePrice?.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Certificate Section */}
                {gem.certificateImage && (
                    <Card className="rounded-[2rem] overflow-hidden border-0 shadow-xl">
                        <div className="bg-primary p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-white/60" />
                                <span className="text-xs font-black uppercase tracking-widest text-white">Certificate Analysis</span>
                            </div>
                            {gem.certificateCost && (
                                <span className="text-xs font-black text-white/50">${gem.certificateCost}</span>
                            )}
                        </div>
                        <div className="relative aspect-[4/3] bg-slate-900">
                            <img src={gem.certificateImage} alt="Certificate" className="w-full h-full object-contain opacity-80" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/40">
                                <Button variant="secondary" size="sm" className="rounded-full font-black text-[10px] uppercase">View Document</Button>
                            </div>
                        </div>
                    </Card>
                )}

                {/* Attributes */}
                <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-3 border-b border-slate-50 dark:border-slate-800">
                        <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                            <Palette className="h-4 w-4 text-slate-400" />
                            Attributes
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase">Weight</p>
                                <p className="text-sm font-black">{gem.weight || '-'} ct</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase">Color</p>
                                <p className="text-sm font-black">{gem.color || '-'}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase">Treatment</p>
                                <p className="text-sm font-black">{gem.treatment || 'NATURAL'}</p>
                            </div>
                        </div>
                        {gem.description && (
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase">Internal Description</p>
                                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-medium">{gem.description}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Costs & Profit (only if sold) */}
                {gem.status === 'SOLD' && gem.sale?.additionalCosts?.length ? (
                    <Card className="border-0 shadow-sm">
                        <CardHeader className="pb-3 border-b border-slate-50 dark:border-slate-800">
                            <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                                <FileText className="h-4 w-4 text-slate-400" />
                                Additional Costs
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-3">
                            {gem.sale.additionalCosts.map((cost: any, i: number) => (
                                <div key={i} className="flex justify-between items-center text-xs">
                                    <span className="text-muted-foreground font-bold">{cost.type}</span>
                                    <span className="font-black">-${cost.amount.toLocaleString()}</span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                ) : null}
            </div>

            {/* Sticky Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 mb-[calc(4rem+env(safe-area-inset-bottom))] md:mb-0 bg-white/80 backdrop-blur-xl border-t dark:bg-slate-950/80 z-20">
                <div className="max-w-md mx-auto space-y-3">
                    {gem.status === 'SOLD' && pendingAmount > 0 && (
                        <Button
                            className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-base font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20"
                            onClick={() => setPaymentModalOpen(true)}
                        >
                            <CreditCard className="h-5 w-5 mr-3 stroke-[2.5]" />
                            Record Payment
                        </Button>
                    )}

                    <div className="flex gap-3">
                        <Button
                            variant="destructive"
                            className="h-12 px-4 uppercase font-bold text-xs"
                            onClick={() => setDeleteConfirmOpen(true)}
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                        </Button>

                        <Button variant="secondary" className="flex-1 h-12 uppercase font-bold text-xs" asChild>
                            <Link href={`/gems/${gem.id}/edit`}>
                                <Pencil className="h-4 w-4 mr-2" />
                                Edit Info
                            </Link>
                        </Button>

                        {gem.status === 'AVAILABLE' ? (
                            <Button
                                className="flex-1 h-12 bg-slate-900 dark:bg-slate-50 uppercase font-black text-xs"
                                asChild
                            >
                                <Link href={`/gems/${gem.id}/sell`}>
                                    <DollarSign className="h-4 w-4 mr-2" />
                                    Sell Gem
                                </Link>
                            </Button>
                        ) : null}
                    </div>
                </div>
            </div>

            <PaymentModal gem={gem} open={paymentModalOpen} onOpenChange={setPaymentModalOpen} onSuccess={refreshData} />

            {/* Delete Confirmation Dialog */}
            {deleteConfirmOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl">
                        <h3 className="text-xl font-black mb-2">Delete Gem?</h3>
                        <p className="text-sm text-muted-foreground mb-6">
                            Are you sure you want to delete <span className="font-bold text-slate-900 dark:text-white">{gem.name}</span>? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                className="flex-1"
                                onClick={() => setDeleteConfirmOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="destructive"
                                className="flex-1"
                                onClick={() => {
                                    setDeleteConfirmOpen(false)
                                    handleDelete()
                                }}
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
