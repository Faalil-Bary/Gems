import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateGemDto } from './dto/create-gem.dto';
import { UpdateGemDto } from './dto/update-gem.dto';

@Injectable()
export class GemService {
    constructor(private prisma: PrismaService) { }

    async create(userId: number, createGemDto: CreateGemDto) {
        return this.prisma.gem.create({
            data: {
                ...createGemDto,
                userId,
                purchaseDate: new Date(createGemDto.purchaseDate),
            },
        });
    }

    async findAll(userId: number) {
        return this.prisma.gem.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: { sale: true },
        });
    }

    async findOne(id: number, userId: number) {
        const gem = await this.prisma.gem.findFirst({
            where: { id, userId },
            include: { sale: { include: { payments: true, costs: true, trip: true } } },
        });
        if (!gem) throw new NotFoundException(`Gem with ID ${id} not found or access denied`);
        return gem;
    }

    async update(id: number, userId: number, updateGemDto: UpdateGemDto) {
        const data = { ...updateGemDto };
        if (updateGemDto.purchaseDate) {
            data.purchaseDate = new Date(updateGemDto.purchaseDate) as any;
        }
        return this.prisma.gem.update({
            where: { id, userId },
            data,
        });
    }

    async remove(id: number, userId: number) {
        // First check if gem exists and belongs to user
        const gem = await this.findOne(id, userId);
        // Delete the gem (cascade will handle related records)
        return this.prisma.gem.delete({
            where: { id },
        });
    }
}
