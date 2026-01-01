import { NextRequest, NextResponse } from 'next/server'
import { api } from '@/lib/api'

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const body = await request.json()
        
        // Validate the request body
        if (!body.amount || !body.paymentDate) {
            return NextResponse.json(
                { error: 'Amount and payment date are required' },
                { status: 400 }
            )
        }
        
        // Call the backend API to record the payment
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/gems/${id}/payments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: body.amount,
                paymentDate: body.paymentDate,
            }),
        })
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'An error occurred' }))
            throw new Error(errorData.message || response.statusText)
        }
        
        const updatedGem = await response.json()
        
        return NextResponse.json(updatedGem)
    } catch (error) {
        console.error('Error recording payment:', error)
        return NextResponse.json(
            { error: 'Failed to record payment' },
            { status: 500 }
        )
    }
}
