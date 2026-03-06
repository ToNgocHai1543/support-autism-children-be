import { PrismaService } from '../prisma/prisma.service';
import { CreateLevelDto, UnlockLevel } from './level.dtos';
export declare class LevelService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateLevelDto): Promise<{
        id: string;
        name: string;
        description: string | null;
        difficulty: number;
        requiredPoints: number;
    }>;
    findAll(): Promise<({
        quizzes: {
            id: string;
            levelId: string;
            title: string;
            createdAt: Date;
        }[];
    } & {
        id: string;
        name: string;
        description: string | null;
        difficulty: number;
        requiredPoints: number;
    })[]>;
    unlockLevel(dto: UnlockLevel): Promise<{
        id: string;
        userId: string;
        levelId: string;
    }>;
    findAllLevelsByUserId(userId: string): Promise<{
        id: string;
        name: string;
        unlocked: boolean;
    }[]>;
    findOne(id: string): Promise<{
        quizzes: {
            id: string;
            levelId: string;
            title: string;
            createdAt: Date;
        }[];
    } & {
        id: string;
        name: string;
        description: string | null;
        difficulty: number;
        requiredPoints: number;
    }>;
    getAllQuizByLevelId(userId: string, levelId: string): Promise<{
        id: string;
        title: string;
        attempts: {
            maxScore: number;
            attemptsCount: number;
        }[];
    }[]>;
}
