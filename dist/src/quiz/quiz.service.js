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
exports.QuizService = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const prisma_service_1 = require("../prisma/prisma.service");
const question_service_1 = require("../question/question.service");
let QuizService = class QuizService {
    prisma;
    questionService;
    request;
    constructor(prisma, questionService, request) {
        this.prisma = prisma;
        this.questionService = questionService;
        this.request = request;
    }
    getBaseUrl() {
        if (this.request) {
            const protocol = this.request.protocol || 'http';
            const host = this.request.get('host') || 'localhost:3000';
            return `${protocol}://${host}`;
        }
        return process.env.API_URL || 'http://localhost:3000';
    }
    transformMediaUrl(question) {
        if (question.mediaUrl) {
            const baseUrl = this.getBaseUrl();
            if (question.mediaUrl.startsWith('media_emotion/')) {
                question.mediaUrl = `${baseUrl}/${question.mediaUrl}`;
            }
            else if (question.mediaUrl.startsWith('media_question/')) {
                question.mediaUrl = `${baseUrl}/${question.mediaUrl}`;
            }
        }
        return question;
    }
    async create(createQuizDto) {
        const { title, levelId } = createQuizDto;
        const level = await this.prisma.level.findUnique({
            where: { id: levelId },
        });
        if (!level)
            throw new common_1.NotFoundException('Level không tồn tại');
        return this.prisma.quiz.create({
            data: {
                title,
                levelId,
            },
            include: {
                level: { select: { id: true, name: true } },
                questions: { select: { id: true } },
            },
        });
    }
    async findAll(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [quizzes, total] = await Promise.all([
            this.prisma.quiz.findMany({
                skip,
                take: limit,
                include: {
                    level: { select: { id: true, name: true } },
                    _count: { select: { questions: true } },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.quiz.count(),
        ]);
        return {
            data: quizzes.map((q) => ({
                ...q,
                questionCount: q._count.questions,
                _count: undefined,
            })),
            meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async findOne(id) {
        const quiz = await this.prisma.quiz.findUnique({
            where: { id },
        });
        console.log('find one quiz');
        if (!quiz)
            throw new common_1.NotFoundException('Quiz không tồn tại');
        const questions = await this.questionService.findAllByQuizId(id);
        console.log(questions);
        const transformedQuestions = questions.map((q) => this.transformMediaUrl(q));
        return {
            ...quiz,
            questions: transformedQuestions,
        };
    }
    async getRandomQuizByLevel(levelId) {
        const quizIds = await this.prisma.quiz.findMany({
            where: { levelId },
            select: {
                id: true,
            },
        });
        if (quizIds.length === 0) {
            throw new common_1.NotFoundException('Không có quiz nào trong level này');
        }
        const validQuizIds = quizIds.map((q) => q.id);
        if (validQuizIds.length === 0) {
            throw new common_1.BadRequestException('Không có quiz nào có câu hỏi trong level này');
        }
        const randomQuizId = validQuizIds[Math.floor(Math.random() * validQuizIds.length)];
        const quiz = await this.findOne(randomQuizId);
        return quiz;
    }
    async getRandomQuiz() {
        console.log('get random quiz');
        const quizIds = await this.prisma.quiz.findMany({
            select: { id: true },
        });
        if (quizIds.length === 0) {
            throw new common_1.NotFoundException('Hiện tại chưa có quiz nào để chơi');
        }
        const randomIndex = Math.floor(Math.random() * quizIds.length);
        const randomQuizId = quizIds[randomIndex].id;
        const quiz = await this.findOne(randomQuizId);
        return quiz;
    }
};
exports.QuizService = QuizService;
exports.QuizService = QuizService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Optional)()),
    __param(2, (0, common_1.Inject)(core_1.REQUEST)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        question_service_1.QuestionService, Object])
], QuizService);
//# sourceMappingURL=quiz.service.js.map