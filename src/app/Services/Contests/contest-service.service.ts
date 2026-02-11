import { Injectable } from '@angular/core';
import { ContestsComponent } from 'src/app/Components/contests/contests.component';
import { AvailableContest, Contests } from 'src/app/interfaces/entities';

@Injectable({
  providedIn: 'root'
})
export class ContestServiceService {
  theId:number=0;
  patricipantContestId:number=0;
  constructor() { 
   // this.theId=contestcomp.myId
  }
  
  contests:Contests[]=[{id:1,
    name:"Codeforces Round (Div. 2)",
    problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
    writers:["bbbb","gggg"],
    start:new Date("2/14/2025"),
    length:40,
    contestants:400,
    outOfCompetition:200,
    allParticipant:200,
    contester:[
      {id:1,name:"blueships", score:9,penality:378, results:[{res:"00:00",sign:0},{res:"00:03",sign:0},{res:"00:05",sign:0},{res:"00:18",sign:0},{res:"00:18",sign:0},{res:"00:27",sign:0},{res:"01:05",sign:0},{res:"01:49",sign:0},{res:"02:13",sign:0}],Rating:490},
      {id:2,name:"HinMint", score:7,penality:205, results:[{res:"00:02",sign:0},{res:"00:08",sign:0},{res:"00:19",sign:0},{res:"00:34",sign:0},{res:"00:14",sign:0},{res:"00:40",sign:0},{res:"01:28",sign:0}],Rating:560},
      {id:3,name:"Peralta", score:7,penality:217, results:[{res:"00:01",sign:0},{res:"00:04",sign:0},{res:"00:30",sign:0},{res:"00:15",sign:0},{res:"00:24",sign:0},{res:"00:56",sign:0},{res:"01:32",sign:2}],Rating:790},
    ]
  },
  {id:2,
    name:"Codeforces Round (Div. 2)",
    problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
    writers:["bbbb","gggg"],
    start:new Date("4/14/2025"),
    length:40,
    contestants:400,
    outOfCompetition:200,
    allParticipant:200,
    contester:[
      {id:1,name:"blueships", score:9,penality:378, results:[{res:"00:00",sign:0},{res:"00:03",sign:0},{res:"00:05",sign:0},{res:"00:18",sign:0},{res:"00:18",sign:0},{res:"00:27",sign:0},{res:"01:05",sign:0},{res:"01:49",sign:0},{res:"02:13",sign:0}],Rating:956},
      {id:2,name:"HinMint", score:7,penality:205, results:[{res:"00:02",sign:0},{res:"00:08",sign:0},{res:"00:19",sign:0},{res:"00:34",sign:0},{res:"00:14",sign:0},{res:"00:40",sign:0},{res:"01:28",sign:0},{res:"",sign:1}],Rating:320},
      {id:3,name:"Peralta", score:7,penality:217, results:[{res:"00:01",sign:0},{res:"00:04",sign:0},{res:"00:30",sign:0},{res:"00:15",sign:0},{res:"00:24",sign:0},{res:"00:56",sign:0},{res:"01:32",sign:2}],Rating:852},
      {id:4,name:"Dheerajgandi", score:7,penality:267, results:[{res:"00:01",sign:0},{res:"00:04",sign:0},{res:"00:30",sign:0},{res:"00:15",sign:0},{res:"00:24",sign:0},{res:"00:56",sign:0},{res:"01:32",sign:2}],Rating:40},
    ]
  },
  {id:3,
    name:"Codeforces Round (Div. 2)",
    problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
    writers:["bbbb","gggg"],
    start:new Date("12/6/2024"),
    length:20,
    contestants:400,
    outOfCompetition:200,
    allParticipant:200,
    contester:  [
    {id:1,name:"blueships", score:9,penality:378, results:[{res:"00:00",sign:0},{res:"00:03",sign:0},{res:"00:05",sign:0},{res:"00:18",sign:0},{res:"00:18",sign:0},{res:"00:27",sign:0},{res:"01:05",sign:0},{res:"01:49",sign:0},{res:"02:13",sign:0}],Rating:561},
    {id:2,name:"HinMint", score:7,penality:205, results:[{res:"00:02",sign:0},{res:"00:08",sign:0},{res:"00:19",sign:0},{res:"00:34",sign:0},{res:"00:14",sign:0},{res:"00:40",sign:0},{res:"01:28",sign:0}],Rating:370},
    {id:3,name:"Peralta", score:7,penality:217, results:[{res:"00:01",sign:0},{res:"00:04",sign:0},{res:"00:30",sign:0},{res:"00:15",sign:0},{res:"00:24",sign:0},{res:"00:56",sign:0},{res:"01:32",sign:2}],Rating:320},
  ]
  }
  ]
  
  
  availlableContests:AvailableContest[]=[
    {id:1,
      name:"Codeforces Round (Div. 3)",
      problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
      writers:["bbbb","gggg","jjjj"],
      start:new Date("5/15/2025"),
      length:40,
      before_start:15,
      before_register:new Date("5/13/2025")
    },
    {id:2,
      name:"Codeforces Round (Div. 3)",
      problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
      writers:["bbbb","gggg"],
      start:new Date("3/1/2025"),
      length:33,
      before_start:17,
      before_register:new Date("2/29/2025")
    },
  
  ]
}
