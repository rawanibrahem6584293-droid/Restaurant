import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ContestServiceService } from 'src/app/Services/Contests/contest-service.service';
import { Contests } from 'src/app/interfaces/entities';

@Component({
  selector: 'app-particpants',
  templateUrl: './particpants.component.html',
  styleUrls: ['./particpants.component.css']
})
export class ParticpantsComponent {

  contests:Contests[]=[];
  id:number=0
  partecipantId:number=0;

  constructor(private conServise:ContestServiceService, private route:Router ){
    this.contests=conServise.contests;
    this.id=conServise.patricipantContestId;
    this.partecipantId=this.id-1;
  }
}
