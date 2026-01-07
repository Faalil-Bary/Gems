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
exports.SaleService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let SaleService = class SaleService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(gemId, userId, createSaleDto) {
        const gem = await this.prisma.gem.findFirst({ where: { id: gemId, userId } });
        if (!gem)
            throw new common_1.NotFoundException(`Gem with ID ${gemId} not found or access denied`);
        if (gem.status === 'SOLD')
            throw new common_1.BadRequestException('Gem is already sold');
        return this.prisma.$transaction(async (tx) => {
            await tx.gem.update({
                where: { id: gemId },
                data: { status: 'SOLD' },
            });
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
    async findAll(userId) {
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
};
exports.SaleService = SaleService;
exports.SaleService = SaleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SaleService);
//# sourceMappingURL=sale.service.js.map