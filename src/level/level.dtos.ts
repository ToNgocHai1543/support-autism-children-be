import { ApiProperty } from '@nestjs/swagger';

export class CreateLevelDto {
    name: string;
    description?: string;
    difficulty: number;
    requiredPoints?: number;
}

export class UnlockLevel {
    @ApiProperty({
        example: '8f92fb64-6a55-4c44-9a3f-ae2b9e1c1a10',
        description: 'ID của người dùng',
    })
    userId: string;

    @ApiProperty({
        example: '1',
        description: 'ID của level được mở khóa',
    })
    levelId: string;
}