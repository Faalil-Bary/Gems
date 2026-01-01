'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from '@/components/ui/drawer'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/ui/primary-button'
import { Gem, Trip } from '@/types/gem'
import { sellGem, getTrips, fetchTripsAndUpdateCache } from '@/lib/mock-data'
import { DollarSign, MapPin } from 'lucide-react'
import { useState, useEffect } from 'react'

const sellFormSchema = z.object({
    soldPrice: z.string().min(1, 'Sold price is required'),
    soldDate: z.string().min(1, 'Sold date is required'),
    buyerName: z.string().optional(),
    buyerContact: z.string().optional(),
    tripId: z.string().optional(),
    notes: z.string().optional(),
})

type SellFormValues = z.infer<typeof sellFormSchema>

interface SellGemModalProps {
    gem: Gem
    open: boolean
    onOpenChange: (open: boolean) => void
    onSuccess?: () => void
}

export function SellGemModal({ gem, open, onOpenChange, onSuccess }: SellGemModalProps) {
    const today = new Date().toISOString().split('T')[0]
    const [trips, setTrips] = useState<Trip[]>([])
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Fetch trips when the modal opens
    useEffect(() => {
        if (open) {
            fetchTripsAndUpdateCache().then(fetchedTrips => {
                setTrips(fetchedTrips)
            })
        }
    }, [open])

    const form = useForm<SellFormValues>({
        resolver: zodResolver(sellFormSchema),
        defaultValues: {
            soldPrice: '',
            soldDate: today,
            buyerName: '',
            buyerContact: '',
            tripId: '',
            notes: '',
        },
    })

    const onSubmit = (data: SellFormValues) => {
        setIsSubmitting(true)
        
        const saleData = {
            soldPrice: parseFloat(data.soldPrice),
            soldDate: data.soldDate,
            buyerName: data.buyerName || undefined,
            buyerContact: data.buyerContact || undefined,
            tripId: data.tripId || undefined,
            notes: data.notes || undefined,
            paymentStatus: 'UNPAID' as const,
            payments: [],
            additionalCosts: [],
        }

        sellGem(gem.id, saleData)
        setIsSubmitting(false)
        onOpenChange(false)
        form.reset()
        onSuccess?.()
    }

    const estimatedProfit = gem.purchasePrice
        ? parseFloat(form.watch('soldPrice') || '0') - gem.purchasePrice
        : null

    return (
        <Drawer open={open} onOpenChange={onOpenChange}>
            <DrawerContent className="max-h-[95vh]">
                <DrawerHeader className="text-left py-4">
                    <DrawerTitle className="flex items-center gap-2 text-xl font-black">
                        <DollarSign className="h-5 w-5 text-emerald-600" />
                        Complete Sale
                    </DrawerTitle>
                    <DrawerDescription className="text-xs uppercase font-bold tracking-tighter">
                        Recording sale for <span className="text-slate-900 dark:text-slate-100">{gem.name}</span>
                    </DrawerDescription>
                </DrawerHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="px-4 space-y-4 pb-8 overflow-y-auto">
                        <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="soldPrice"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Sale Price *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    step="0.01"
                                                    placeholder="0.00"
                                                    className="h-12 text-lg font-black border-slate-200 dark:border-slate-700"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="soldDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Sale Date *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="date"
                                                    className="h-12 font-bold border-slate-200 dark:border-slate-700"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {estimatedProfit !== null && form.watch('soldPrice') && (
                                <div className={`p-4 rounded-xl border flex items-center justify-between ${estimatedProfit >= 0 ? 'bg-emerald-50/50 border-emerald-100 text-emerald-700 dark:bg-emerald-900/10 dark:border-emerald-800' : 'bg-red-50/50 border-red-100 text-red-700 dark:bg-red-900/10 dark:border-red-800'}`}>
                                    <span className="text-[10px] font-black uppercase tracking-widest">Est. Profit</span>
                                    <strong className="text-sm font-black tracking-tight">{estimatedProfit >= 0 ? '+' : ''}{estimatedProfit.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</strong>
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">
                            <FormField
                                control={form.control}
                                name="tripId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Assign Trip</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="h-12 font-bold border-slate-200 dark:border-slate-700">
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className="h-4 w-4 text-blue-500" />
                                                        <SelectValue placeholder="Select trip (optional)" />
                                                    </div>
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="none">None</SelectItem>
                                                {trips.map(trip => (
                                                    <SelectItem key={trip.id} value={trip.id}>{trip.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-1 gap-4">
                                <FormField
                                    control={form.control}
                                    name="buyerName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Buyer Details</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Buyer Name"
                                                    className="h-12 font-bold border-slate-200 dark:border-slate-700"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="notes"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Notes</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Shipping notes, discounts, etc..."
                                                className="min-h-[80px] font-medium border-slate-200 dark:border-slate-700 rounded-xl"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="pt-4 flex flex-col gap-3">
                            <PrimaryButton type="submit" className="h-14 text-base font-black shadow-lg shadow-emerald-500/20">
                                Confirm & Record Sale
                            </PrimaryButton>
                            <DrawerClose asChild>
                                <Button variant="ghost" className="h-12 font-bold text-muted-foreground">Cancel</Button>
                            </DrawerClose>
                        </div>
                    </form>
                </Form>
            </DrawerContent>
        </Drawer>
    )
}
