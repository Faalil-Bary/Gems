import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { SummaryQueryDto, DateRange } from './dto/summary-query.dto';
import { startOfMonth, subMonths, endOfMonth, parse } from 'date-fns';

@Injectable()
export class DashboardService {
    constructor(private prisma: PrismaService) { }

    async getSummary(userId: number, query: SummaryQueryDto) {
        const { range, month, tripId } = query;
        let startDate: Date | undefined;
        let endDate: Date | undefined;

        if (month) {
            const parsedMonth = parse(month, 'yyyy-MM', new Date());
            startDate = startOfMonth(parsedMonth);
            endDate = endOfMonth(parsedMonth);
        } else if (range) {
            endDate = new Date();
            if (range === DateRange.CURRENT_MONTH) {
                startDate = startOfMonth(new Date());
            } else if (range === DateRange.LAST_2_MONTHS) {
                startDate = startOfMonth(subMonths(new Date(), 1));
            } else if (range === DateRange.LAST_3_MONTHS) {
                startDate = startOfMonth(subMonths(new Date(), 2));
            }
        }

        const where: any = { gem: { userId } };
        if (startDate && endDate) {
            where.soldDate = { gte: startDate, lte: endDate };
        }
        if (tripId) {
            where.tripId = tripId;
        }

        // 1. Gems stats
        const gemsInHand = await this.prisma.gem.count({ where: { status: 'AVAILABLE', userId } });
        const gemsSold = await this.prisma.gem.count({ where: { status: 'SOLD', userId } });

        // 2. Sales data for financial stats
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

            // Apply partnership split
            const myShare = (fullProfit * (sale.gem.myPercentage / 100));
            totalProfit += myShare;

            const totalPaid = sale.payments.reduce((sum, p) => sum + p.amount, 0);
            if (totalPaid < sale.soldPrice) {
                pendingPayments += (sale.soldPrice - totalPaid);
            }
        });

        // 3. Trip-wise summary (if not filtered by trip)
        let tripSummary: any[] = [];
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

    async getRecentSales(userId: number, limit: number = 5) {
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
}
