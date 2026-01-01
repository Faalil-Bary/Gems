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
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let PaymentService = class PaymentService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(saleId, createPaymentDto) {
        const sale = await this.prisma.sale.findUnique({
            where: { id: saleId },
            include: { payments: true },
        });
        if (!sale)
            throw new common_1.NotFoundException(`Sale with ID ${saleId} not found`);
        return this.prisma.$transaction(async (tx) => {
            const payment = await tx.payment.create({
                data: {
                    saleId,
                    amount: createPaymentDto.amount,
                },
            });
            const allPayments = await tx.payment.findMany({ where: { saleId } });
            const totalPaid = allPayments.reduce((sum, p) => sum + p.amount, 0);
            let status = 'UNPAID';
            if (totalPaid >= sale.soldPrice) {
                status = 'PAID';
            }
            else if (totalPaid > 0) {
                status = 'PARTIAL';
            }
            await tx.sale.update({
                where: { id: saleId },
                data: { paymentStatus: status },
            });
            return payment;
        });
    }
    async findBySale(saleId) {
        return this.prisma.payment.findMany({
            where: { saleId },
            orderBy: { paymentDate: 'desc' },
        });
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentService);
//# sourceMappingURL=payment.service.js.map