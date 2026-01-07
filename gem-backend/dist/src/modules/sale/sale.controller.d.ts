import { SaleService } from './sale.service';
import { CreateSaleDto } from './dto/create-sale.dto';
export declare class SaleController {
    private readonly saleService;
    constructor(saleService: SaleService);
    create(gemId: number, createSaleDto: CreateSaleDto, req: any): Promise<{
        trip: {
            createdAt: Date;
            id: number;
            name: string;
            location: string;
            startDate: Date;
            endDate: Date;
        } | null;
        gem: {
            createdAt: Date;
            id: number;
            name: string;
            location: string | null;
            code: string;
            type: string;
            weight: number;
            color: string;
            treatment: import(".prisma/client").$Enums.TreatmentType;
            status: import(".prisma/client").$Enums.GemStatus;
            acquisitionType: import(".prisma/client").$Enums.AcquisitionType;
            ownerName: string | null;
            partnershipType: import(".prisma/client").$Enums.PartnershipType;
            myPercentage: number;
            purchasePrice: number;
            purchaseDate: Date;
            description: string | null;
            images: string[];
            certificateImage: string | null;
            certificateCost: number | null;
            userId: number;
        };
        payments: {
            createdAt: Date;
            id: number;
            amount: number;
            paymentDate: Date;
            saleId: number;
        }[];
        costs: {
            createdAt: Date;
            id: number;
            type: import(".prisma/client").$Enums.CostType;
            amount: number;
            saleId: number;
            notes: string | null;
        }[];
    } & {
        createdAt: Date;
        id: number;
        soldPrice: number;
        soldDate: Date;
        buyerName: string;
        buyerContact: string | null;
        paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
        gemId: number;
        tripId: number | null;
    }>;
    findAll(req: any): Promise<{
        profit: {
            total: number;
            mine: number;
        };
        trip: {
            createdAt: Date;
            id: number;
            name: string;
            location: string;
            startDate: Date;
            endDate: Date;
        } | null;
        gem: {
            createdAt: Date;
            id: number;
            name: string;
            location: string | null;
            code: string;
            type: string;
            weight: number;
            color: string;
            treatment: import(".prisma/client").$Enums.TreatmentType;
            status: import(".prisma/client").$Enums.GemStatus;
            acquisitionType: import(".prisma/client").$Enums.AcquisitionType;
            ownerName: string | null;
            partnershipType: import(".prisma/client").$Enums.PartnershipType;
            myPercentage: number;
            purchasePrice: number;
            purchaseDate: Date;
            description: string | null;
            images: string[];
            certificateImage: string | null;
            certificateCost: number | null;
            userId: number;
        };
        payments: {
            createdAt: Date;
            id: number;
            amount: number;
            paymentDate: Date;
            saleId: number;
        }[];
        costs: {
            createdAt: Date;
            id: number;
            type: import(".prisma/client").$Enums.CostType;
            amount: number;
            saleId: number;
            notes: string | null;
        }[];
        createdAt: Date;
        id: number;
        soldPrice: number;
        soldDate: Date;
        buyerName: string;
        buyerContact: string | null;
        paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
        gemId: number;
        tripId: number | null;
    }[]>;
}
