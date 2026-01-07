const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('gem_inventory_token') : null

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            ...options.headers,
        },
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'An error occurred' }))
        throw new Error(error.message || response.statusText)
    }

    return response.json()
}

export async function uploadFile(endpoint: string, file: File) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('gem_inventory_token') : null
    
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        },
        body: formData,
    })
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'An error occurred' }))
        throw new Error(error.message || response.statusText)
    }
    
    return response.json()
}

export async function uploadMultipleFiles(endpoint: string, files: File[]) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('gem_inventory_token') : null
    
    const formData = new FormData()
    files.forEach(file => {
        formData.append('files', file)
    })
    
    const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        },
        body: formData,
    })
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'An error occurred' }))
        throw new Error(error.message || response.statusText)
    }
    
    return response.json()
}

export const api = {
    auth: {
        login: (data: any) => fetchApi('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    },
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
    upload: {
        gemImage: (file: File) => uploadFile('/upload/gem-image', file),
        certificateImage: (file: File) => uploadFile('/upload/certificate-image', file),
        multipleGemImages: (files: File[]) => uploadMultipleFiles('/upload/multiple-gem-images', files),
    },
}

