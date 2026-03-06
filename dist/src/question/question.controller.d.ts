import { QuestionService } from './question.service';
import { CreateQuestionDto } from './question.dto';
export declare class QuestionController {
    private readonly questionService;
    constructor(questionService: QuestionService);
    create(dto: CreateQuestionDto): Promise<{
        id: string;
        mediaUrl: string | null;
        questionType: import("@prisma/client").$Enums.QuestionType;
        content: string;
        optionA: string;
        optionB: string;
        optionC: string | null;
        optionD: string | null;
        correctAnswer: import("@prisma/client").$Enums.AnswerChoice;
        hintText: string | null;
        hintMediaUrl: string | null;
        quizId: string;
        emotionId: string;
    }>;
    findAll(): Promise<{
        id: string;
        mediaUrl: string | null;
        questionType: import("@prisma/client").$Enums.QuestionType;
        content: string;
        optionA: string;
        optionB: string;
        optionC: string | null;
        optionD: string | null;
        correctAnswer: import("@prisma/client").$Enums.AnswerChoice;
        hintText: string | null;
        hintMediaUrl: string | null;
        quizId: string;
        emotionId: string;
    }[]>;
    findAllByQuiz(quizId: string): Promise<{
        id: string;
        mediaUrl: string | null;
        questionType: import("@prisma/client").$Enums.QuestionType;
        content: string;
        optionA: string;
        optionB: string;
        optionC: string | null;
        optionD: string | null;
        correctAnswer: import("@prisma/client").$Enums.AnswerChoice;
        hintText: string | null;
        hintMediaUrl: string | null;
        quizId: string;
        emotionId: string;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        mediaUrl: string | null;
        questionType: import("@prisma/client").$Enums.QuestionType;
        content: string;
        optionA: string;
        optionB: string;
        optionC: string | null;
        optionD: string | null;
        correctAnswer: import("@prisma/client").$Enums.AnswerChoice;
        hintText: string | null;
        hintMediaUrl: string | null;
        quizId: string;
        emotionId: string;
    }>;
}
