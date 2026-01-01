import { PrismaService } from '../../prisma/prisma.service';
import { CreateGemDto } from './dto/create-gem.dto';
import { UpdateGemDto } from './dto/update-gem.dto';
export declare class GemService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createGemDto: CreateGemDto): Promise<{
        createdAt: Date;
        id: number;
        name: string;
        location: string | null;
        code: string | null;
        type: string;
        weight: number;
        color: string;
        ownership: string;
        status: import(".prisma/client").$Enums.GemStatus;
        purchasePrice: number;
        purchaseDate: Date;
        description: string | null;
        images: string[];
        certificateImage: string | null;
        certificateCost: number | null;
    }>;
    findAll(): Promise<({
        sale: {
            createdAt: Date;
            id: number;
            soldPrice: number;
            soldDate: Date;
            buyerName: string;
            paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
            gemId: number;
            tripId: number | null;
        } | null;
    } & {
        createdAt: Date;
        id: number;
        name: string;
        location: string | null;
        code: string | null;
        type: string;
        weight: number;
        color: string;
        ownership: string;
        status: import(".prisma/client").$Enums.GemStatus;
        purchasePrice: number;
        purchaseDate: Date;
        description: string | null;
        images: string[];
        certificateImage: string | null;
        certificateCost: number | null;
    })[]>;
    findOne(id: number): Promise<{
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
            paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
            gemId: number;
            tripId: number | null;
        }) | null;
    } & {
        createdAt: Date;
        id: number;
        name: string;
        location: string | null;
        code: string | null;
        type: string;
        weight: number;
        color: string;
        ownership: string;
        status: import(".prisma/client").$Enums.GemStatus;
        purchasePrice: number;
        purchaseDate: Date;
        description: string | null;
        images: string[];
        certificateImage: string | null;
        certificateCost: number | null;
    }>;
    update(id: number, updateGemDto: UpdateGemDto): Promise<{
        createdAt: Date;
        id: number;
        name: string;
        location: string | null;
        code: string | null;
        type: string;
        weight: number;
        color: string;
        ownership: string;
        status: import(".prisma/client").$Enums.GemStatus;
        purchasePrice: number;
        purchaseDate: Date;
        description: string | null;
        images: string[];
        certificateImage: string | null;
        certificateCost: number | null;
    }>;
}
