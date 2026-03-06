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
exports.Level = void 0;
const swagger_1 = require("@nestjs/swagger");
class Level {
    id;
    name;
    description;
    difficulty;
    requiredPoints;
    quizzes;
}
exports.Level = Level;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique identifier for the level' }),
    __metadata("design:type", String)
], Level.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Name of the level' }),
    __metadata("design:type", String)
], Level.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional description of the level' }),
    __metadata("design:type", String)
], Level.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Difficulty rating of the level', example: 1 }),
    __metadata("design:type", Number)
], Level.prototype, "difficulty", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Required points to unlock the level', example: 0 }),
    __metadata("design:type", Number)
], Level.prototype, "requiredPoints", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [Object],
        description: 'List of quizzes belonging to this level',
    }),
    __metadata("design:type", Array)
], Level.prototype, "quizzes", void 0);
//# sourceMappingURL=level.entity.js.map