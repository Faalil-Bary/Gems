export type Ownership = 'SELF' | 'PARTNER' | 'CONSIGNMENT'
export type GemStatus = 'AVAILABLE' | 'CONSIGNMENT' | 'SOLD' | 'PAID'
export type PaymentStatus = 'PAID' | 'PARTIAL' | 'UNPAID'
export type CostType = 'CERTIFICATE' | 'TRAVEL' | 'OTHER'

export interface Payment {
    id: string
    amount: number
    paymentDate: string
}

export interface AdditionalCost {
    type: CostType
    amount: number
    notes?: string
}

export interface Trip {
    id: string
    name: string
    startDate?: string
    endDate?: string
}

export interface Sale {
    soldPrice: number
    soldDate: string
    buyerName?: string
    buyerContact?: string
    paymentStatus: PaymentStatus
    payments?: Payment[]
    additionalCosts?: AdditionalCost[]
    tripId?: string
    notes?: string
}

export interface Gem {
    id: string
    name: string
    code?: string
    type?: string
    weight?: number
    color?: string
    ownership: Ownership
    status: GemStatus
    purchasePrice?: number
    purchaseDate?: string
    description?: string
    images?: string[]
    certificateImage?: string
    certificateCost?: number
    sale?: Sale
    location?: string
    createdAt: string
}

export interface GemFormData {
    name: string
    type?: string
    weight?: number
    color?: string
    description?: string
    ownership: Ownership
    purchasePrice?: number
    purchaseDate?: string
}

export interface SaleFormData {
    soldPrice: number
    soldDate: string
    buyerName?: string
    buyerContact?: string
    tripId?: string
    notes?: string
}

// Helper to calculate profit
export function calculateProfit(gem: Gem): number | null {
    if (gem.status !== 'SOLD' || !gem.sale?.soldPrice || !gem.purchasePrice) {
        return null
    }

    const totalAdditionalCosts = gem.sale.additionalCosts?.reduce((sum, cost) => sum + cost.amount, 0) || 0

    return gem.sale.soldPrice - gem.purchasePrice - totalAdditionalCosts
}

// Helper to calculate total paid amount
export function calculateTotalPaid(gem: Gem): number {
    if (!gem.sale?.payments) return 0
    return gem.sale.payments.reduce((sum, payment) => sum + payment.amount, 0)
}

// Helper to calculate pending amount
export function calculatePendingAmount(gem: Gem): number {
    if (gem.status !== 'SOLD' || !gem.sale) return 0
    return gem.sale.soldPrice - calculateTotalPaid(gem)
}
