import { PrismaService } from '../../prisma/prisma.service';
import { CreateTripDto } from './dto/create-trip.dto';
export declare class TripService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createTripDto: CreateTripDto): Promise<{
        createdAt: Date;
        id: number;
        name: string;
        location: string;
        startDate: Date;
        endDate: Date;
    }>;
    findAll(): Promise<({
        _count: {
            sales: number;
        };
    } & {
        createdAt: Date;
        id: number;
        name: string;
        location: string;
        startDate: Date;
        endDate: Date;
    })[]>;
}
