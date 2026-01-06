import { Controller, Get, Post, Body, Param, UseGuards, ParseIntPipe, Request } from '@nestjs/common';
import { SaleService } from './sale.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('sales')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('sales')
export class SaleController {
    constructor(private readonly saleService: SaleService) { }

    @Post(':gemId')
    @ApiOperation({ summary: 'Create a sale for a specific gem' })
    create(
        @Param('gemId', ParseIntPipe) gemId: number,
        @Body() createSaleDto: CreateSaleDto,
        @Request() req: any
    ) {
        return this.saleService.create(gemId, req.user.sub, createSaleDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all sales' })
    findAll(@Request() req: any) {
        return this.saleService.findAll(req.user.sub);
    }
}
