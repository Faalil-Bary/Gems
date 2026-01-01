'use client'

import { useRouter } from 'next/navigation'
import { use, useEffect, useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { GemForm } from '@/components/gems/gem-form'
import { Gem, Ownership } from '@/types/gem'

interface EditGemPageProps {
    params: Promise<{ id: string }>
}

export default function EditGemPage({ params }: EditGemPageProps) {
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

    const handleSubmit = async (data: any) => {
        try {
            setIsSubmitting(true)
            const response = await fetch(`/api/gems/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })
            
            if (!response.ok) {
                throw new Error('Failed to update gem')
            }
            
            router.push(`/gems/${id}`)
        } catch (error) {
            console.error('Error updating gem:', error)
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
                        Loading gem data...
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-full">
            <PageHeader title={`Edit ${gem.name}`} showBack />
            <GemForm
                initialData={gem}
                onSubmit={handleSubmit}
                submitLabel="Save Changes"
                isSubmitting={isSubmitting}
            />
        </div>
    )
}
