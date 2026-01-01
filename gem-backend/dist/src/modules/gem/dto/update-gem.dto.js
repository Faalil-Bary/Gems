"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateGemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_gem_dto_1 = require("./create-gem.dto");
class UpdateGemDto extends (0, swagger_1.PartialType)(create_gem_dto_1.CreateGemDto) {
}
exports.UpdateGemDto = UpdateGemDto;
//# sourceMappingURL=update-gem.dto.js.map