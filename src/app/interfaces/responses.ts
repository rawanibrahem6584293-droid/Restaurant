export interface ItemListResponse {
    id: number;
    name: String;
    category: CategoryListResponse;
}


export interface CategoryListResponse {
    id: number;
    label: String;
}

export interface userResponse{
    id:number;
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
