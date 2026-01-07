import { PrismaService } from '../../prisma/prisma.service';
import { CreateGemDto } from './dto/create-gem.dto';
import { UpdateGemDto } from './dto/update-gem.dto';
export declare class GemService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, createGemDto: CreateGemDto): Promise<{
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
    findAll(userId: number): Promise<({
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
    findOne(id: number, userId: number): Promise<{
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
    update(id: number, userId: number, updateGemDto: UpdateGemDto): Promise<{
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
}
