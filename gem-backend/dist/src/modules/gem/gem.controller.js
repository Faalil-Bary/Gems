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
let GemController = class GemController {
    constructor(gemService) {
        this.gemService = gemService;
    }
    create(createGemDto) {
        return this.gemService.create(createGemDto);
    }
    findAll() {
        return this.gemService.findAll();
    }
    findOne(id) {
        return this.gemService.findOne(id);
    }
    update(id, updateGemDto) {
        return this.gemService.update(id, updateGemDto);
    }
};
exports.GemController = GemController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new gem' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_gem_dto_1.CreateGemDto]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all gems' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GemController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a gem by ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a gem' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_gem_dto_1.UpdateGemDto]),
    __metadata("design:returntype", void 0)
], GemController.prototype, "update", null);
exports.GemController = GemController = __decorate([
    (0, swagger_1.ApiTags)('gems'),
    (0, common_1.Controller)('gems'),
    __metadata("design:paramtypes", [gem_service_1.GemService])
], GemController);
//# sourceMappingURL=gem.controller.js.map