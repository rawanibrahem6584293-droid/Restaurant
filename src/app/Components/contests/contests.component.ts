import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ContestServiceService } from 'src/app/Services/Contests/contest-service.service';
import { AvailableContest, Contests } from 'src/app/interfaces/entities';


@Component({
  selector: 'app-contests',
  templateUrl: './contests.component.html',
  styleUrls:['./contests.component.css']
})
export class ContestsComponent {
availableContest:AvailableContest[]=[];
contests:Contests[]=[];
//myId:number=0;

  constructor(private conServise:ContestServiceService, private route:Router ){
this.availableContest=conServise.availlableContests;
this.contests=conServise.contests;
  }

  getWeeks(date:Date){
 // let  result=date/7;

 // let x= Math.trunc(result);
  // return x;
const x=date.getMonth();

const week=x*4;

return week;

  }

  getDays(date:Date){
   // let y=date%7;
   const d=date.getDay();
   // return y;
   return d;

  }



  finalContest(id:number){
this.conServise.theId=id;
this.route.navigate(['final-standing']);
console.log(this.conServise.theId)
  }

  participantContest(id:number){
    this.conServise.patricipantContestId=id;
    this.route.navigate(['particpants']);
    console.log('dsfgdfgfdhfhffd')
    console.log(this.conServise.patricipantContestId);

  }
}
