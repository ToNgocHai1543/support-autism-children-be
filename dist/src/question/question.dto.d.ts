import { QuestionType, AnswerChoice } from '@prisma/client';
export declare class CreateQuestionDto {
    quizId: string;
    emotionId: string;
    content: string;
    questionType: QuestionType;
    mediaUrl?: string;
    optionA: string;
    optionB: string;
    optionC?: string;
    optionD?: string;
    correctAnswer: AnswerChoice;
    hintText?: string;
    hintMediaUrl?: string;
}
