import { Question } from '../question/question.entity';
export declare class Quiz {
    id: string;
    levelId: string;
    title: string;
    createdAt: Date;
    questions?: Question[];
}
