import { DashboardService } from './dashboard.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getSummary(query: SummaryQueryDto, req: any): Promise<{
        gemsInHand: number;
        gemsSold: number;
        totalRevenue: number;
        totalProfit: number;
        pendingPayments: number;
        tripSummary: any[];
    }>;
    getRecentSales(limit: number | undefined, req: any): Promise<({
        sale: ({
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
    })[]>;
}
