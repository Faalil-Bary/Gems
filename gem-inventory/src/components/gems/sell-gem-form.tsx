'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { PrimaryButton } from '@/components/ui/primary-button'
import { Switch } from '@/components/ui/switch'
import { Gem, Sale, Trip } from '@/types/gem'
import { DollarSign, Calendar, User, Phone, FileText, TrendingUp, AlertCircle, Plus, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useEffect } from 'react'
import { getTrips, fetchTripsAndUpdateCache } from '@/lib/mock-data'

const sellFormSchema = z.object({
    soldPrice: z.string().min(1, 'Sold price is required'),
    soldDate: z.string().min(1, 'Sold date is required'),
    buyerName: z.string().optional(),
    buyerContact: z.string().optional(),
    tripId: z.string().optional(),
    notes: z.string().optional(),
    paymentReceived: z.boolean().default(false),
})

type SellFormValues = z.infer<typeof sellFormSchema>

interface SellGemFormProps {
    gem: Gem
    onSubmit: (data: Omit<Sale, 'id'> & { paymentReceived?: boolean }) => void
    isSubmitting?: boolean
}

export function SellGemForm({ gem, onSubmit, isSubmitting }: SellGemFormProps) {
    const [trips, setTrips] = useState<Trip[]>([])
    const [additionalCosts, setAdditionalCosts] = useState<{ type: string, amount: number, notes?: string }[]>([])

    useEffect(() => {
        // Fetch trips from API
        fetchTripsAndUpdateCache().then(fetchedTrips => {
            setTrips(fetchedTrips)
        })
    }, [])

    const form = useForm<SellFormValues>({
        resolver: zodResolver(sellFormSchema),
        defaultValues: {
            soldPrice: '',
            soldDate: new Date().toISOString().split('T')[0],
            buyerName: '',
            buyerContact: '',
            tripId: '',
            notes: '',
            paymentReceived: true, // Default to true as per "Assume full payment" preference, user can toggle off
        },
    })

    const soldPrice = parseFloat(form.watch('soldPrice')) || 0
    const purchasePrice = gem.purchasePrice || 0
    const totalAdditionalCosts = additionalCosts.reduce((sum, c) => sum + c.amount, 0)
    const profit = soldPrice - purchasePrice - totalAdditionalCosts

    const handleAddCost = () => {
        setAdditionalCosts(prev => [...prev, { type: 'OTHER', amount: 0 }])
    }

    const removeCost = (index: number) => {
        setAdditionalCosts(prev => prev.filter((_, i) => i !== index))
    }

    const updateCost = (index: number, field: string, value: any) => {
        setAdditionalCosts(prev => prev.map((c, i) => i === index ? { ...c, [field]: value } : c))
    }

    const handleSubmit = (data: SellFormValues) => {
        onSubmit({
            soldPrice: parseFloat(data.soldPrice),
            soldDate: data.soldDate,
            buyerName: data.buyerName || '',
            tripId: data.tripId && data.tripId !== 'none' ? parseInt(data.tripId) : undefined,
            paymentReceived: data.paymentReceived,
            costs: additionalCosts.map(c => ({
                type: c.type,
                amount: parseFloat(c.amount as any) || 0,
                notes: c.notes
            })),
        } as any)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col flex-1 pb-32">
                <div className="p-6 space-y-8">
                    {/* Gem Summary Mini-Card */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-3xl p-4 flex items-center gap-4 border border-slate-100 dark:border-slate-800">
                        <div className="h-16 w-16 rounded-2xl overflow-hidden shadow-sm">
                            <img src={gem.images?.[0] || 'https://via.placeholder.com/150'} className="h-full w-full object-cover" alt="" />
                        </div>
                        <div>
                            <h4 className="font-black text-sm text-slate-900 dark:text-white">{gem.name}</h4>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                {gem.weight}ct · Cost: ${gem.purchasePrice?.toLocaleString()}
                            </p>
                        </div>
                    </div>

                    {/* Step 1: Financials */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-1 bg-secondary rounded-full" />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Sale Transaction</h3>
                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            <FormField
                                control={form.control}
                                name="soldPrice"
                                render={({ field }) => (
                                    <FormItem className="space-y-1.5">
                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Sold Price ($)</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                                                <Input type="number" step="0.01" placeholder="0.00" className="h-16 rounded-[1.5rem] border-slate-100 bg-white pl-12 pr-5 text-xl font-black shadow-sm focus:ring-secondary/20" {...field} />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="soldDate"
                                render={({ field }) => (
                                    <FormItem className="space-y-1.5">
                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Sale Date</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                                                <Input type="date" className="h-14 rounded-2xl border-slate-100 bg-white pl-12 pr-5 font-bold shadow-sm" {...field} />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    {/* Payment Status Toggle */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <FormField
                            control={form.control}
                            name="paymentReceived"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between space-y-0">
                                    <div className="space-y-1">
                                        <FormLabel className="text-sm font-black text-slate-900 dark:text-white">Payment Received</FormLabel>
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                                            {field.value ? 'Full Payment Recorded' : 'Mark as Unpaid / Pending'}
                                        </p>
                                    </div>
                                    <FormControl>
                                        <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </div>

                    {/* Auto Profit Calculator Card */}
                    <div className={cn(
                        "rounded-[2rem] p-6 border transition-all duration-500",
                        profit >= 0
                            ? "bg-emerald-50/50 border-emerald-100 dark:bg-emerald-500/5 dark:border-emerald-500/20"
                            : "bg-destructive/5 border-destructive/10"
                    )}>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground">Profit Analysis</span>
                            <div className={cn(
                                "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                                profit >= 0 ? "bg-emerald-600 text-white" : "bg-destructive text-white"
                            )}>
                                {profit >= 0 ? <TrendingUp className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                                {profit >= 0 ? 'Profitable' : 'Loss'}
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span className={cn(
                                        "text-4xl font-black tracking-tighter",
                                        profit >= 0 ? "text-primary" : "text-destructive"
                                    )}>
                                        ${(profit * (gem.myPercentage / 100)).toLocaleString()}
                                    </span>
                                    <span className="text-muted-foreground/40 font-bold text-sm">USD</span>
                                </div>
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] mt-1">My Projected Share ({gem.myPercentage}%)</p>
                            </div>

                            {gem.myPercentage < 100 && (
                                <div className="pt-4 border-t border-slate-100/50 dark:border-slate-800">
                                    <div className="flex justify-between items-center">
                                        <p className="text-[11px] font-bold text-muted-foreground uppercase">Total Transaction Profit</p>
                                        <p className="text-sm font-black text-slate-900 dark:text-white">${profit.toLocaleString()}</p>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2 pt-4 border-t border-slate-100/50 dark:border-slate-800">
                                <div className="flex justify-between text-[11px] font-bold">
                                    <span className="text-muted-foreground">Original Cost</span>
                                    <span>-${purchasePrice.toLocaleString()}</span>
                                </div>
                                {totalAdditionalCosts > 0 && (
                                    <div className="flex justify-between text-[11px] font-bold">
                                        <span className="text-muted-foreground">Add. Costs</span>
                                        <span>-${totalAdditionalCosts.toLocaleString()}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-[11px] font-black border-t border-slate-100/10 pt-2">
                                    <span className="text-slate-900">Return on Asset (ROA)</span>
                                    <span className={profit >= 0 ? "text-emerald-600" : "text-destructive"}>
                                        {purchasePrice > 0 ? ((profit / purchasePrice) * 100).toFixed(1) : 0}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step 2: Customer & Trip */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-1 bg-secondary rounded-full" />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Logistics & Buyer</h3>
                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            <FormField
                                control={form.control}
                                name="buyerName"
                                render={({ field }) => (
                                    <FormItem className="space-y-1.5">
                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Buyer Name</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                                                <Input placeholder="Full Name" className="h-14 rounded-2xl border-slate-100 bg-white pl-12 pr-5 font-bold shadow-sm" {...field} />
                                            </div>
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="tripId"
                                render={({ field }) => (
                                    <FormItem className="space-y-1.5">
                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Select Trip</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm">
                                                    <SelectValue placeholder="No Trip Linked" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="rounded-2xl">
                                                <SelectItem value="none" className="font-bold text-muted-foreground">None</SelectItem>
                                                {trips.map(trip => (
                                                    <SelectItem key={trip.id} value={trip.id.toString()} className="font-bold">{trip.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    {/* Step 3: Additional Costs (Dynamic) */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-1 bg-secondary rounded-full" />
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Transaction Costs</h3>
                            </div>
                            <button type="button" onClick={handleAddCost} className="text-[10px] font-black uppercase text-secondary flex items-center gap-1 active:scale-95 transition-transform">
                                <Plus className="h-3 w-3" /> Add Cost
                            </button>
                        </div>

                        <div className="space-y-3">
                            {additionalCosts.map((cost, idx) => (
                                <div key={idx} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
                                    <div className="flex-1 space-y-3">
                                        <div className="flex gap-2">
                                            <Select value={cost.type} onValueChange={(val) => updateCost(idx, 'type', val)}>
                                                <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-0 font-bold text-xs">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent className="rounded-xl">
                                                    <SelectItem value="CERTIFICATE" className="text-xs font-bold">Lab Report</SelectItem>
                                                    <SelectItem value="TRAVEL" className="text-xs font-bold">Travel/Logistics</SelectItem>
                                                    <SelectItem value="OTHER" className="text-xs font-bold">Other Fees</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <div className="relative flex-[0.8]">
                                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                                                <Input type="number" placeholder="0" className="h-10 rounded-xl bg-slate-50 border-0 pl-8 font-extrabold text-sm" value={cost.amount.toString() || ''} onChange={(e) => updateCost(idx, 'amount', parseFloat(e.target.value) || 0)} />
                                            </div>
                                        </div>
                                    </div>
                                    <button type="button" onClick={() => removeCost(idx)} className="p-2 text-muted-foreground/30 hover:text-destructive transition-colors">
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sticky Action Footer */}
                {/* Sticky Action Footer */}
                <div className="fixed bottom-0 left-0 right-0 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:pb-6 md:p-6 mb-[calc(4rem+env(safe-area-inset-bottom))] md:mb-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-30">
                    <div className="max-w-lg mx-auto flex justify-end">
                        <PrimaryButton
                            type="submit"
                            disabled={isSubmitting || !form.formState.isValid}
                            className="w-full md:w-auto md:min-w-[200px] h-14 md:h-12 rounded-[2rem] bg-secondary text-sm font-black uppercase tracking-widest shadow-secondary/20 shadow-xl"
                        >
                            {isSubmitting ? 'Recording Sale...' : 'Finalize Sale'}
                        </PrimaryButton>
                    </div>
                </div>
            </form>
        </Form>
    )
}
