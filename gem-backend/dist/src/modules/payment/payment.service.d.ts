import { PrismaService } from '../../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
export declare class PaymentService {
    private prisma;
    constructor(prisma: PrismaService);
    create(saleId: number, createPaymentDto: CreatePaymentDto): Promise<{
        createdAt: Date;
        id: number;
        amount: number;
        paymentDate: Date;
        saleId: number;
    }>;
    findBySale(saleId: number): Promise<{
        createdAt: Date;
        id: number;
        amount: number;
        paymentDate: Date;
        saleId: number;
    }[]>;
}
