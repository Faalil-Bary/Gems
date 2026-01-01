const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'An error occurred' }))
        throw new Error(error.message || response.statusText)
    }

    return response.json()
}

export const api = {
    gems: {
        getAll: () => fetchApi('/gems'),
        getOne: (id: string | number) => fetchApi(`/gems/${id}`),
        create: (data: any) => fetchApi('/gems', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id: string | number, data: any) => fetchApi(`/gems/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        }),
        delete: (id: string | number) => fetchApi(`/gems/${id}`, {
            method: 'DELETE',
        }),
        sell: (id: string | number, saleData: any) => fetchApi(`/gems/${id}/sell`, {
            method: 'POST',
            body: JSON.stringify(saleData),
        }),
    },
    trips: {
        getAll: () => fetchApi('/trips'),
    },
    dashboard: {
        getSummary: () => fetchApi('/dashboard/summary'),
        getRecentSales: (limit = 5) => fetchApi(`/dashboard/recent-sales?limit=${limit}`),
    },
}
