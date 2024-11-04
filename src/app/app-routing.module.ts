import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContestsComponent } from './Components/contests/contests.component';
import { FinalContestComponent } from './Components/final-contest/final-contest.component';
import { ParticpantsComponent } from './Components/particpants/particpants.component';

const routes: Routes = [
  {path:"contests",component:ContestsComponent},
  {path:"final-standing",component:FinalContestComponent},
  {path:"particpants" , component:ParticpantsComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
