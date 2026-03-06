import { Quiz } from '@prisma/client';
export declare class Level {
    id: string;
    name: string;
    description?: string;
    difficulty: number;
    requiredPoints: number;
    quizzes: Quiz[];
}
