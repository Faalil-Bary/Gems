import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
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
