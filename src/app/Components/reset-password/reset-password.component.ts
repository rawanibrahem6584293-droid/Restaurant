import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormControl, Validators ,AbstractControl} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  resetForm: any;
  activatedRoute=inject(ActivatedRoute);
  
  //routerr=inject(Router);
  constructor(private resetFormBuilder: FormBuilder,private router:Router,private autServices:AuthService,private spinner:NgxSpinnerService){

    this.resetForm = this.resetFormBuilder.group({
  
      password:new FormControl('', [Validators.required]),
      confirmPassword:new FormControl('', [Validators.required]),
      },
      {
       Validator:ConfirmPasswordValidator.MatchPassword
      }
      )
  }
  token!:String;
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(val=>{
      this.token=val['token'];
      console.log(this.token);
    })
      
  }
  reset(){
    this.spinner.show();
    console.log(this.resetForm.value);
    const tok=localStorage.getItem("token");
    let resObj={
      token:localStorage.getItem("token"),
      password:this.resetForm.value.password
    }

    this.autServices.resetPassword(resObj).subscribe(
      res=>{
        console.log(res);
        this.spinner.hide();
        alert("reset password successfully");
        this.router.navigate(['/signup'])
      }
      
      ,error=>{
        alert(' an error accured');
        this.spinner.hide();
      }
    )

  }
}



//create custom validator
export class ConfirmPasswordValidator{
static MatchPassword(control:AbstractControl){
const password=control.get('password')?.value;
const confirmPassword=control.get('confirmPassword')?.value;
const currentErrors=control.get('confirmPassword')?.errors;
const confirmControl=control.get('confirmPassword');


if(compare (password,confirmPassword)){
confirmControl?.setErrors({...currentErrors,not_matching:true});
}
else{
  confirmControl?.setErrors({currentErrors,not_matching:false});
}


}}
function compare(password:string,confirmPassword:string) {
  return password == confirmPassword && confirmPassword !== ''
}