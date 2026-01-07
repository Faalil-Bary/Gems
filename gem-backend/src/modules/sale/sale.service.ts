import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSaleDto } from './dto/create-sale.dto';

@Injectable()
export class SaleService {
    constructor(private prisma: PrismaService) { }

    async create(gemId: number, userId: number, createSaleDto: CreateSaleDto) {
        const gem = await this.prisma.gem.findFirst({ where: { id: gemId, userId } });
        if (!gem) throw new NotFoundException(`Gem with ID ${gemId} not found or access denied`);
        if (gem.status === 'SOLD') throw new BadRequestException('Gem is already sold');

        return this.prisma.$transaction(async (tx) => {
            // 1. Update Gem status
            await tx.gem.update({
                where: { id: gemId },
                data: { status: 'SOLD' },
            });

            // 2. Create Sale
            const sale = await tx.sale.create({
                data: {
                    gemId,
                    soldPrice: createSaleDto.soldPrice,
                    soldDate: createSaleDto.soldDate ? new Date(createSaleDto.soldDate) : new Date(),
                    buyerName: createSaleDto.buyerName,
                    tripId: createSaleDto.tripId,
                    costs: {
                        create: createSaleDto.costs || [],
                    },
                    paymentStatus: createSaleDto.paymentReceived ? 'PAID' : 'UNPAID',
                    payments: createSaleDto.paymentReceived ? {
                        create: {
                            amount: createSaleDto.soldPrice,
                            paymentDate: createSaleDto.soldDate ? new Date(createSaleDto.soldDate) : new Date(),
                        }
                    } : undefined,
                },
                include: {
                    gem: true,
                    costs: true,
                    trip: true,
                    payments: true,
                },
            });

            return sale;
        });
    }

    async findAll(userId: number) {
        const sales = await this.prisma.sale.findMany({
            where: {
                gem: { userId }
            },
            include: {
                gem: true,
                payments: true,
                costs: true,
                trip: true,
            },
            orderBy: { soldDate: 'desc' },
        });

        // Dynamic profit calculation respecting partnership
        return sales.map((sale) => {
            const totalCosts = sale.costs.reduce((sum, cost) => sum + cost.amount, 0);
            const totalProfit = sale.soldPrice - sale.gem.purchasePrice - totalCosts;
            const myProfit = totalProfit * (sale.gem.myPercentage / 100);
            return {
                ...sale,
                profit: {
                    total: totalProfit,
                    mine: myProfit
                }
            };
        });
    }
}
