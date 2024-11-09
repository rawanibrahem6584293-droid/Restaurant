import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContestsComponent } from './Components/contests/contests.component';
import { FinalContestComponent } from './Components/final-contest/final-contest.component';
import { ParticpantsComponent } from './Components/particpants/particpants.component';

import { SignUpComponent } from './Components/sign-up/sign-up.component';
import { ForgetPasswordComponent } from './Components/forget-password/forget-password.component';
import { ResetPasswordComponent } from './Components/reset-password/reset-password.component';

const routes: Routes = [
  {path:"contests",component:ContestsComponent},
  {path:"final-standing",component:FinalContestComponent},
  {path:"particpants" , component:ParticpantsComponent},

{path:'signup',component:SignUpComponent},
{path:'forget-password',component:ForgetPasswordComponent},
{path:'reset/:token',component:ResetPasswordComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
