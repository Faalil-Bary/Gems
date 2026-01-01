import { NextRequest, NextResponse } from 'next/server'
import { api } from '@/lib/api'

export async function POST(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const { id } = await params
    try {
        const saleData = await request.json()
        const updatedGem = await api.gems.sell(id, saleData)
        return NextResponse.json(updatedGem)
    } catch (error) {
        console.error(`Error selling gem ${id}:`, error)
        return NextResponse.json(
            { error: `Failed to sell gem ${id}` }
        )
    }
}
