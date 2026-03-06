export declare class CreateLevelDto {
    name: string;
    description?: string;
    difficulty: number;
    requiredPoints?: number;
}
export declare class UnlockLevel {
    userId: string;
    levelId: string;
}
