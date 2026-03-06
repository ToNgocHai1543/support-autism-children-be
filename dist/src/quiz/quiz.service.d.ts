import type { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { QuestionService } from '../question/question.service';
import { CreateQuizDto } from './quiz.dto';
import { Question } from '../question/question.entity';
export declare class QuizService {
    private readonly prisma;
    private readonly questionService;
    private request?;
    constructor(prisma: PrismaService, questionService: QuestionService, request?: Request | undefined);
    private getBaseUrl;
    private transformMediaUrl;
    create(createQuizDto: CreateQuizDto): Promise<{
        level: {
            id: string;
            name: string;
        };
        questions: {
            id: string;
        }[];
    } & {
        id: string;
        levelId: string;
        title: string;
        createdAt: Date;
    }>;
    findAll(page?: number, limit?: number): Promise<{
        data: {
            questionCount: number;
            _count: undefined;
            level: {
                id: string;
                name: string;
            };
            id: string;
            levelId: string;
            title: string;
            createdAt: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<{
        questions: Question[];
        id: string;
        levelId: string;
        title: string;
        createdAt: Date;
    }>;
    getRandomQuizByLevel(levelId: string): Promise<{
        questions: Question[];
        id: string;
        levelId: string;
        title: string;
        createdAt: Date;
    }>;
    getRandomQuiz(): Promise<{
        questions: Question[];
        id: string;
        levelId: string;
        title: string;
        createdAt: Date;
    }>;
}
