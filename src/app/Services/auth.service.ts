import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../interfaces/entities';
import { createUserRequest, creatrLoginRequest } from '../interfaces/requests';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient) { }

  createUser(model:createUserRequest){
    return this.http.post('https://fakestoreapi.com/users', model);


  }

  loginUser(model:creatrLoginRequest){
    return this.http.post('https://fakestoreapi.com/auth/login',model);
  }
}
