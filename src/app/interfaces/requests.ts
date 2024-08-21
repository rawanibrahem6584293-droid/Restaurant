export interface CreateItemRequest {
    categoryId: number;
    name: String;
}

export interface CreateCategoryRequest {
    label: String;
}

export interface createUserRequest{
    email:string;
    username:string;
    password:string;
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
export interface creatrLoginRequest{
    username:string,
    password:string
}