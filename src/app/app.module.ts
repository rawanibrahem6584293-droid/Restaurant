import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import{BrowserAnimationsModule}from '@angular/platform-browser/animations';
import {NgxSpinnerModule}from "ngx-spinner";

import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SignUpComponent } from './Components/sign-up/sign-up.component';
import { ForgetPasswordComponent } from './Components/forget-password/forget-password.component';
import { ResetPasswordComponent } from './Components/reset-password/reset-password.component';
import { ContestsComponent } from './Components/contests/contests.component';
import { ParticpantsComponent } from './Components/particpants/particpants.component';
import { FinalContestComponent } from './Components/final-contest/final-contest.component';

@NgModule({
  declarations: [
    AppComponent,
    SignUpComponent,
    ForgetPasswordComponent,
    ResetPasswordComponent,
    ContestsComponent,
    ParticpantsComponent,
    FinalContestComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    NgxSpinnerModule.forRoot({type:'square-jelly-box'}),
    
  ],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
