import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTripDto } from './dto/create-trip.dto';

@Injectable()
export class TripService {
    constructor(private prisma: PrismaService) { }

    async create(createTripDto: CreateTripDto) {
        return this.prisma.trip.create({
            data: {
                ...createTripDto,
                startDate: new Date(createTripDto.startDate),
                endDate: new Date(createTripDto.endDate),
            },
        });
    }

    async findAll() {
        return this.prisma.trip.findMany({
            orderBy: { startDate: 'desc' },
            include: { _count: { select: { sales: true } } },
        });
    }
}
