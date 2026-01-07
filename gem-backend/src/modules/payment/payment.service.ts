import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentService {
    constructor(private prisma: PrismaService) { }

    async create(saleId: number, createPaymentDto: CreatePaymentDto) {
        const sale = await this.prisma.sale.findUnique({
            where: { id: saleId },
            include: { payments: true },
        });

        if (!sale) throw new NotFoundException(`Sale with ID ${saleId} not found`);

        return this.prisma.$transaction(async (tx) => {
            // 1. Create Payment
            const payment = await tx.payment.create({
                data: {
                    saleId,
                    amount: createPaymentDto.amount,
                    paymentDate: createPaymentDto.paymentDate
                        ? new Date(createPaymentDto.paymentDate)
                        : new Date(),
                },
            });

            // 2. Calculate new total paid
            const allPayments = await tx.payment.findMany({ where: { saleId } });
            const totalPaid = allPayments.reduce((sum, p) => sum + p.amount, 0);

            // 3. Update Sale payment status
            let status: 'PAID' | 'PARTIAL' | 'UNPAID' = 'UNPAID';
            if (totalPaid >= sale.soldPrice) {
                status = 'PAID';
            } else if (totalPaid > 0) {
                status = 'PARTIAL';
            }

            await tx.sale.update({
                where: { id: saleId },
                data: { paymentStatus: status },
            });

            return payment;
        });
    }

    async findBySale(saleId: number) {
        return this.prisma.payment.findMany({
            where: { saleId },
            orderBy: { paymentDate: 'desc' },
        });
    }
}
