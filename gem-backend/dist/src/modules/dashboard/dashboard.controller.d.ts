import { DashboardService } from './dashboard.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getSummary(query: SummaryQueryDto): Promise<{
        gemsInHand: number;
        gemsSold: number;
        totalRevenue: number;
        totalProfit: number;
        pendingPayments: number;
        tripSummary: any[];
    }>;
    getRecentSales(limit?: number): Promise<({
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
    })[]>;
}
