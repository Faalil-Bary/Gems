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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GemController = void 0;
const common_1 = require("@nestjs/common");
const gem_service_1 = require("./gem.service");
const create_gem_dto_1 = require("./dto/create-gem.dto");
const update_gem_dto_1 = require("./dto/update-gem.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const sale_service_1 = require("../sale/sale.service");
const create_sale_dto_1 = require("../sale/dto/create-sale.dto");
let GemController = class GemController {
    constructor(gemService, saleService) {
        this.gemService = gemService;
        this.saleService = saleService;
    }
    create(createGemDto, req) {
        return this.gemService.create(req.user.sub, createGemDto);
    }
    findAll(req) {
        return this.gemService.findAll(req.user.sub);
    }
    findOne(id, req) {
        return this.gemService.findOne(id, req.user.sub);
    }
    update(id, updateGemDto, req) {
        return this.gemService.update(id, req.user.sub, updateGemDto);
    }
    sell(id, createSaleDto, req) {
        return this.saleService.create(id, req.user.sub, createSaleDto);
    }
};
exports.GemController = GemController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new gem' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_gem_dto_1.CreateGemDto, Object]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all gems' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a gem by ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a gem' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_gem_dto_1.UpdateGemDto, Object]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/sell'),
    (0, swagger_1.ApiOperation)({ summary: 'Sell a gem' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_sale_dto_1.CreateSaleDto, Object]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "sell", null);
exports.GemController = GemController = __decorate([
    (0, swagger_1.ApiTags)('gems'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('gems'),
    __metadata("design:paramtypes", [gem_service_1.GemService,
        sale_service_1.SaleService])
], GemController);
//# sourceMappingURL=gem.controller.js.map