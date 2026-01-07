import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Request } from '@nestjs/common';
import { GemService } from './gem.service';
import { CreateGemDto } from './dto/create-gem.dto';
import { UpdateGemDto } from './dto/update-gem.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { SaleService } from '../sale/sale.service';
import { CreateSaleDto } from '../sale/dto/create-sale.dto';

@ApiTags('gems')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('gems')
export class GemController {
    constructor(
        private readonly gemService: GemService,
        private readonly saleService: SaleService
    ) { }

    @Post()
    @ApiOperation({ summary: 'Create a new gem' })
    create(@Body() createGemDto: CreateGemDto, @Request() req: any) {
        return this.gemService.create(req.user.sub, createGemDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all gems' })
    findAll(@Request() req: any) {
        return this.gemService.findAll(req.user.sub);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a gem by ID' })
    findOne(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
        return this.gemService.findOne(id, req.user.sub);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a gem' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateGemDto: UpdateGemDto,
        @Request() req: any
    ) {
        return this.gemService.update(id, req.user.sub, updateGemDto);
    }

    @Post(':id/sell')
    @ApiOperation({ summary: 'Sell a gem' })
    sell(
        @Param('id', ParseIntPipe) id: number,
        @Body() createSaleDto: CreateSaleDto,
        @Request() req: any
    ) {
        return this.saleService.create(id, req.user.sub, createSaleDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a gem' })
    remove(
        @Param('id', ParseIntPipe) id: number,
        @Request() req: any
    ) {
        return this.gemService.remove(id, req.user.sub);
    }
}
