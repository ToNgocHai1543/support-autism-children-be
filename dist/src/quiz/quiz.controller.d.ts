import { QuizService } from './quiz.service';
import { CreateQuizDto } from './quiz.dto';
export declare class QuizController {
    private readonly quizService;
    constructor(quizService: QuizService);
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
    findAll(page?: string, limit?: string): Promise<{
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
    getRandomQuiz(): Promise<{
        questions: import("../question/question.entity").Question[];
        id: string;
        levelId: string;
        title: string;
        createdAt: Date;
    }>;
    findOne(id: string): Promise<{
        questions: import("../question/question.entity").Question[];
        id: string;
        levelId: string;
        title: string;
        createdAt: Date;
    }>;
    getRandomQuizByLevel(levelId: string): Promise<{
        questions: import("../question/question.entity").Question[];
        id: string;
        levelId: string;
        title: string;
        createdAt: Date;
    }>;
}
