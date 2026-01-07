'use client'

import { useRouter } from 'next/navigation'
import { use, useEffect, useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { SellGemForm } from '@/components/gems/sell-gem-form'
import { Gem, Sale } from '@/types/gem'
import { api } from '@/lib/api'

interface SellGemPageProps {
    params: Promise<{ id: string }>
}

export default function SellGemPage({ params }: SellGemPageProps) {
    const { id } = use(params)
    const router = useRouter()
    const [gem, setGem] = useState<Gem | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchGem = async () => {
            try {
                const data = await api.gems.getOne(id)
                setGem(data)
            } catch (error) {
                console.error('Error fetching gem:', error)
                router.push('/gems')
            }
        }

        fetchGem()
    }, [id, router])

    const handleSubmit = async (saleData: Omit<Sale, 'id'>) => {
        try {
            setError(null)
            setIsSubmitting(true)
            await api.gems.sell(id, saleData)
            // Redirect to gems list after successful sale
            router.push('/gems')
            router.refresh()
        } catch (error) {
            console.error('Error recording sale:', error)
            setError('Failed to record sale. Please try again.')
            setIsSubmitting(false)
        }
    }

    if (!gem) {
        return (
            <div className="flex flex-col min-h-full">
                <PageHeader title="Loading..." showBack />
                <div className="flex-1 flex items-center justify-center">
                    <div className="animate-pulse text-muted-foreground">
                        Preparing transaction...
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-full bg-white dark:bg-slate-950">
            <PageHeader title="Mark as Sold" showBack />
            <div className="flex-1 max-w-lg mx-auto w-full">
                {error && (
                    <div className="mb-6 mx-6 p-4 bg-destructive/10 text-destructive rounded-2xl flex items-center gap-3 border border-destructive/20">
                        <div className="h-5 w-5 rounded-full border-2 border-destructive/40 flex items-center justify-center font-bold text-xs">!</div>
                        <p className="text-xs font-bold">{error}</p>
                    </div>
                )}
                <SellGemForm
                    gem={gem}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                />
            </div>
        </div>
    )
}
