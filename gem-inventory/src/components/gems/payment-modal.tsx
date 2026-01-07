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
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/ui/primary-button'
import { Gem, calculatePendingAmount } from '@/types/gem'
import { CreditCard, DollarSign, Calendar, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'

const paymentFormSchema = z.object({
    amount: z.string().min(1, 'Amount is required'),
    paymentDate: z.string().min(1, 'Date is required'),
})

type PaymentFormValues = z.infer<typeof paymentFormSchema>

interface PaymentModalProps {
    gem: Gem
    open: boolean
    onOpenChange: (open: boolean) => void
    onSuccess?: () => void
}

export function PaymentModal({ gem, open, onOpenChange, onSuccess }: PaymentModalProps) {
    const today = new Date().toISOString().split('T')[0]
    const pendingAmount = calculatePendingAmount(gem)

    const form = useForm<PaymentFormValues>({
        resolver: zodResolver(paymentFormSchema),
        defaultValues: {
            amount: pendingAmount.toString(),
            paymentDate: today,
        },
    })

    const onSubmit = async (data: PaymentFormValues) => {
        try {
            // Use the centralized API client with correct backend endpoint
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/payments/${gem.sale?.id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${typeof window !== 'undefined' ? localStorage.getItem('gem_inventory_token') : ''}`,
                },
                body: JSON.stringify({
                    amount: parseFloat(data.amount),
                    paymentDate: data.paymentDate,
                }),
            })

            if (!response.ok) {
                throw new Error('Failed to record payment')
            }

            onOpenChange(false)
            form.reset()
            onSuccess?.()
        } catch (error) {
            console.error('Error recording payment:', error)
            // You could add error handling UI here
        }
    }

    return (
        <Drawer open={open} onOpenChange={onOpenChange}>
            <DrawerContent className="max-h-[90vh] bg-white dark:bg-slate-950 rounded-t-[3rem]">
                <div className="mx-auto w-12 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mt-4" />
                <DrawerHeader className="text-left px-6 pt-8 pb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                            <CreditCard className="h-5 w-5 stroke-[2.5]" />
                        </div>
                        <DrawerTitle className="text-2xl font-black tracking-tight">Financial Record</DrawerTitle>
                    </div>
                    <DrawerDescription className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                        Recording payment for <span className="text-slate-900 dark:text-slate-100">{gem.name}</span>
                    </DrawerDescription>
                </DrawerHeader>

                <div className="px-6 pb-6 mt-2">
                    <div className="p-6 rounded-[2rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-between mb-8">
                        <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Outstanding Balance</p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">
                                ${pendingAmount.toLocaleString()}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center">
                            <Wallet className="h-6 w-6 text-emerald-500/40" />
                        </div>
                    </div>

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                    <FormItem className="space-y-1.5">
                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Payment Amount ($)</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                                                <Input
                                                    type="number"
                                                    step="0.01"
                                                    className="h-14 rounded-2xl border-slate-100 bg-white dark:bg-slate-900 pl-12 pr-5 text-lg font-black shadow-sm"
                                                    {...field}
                                                />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="paymentDate"
                                render={({ field }) => (
                                    <FormItem className="space-y-1.5">
                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Effective Date</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                                                <Input
                                                    type="date"
                                                    className="h-13 rounded-2xl border-slate-100 bg-white dark:bg-slate-900 pl-12 pr-5 font-bold shadow-sm"
                                                    {...field}
                                                />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="pt-6 flex flex-col gap-3">
                                <PrimaryButton type="submit" className="h-14 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-black uppercase tracking-widest shadow-xl">
                                    Finalize Transaction
                                </PrimaryButton>
                                <DrawerClose asChild>
                                    <Button variant="ghost" className="h-12 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Dismiss</Button>
                                </DrawerClose>
                            </div>
                        </form>
                    </Form>
                </div>
            </DrawerContent>
        </Drawer>
    )
}
