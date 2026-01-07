declare enum CostType {
    CERTIFICATE = "CERTIFICATE",
    TRAVEL = "TRAVEL",
    OTHER = "OTHER"
}
declare class AdditionalCostDto {
    type: CostType;
    amount: number;
    notes?: string;
}
export declare class CreateSaleDto {
    soldPrice: number;
    buyerName: string;
    tripId?: number;
    soldDate?: string;
    paymentReceived?: boolean;
    costs?: AdditionalCostDto[];
}
export {};
