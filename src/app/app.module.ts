import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ContestsComponent } from './Components/contests/contests.component';
import { FinalContestComponent } from './Components/final-contest/final-contest.component';
import { ParticpantsComponent } from './Components/particpants/particpants.component';

@NgModule({
  declarations: [
    AppComponent,
    ContestsComponent,
    FinalContestComponent,
    ParticpantsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
