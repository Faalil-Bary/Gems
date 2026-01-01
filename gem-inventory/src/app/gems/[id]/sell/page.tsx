'use client'

import { useRouter } from 'next/navigation'
import { use, useEffect, useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { SellGemForm } from '@/components/gems/sell-gem-form'
import { Gem, Sale } from '@/types/gem'

interface SellGemPageProps {
    params: Promise<{ id: string }>
}

export default function SellGemPage({ params }: SellGemPageProps) {
    const { id } = use(params)
    const router = useRouter()
    const [gem, setGem] = useState<Gem | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        const fetchGem = async () => {
            try {
                const response = await fetch(`/api/gems/${id}`)
                if (!response.ok) {
                    throw new Error('Failed to fetch gem')
                }
                const data = await response.json()
                setGem(data)
            } catch (error) {
                console.error('Error fetching gem:', error)
                router.push('/gems')
            }
        }
        
        fetchGem()
    }, [id, router])

    const handleSubmit = async (saleData: Sale) => {
        try {
            setIsSubmitting(true)
            const response = await fetch(`/api/gems/${id}/sell`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(saleData),
            })
            
            if (!response.ok) {
                throw new Error('Failed to record sale')
            }
            
            router.push(`/gems/${id}`)
        } catch (error) {
            console.error('Error recording sale:', error)
            setIsSubmitting(false)
            // You could add error handling UI here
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
                <SellGemForm
                    gem={gem}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                />
            </div>
        </div>
    )
}
