export declare enum AcquisitionType {
    BOUGHT = "BOUGHT",
    CONSIGNMENT = "CONSIGNMENT"
}
export declare enum PartnershipType {
    NONE = "NONE",
    PARTNERED = "PARTNERED"
}
export declare class CreateGemDto {
    name: string;
    code: string;
    type: string;
    weight: number;
    color: string;
    treatment: 'NATURAL' | 'HEATED';
    description?: string;
    purchasePrice: number;
    purchaseDate: string;
    acquisitionType: AcquisitionType;
    ownerName?: string;
    partnershipType: PartnershipType;
    myPercentage: number;
    location?: string;
    images?: string[];
    certificateImage?: string;
}
