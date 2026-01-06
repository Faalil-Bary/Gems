"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const summary_query_dto_1 = require("./dto/summary-query.dto");
const date_fns_1 = require("date-fns");
let DashboardService = class DashboardService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary(userId, query) {
        const { range, month, tripId } = query;
        let startDate;
        let endDate;
        if (month) {
            const parsedMonth = (0, date_fns_1.parse)(month, 'yyyy-MM', new Date());
            startDate = (0, date_fns_1.startOfMonth)(parsedMonth);
            endDate = (0, date_fns_1.endOfMonth)(parsedMonth);
        }
        else if (range) {
            endDate = new Date();
            if (range === summary_query_dto_1.DateRange.CURRENT_MONTH) {
                startDate = (0, date_fns_1.startOfMonth)(new Date());
            }
            else if (range === summary_query_dto_1.DateRange.LAST_2_MONTHS) {
                startDate = (0, date_fns_1.startOfMonth)((0, date_fns_1.subMonths)(new Date(), 1));
            }
            else if (range === summary_query_dto_1.DateRange.LAST_3_MONTHS) {
                startDate = (0, date_fns_1.startOfMonth)((0, date_fns_1.subMonths)(new Date(), 2));
            }
        }
        const where = { gem: { userId } };
        if (startDate && endDate) {
            where.soldDate = { gte: startDate, lte: endDate };
        }
        if (tripId) {
            where.tripId = tripId;
        }
        const gemsInHand = await this.prisma.gem.count({ where: { status: 'AVAILABLE', userId } });
        const gemsSold = await this.prisma.gem.count({ where: { status: 'SOLD', userId } });
        const sales = await this.prisma.sale.findMany({
            where,
            include: {
                gem: true,
                payments: true,
                costs: true,
            },
        });
        let totalRevenue = 0;
        let totalProfit = 0;
        let pendingPayments = 0;
        sales.forEach((sale) => {
            totalRevenue += sale.soldPrice;
            const totalCosts = sale.costs.reduce((sum, cost) => sum + cost.amount, 0);
            const fullProfit = sale.soldPrice - sale.gem.purchasePrice - totalCosts;
            const myShare = (fullProfit * (sale.gem.myPercentage / 100));
            totalProfit += myShare;
            const totalPaid = sale.payments.reduce((sum, p) => sum + p.amount, 0);
            if (totalPaid < sale.soldPrice) {
                pendingPayments += (sale.soldPrice - totalPaid);
            }
        });
        let tripSummary = [];
        if (!tripId) {
            const trips = await this.prisma.trip.findMany({
                include: {
                    sales: {
                        where: { gem: { userId } },
                        include: { gem: true, costs: true }
                    }
                }
            });
            tripSummary = trips
                .filter(trip => trip.sales.length > 0)
                .map(trip => {
                const tripRevenue = trip.sales.reduce((sum, s) => sum + s.soldPrice, 0);
                const tripProfit = trip.sales.reduce((sum, s) => {
                    const costs = s.costs.reduce((cSum, c) => cSum + c.amount, 0);
                    const fullProfit = s.soldPrice - s.gem.purchasePrice - costs;
                    return sum + (fullProfit * (s.gem.myPercentage / 100));
                }, 0);
                return {
                    id: trip.id,
                    name: trip.name,
                    revenue: tripRevenue,
                    profit: tripProfit,
                    saleCount: trip.sales.length
                };
            });
        }
        return {
            gemsInHand,
            gemsSold,
            totalRevenue,
            totalProfit,
            pendingPayments,
            tripSummary,
        };
    }
    async getRecentSales(userId, limit = 5) {
        return this.prisma.gem.findMany({
            where: { status: 'SOLD', userId },
            include: {
                sale: {
                    include: {
                        payments: true,
                        costs: true,
                    },
                },
            },
            orderBy: {
                sale: {
                    soldDate: 'desc',
                },
            },
            take: Number(limit),
        });
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map