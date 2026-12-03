export interface Evaluation {
    name: string;
    link: string;
    judgeModel: string;
}

export interface Model {
    name: string;
    provider: string;
}


export interface Performance {
    model: Model;
    eval: Evaluation;
    score: number;
    total: number;
}