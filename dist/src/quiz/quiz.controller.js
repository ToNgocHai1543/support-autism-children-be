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
exports.QuizController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const quiz_service_1 = require("./quiz.service");
const quiz_dto_1 = require("./quiz.dto");
const quiz_entity_1 = require("./quiz.entity");
let QuizController = class QuizController {
    quizService;
    constructor(quizService) {
        this.quizService = quizService;
    }
    async create(createQuizDto) {
        return this.quizService.create(createQuizDto);
    }
    async findAll(page, limit) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const limitNum = limit ? parseInt(limit, 10) : 20;
        if (isNaN(pageNum) || pageNum < 1)
            throw new common_1.BadRequestException('page phải là số dương');
        if (isNaN(limitNum) || limitNum < 1 || limitNum > 100)
            throw new common_1.BadRequestException('limit phải từ 1 đến 100');
        return this.quizService.findAll(pageNum, limitNum);
    }
    async getRandomQuiz() {
        return this.quizService.getRandomQuiz();
    }
    async findOne(id) {
        return this.quizService.findOne(id);
    }
    async getRandomQuizByLevel(levelId) {
        return this.quizService.getRandomQuizByLevel(levelId);
    }
};
exports.QuizController = QuizController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Quiz được tạo thành công',
        type: quiz_entity_1.Quiz,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Level không tồn tại' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [quiz_dto_1.CreateQuizDto]),
    __metadata("design:returntype", Promise)
], QuizController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Danh sách quiz',
    }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], QuizController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('random'),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Trả về quiz + câu hỏi đã được xáo trộn ngẫu nhiên',
        type: quiz_entity_1.Quiz,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Hiện tại chưa có quiz nào để chơi',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], QuizController.prototype, "getRandomQuiz", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Chi tiết quiz', type: quiz_entity_1.Quiz }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Quiz không tồn tại' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], QuizController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('level/:levelId/random'),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Quiz ngẫu nhiên + câu hỏi đã xáo trộn',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Level không tồn tại hoặc không có quiz',
    }),
    __param(0, (0, common_1.Param)('levelId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], QuizController.prototype, "getRandomQuizByLevel", null);
exports.QuizController = QuizController = __decorate([
    (0, swagger_1.ApiTags)('quiz'),
    (0, common_1.Controller)('quiz'),
    __metadata("design:paramtypes", [quiz_service_1.QuizService])
], QuizController);
//# sourceMappingURL=quiz.controller.js.map