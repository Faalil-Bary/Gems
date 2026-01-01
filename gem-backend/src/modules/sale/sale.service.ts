import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSaleDto } from './dto/create-sale.dto';

@Injectable()
export class SaleService {
    constructor(private prisma: PrismaService) { }

    async create(gemId: number, createSaleDto: CreateSaleDto) {
        const gem = await this.prisma.gem.findUnique({ where: { id: gemId } });
        if (!gem) throw new NotFoundException(`Gem with ID ${gemId} not found`);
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
                    buyerName: createSaleDto.buyerName,
                    tripId: createSaleDto.tripId,
                    costs: {
                        create: createSaleDto.costs || [],
                    },
                },
                include: {
                    gem: true,
                    costs: true,
                    trip: true,
                },
            });

            return sale;
        });
    }

    async findAll() {
        const sales = await this.prisma.sale.findMany({
            include: {
                gem: true,
                payments: true,
                costs: true,
                trip: true,
            },
            orderBy: { soldDate: 'desc' },
        });

        // Dynamic profit calculation
        return sales.map((sale) => {
            const totalCosts = sale.costs.reduce((sum, cost) => sum + cost.amount, 0);
            const profit = sale.soldPrice - sale.gem.purchasePrice - totalCosts;
            return { ...sale, profit };
        });
    }
}
