export interface Item {
    id: number;
    name: String;
    category: Category;

}
export interface Category {
    id: number;
    label: String;
}
export interface Submission{

}

export interface Problem{
    id:number;
    contestId:number;
    type:String;
    type1:String;
    points:number;
    submissions:Submission[];
    acceptsSubmissions:String[];

}

export interface AvailableContest{
    id:number;
    name:String;
    problems:Problem[];
    writers:String[];
    start:Date;
    length:number;
    before_start:number;
    before_register:number;
}

export interface Contests{
    id:number;
    name:String;
    problems:Problem[];
    writers:String[];
    start:Date;
    length:number;
    contestants:number;
    outOfCompetition:number;
    allParticipant:number;
    contester:Contester[]
}

export interface Contester{
    id:number;
    name:string;
    score:number;
    penality:number;
    results:{
        res:string,
        sign:number
    }[]
}
