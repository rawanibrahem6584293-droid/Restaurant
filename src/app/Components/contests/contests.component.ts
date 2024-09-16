import { Component } from '@angular/core';
import { AvailableContest, Contests } from 'src/app/interfaces/entities';

@Component({
  selector: 'app-contests',
  templateUrl: './contests.component.html',
  styleUrls:['./contests.component.css']
})
export class ContestsComponent {

 contests:Contests[]=[{id:1,
  name:"Codeforces Round (Div. 2)",
  problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
  writers:["bbbb","gggg"],
  start:new Date("2/14/2024"),
  length:40,
  contestants:400,
  outOfCompetition:200,
  allParticipant:200
},
{id:2,
  name:"Codeforces Round (Div. 2)",
  problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
  writers:["bbbb","gggg"],
  start:new Date("4/14/2024"),
  length:40,
  contestants:400,
  outOfCompetition:200,
  allParticipant:200
},
{id:3,
  name:"Codeforces Round (Div. 2)",
  problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
  writers:["bbbb","gggg"],
  start:new Date("12/6/2024"),
  length:20,
  contestants:400,
  outOfCompetition:200,
  allParticipant:200
}
]


availlableContests:AvailableContest[]=[
  {id:1,
    name:"Codeforces Round (Div. 3)",
    problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
    writers:["bbbb","gggg","jjjj"],
    start:new Date("10/13/2024"),
    length:40,
    before_start:15,
    before_register:5
  },
  {id:2,
    name:"Codeforces Round (Div. 3)",
    problems:[{  id:1,contestId:1,type:"Algorithms",type1:"coding",points:3,submissions:[],acceptsSubmissions:[" ",""]}],
    writers:["bbbb","gggg"],
    start:new Date("3/1/2025"),
    length:33,
    before_start:17,
    before_register:7
  },

]
  constructor(){}

  getWeeks(date:number){
  let  result=date/7;

  let x= Math.trunc(result);
   return x;
  }

  getDays(date:number){
    let y=date%7;
   
    return y;

  }
}
