import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        name: string;
        birthDate: Date | null;
        avatarUrl: string | null;
        email: string;
        password: string;
        totalPoints: number;
        streakDays: number;
        accuracyRate: number;
        totalPracticeMinutes: number;
        currentLevel: number;
        lastActiveDate: Date | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        birthDate: Date | null;
        avatarUrl: string | null;
        email: string;
        totalPoints: number;
        streakDays: number;
        accuracyRate: number;
        totalPracticeMinutes: number;
        currentLevel: number;
        lastActiveDate: Date | null;
    }[]>;
    findOne(id_user: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        name: string;
        birthDate: Date | null;
        avatarUrl: string | null;
        email: string;
        totalPoints: number;
        streakDays: number;
        accuracyRate: number;
        totalPracticeMinutes: number;
        currentLevel: number;
        lastActiveDate: Date | null;
        unlockedLevels: {
            id: string;
            userId: string;
            levelId: string;
        }[];
        attemptQuizzes: {
            id: string;
            userId: string;
            quizId: string | null;
            startTime: Date;
            endTime: Date | null;
            maxScore: number;
            attemptsCount: number;
        }[];
        practices: {
            id: string;
            userId: string;
            emotionId: string;
            startTime: Date;
            endTime: Date | null;
            attemptsCount: number;
            correctCount: number;
        }[];
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id_user: string, updateUserDto: UpdateUserDto): import("@prisma/client").Prisma.Prisma__UserClient<{
        name: string;
        birthDate: Date | null;
        avatarUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id_user: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        name: string;
        email: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
