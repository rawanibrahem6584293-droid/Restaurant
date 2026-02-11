import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { catchError } from 'rxjs';
import { AuthService } from 'src/app/Services/auth.service';
import { User } from 'src/app/interfaces/entities';
import { createUserRequest, creatrLoginRequest } from 'src/app/interfaces/requests';

@Component({
  selector: 'app-sign-up',
  templateUrl:'./sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit{
  
  isSignDivVisiable: boolean  = true;

  person_Name = "";
  person_Email = "";
  person_Password="";
  person_Phone="";


  login_UserName="";
  login_Password="";



  myform: any;
  constructor(private formBuilder: FormBuilder,
    private router: Router,
    private userService:AuthService,
    private spinner:NgxSpinnerService){

    this.myform = this.formBuilder.group({
  
      name:new FormControl('', [Validators.required]),
      email:new FormControl('', [Validators.required ,Validators.email]),
      password:new FormControl('', [Validators.required]),
      phone:new FormControl('', [Validators.required]),
  
      })
  }

  ngOnInit(): void {
     
  }


  onRegister() {
    this.spinner.show();
    const user:createUserRequest={
      email:this.person_Email,
      username:this.person_Name,
      password:this.person_Password,
      name:{
        firstname:'mm',
        lastname:'rr'
      },
      address:{
        city:'syria',
        street:'tttt',
        addressnumber:3,
        zipcode:'ee-123',
        geolocation:{
            lat:'-37.3159',
            long:'81.1496'
        }},
        phone:this.person_Phone
    }

    this.userService.createUser(user).subscribe(
      res=>{
        console.log(res);
        console.log('user signed up');
        this.spinner.hide();
        alert('Registration Success');

      }
      
      ,error=>{
        alert('register error');
        this.spinner.hide();
      }
    )
 

  
    
 
  }

  onLogin() {
    this.spinner.show();
const user_Login:creatrLoginRequest={
  username:this.login_UserName,
  password:this.login_Password
};

this.userService.loginUser(user_Login).subscribe((res:any) => {
  console.log(res)
  localStorage.setItem('token',res.token);
  this.router.navigate(['/contests'])

},error=>{
  alert('user Not found');
  this.spinner.hide();
})


  }

}




