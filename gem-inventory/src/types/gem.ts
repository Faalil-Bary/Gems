export type GemStatus = 'AVAILABLE' | 'SOLD' | 'PENDING_PAYMENT'
export type PaymentStatus = 'PAID' | 'PARTIAL' | 'UNPAID'
export type CostType = 'CERTIFICATE' | 'TRAVEL' | 'OTHER'
export type AcquisitionType = 'BOUGHT' | 'CONSIGNMENT'
export type PartnershipType = 'NONE' | 'PARTNERED'
export type TreatmentType = 'NATURAL' | 'HEATED'

export interface Payment {
    id: number
    amount: number
    paymentDate: string
}

export interface AdditionalCost {
    id: number
    type: CostType
    amount: number
    notes?: string
}

export interface Trip {
    id: number
    name: string
    startDate?: string
    endDate?: string
}

export interface Sale {
    id: number
    soldPrice: number
    soldDate: string
    buyerName?: string
    buyerContact?: string
    paymentStatus: PaymentStatus
    payments?: Payment[]
    costs?: AdditionalCost[]
    tripId?: number
}

export interface Gem {
    id: number
    name: string
    code: string
    type: string
    weight: number
    color: string
    treatment: TreatmentType
    status: GemStatus

    // Ownership & Partnership
    acquisitionType: AcquisitionType
    ownerName?: string
    partnershipType: PartnershipType
    myPercentage: number

    purchasePrice: number
    purchaseDate: string
    description?: string
    images?: string[]
    certificateImage?: string
    certificateCost?: number
    sale?: Sale
    location?: string
    userId: number
    createdAt: string
}

export interface GemFormData {
    name: string
    code: string
    type: string
    weight: number
    color: string
    treatment: TreatmentType
    acquisitionType: AcquisitionType
    ownerName?: string
    partnershipType: PartnershipType
    myPercentage: number
    purchasePrice: number
    purchaseDate: string
    description?: string
}

// Helper to calculate profit
export function calculateProfit(gem: Gem): { total: number | null, mine: number | null } {
    if (gem.status === 'AVAILABLE' || !gem.purchasePrice) {
        return { total: null, mine: null }
    }

    const soldPrice = gem.sale?.soldPrice || 0
    const totalAdditionalCosts = gem.sale?.costs?.reduce((sum, cost) => sum + cost.amount, 0) || 0

    const totalProfit = soldPrice - gem.purchasePrice - totalAdditionalCosts
    const myProfit = totalProfit * (gem.myPercentage / 100)

    return { total: totalProfit, mine: myProfit }
}

// Helper to calculate total paid amount
export function calculateTotalPaid(gem: Gem): number {
    if (!gem.sale?.payments) return 0
    return gem.sale.payments.reduce((sum, payment) => sum + payment.amount, 0)
}

// Helper to calculate pending amount
export function calculatePendingAmount(gem: Gem): number {
    if (!gem.sale) return 0
    return gem.sale.soldPrice - calculateTotalPaid(gem)
}
