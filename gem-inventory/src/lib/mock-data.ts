// This file re-exports functions from client-api.ts to maintain compatibility with existing components
// while transitioning from mock data to API calls

import { getTrips as fetchTrips, sellGem as apiSellGem } from './client-api'
import { Trip } from '@/types/gem'

// Cache for trips to avoid unnecessary API calls
let tripsCache: Trip[] = []

// Synchronous wrapper for getTrips
export function getTrips(): Trip[] {
  // If we don't have trips in cache, return empty array
  // The component should handle fetching trips asynchronously
  return tripsCache
}

// Asynchronous function to fetch trips and update cache
export async function fetchTripsAndUpdateCache(): Promise<Trip[]> {
  try {
    const trips = await fetchTrips()
    tripsCache = trips
    return trips
  } catch (error) {
    console.error('Error fetching trips:', error)
    return []
  }
}

// Wrapper for sellGem
export function sellGem(gemId: string, saleData: any): void {
  // Call the API function but don't wait for the result
  apiSellGem(gemId, saleData)
    .then(result => {
      if (!result) {
        console.error('Failed to sell gem')
      }
    })
    .catch(error => {
      console.error('Error selling gem:', error)
    })
}
