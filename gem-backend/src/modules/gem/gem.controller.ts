import { Controller, Get, Post, Body, Patch, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { GemService } from './gem.service';
import { CreateGemDto } from './dto/create-gem.dto';
import { UpdateGemDto } from './dto/update-gem.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('gems')
// @UseGuards(JwtAuthGuard)
@Controller('gems')
export class GemController {
    constructor(private readonly gemService: GemService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new gem' })
    create(@Body() createGemDto: CreateGemDto) {
        return this.gemService.create(createGemDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all gems' })
    findAll() {
        return this.gemService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a gem by ID' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.gemService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a gem' })
    update(@Param('id', ParseIntPipe) id: number, @Body() updateGemDto: UpdateGemDto) {
        return this.gemService.update(id, updateGemDto);
    }
}
