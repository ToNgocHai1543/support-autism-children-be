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
exports.LevelService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let LevelService = class LevelService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        return this.prisma.level.create({ data: dto });
    }
    async findAll() {
        return this.prisma.level.findMany({
            include: { quizzes: true },
        });
    }
    async unlockLevel(dto) {
        return this.prisma.unlockedLevel.create({ data: dto });
    }
    async findAllLevelsByUserId(userId) {
        const allLevels = await this.prisma.level.findMany({
            select: {
                id: true,
                name: true,
            },
        });
        const unlockedLevels = await this.prisma.unlockedLevel.findMany({
            where: { userId },
            select: { levelId: true },
        });
        const unlockedSet = new Set(unlockedLevels.map((l) => l.levelId));
        console.log('unlock levels: ');
        console.log(unlockedLevels);
        return allLevels.map((level) => ({
            id: level.id,
            name: level.name,
            unlocked: unlockedSet.has(level.id),
        }));
    }
    async findOne(id) {
        const level = await this.prisma.level.findUnique({
            where: { id },
            include: { quizzes: true },
        });
        if (!level) {
            throw new common_1.NotFoundException(`Level ${id} not found`);
        }
        return level;
    }
    async getAllQuizByLevelId(userId, levelId) {
        const quizzes = await this.prisma.quiz.findMany({
            where: { levelId },
            select: {
                id: true,
                title: true,
                attempts: {
                    where: { userId },
                    select: {
                        maxScore: true,
                        attemptsCount: true,
                    },
                },
            },
        });
        console.log(quizzes);
        return quizzes;
    }
};
exports.LevelService = LevelService;
exports.LevelService = LevelService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LevelService);
//# sourceMappingURL=level.service.js.map