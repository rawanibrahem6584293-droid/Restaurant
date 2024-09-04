import { Component } from '@angular/core';
import { FormBuilder, Validators,FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css']
})
export class ForgetPasswordComponent {

  forgetForm: any;
 
  constructor(private forgetFormBuilder: FormBuilder,private router:Router, private authService:AuthService,private spinner:NgxSpinnerService){

    this.forgetForm = this.forgetFormBuilder.group({
  
      email:new FormControl('', [Validators.required,Validators.email]),

  
      })
  }
  submit(){
    this.spinner.show();
    console.log(this.forgetForm.value);
    this.authService.sendEmail(this.forgetForm.value.email).subscribe(
      res=>{
        console.log(res);
        this.spinner.hide();
        alert("email send successfully");
        const tok=localStorage.getItem("token")
        this.router.navigate(['reset/'+tok]);

      }
      
      ,error=>{
        alert(' email not found');
        this.spinner.hide();
      }
    )
    

  }

}
