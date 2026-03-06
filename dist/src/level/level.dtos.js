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
exports.UnlockLevel = exports.CreateLevelDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateLevelDto {
    name;
    description;
    difficulty;
    requiredPoints;
}
exports.CreateLevelDto = CreateLevelDto;
class UnlockLevel {
    userId;
    levelId;
}
exports.UnlockLevel = UnlockLevel;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '8f92fb64-6a55-4c44-9a3f-ae2b9e1c1a10',
        description: 'ID của người dùng',
    }),
    __metadata("design:type", String)
], UnlockLevel.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '1',
        description: 'ID của level được mở khóa',
    }),
    __metadata("design:type", String)
], UnlockLevel.prototype, "levelId", void 0);
//# sourceMappingURL=level.dtos.js.map