import { QuestionType, AnswerChoice } from '@prisma/client';
export declare class Question {
    id: string;
    quizId: string;
    emotionId: string;
    questionType: QuestionType;
    mediaUrl?: string;
    optionA: string;
    optionB: string;
    optionC?: string;
    optionD?: string;
    correctAnswer: AnswerChoice;
    hintText?: string;
    hintMediaUrl?: string;
    constructor(data: Partial<Question>);
}
