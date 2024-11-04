import { Component } from '@angular/core';
import { ContestServiceService } from 'src/app/Services/Contests/contest-service.service';
import { Contester, Contests } from 'src/app/interfaces/entities';


@Component({
  selector: 'app-final-contest',
  templateUrl: './final-contest.component.html',
  styleUrls: ['./final-contest.component.css','../../../assets/css/moreStyle.css']
})
export class FinalContestComponent {

  contests:Contests[]=[];
  id:number=0
  myId:number=0;

  constructor(private conServise:ContestServiceService){
    this.contests=conServise.contests;
    this.id=conServise.theId;
    this.myId=this.id-1;

  }


}
