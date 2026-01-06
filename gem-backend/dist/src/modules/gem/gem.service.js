"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GemService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let GemService = class GemService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, createGemDto) {
        return this.prisma.gem.create({
            data: {
                ...createGemDto,
                userId,
                purchaseDate: new Date(createGemDto.purchaseDate),
            },
        });
    }
    async findAll(userId) {
        return this.prisma.gem.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: { sale: true },
        });
    }
    async findOne(id, userId) {
        const gem = await this.prisma.gem.findFirst({
            where: { id, userId },
            include: { sale: { include: { payments: true, costs: true, trip: true } } },
        });
        if (!gem)
            throw new common_1.NotFoundException(`Gem with ID ${id} not found or access denied`);
        return gem;
    }
    async update(id, userId, updateGemDto) {
        const data = { ...updateGemDto };
        if (updateGemDto.purchaseDate) {
            data.purchaseDate = new Date(updateGemDto.purchaseDate);
        }
        return this.prisma.gem.update({
            where: { id, userId },
            data,
        });
    }
};
exports.GemService = GemService;
exports.GemService = GemService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GemService);
//# sourceMappingURL=gem.service.js.map