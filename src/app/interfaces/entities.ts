export interface Item {
    id: number;
    name: String;
    category: Category;

}
export interface Category {
    id: number;
    label: String;
}

export interface User{
    id:number;
    token:string;
    email:string;
    username:string;
    name:{
        firstname:string,
        lastname:string
    };
    address:{
        city:string;
        street:string;
        addressnumber:number;
        zipcode:string;
        geolocation:{
            lat:string,
            long:string
        };
        
    };
    phone:string;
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
    before_register:Date;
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
    contester:Contester[];
   
}

export interface Contester{
    id:number;
    name:string;
    score:number;
    penality:number;
    results:{
        res:string,
        sign:number
    }[];
    Rating:number
}

