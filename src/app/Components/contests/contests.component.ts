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

  constructor(private conServise:ContestServiceService, private route:Router){
this.availableContest=conServise.availlableContests;
this.contests=conServise.contests;
  }

  getWeeks(date:number){
  let  result=date/7;

  let x= Math.trunc(result);
   return x;
  }

  getDays(date:number){
    let y=date%7;
   
    return y;

  }

  finalContest(id:number){
this.conServise.theId=id;
this.route.navigate(['final-standing']);
console.log(this.conServise.theId)
  }
}
