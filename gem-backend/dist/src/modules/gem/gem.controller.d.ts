import { GemService } from './gem.service';
import { CreateGemDto } from './dto/create-gem.dto';
import { UpdateGemDto } from './dto/update-gem.dto';
import { SaleService } from '../sale/sale.service';
import { CreateSaleDto } from '../sale/dto/create-sale.dto';
export declare class GemController {
    private readonly gemService;
    private readonly saleService;
    constructor(gemService: GemService, saleService: SaleService);
    create(createGemDto: CreateGemDto, req: any): Promise<{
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
    }>;
    findAll(req: any): Promise<({
        sale: {
            createdAt: Date;
            id: number;
            soldPrice: number;
            soldDate: Date;
            buyerName: string;
            buyerContact: string | null;
            paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
            gemId: number;
            tripId: number | null;
        } | null;
    } & {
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
    })[]>;
    findOne(id: number, req: any): Promise<{
        sale: ({
            trip: {
                createdAt: Date;
                id: number;
                name: string;
                location: string;
                startDate: Date;
                endDate: Date;
            } | null;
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
        }) | null;
    } & {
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
    }>;
    update(id: number, updateGemDto: UpdateGemDto, req: any): Promise<{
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
    }>;
    sell(id: number, createSaleDto: CreateSaleDto, req: any): Promise<{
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
}
