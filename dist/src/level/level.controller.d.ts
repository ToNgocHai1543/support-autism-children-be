import { LevelService } from './level.service';
import { CreateLevelDto, UnlockLevel } from './level.dtos';
export declare class LevelController {
    private readonly levelService;
    constructor(levelService: LevelService);
    create(dto: CreateLevelDto): Promise<{
        id: string;
        name: string;
        description: string | null;
        difficulty: number;
        requiredPoints: number;
    }>;
    unlockLevel(dto: UnlockLevel): Promise<{
        id: string;
        userId: string;
        levelId: string;
    }>;
    findAllUnlockedLevels(req: any): Promise<{
        id: string;
        name: string;
        unlocked: boolean;
    }[]>;
    findOne(id: string, req: any): Promise<{
        id: string;
        title: string;
        attempts: {
            maxScore: number;
            attemptsCount: number;
        }[];
    }[]>;
}
