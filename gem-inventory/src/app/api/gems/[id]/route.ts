import { NextRequest, NextResponse } from 'next/server'
import { api } from '@/lib/api'

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const { id } = await params
    try {
        const gem = await api.gems.getOne(id)
        return NextResponse.json(gem)
    } catch (error) {
        console.error(`Error fetching gem ${id}:`, error)
        return NextResponse.json(
            { error: `Failed to fetch gem ${id}` }
        )
    }
}

export async function PATCH(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const { id } = await params
    try {
        const body = await request.json()
        
        // If this is a sell operation
        if (body.operation === 'sell') {
            const saleData = body.saleData
            const updatedGem = await api.gems.sell(id, saleData)
            return NextResponse.json(updatedGem)
        }
        
        // For other update operations
        const updatedGem = await api.gems.update(id, body)
        return NextResponse.json(updatedGem)
    } catch (error) {
        console.error(`Error updating gem ${id}:`, error)
        return NextResponse.json(
            { error: `Failed to update gem ${id}` }
        )
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const { id } = await params
    try {
        await api.gems.delete(id)
        return NextResponse.json({ success: true })
    } catch (error) {
        console.error(`Error deleting gem ${id}:`, error)
        return NextResponse.json(
            { error: `Failed to delete gem ${id}` }
        )
    }
}
