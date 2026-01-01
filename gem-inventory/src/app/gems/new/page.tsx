'use client'

import { useRouter } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { GemForm } from '@/components/gems/gem-form'
import { api } from '@/lib/api'
import { Ownership } from '@/types/gem'
import { useState } from 'react'

export default function AddGemPage() {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (data: any) => {
        try {
            setIsSubmitting(true)
            await api.gems.create(data)
            router.push('/gems')
        } catch (error) {
            console.error('Failed to add gem:', error)
            // Ideally show a toast here
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="flex flex-col min-h-full">
            <PageHeader title="Add New Gem" showBack />
            <GemForm
                onSubmit={handleSubmit}
                submitLabel="Add Gem"
                isSubmitting={isSubmitting}
            />
        </div>
    )
}
