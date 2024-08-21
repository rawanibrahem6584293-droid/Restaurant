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
