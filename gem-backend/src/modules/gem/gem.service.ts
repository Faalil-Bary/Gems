import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateGemDto } from './dto/create-gem.dto';
import { UpdateGemDto } from './dto/update-gem.dto';

@Injectable()
export class GemService {
    constructor(private prisma: PrismaService) { }

    async create(createGemDto: CreateGemDto) {
        return this.prisma.gem.create({
            data: {
                ...createGemDto,
                purchaseDate: new Date(createGemDto.purchaseDate),
            },
        });
    }

    async findAll() {
        return this.prisma.gem.findMany({
            orderBy: { createdAt: 'desc' },
            include: { sale: true },
        });
    }

    async findOne(id: number) {
        const gem = await this.prisma.gem.findUnique({
            where: { id },
            include: { sale: { include: { payments: true, costs: true, trip: true } } },
        });
        if (!gem) throw new NotFoundException(`Gem with ID ${id} not found`);
        return gem;
    }

    async update(id: number, updateGemDto: UpdateGemDto) {
        const data = { ...updateGemDto };
        if (updateGemDto.purchaseDate) {
            data.purchaseDate = new Date(updateGemDto.purchaseDate) as any;
        }
        return this.prisma.gem.update({
            where: { id },
            data,
        });
    }
}
