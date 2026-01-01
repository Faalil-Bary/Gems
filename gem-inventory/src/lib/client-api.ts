import { Gem, Trip, Sale } from '@/types/gem'

// Fetch all trips
export async function getTrips(): Promise<Trip[]> {
  try {
    const response = await fetch('/api/trips')
    if (!response.ok) {
      throw new Error('Failed to fetch trips')
    }
    return response.json()
  } catch (error) {
    console.error('Error fetching trips:', error)
    return []
  }
}

// Sell a gem
export async function sellGem(gemId: string, saleData: Omit<Sale, 'id'>): Promise<Gem | null> {
  try {
    const response = await fetch(`/api/gems/${gemId}/sell`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(saleData),
    })
    
    if (!response.ok) {
      throw new Error('Failed to sell gem')
    }
    
    return response.json()
  } catch (error) {
    console.error('Error selling gem:', error)
    return null
  }
}

// Get a single gem
export async function getGem(gemId: string): Promise<Gem | null> {
  try {
    const response = await fetch(`/api/gems/${gemId}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch gem ${gemId}`)
    }
    return response.json()
  } catch (error) {
    console.error('Error fetching gem:', error)
    return null
  }
}

// Get all gems
export async function getGems(params?: { ownership?: string, search?: string }): Promise<Gem[]> {
  try {
    let url = '/api/gems'
    
    if (params) {
      const queryParams = new URLSearchParams()
      if (params.ownership) {
        queryParams.append('ownership', params.ownership)
      }
      if (params.search) {
        queryParams.append('search', params.search)
      }
      
      if (queryParams.toString()) {
        url += `?${queryParams.toString()}`
      }
    }
    
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error('Failed to fetch gems')
    }
    return response.json()
  } catch (error) {
    console.error('Error fetching gems:', error)
    return []
  }
}
