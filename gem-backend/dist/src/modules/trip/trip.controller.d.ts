import { TripService } from './trip.service';
import { CreateTripDto } from './dto/create-trip.dto';
export declare class TripController {
    private readonly tripService;
    constructor(tripService: TripService);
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
