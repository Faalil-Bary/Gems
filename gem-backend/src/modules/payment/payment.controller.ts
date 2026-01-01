import { Controller, Get, Post, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('payments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('payments')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService) { }

    @Post(':saleId')
    @ApiOperation({ summary: 'Record a payment for a sale' })
    create(@Param('saleId', ParseIntPipe) saleId: number, @Body() createPaymentDto: CreatePaymentDto) {
        return this.paymentService.create(saleId, createPaymentDto);
    }

    @Get(':saleId')
    @ApiOperation({ summary: 'Get all payments for a sale' })
    findBySale(@Param('saleId', ParseIntPipe) saleId: number) {
        return this.paymentService.findBySale(saleId);
    }
}
