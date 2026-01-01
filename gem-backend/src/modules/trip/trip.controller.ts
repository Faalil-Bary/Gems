import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { TripService } from './trip.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('trips')
// @UseGuards(JwtAuthGuard)
@Controller('trips')
export class TripController {
    constructor(private readonly tripService: TripService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new trip' })
    create(@Body() createTripDto: CreateTripDto) {
        return this.tripService.create(createTripDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all trips' })
    findAll() {
        return this.tripService.findAll();
    }
}
