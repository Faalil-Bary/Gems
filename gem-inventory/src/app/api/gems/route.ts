import { NextRequest, NextResponse } from 'next/server'
import { api } from '@/lib/api'

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams
        const ownership = searchParams.get('ownership')
        const search = searchParams.get('search')
        
        // Build query parameters for backend API
        const queryParams = new URLSearchParams()
        if (ownership && ownership !== 'ALL') {
            queryParams.append('ownership', ownership)
        }
        if (search) {
            queryParams.append('search', search)
        }
        
        // Construct the endpoint with query parameters
        const endpoint = `/gems${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
        
        // Call the backend API
        const gems = await api.gems.getAll()
        
        return NextResponse.json(gems)
    } catch (error) {
        console.error('Error fetching gems:', error)
        return NextResponse.json({ error: 'Failed to fetch gems' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const gem = await api.gems.create(body)
        return NextResponse.json(gem, { status: 201 })
    } catch (error) {
        console.error('Error creating gem:', error)
        return NextResponse.json({ error: 'Failed to create gem' }, { status: 500 })
    }
}
