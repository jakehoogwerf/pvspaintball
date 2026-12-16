(()=>{var vt=n=>n>=22?18:14,Ed=["School Playground","Shopping Centre","School Hall","Rooftop Rumble","Beach Excursion","Giant Staffroom","School Camp","Australian Outback","Medieval Castle","Trampoline Park","Airport","School Car Park"],Uh=["Swings knock passing units aside","Escalators pull units up the central aisles","The stage collapses after 12 seconds","Mind the gaps between roofs","Waves pull teams toward the sea","Coffee spills erupt around the tables","Tree falls scatter nearby squads","Emus stampede through the centre","The castle gate gives way after 10 seconds","Bounce pads launch units","Conveyors move units sideways","Traffic sweeps along the central lane"],Ad=["Regional Director","Inspector","Infinite Photocopier","Relief Teacher","School Bus","Megachicken","Curriculum Coordinator","Giant Kindergarten Teacher","IT Overlord","Education Minister"],Nh=["Calls principals","Silences abilities","Copies allies","Changes role","Ploughs through crowds","Hatches chicks","Scrambles rivals","Throws squads","Hijacks bots","Cuts next budget"],Cd=["School Wars","King of the Hill","Protect the Principal","Mystery Army","Evolution","Boss Rush","Battle Royale","Auction","Defend the School","Sudden Death","Clone Wars","Underdog","Draft"],Fh=["Claim 54 districts. Take turns choosing a target. Save your formation for defence. A final showdown on day two decides the championship.","Hold the centre for 15 seconds or lead on time.","Keep your gold-crowned Principal alive.","Your roster is drawn at lock-in. Placement and orders stay yours.","Survivors earn health and power. Reuse their unit type and slot.","Boss waves join both sides every 12 seconds. Survive longer than your rival.","Two roaming computer patrols attack both schools.","Bid on four elite recruits. Only the winner can deploy each lot. Basic staff stay available.","Blue defends the school for 45 seconds. Red must knock down the keep.","The safe zone shrinks every second.","Choose one unit type and fill your ranks.","Each consecutive defeat grants an extra 350 credits.","Alternate picks from a shared pool. Deploy only your three chosen types."];function Oh(n){return n.revision=0,n.picks=[[],[]],n.bids=[0,0],n.actor=(n.round-1)%2,n.phase="",n.mode===4&&(n.round===1&&(n.lands=Array.from({length:54},(e,t)=>t%9===0?0:t%9===8?1:-1),n.build=[[],[]],n.garrisons={},n.started=Date.now(),n.last=n.started),n.phase="attack",n.target=-1),(n.mode===16||n.mode===11)&&(n.phase=n.mode===16?"draft":"bid",n.pool=Array.from({length:10},(e,t)=>n.mode===16?(n.round*13+t*7)%60:90+(n.round+t)%10),n.offer=0,n.lot=0),n}function Bh(n,e,t,i=Date.now()){let s=structuredClone(n);if(!s.phase||e!==s.actor||!Number.isInteger(t))throw Error("Wait for the other school.");if(s.phase==="attack"){if(t===54){if(i-s.started<864e5)throw Error("Championship opens after 24 hours.");s.final=!0,s.map=30}else{if(t<0||t>=54||s.lands[t]===e)throw Error("Choose a neutral or rival district.");s.target=t,s.map=(t+22)%An.length}for(let r of[0,1])s.bank[r]=Math.min(2400,s.bank[r]+Math.max(0,Math.floor((i-s.last)/6e5))*(25+s.build[r].length*5));s.last=i,s.phase=""}else if(s.phase==="draft"){if(!s.pool.includes(t))throw Error("Pick from the pool.");s.pool.splice(s.pool.indexOf(t),1),s.picks[e].push(t),s.pool.length===4&&(s.phase="")}else if(t===0)s.offer&&(s.picks[1-e].push(s.pool[s.lot]),s.bids[1-e]+=s.offer),s.offer=0,++s.lot===4&&(s.phase="");else if(t===1&&s.bids[e]+s.offer+50<=s.budget-200)s.offer+=50;else throw Error("Pass or keep 200 for deployment.");return s.actor=1-e,s.revision++,s}function xs(n,e,t){return n.edition!==13&&t>=90?!1:n.mode===16||n.mode===11&&t>=90?n.picks[e].includes(t):!0}var yr=["School staff","Students","Australia","Medieval","Ancient","Nordic","Fantasy","Undead","Pirates","Prehistoric","Future","Animals","Modern","Divine","Secret","Buildings","Custom","Warband","Science Fair","Mythic","Playground","Staffroom","Legends"],ms=[[82,15,1.05,2.4,9,.85,70,"Front line"],[172,19,1.25,1.53,12,1.06,145,"Guard"],[58,18,5.5,1.82,15,.9,130,"Long range"],[76,12,4.6,1.8,13,.95,160,"Heals allies"],[315,40,1.7,1.35,17,1.48,315,"Heavy push"],[80,23,1.1,3.65,9,.88,125,"Rush"],[85,24,4.7,1.6,20,1,215,"Area burst"],[160,15,3.1,1.42,14,1.1,250,"Summons allies"],[245,0,0,0,20,1,65,"Blocks movement"],[165,18,6,0,15,1,190,"Watch tower"],[120,13,4,0,16,1,145,"Healing shrine"],[60,55,1,0,1,1,60,"One-use trap"],[220,0,0,0,60,1,245,"Recruitment hall"],[550,16,5,0,16,1.5,0,"Keep"],[185,0,0,0,20,1,110,"Protective field"],[95,0,0,0,20,1,95,"Income next round"],[74,21,1.1,2.7,10,.86,150,"Leaps to back line"],[160,26,1.35,2.25,14,1.28,235,"Charges & tramples"],[120,30,10,.75,30,1.38,230,"Siege lob"],[130,14,1.25,2.5,8,1.05,180,"Whirlwind"],[76,18,5,1.6,15,.98,175,"Chain zap"],[62,72,.9,3.1,1,.92,120,"Explodes"],[78,17,5,1.6,14,.95,155,"Freezes"],[110,8,4.5,1.6,15,1,160,"Shields allies"],[80,24,1,2.2,9,.8,140,"Teleports"],[84,17,4.2,1.8,13,.92,150,"Pulls enemies"],[95,16,1.1,2.4,10,.9,140,"Rages when hurt"],[72,10,4.4,1.7,26,.95,165,"Poison cloud"],[380,34,1.5,1.1,18,1.6,340,"Ground stomp"],[120,15,3.6,1.9,14,1,150,"Whistle stun"]],Rd=[["PE Coach","School Nurse","Principal","Art Teacher"],["Class Clown","Prefect","Tablet Kid","Exchange Student"],["Bin Chicken","Kangaroo","Emu","Outback Giant"],["Squire","Royal Guard","Court Jester","Queen"],["Runner","Legionnaire","Oracle","Colossus"],["Raider","Shield Bearer","Storm Caller","Frost Giant"],["Goblin","Forest Sprite","Wizard","Dragon"],["Skeleton","Spectre","Necromancer","Bone Giant"],["Deckhand","Parrot","Captain","Sea Monster"],["Gatherer","Raptor","Stone Caller","Mammoth"],["Mini Bot","Hover Drone","Mechanic","Mech"],["Chicken","Cheetah","Gorilla","Elephant"],["Courier","Rescuer","Medic","Sky Drone"],["Cherub","Guardian","Thunder God","Titan"],["Rubber Duck","Printer Jam","Giant Stapler","The Superintendent"],["Barricade","Bell Tower","Shrine","Glue Trap","Staff Tent","Force Field","Treasury"]],Id=[[5,3,4,6],[0,1,2,5],[0,5,2,4],[0,1,2,7],[5,1,3,4],[0,1,6,4],[0,3,6,4],[0,5,7,4],[0,5,2,6],[0,5,6,4],[0,2,3,4],[0,5,1,4],[5,1,3,2],[3,1,6,4],[0,6,4,7],[8,9,10,11,12,14,15]];function vr(n,e,t,i,s,r,a,o=0){let[,,,,c,,l,h]=ms[t];return{name:n,f:e,r:t,hp:i,dmg:s,speed:r,size:a,cd:c,cost:l,trait:h,range:ms[t][2],look:o}}var Ke=[...Rd.flatMap((n,e)=>n.map((t,i)=>{let s=Id[e][i],[r,a,,o,,,]=ms[s],c=ms[s][5],l=vr(t,e,s,r+e%3*5,a+(s<8?e%3:0),o,c,i);return l.cost+=5*(e%3),l})),...[["Ninja",17,16,74,21,2.7,.86,140],["Berserker",17,19,130,14,2.5,1.05,195],["Jousting Knight",17,17,190,28,2.25,1.3,205],["Trebuchet",17,18,150,40,.7,1.42,200],["Volcano Kid",18,21,55,58,3,.92,150],["Tesla Teacher",18,20,76,17,1.6,.98,185],["Ride-on Mower",18,17,185,26,2.5,1.25,180],["Balloon Launcher",18,18,120,32,.85,1.3,170],["Frost Witch",19,22,85,21,1.6,.95,140],["Bubble Monk",19,23,110,8,1.6,1,160],["Blink Imp",19,24,85,24,2.2,.8,145],["Stone Giant",19,28,380,34,1.1,1.6,310],["Yo-yo Kid",20,25,84,17,1.8,.92,150],["Sugar Rush Kid",20,26,95,16,2.4,.9,140],["Stink Bomber",20,27,72,10,1.7,.95,155],["Hall Monitor",20,29,120,15,1.9,1,150],...["Substitute Teacher","Kindergarten Teacher","IT Technician","Deputy Principal","Canteen Lady","Librarian","Union Rep"].map((n,e)=>[n,21,[0,7,2,1,2,4,1][e],e===0?85:140,16,2,.98,[65,245,180,185,155,190,175][e]])].map(([n,e,t,i,s,r,a,o],c)=>{let l=vr(n,e,t,i,s,r,a,c%4);return l.cost=o,l})];Ke.push(...Ad.map((n,e)=>({...vr(n,22,[4,2,1,4,17,7,2,28,20,4][e],510+e*12,39,1.55,1.85,e%4),boss:e+1,cost:750+25*e,trait:Nh[e]})));var kh=67,Dh=vr("Keep",15,13,550,16,0,1.5),sa=["Advance","Hold","Left flank","Right flank","Weakest","Largest","Guard","Retreat","Delay 5s"],Po=["None","Healing rain","Speed surge","Reinforcements","Duck drop"],An=["Green Commons","Old Town","Glacier Gap","Sun Temple","Lava Run","Pine Hollow","Sky Islands","Grand Arena","Port Royale","Neon Plaza","Westside High","The Arcade","Red Centre","Staffroom","Twin Castles","Frozen Lake","Lava Crater","Muddy Oval","Cliffside Bridge","Thunder Plains","Jungle Ruins","Moon Base",...Ed],gs=15,Pd=[{zones:[[0,0,4.3,"ice"],[-7,-4.5,1.6,"ice"],[7,4.5,1.6,"ice"]],blocks:[[-2.6,-5.8,.7],[2.6,5.8,.7]]},{zones:[[0,-4.3,1.7,"lava"],[0,4.3,1.7,"lava"],[-5.5,.6,1.15,"lava"],[5.5,-.6,1.15,"lava"]],blocks:[[0,0,.9]]},{zones:[[-2.5,-3,1.9,"mud"],[2.5,3,1.9,"mud"],[0,0,1.5,"mud"],[-7,4,1.4,"mud"],[7,-4,1.4,"mud"]],blocks:[]},{zones:[[0,-5.3,2.3,"pit"],[0,5.3,2.3,"pit"]],blocks:[],wind:!0},{zones:[],blocks:[[-2,-4,.8],[2,4,.8],[0,0,.6]],storm:!0},{zones:[[-3,4.6,1.5,"mud"],[3,-4.6,1.5,"mud"]],blocks:[[-1.8,-1.6,.6],[1.8,1.6,.6],[-1.8,3,.6],[1.8,-3,.6],[0,-6,.75],[0,6,.75]]},{zones:[],blocks:[[-2.5,-2.2,.9],[2.5,2.2,.9]],moon:!0}],jn=["Skirmish","League","Siege","Conquest",...Cd],Lo=["No upgrade","Research","Fortify","Supply"],zh=["Crown","Headband","Horns","Wizard hat"];function _s(n){if(!n||!Number.isInteger(n.r)||n.r<0||n.r>7||![0,1,2,3].includes(n.look))throw Error("Choose a valid custom role.");for(let[t,i,s]of[["hp",40,360],["dmg",8,48],["speed",1,4],["size",.7,1.6]])if(!Number.isFinite(n[t])||n[t]<i||n[t]>s)throw Error("Invalid recruit stats");let e=vr(String(n.name||"Recruit").slice(0,20),16,n.r,n.hp,n.dmg,n.speed,n.size,n.look);e.cost=Math.ceil((40+n.hp*.49+n.dmg*3+n.speed*15+n.size*15+[0,26,60,80,50,15,95,140][n.r])/5)*5;for(let t of["tint","hair","gear","build","gait","mind","gift","bonus","eyes"])e[t]=Number.isInteger(n[t])&&n[t]>=0&&n[t]<=3?n[t]:0;return e.cost+=(e.gift?80:0)+(e.bonus?65:0)+(e.mind?25:0),e}function Mr(n){if(n>=22){let s=n-22,r=[],a=[];for(let o of[-1,1]){for(let c of[-4,4])r.push({x:o*(s===8?1:2.7),z:c,r:s===8?1.28:.74});[3,7,9,5].includes(s)&&a.push({x:o*4,z:o*2,r:1.42,k:s===3?"pit":s===9?"ice":"mud"})}return{blocks:r,zones:a,river:s===8,lanes:[0],wind:s===3}}if(n>=gs){let s=Pd[n-gs];return{river:!1,lanes:[-5,0,5],blocks:s.blocks.map(([r,a,o])=>({x:r,z:a,r:o})),zones:s.zones.map(([r,a,o,c])=>({x:r,z:a,r:o,k:c})),storm:!!s.storm,wind:!!s.wind,moon:!!s.moon}}let e=[],t=[2,4,6,8,14].includes(n),i=n===14?[0]:n===6?[-5,5]:[-5,0,5];for(let s of[-1,1])if(!t)for(let r=0;r<(n===7?1:3);r++)e.push({x:s*(1.6+(n+r)%3*.42),z:s*([-5,-1,4][r]+n%3-1),r:n===1||n===10?1.02:.72});return{river:t,lanes:i,blocks:e,zones:[]}}function Lt(n,e,t){return n===23||n===24?Math.abs(e)<4&&Math.abs(t)<4?.54:0:[0,3,5,12,20].includes(n)?Math.max(0,1.25-Math.abs(Math.abs(e)-6)*.28-Math.abs(t-3)*.17):0}var br=["Standard","Low gravity","Everyone is enormous","Tiny armies","10\xD7 knockback","Explosive eliminations","Double speed","Random mutations","Zombie infection","Unlimited budget","Mystery modifier","One giant vs army","Reinforcement waves"],Ld=["Tornado","Runaway bus","Volcano","Chicken invasion","Flash flood","UFO abduction","Lunch bell","Departmental inspection"];function Do(n=0,e=0,t=1800,i=!0,s=0,r=!1){if(!Number.isInteger(s)||!br[s])throw Error("Invalid modifier");if(!jn[n]||!An[e]||![1e3,1800,3e3,5e3].includes(t))throw Error("Invalid rules");return Oh({mode:n,careers:[{},{}],cuts:[0,0],streak:[0,0],map:e,budget:t,manual:!!i,rule:s,chaos:!!r,edition:13,surprise:n===7||r||s===10||s===7?crypto.getRandomValues(new Uint32Array(1))[0]:0,round:1,score:[0,0],bank:[0,0],tech:[0,0],fort:[0,0],lands:Array.from({length:24},(a,o)=>o%6===0?0:o%6===5?1:-1),target:8,done:!1})}var Si=(n,e)=>n.rule===9?1e6:n.budget+n.bank[e]-(n.bids?.[e]||0)-(n.cuts?.[e]||0)+(n.mode===4?n.lands.filter(t=>t===e).length*35:0)+(n.mode===3?n.lands.filter(t=>t===e).length*45:0),Ft=(n,e)=>e===-1?_s(n.custom):Ke[e],Wi=n=>n.list.reduce((e,[t])=>e+Ft(n,t).cost,0)+(n.perk?200:0);function Uo(n,e,t){if(!n||!Array.isArray(n.list)||!n.list.length||n.list.length>(e.edition===13?96:80)||!Number.isInteger(n.power)||!Number.isInteger(n.perk)||!Po[n.power]||!Lo[n.perk]||!Number.isInteger(n.at)||n.at<1||n.at>40)throw Error("Choose 1\u201396 units and valid orders.");if(e.rule===11&&!t&&(!Array.isArray(n.list[0])||n.list.length!==1||!Ft(n,n.list[0]?.[0])?.speed))throw Error("Deploy one mobile giant on Blue.");if(!e.manual&&n.power||n.perk&&![1,3,4].includes(e.mode))throw Error("That upgrade is disabled.");if(e.phase)throw Error("Complete the pre-battle choices first.");if(e.mode===14&&new Set(n.list.map(s=>s[0])).size!==1)throw Error("Choose only one unit type.");let i=new Set;for(let s of n.list){if(!Array.isArray(s)||s.length!==4||!s.every(Number.isInteger))throw Error("Invalid formation.");let[r,a,o,c]=s,l=a*100+o;if(!xs(e,t,r)||!Ft(n,r)||!sa[c]||a<4||a>vt(e.map)||o<-7||o>7||i.has(l)||(e.mode===2||e.mode===6||e.mode===12&&!t)&&a===vt(e.map)&&!o)throw Error("Check placement and remove overlaps.");i.add(l)}if(Wi(n)>Si(e,t))throw Error("Over budget.");return{school:String(n.school||"").slice(0,24),logo:String(n.logo||"").slice(0,4),taunt:String(n.taunt||"").slice(0,90),squads:n.list.map((s,r)=>[0,1,2,3].includes(n.squads?.[r])?n.squads[r]:0),list:n.list,custom:n.list.some(s=>s[0]===-1)?_s(n.custom):null,power:n.power,at:n.at,perk:n.perk}}function Vh(n,e,t,i={}){let s=JSON.parse(JSON.stringify(n));if(s.round++,t>=0&&s.score[t]++,[1,3,4].includes(n.mode))for(let r of[0,1]){let a=e[r],o=Si(n,r)-Wi(a);s.bank[r]=Math.min(850,Math.floor(o*.25)+a.list.filter(c=>Ft(a,c[0]).r===15).length*125+(a.perk===3?300:0)+(t===r?75:125)),a.perk===1&&(s.tech[r]=Math.min(5,s.tech[r]+1)),a.perk===2&&(s.fort[r]=Math.min(5,s.fort[r]+1))}if(n.mode===1&&(s.done=Math.max(...s.score)>=3),n.mode===3){t>=0&&(s.lands[n.target]=t),s.done=[0,1].some(o=>s.lands.filter(c=>c===o).length>=13)||s.round>24;let r=s.lands.map((o,c)=>({t:o,i:c})).filter(o=>o.t===-1),a=r.length?r:s.lands.map((o,c)=>({t:o,i:c})).filter(o=>o.t!==(t<0?n.round%2:t));s.target=a[n.round*7%a.length].i,s.map=s.target%gs}if(n.edition===13){for(let r of[0,1])s.cuts[r]=e[1-r].list.some(a=>a[0]===99)?150:0,s.streak[r]=t===1-r?n.streak[r]+1:0,n.mode===15&&(s.bank[r]=Math.min(1750,s.streak[r]*350)),n.mode===4&&(t===r&&n.target>=0&&(s.garrisons[n.target]=e[r].list.filter(a=>a[0]>=0&&a[0]<60).slice(0,4).map(a=>a[0]),s.lands[n.target]=r,s.build[1-r]=s.build[1-r].filter(a=>a!==n.target),s.build[r].push(n.target)),s.bank[r]+=s.build[r].reduce((a,o)=>a+[80,55,35][o%3],0),s.done=!!n.final||s.lands.filter(a=>a===r).length>=48||!!s.done);for(let r of i.roster||[]){let a=s.careers[r.i][r.key]??={name:r.name,kos:0,played:0,alive:0,deaths:0};a.played++,a.kos+=r.kills,a.alive=r.hp?a.alive+1:0,r.hp||a.deaths++,r.rival&&(a.rival=r.rival)}n.final&&(s.champion=t),s.done||Oh(s)}return s}var ps=(n,e)=>Math.max(-e,Math.min(e,n)),bi=n=>Math.round(n*1e3)/1e3;function Hh(n,e,t=!0){let i=(n.surprise||0)+9931+n.round*397+n.map*31,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,{river:r,lanes:a,blocks:o,zones:c,storm:l,wind:h,moon:u}=Mr(n.map),d=[],f=[],g=[],v=[],m=[],p=[],b=[],E=[0,0],y=L=>L?1:-1,I=n.rule===10?[1,2,3,4,5,6,7,8,11,12][Math.floor(s()*10)]:n.rule||0,R=[],P=[],U=[],T=[],M=[],D=n.edition===13,Y=[0,0],X=[],Z=n.edition>=8,ne=(L,K,W=2,C=-1)=>{t&&R.push({tick:A,label:L,id:K.id,x:K.x,z:K.z,rank:W,kind:C})},N=0,A=0,q=-1,he="Time limit",xe=0;function _e(L,K,W,C,S=0){let j=Math.round(K.hp*(1+n.fort[L]*.06));if(K.speed){let x=I===2?1.65:I===3?.55:I===7?.55+s()*1.25:1;K={...K,size:K.size*x,speed:K.speed*(I===6?2:I===7?.6+s()*1.4:1),dmg:I===7?Math.round(K.dmg*x):K.dmg},I===11&&!L&&!A&&(j*=12,K.size*=2.6,K.dmg*=5,K.range+=2)}g.push({...K,i:L,id:g.length,x:W,z:C,start:W,order:S,hp:j,max:j,next:A+Math.floor(s()*6),vx:0,vz:0,damage:0,kills:0,born:A,dir:L?-1:1,face:L?-1.571:1.571,y:0,vy:0,skill:0,rush:0,jump:null})}for(let L=0;L<2;L++){if(n.mode===4&&n.lands[n.target]===L)for(let[W,C]of(n.garrisons[n.target]||[]).entries())_e(L,Ke[C],y(L)*13,-6+W*4,6);n.mode===6&&_e(L,{...Ke[2],leader:!0,hp:410,speed:.55},y(L)*vt(n.map),0,1),n.mode===12&&!L&&_e(L,{...Dh,hp:850},-vt(n.map),0),n.mode===2&&_e(L,Dh,y(L)*vt(n.map),0);let K={};for(let[W,[C,S,j,x]]of e[L].list.entries()){if(!D){_e(L,Ft(e[L],C),y(L)*S,j,x);continue}n.mode===7&&(C=Math.floor(s()*60));let _=Ft(e[L],C),F=K[C]=(K[C]||0)+1,Q=C+"."+F,ie=n.careers[L][Q],ee=ie?.alive||0,Te=["Darren","Jules","Bev","Kiran","Val","Lee","Kim","Sam","Jess","Gus","Mel","Jo","Ash","Rory","Kit","Ali"][(C*11+F*5+L*3+n.map%2+32)%16],ge=1+Math.min(5,ee)*(n.mode===8?.16:n.mode===4?.045:0),be=_.mind||(F+C+L)%4;_e(L,{..._,key:Q,title:ie?.name||Te+" the "+_.name,veteran:ee,mind:be,squad:e[L].squads?.[W]||0,hp:Math.round(_.hp*ge),dmg:Math.round(_.dmg*ge)},y(L)*S,j,x),_.boss&&ne(_.name+" enters the arena",g.at(-1),6)}}let ye=(L,K)=>(L.x-K.x)**2+(L.z-K.z)**2;function Pe(L,K,W,C=4){t&&p.push([A,L.x,L.z,K.x,K.z,L.i,W,C])}function re(L,K){if(n.mode===9&&A%120===1&&g.length<220)for(let W of[0,1]){let C=Ke[90+(n.round+Math.floor(A/120)+W)%10];_e(W,C,y(W)*8,0),ne("Boss wave \xB7 "+C.name,g.at(-1),7)}if(n.mode===10)for(let W of[-1,1]){let C={x:Math.sin(A*.04)*6*W,z:W*(6-A%120*.1)};if(t&&X.push({...C,side:W,tick:A}),A%8===0)for(let S of ve(K,C,6))de(S,24),S.vz-=W*.4}n.map===30&&A===100&&ne("Gates open",{x:0,z:0},6),n.map===24&&A===120&&ne("Stage collapse",{x:0,z:0},7);for(let W of K){if(!W.hp)continue;if(n.mode===13&&A%5===0&&Math.hypot(W.x,W.z)>Math.max(1,17-A*.04)&&de(W,14),W.speed){if(W.mind&&A%4===0&&b.some(([_,F,Q])=>_-A<7&&ye(W,{x:F,z:Q})<3)&&(W.vz+=W.z>0?-.45:.45),(W.leader||W.boss||W.veteran>=3)&&A%65===0)for(let _ of ve(L[W.i],W,9))_.rush=A+9;let x=Math.abs(W.x)<2;n.map===22&&x&&Math.abs(W.z-3*Math.sin(A*.15))<.7&&(W.vx+=.33*Math.sign(W.x||1)),n.map===23&&x&&(W.vz+=.07*Math.sign(W.x||1)),n.map===24&&A===120&&Math.abs(W.x)<4&&(W.vy=.65,de(W,32)),n.map===26&&A%80<14&&(W.vz+=.105),n.map===27&&A%60===0&&Math.abs(W.x)<4&&(de(W,19),W.vy=.48,Pe(W,W,7)),n.map===28&&A%65===0&&x&&(W.stun=A+13,de(W,13)),(n.map===29||n.map===33)&&Math.abs(W.z-(A%80*.2-8))<.4&&x&&(W.vx+=.6,W.vy=.38,de(W,10)),n.map===30&&x&&A<100&&(W.x=y(W.i)*2),n.map===31&&!W.y&&A%20===0&&(W.vy=.69,W.vx+=W.dir*.48),n.map===32&&Math.abs(W.z)<2&&(W.vx+=.1*Math.sign(W.z||1))}if(W.gift&&A%56===1&&(W.gift===1&&(W.shield=35),W.gift===2&&(W.rush=A+18),W.gift===3))for(let x of ve(L[W.i],W,6))x.hp=Math.min(x.max,x.hp+15);if(W.bonus&&A%74===4)for(let x of ve(L[1-W.i],W,10))W.bonus===1&&(x.slow=A+20),W.bonus===2&&(x.stun=A+6),W.bonus===3&&(x.vy=.45);if(!W.boss||W.quiet>A||W.stun>A||A%65!==16)continue;let C=L[1-W.i].filter(x=>x.hp&&x.speed).sort((x,_)=>ye(W,x)-ye(W,_));if(!C[0])continue;let j=x=>{g.length<222&&_e(W.i,x,W.x,W.z)};switch(ne(W.name+" \xB7 "+Nh[W.boss-1],W,5),Pe(W,W,8),W.boss){case 1:j(Ke[2]);break;case 2:for(let x of C.slice(0,8))x.skill=x.quiet=A+32;break;case 3:{let x=ve(L[W.i],W,36).find(_=>!_.boss&&_.speed);x&&j({...x,key:null,hp:x.max,threat:null,target:null,dead:null});break}case 4:{let x=Ke[Math.floor(s()*60)];W.r=x.r,W.range=x.range,W.dmg=x.dmg*2,W.speed=x.speed,W.f=x.f;break}case 5:W.rush=A+34,W.vx=-y(W.i)*2;break;case 6:for(let x=0;x<4;x++)j(Ke[44]);break;case 7:for(let x=0;x+1<Math.min(10,C.length);x+=2){let _=C[x],F=C[x+1];[_.x,F.x]=[F.x,_.x],[_.z,F.z]=[F.z,_.z]}break;case 8:for(let x of ve(C,W,9))le(x,W,22,2.4);break;case 9:{let x=C.find(_=>_.f===10);x&&g.length<222&&(j(Ke.find(_=>_.name===x.name)||Ke[40]),de(x,x.hp));break}}}}function le(L,K,W,C=0,S=K){if(L.hp<=0)return;(u||I===1)&&(C*=1.5),I===4&&(C*=10),Z&&K.size>=1.45&&K.speed&&L.speed&&ye(K,L)<7&&A>=(K.toss||0)&&(K.toss=A+50,C+=2.3,t&&(L.throws??=[]).push({tick:A,k:K.id}),ne(K.name+" throws "+L.name,L,6));let j=Math.max(1,Math.round(W*(1+n.tech[K.i]*.065)*(L.guard?.65:1)*(L.r===1?.84:1)));if(L.shield>0){let _=Math.min(L.shield,j);if(L.shield-=_,j-=_,!j){L.hit=A;return}}t&&P.push([A,K.id,L.id,Math.min(j,L.hp)]),D&&L.i!==K.i&&(L.threat=K.id),K.damage+=Math.min(j,L.hp),L.hp=Math.max(0,L.hp-j),L.hit=A;let x=Math.sqrt(ye(L,S))||1;if(L.speed&&(L.vx+=C*(L.x-S.x)/x/L.size,L.vz+=C*(L.z-S.z)/x/L.size,C>.3&&(L.vy=Math.min(I===1||I===4?.95:u?.8:.55,Math.max(L.vy,C*.3/L.size)))),!L.hp){if(D&&(L.leader||L.boss||L.name==="Principal"))for(let _ of g)_.i===L.i&&_.hp&&_.speed&&ye(_,L)<15&&(_.vx+=y(_.i)*.6,_.stun=A+6);K.kills++,L.dead=A,m.push([A,K.id,L.id]),xe++}}let ve=(L,K,W)=>L.filter(C=>C.hp>0&&ye(C,K)<W);function de(L,K,W=-2){L.hp<=0||(t&&P.push([A,W,L.id,Math.min(L.hp,K)]),L.hp=Math.max(0,L.hp-K),L.hit=A,L.hp||(L.dead=A,m.push([A,W,L.id]),xe++))}let ke=L=>c.find(K=>ye(L,K)<K.r*K.r),He=L=>{let K=ke(L);return K?.k==="mud"?.5:K?.k==="ice"?1.15:1};function Je(L,K,W,C){if(L.r===17)if(L.rush>A){L.rush=0,Pe(L,K,9,6);for(let S of ve(W,K,1.8))S!==K&&le(S,L,Math.round(L.dmg*.8),1.3);le(K,L,L.dmg*2+Math.floor(s()*6),2.3)}else le(K,L,L.dmg+Math.floor(s()*4),.35);else if(L.r===18){let S=A+6+Math.round(Math.sqrt(ye(L,K))*.9);b.push([S,K.x,K.z,L]),Pe(L,K,5,S-A)}else if(L.r===19){Pe(L,L,10);for(let S of ve(W,L,(C+.35)**2))le(S,L,L.dmg+Math.floor(s()*3),.4)}else if(L.r===20){let S=[K],j=K,x=L.dmg;Pe(L,K,6,3),le(K,L,x,.12);for(let _=0;_<2;_++){let F=null,Q=10.3;for(let ie of W)ie.hp>0&&!S.includes(ie)&&ye(j,ie)<Q&&(Q=ye(j,ie),F=ie);if(!F)break;x=Math.round(x*.7),Pe(j,F,6,3),le(F,L,x,.12,j),S.push(F),j=F}}else if(L.r===21){Pe(L,L,7,7);for(let S of ve(W,L,6.5))le(S,L,L.dmg,1.7);L.hp=0,L.dead=A}else if(L.r===22)Pe(L,K,14,4),le(K,L,L.dmg+Math.floor(s()*3),.1),K.slow=A+45;else if(L.r===25){if(Pe(L,K,17,5),le(K,L,L.dmg+Math.floor(s()*3),0),K.speed&&K.hp>0){let S=Math.sqrt(ye(L,K))||1;K.vx+=(L.x-K.x)/S*.75/K.size,K.vz+=(L.z-K.z)/S*.75/K.size}}else L.r===26?(le(K,L,Math.round((L.dmg+Math.floor(s()*4))*(L.rage?1.6:1)),.2),L.rage&&(L.next=A+(L.cd>>1))):L.r===27?(d.push([A+60,K.x,K.z,L]),Pe(L,K,19,5),Pe(K,K,24,65)):L.r===28?le(K,L,L.dmg+Math.floor(s()*5),.6):le(K,L,L.dmg+Math.floor(s()*4),.16)}let gt=L=>Math.round(L*100)/100;function Qe(){t&&v.push(g.map(L=>[L.x,L.z,L.hp,L.dir,L.hit??-10,L.strike??-10,gt(L.face),gt(L.y),(L.jump?1:L.rush>A?2:0)|(L.rage?4:0)|(L.stun>A?8:0)|(L.slow>A?16:0)|(L.shield>0?32:0)]))}for(Qe(),A=1;A<=600;A++){let L=[[],[]];for(let C of g)C.hp>0&&L[C.i].push(C);if(I===12&&A%85===0&&A<360)for(let C of[0,1])for(let S=-2;S<=2&&g.length<(D?222:194);S++)_e(C,Ke[(A+S+7)%60],y(C)*13,S*2),S||ne("Reinforcements arrive",g.at(-1),4);if(n.chaos&&A%68===28){let C=(Math.floor(s()*8)+n.round)%8,S=g.filter(j=>j.hp&&j.speed);if(S.length){let j=S[Math.floor(s()*S.length)];if(ne(Ld[C],j,8,C),C===3)for(let x=0;x<20&&g.length<(D?222:194);x++)_e(x%2,Ke[44],y(x%2)*7,x%10-5);for(let x of S){let _=ye(j,x)<16;C===0&&_&&(x.vx+=(j.z-x.z)*.36+.3,x.vz+=(x.x-j.x)*.36,x.vy=.78,x.stun=A+9),C===1&&Math.abs(x.z-j.z)<1.6&&(x.vx+=2,x.vy=.65,de(x,25)),C===2&&_&&(Pe(x,x,8,8),de(x,38)),C===4&&(x.vz+=1,x.slow=A+26),C===5&&x===j&&(x.vy=1,x.hide=A+28,x.stun=A+28),C===6&&[1,20].includes(x.f)&&(x.vx=y(x.i)*2,x.rush=A+24,x.order=0),C===7&&[0,21].includes(x.f)&&(x.stun=A+22)}}}if(l){if(A%50===40){let C=L[0].concat(L[1]);if(C.length){let S=C[Math.floor(s()*C.length)];f.push([A+12,S.x,S.z]),Pe(S,S,22,12)}}for(let C=f.length;C--;){let[S,j,x]=f[C];if(S!==A)continue;f.splice(C,1);let _={x:j,z:x,i:0};Pe(_,_,23,6);for(let F of g)if(F.hp>0&&ye(F,_)<3){let Q=Math.sqrt(ye(F,_))||1;F.speed&&(F.vx+=(F.x-j)/Q*.6,F.vz+=(F.z-x)/Q*.6,F.vy=.45),de(F,35)}}}for(let C of[0,1]){let S=e[C];if(S.at*10===A){if(S.power===1)for(let x of L[C])x.hp=Math.min(x.max,x.hp+43),Pe(x,x,3);if(S.power===2&&(E[C]=A+70),S.power===3)for(let x of[-2,0,2])_e(C,Ke[4],y(C)*13,x);if(S.power===4&&L[1-C].length&&L[C].length){let x=L[1-C][Math.floor(s()*L[1-C].length)],_=L[C][0];Pe(_,x,4);for(let F of L[1-C])ye(x,F)<12&&le(F,_,68,1.05)}}for(let x=b.length;x--;){let[_,F,Q,ie]=b[x];if(_!==A||ie.i!==C)continue;b.splice(x,1);let ee={x:F,z:Q,i:C};Pe(ee,ee,7,6);for(let Te of ve(L[1-C],ee,4))le(Te,ie,ie.dmg,.95,ee)}for(let x=d.length;x--;){let[_,F,Q,ie]=d[x];if(ie.i===C){if(A>=_)d.splice(x,1);else if(A%5===0)for(let ee of ve(L[1-C],{x:F,z:Q},2.6))le(ee,ie,4,0,{x:F,z:Q})}}let j=L[C].filter(x=>x.r===14);for(let x of L[C])x.guard=j.some(_=>ye(x,_)<12&&_!==x)}let K=L.flat();D&&re(L,K);for(let C=0;C<K.length;C++){let S=K[A%2?C:K.length-C-1];if(!S.hp)continue;if((S.r===7||S.r===12)&&A%66===0&&A<=330&&g.length<(D?222:194)&&_e(S.i,Ke[S.r===7?28:4],S.x,S.z+.4),S.jump){let[ae,ue,oe,Be,Ve,ct]=S.jump,O=(A-ae)/ue;if(O>=1){S.x=bi(Ve),S.z=bi(ct),S.jump=null,S.y=S.vy=0,S.next=A+3,Pe(S,S,8,5);for(let Se of ve(L[1-S.i],S,2.6))le(Se,S,Math.round(S.dmg*1.5),.55)}else S.x=bi(oe+(Ve-oe)*O),S.z=bi(Be+(ct-Be)*O),S.y=6.4*O*(1-O);continue}if(S.stun>A)continue;if(Z&&S.f!==16&&A%72===18&&!(S.quiet>A)){let ae=L[1-S.i].filter(oe=>oe.hp&&oe.speed).sort((oe,Be)=>ye(S,oe)-ye(S,Be)),ue=ae[0];if(ue)switch(S.name){case"Principal":S.strike=A;for(let oe of ve(L[S.i],S,30))oe.rush=A+16;ne("Principal \xB7 Motivational speech",S);break;case"PE Coach":S.rush=A+18;break;case"Class Clown":for(let oe of ve(ae,S,14))oe.stun=A+9;ne("Class Clown \xB7 Look over here!",S);break;case"Substitute Teacher":s()<.45&&(S.vx=y(S.i)*1.6,ne("Wrong classroom!",S));break;case"Kindergarten Teacher":for(let oe=-1;oe<=1&&g.length<(D?222:194);oe++)_e(S.i,{...Ke[4],name:"Tiny helper",size:.52,hp:28,dmg:7},S.x,S.z+oe*.5);break;case"IT Technician":{let oe=g.find(Be=>!Be.hp&&Be.i===S.i&&Be.f===10&&!Be.reboot);oe&&g.length<(D?222:194)&&(oe.reboot=!0,_e(S.i,Ke.find(Be=>Be.name===oe.name),S.x,S.z),ne("IT \xB7 Reboot complete",S,4))}break;case"Deputy Principal":ue.stun=A+19,ue.hide=A+19,ne(ue.name+" sent to detention",ue,4);break;case"Canteen Lady":M.push({x:ue.x,z:ue.z,tick:A}),ne("Slippery lunch!",ue,3,8);break;case"Librarian":for(let oe of ae.slice(0,4))oe.skill=A+36,oe.quiet=A+36;ne("Quiet in the library",S);break;case"Union Rep":for(let oe of ve(L[0].concat(L[1]),S,25))oe.stun=A+12;ne("Stop work meeting",S);break}}if(S.r===26&&!S.rage&&S.hp<S.max*.5&&(S.rage=!0,Pe(S,S,18,8)),!S.dmg)continue;let j=null,x=1/0,_=L[1-S.i];if(S.r===3||S.r===10)for(let ae of L[S.i])ae.hp>0&&ae.hp<ae.max&&ye(S,ae)<S.range**2&&ae.hp/ae.max<x&&(j=ae,x=ae.hp/ae.max);if(!j&&S.r!==10)for(let ae of _){if(!ae.hp||ae.hide>A)continue;let ue=ye(S,ae),oe=ue*(S.order===4?.3+ae.hp/160:S.order===5?1/ae.size**2:1);D&&(ae.id===S.threat&&(oe*=.56),S.mind===1&&ae.range>3&&(oe*=.55),S.mind===2&&g[ae.target]?.hp&&g[ae.target].range>3&&(oe*=.35),S.mind===3&&L[S.i][0]?.target===ae.id&&(oe*=.65)),oe<x&&(x=oe,j=ae)}if(!j)continue;D&&(S.target=j.id);let Q=S.order===1&&A<200||S.order===8&&A<50;if(S.r===16&&A>=S.skill&&!Q){let ae=null,ue=6.25;for(let oe of _){let Be=oe.hp>0?ye(S,oe):0;Be>ue&&Be<49&&(ue=Be,ae=oe)}if(ae){let oe=Math.sqrt(ue),Be=ps(ae.x-(ae.x-S.x)/oe*.7,vt(n.map)+.6),Ve=ps(ae.z-(ae.z-S.z)/oe*.7,7.6);S.jump=[A,9,S.x,S.z,Be,Ve],S.skill=A+75,S.face=Math.atan2(Be-S.x,Ve-S.z),S.dir=Be>S.x?1:-1;continue}}if(S.r===24&&A>=S.skill&&!Q){let ae=j;for(let oe of _)oe.hp>0&&ye(S,oe)<81&&oe.hp<ae.hp&&(ae=oe);j=ae;let ue=Math.sqrt(ye(S,j));ue>2.2&&ue<9&&(S.hide=A+12,Pe(S,S,16,5),S.x=bi(ps(j.x+(j.x-S.x)/ue*.8,vt(n.map)+.6)),S.z=bi(ps(j.z+(j.z-S.z)/ue*.8,7.6)),S.face=Math.atan2(j.x-S.x,j.z-S.z),S.skill=A+60,S.next=A+S.cd,S.strike=A,Pe(S,S,16,5),le(j,S,Math.round(S.dmg*1.6),.5))}if(S.r===23&&A>=S.skill){let ae=L[S.i].filter(ue=>ue.hp>0&&ue!==S&&!(ue.shield>0)&&ye(S,ue)<20&&ue.dmg).sort((ue,oe)=>ue.hp/ue.max-oe.hp/oe.max||ue.id-oe.id).slice(0,3);for(let ue of ae)ue.shield=60,Pe(S,ue,15,5);ae.length&&(S.skill=A+60)}if(S.r===28&&A>=S.skill){let ae=ve(_,S,7);if(ae.length){S.skill=A+50,S.strike=A,Pe(S,S,20,7);for(let ue of ae)le(ue,S,Math.round(S.dmg*.8),1.4),ue.stun=A+10}}if(S.r===29&&A>=S.skill){let ae=ve(_,S,13);if(ae.length>=2){S.skill=A+70,Pe(S,S,21,8);for(let ue of ae)ue.stun=A+22}}if(S.r===17&&A>=S.skill&&!Q){let ae=Math.sqrt(ye(S,j));ae>2.6&&ae<9&&(S.rush=A+30,S.skill=A+95)}let ie=Math.sqrt(ye(S,j)),ee=S.range+.18*j.size+Math.max(0,Lt(n.map,S.x,S.z)-Lt(n.map,j.x,j.z))*.6;if(ie<=ee&&A>=S.next)if(S.next=A+S.cd,S.strike=A,S.i===j.i)j.hp=Math.min(j.max,j.hp+S.dmg*2),Pe(S,j,3);else if(S.r>=16)Je(S,j,_,ee);else if(Pe(S,j,S.r===6?2:1),S.r===11||S.r===6){for(let ae of _)ye(ae,j)<(S.r===11?5:3)&&le(ae,S,S.dmg,.44);S.r===11&&(S.hp=0,S.dead=A)}else le(j,S,S.dmg+Math.floor(s()*4),S.r===4?1.05:.16);if(!S.speed)continue;let Te=j.x,ge=j.z;if((S.order===2||S.order===3)&&S.x*y(S.i)>1.3&&A<110&&(Te=0,ge=S.order===2?-6:6),D){if(S.mind===1&&Math.abs(S.x)>4&&S.order===0&&(ge=S.id%2?4:-4),S.mind===2&&S.range>3&&S.hp<S.max*.45&&o.length){let ae=o[S.id%o.length];ae.gone||(Te=ae.x+y(S.i),ge=ae.z)}S.mind===3&&S.hp<S.max*.24&&A<140&&(Te=y(S.i)*10),n.mode===5&&Math.hypot(S.x,S.z)>2&&(Te=0,ge=0),S.order===6&&A<90&&(Te=y(S.i)*4,ge=Math.max(-7,Math.min(7,S.id%15-7)))}if(S.order===7&&S.hp<S.max*.3&&A<170&&(Te=y(S.i)*13),r&&Math.abs(S.x)>1.1&&S.x*Te<=0){let ae=a.reduce((ue,oe)=>Math.abs(oe-S.z)<Math.abs(ue-S.z)?oe:ue);ge=ae,Math.abs(S.z-ae)>1&&(Te=y(S.x>0?1:0)*1.35)}else r&&Math.abs(S.x)<=1.1&&(ge=a.reduce((ae,ue)=>Math.abs(ue-S.z)<Math.abs(ae-S.z)?ue:ae));let be=Te-S.x,$e=ge-S.z,fe=Math.sqrt(be*be+$e*$e)||1,Re=S.order===1&&A<200||S.order===8&&A<50||S.order===6&&Math.abs(S.x-S.start)>3&&A<140;if((ie>ee||n.mode===5&&Math.hypot(S.x,S.z)>2.6)&&!Re){let ae=S.speed*.1*(E[S.i]>A?1.55:1)*(S.rush>A?2.6:1)*(S.slow>A?.4:1)*(S.rage?1.5:1)*(c.length?He(S):1);S.x+=be/fe*ae,S.z+=$e/fe*ae}Math.abs(be)>.08&&(S.dir=be>0?1:-1),t&&(be||$e)&&(S.face=Math.atan2(be,$e))}for(let C of K){if(!C.hp||!C.speed||C.jump)continue;(C.vy||C.y)&&(C.y=Math.max(0,C.y+C.vy),C.vy=C.y?C.vy-(I===1?.035:.07):0),h&&C.speed&&(C.vz+=A%240<120?.012:-.012);let S=Math.abs(C.vx)+Math.abs(C.vz);Z&&(A%4===0&&!(C.trip>A)&&!C.y&&g.some(x=>x.i===C.i&&x.dead&&A-x.dead<32&&ye(C,x)<.4)&&(C.trip=A+50,C.stun=A+6,C.vy=.25,C.vx=C.dir*.47,ne(C.name+" trips over a teammate",C,3)),M.some(x=>A-x.tick<42&&ye(x,C)<3)&&(C.vx+=.21*C.dir,C.vz+=.11),C.y===0&&S>.16&&Lt(n.map,C.x,C.z)>.2&&(C.vx+=Math.sign(Math.abs(C.x)-6)*Math.sign(C.x)*.13,C.vz+=Math.sign(C.z-3)*.1),S>.55&&(C.flight=Math.max(C.flight||0,S),C.stun=Math.max(C.stun||0,A+4)),Math.abs(C.x+C.vx)>vt(n.map)+.6&&(C.vx*=-.75),Math.abs(C.z+C.vz)>7.6&&(C.vz*=-.75)),C.x+=C.vx,C.z+=C.vz;let j=u?.72:c.length&&ke(C)?.k==="ice"?.86:.55;C.vx*=j,C.vz*=j;for(let x of K){if(C===x||!x.hp||Math.abs(C.x-x.x)>1.7||Math.abs(C.z-x.z)>1.7)continue;let _=(C.size+x.size)*.32,F=ye(C,x);if(F>=_*_)continue;let Q=Math.sqrt(F)||.01,ie=(_-Q)*(x.speed?.36:.88);Z&&S>.65&&x.speed&&!(x.chain>A)&&(x.vx+=C.vx*.85,x.vz+=C.vz*.85,x.vy=.38,x.chain=A+8,de(x,7)),C.x+=ie*(C.x-x.x)/Q,C.z+=ie*((C.z-x.z)/Q||.09)}for(let x of o)if(!x.gone&&ye(C,x)<(x.r+.28)**2){Z&&S>.38&&(C.vx*=-1.4,C.vz*=-1.4,C.vy=.32);let _=C.x-x.x,F=C.z-x.z+(C.z>=x.z?.18:-.18),Q=Math.sqrt(_*_+F*F)||1;C.x=x.x+_/Q*(x.r+.29),C.z=x.z+F/Q*(x.r+.29)}for(let x of c)if(!(ye(C,x)>=x.r*x.r)&&(x.k==="lava"&&A%5===0&&de(C,5),x.k==="pit"))if(S>.26)de(C,C.hp,-1);else{let _=C.x-x.x,F=C.z-x.z,Q=Math.sqrt(_*_+F*F)||1;C.x=x.x+_/Q*(x.r+.02),C.z=x.z+F/Q*(x.r+.02)}C.hp&&(r&&Math.abs(C.x)<1&&!a.some(x=>Math.abs(C.z-x)<1.35)&&(S>.33?(C.hp=0,C.dead=A,m.push([A,-1,C.id]),xe++):C.x=Math.sign(C.x||1)*1.02),C.x=bi(ps(C.x,vt(n.map)+.6)),C.z=bi(ps(C.z,7.6)))}for(;N<m.length;){let[C,S,j]=m[N++],x=g[j];if(I===5){Pe(x,x,8,6);for(let _ of ve(g,x,5))_.vy=.5,_.vx+=(_.x-x.x)*.5,_.vz+=(_.z-x.z)*.5,de(_,32)}if(I===8&&S>=0&&x.speed&&g.length<(D?222:194)&&(_e(g[S].i,Ke[28],x.x,x.z),ne("Infection spreads",x)),Z){for(let _ of o)!_.gone&&ye(_,x)<5&&(_.gone=!0,U.push({tick:A,x:_.x,z:_.z}),ne("Property damage!",_,4));for(let _ of[...a])r&&a.length>1&&Math.abs(x.x)<2&&Math.abs(_-x.z)<1.7&&(a.splice(a.indexOf(_),1),T.push({tick:A,z:_}),ne("Bridge down!",{x:0,z:_},6))}}let W=L.map(C=>C.reduce((S,j)=>S+(j.hp>0&&(n.mode===2?j.r===13:j.dmg||j.r===12)?j.hp:0),0));if(Z)for(let C of g)C.born===A&&C.hp&&n.mode!==2&&C.dmg&&(W[C.i]+=C.hp);if(n.mode===5){let C=L.map(S=>S.filter(j=>j.hp&&j.speed&&ye(j,{x:0,z:0})<9).length);C[0]!==C[1]&&Y[+(C[1]>C[0])]++,t&&X.push([...Y]),(Math.max(...Y)>=150||A===600||(!W[0]||!W[1])&&Y[0]!==Y[1])&&(W=[...Y],A<600&&(W[+(Y[0]>Y[1])]=0))}if(n.mode===6&&(W=L.map(C=>C.find(S=>S.leader)?.hp||0)),n.mode===12&&(W[0]=g[0].hp,A===450&&W[0]&&(W[1]=0)),A%2===0&&Qe(),!W[0]||!W[1]||A===600){q=W[0]===W[1]?-1:W[0]>W[1]?0:1,(!W[0]||!W[1])&&(he=n.mode===2?"Keep fell":"Last squad standing"),n.mode===5&&(he="Hill control \xB7 "+Y.map(C=>C/10+"s").join(" \u2013 ")),n.mode===6&&(he="Principal protection"),n.mode===12&&(he=W[0]?"School defended":"School fell"),A%2&&Qe();break}}let xt=g.reduce((L,K)=>L.damage>=K.damage?L:K);return{result:{...D?{roster:g.filter(L=>L.key).map(L=>({key:L.key,i:L.i,name:L.title,hp:L.hp,kills:L.kills,rival:g[L.threat]?.title||""}))}:{},winner:q,reason:he,tick:A,fallen:xe,mvp:xt.name,star:xt.i,damage:xt.damage,kills:xt.kills,alive:[0,1].map(L=>g.filter(K=>K.i===L&&K.hp>0).length)},all:g,frames:v,timeline:X,events:m,bursts:p,show:R,hits:P,broken:T,wreck:U,rule:I}}function Gh(n,e=["Blue","Red"]){let{all:t,events:i,frames:s,show:r}=n,a=v=>(v.dead||n.result.tick)-v.born,o=i[0]?.[2],c,l=-1/0;for(let[v,m,p]of i){let b=t[m],E=t[p],y=b&&i.filter(([R,P])=>P===m&&R<=v&&R>v-12).length;b&&(b.cheers??=[],b.cheers.push(v),E.cost-b.cost>l&&(l=E.cost-b.cost,c=b));let I=b?y>1?y+"\xD7 KO \xB7 "+e[b.i]+"\u2019s "+b.name:b.name+" retires "+E.name:m===-1?E.name+" takes an unscheduled swim":E.name+" vs nature \xB7 nature wins";r.push({tick:v,id:p,label:I,rank:y>1?5+y:2})}let h=0,u,d=[!1,!1];s.forEach((v,m)=>{let p=[[],[]];v.forEach(([b,E,y,,,,,I],R)=>{let P=t[R];if(y&&p[P.i].push(R),I>.15){let U=s[m-1]?.[R]||v[R];P.airMiles=(P.airMiles||0)+Math.hypot(b-U[0],E-U[1]),I>h&&(h=I,u={tick:m*2,id:R,label:"Cleared for takeoff \xB7 "+P.name,rank:7})}});for(let b of[0,1])if(!d[b]&&p[b].length===1&&p[1-b].length>=2){d[b]=!0;let E=p[b][0];r.push({tick:m*2,id:E,label:"Against the odds \xB7 "+t[E].name+" vs "+p[1-b].length,rank:7})}}),u&&r.push(u);for(let[v,,,m,p,,b]of n.bursts)[7,8,9,23].includes(b)&&r.push({tick:v,x:m,z:p,label:{7:"Unscheduled fire drill",8:"Mind the landing",9:"Clear the corridor!",23:"Lightning interrupts PD"}[b],rank:4});r.sort((v,m)=>v.tick-m.tick||v.rank-m.rank),r.length||r.push({tick:Math.floor(n.result.tick/2),label:"The showdown",rank:1,id:0});let f=[];for(let v of[...r].sort((m,p)=>p.rank-m.rank))f.length<5&&!f.some(m=>Math.abs(m.tick-v.tick)<25)&&f.push(v);n.best=f[0],n.cuts=f.sort((v,m)=>v.tick-m.tick);let g=v=>t.reduce((m,p)=>v(p)>v(m)?p:m);n.awards=[["Employee of the Month",g(v=>v.kills)],["Frequent Flyer",u&&g(v=>v.airMiles||0)],["Paid to Do Nothing",g(v=>-v.damage)],["Workplace Incident",t[n.best.id]||t[o]],["Above My Pay Grade",l>0&&c],["Early Retirement",t[o]],["Outstanding Attendance",g(a)],["Budget Mismanagement",g(v=>v.cost/(1+v.damage))],["Needs More PD",g(v=>-v.kills*1e4-v.damage+1/(a(v)+1))]].filter(([,v])=>v)}var No="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3eG1naWluZHpsd3Rnb3h0eGR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3ODMxMTgsImV4cCI6MjA5NDM1OTExOH0.Vr9dGi-m0uFA4aUiWwqLmUYoSZ7wIUkBD9epBUqmmhk";var Dd="https://awxmgiindzlwtgoxtxdt.supabase.co";async function Fo(n,e,t={}){let i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n)),s=Array.from(new Uint8Array(i),c=>c.toString(16).padStart(2,"0")).join(""),r=["getUser","new"].includes(e),a=await fetch(Dd+(r?"/rest/v1/rpc/pd_play":"/functions/v1/pd-battles"),{method:"POST",headers:{apikey:No,authorization:"Bearer "+No,"content-type":"application/json"},body:JSON.stringify(r?{keyhash:s,op:e==="new"?"new":"get",arg:t}:{keyhash:s,op:e,...t})}),o=await a.json();if(!a.ok||o.error)throw Error(o.error||o.message||"Network error");return r?o.me:o}var Ud=0,Wh=1,Nd=2;var ju=1,Fd=2,si=3,Di=0,Zt=1,ri=2,Pi=0,Fs=1,Xh=2,qh=3,Yh=4,Od=5,ji=100,Bd=101,kd=102,zd=103,Vd=104,Hd=200,Gd=201,Wd=202,Xd=203,xl=204,_l=205,qd=206,Yd=207,Zd=208,Jd=209,$d=210,Kd=211,jd=212,Qd=213,ep=214,vl=0,yl=1,Ml=2,zs=3,bl=4,Sl=5,wl=6,Tl=7,Hc=0,tp=1,np=2,Li=0,ip=1,sp=2,rp=3,ap=4,op=5,lp=6,cp=7;var Qu=300,Vs=301,Hs=302,El=303,Al=304,lo=306,Cl=1e3,ts=1001,Rl=1002,nn=1003,hp=1004;var ra=1005;var zn=1006,Oo=1007;var ns=1008;var li=1009,ef=1010,tf=1011,Nr=1012,Gc=1013,is=1014,Vn=1015,Gr=1016,Wc=1017,Xc=1018,Gs=1020,nf=35902,sf=1021,rf=1022,Ln=1023,af=1024,of=1025,Os=1026,Ws=1027,qc=1028,Yc=1029,lf=1030,Zc=1031;var Jc=1033,Ra=33776,Ia=33777,Pa=33778,La=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Ul=36196,Nl=37492,Fl=37496,Ol=37808,Bl=37809,kl=37810,zl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Jl=37820,$l=37821,Da=36492,Kl=36494,jl=36495,cf=36283,Ql=36284,ec=36285,tc=36286;var Ua=2300,nc=2301,Bo=2302,Zh=2400,Jh=2401,$h=2402;var up=3200,fp=3201;var hf=0,dp=1,Ii="",dn="srgb",Ks="srgb-linear",co="linear",ft="srgb";var vs=7680;var Kh=519,pp=512,mp=513,gp=514,uf=515,xp=516,_p=517,vp=518,yp=519,jh=35044;var Qh="300 es",ai=2e3,Na=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ko=Math.PI/180,ic=180/Math.PI;function Wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function Mp(n,e){return(n%e+e)%e}function zo(n,e,t){return(1-t)*n+t*e}function Sr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],b=s[1],E=s[4],y=s[7],I=s[2],R=s[5],P=s[8];return r[0]=a*v+o*b+c*I,r[3]=a*m+o*E+c*R,r[6]=a*p+o*y+c*P,r[1]=l*v+h*b+u*I,r[4]=l*m+h*E+u*R,r[7]=l*p+h*y+u*P,r[2]=d*v+f*b+g*I,r[5]=d*m+f*E+g*R,r[8]=d*p+f*y+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new Ye;function ff(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bp(){let n=Fa("canvas");return n.style.display="block",n}var eu={};function Ir(n){n in eu||(eu[n]=!0,console.warn(n))}function Sp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function wp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(n.r=oi(n.r),n.g=oi(n.g),n.b=oi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=Bs(n.r),n.g=Bs(n.g),n.b=Bs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?co:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var tu=[.64,.33,.3,.6,.15,.06],nu=[.2126,.7152,.0722],iu=[.3127,.329],su=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Ks]:{primaries:tu,whitePoint:iu,transfer:co,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:tu,whitePoint:iu,transfer:ft,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var ys,sc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=Fa("canvas")),ys.width=e.width,ys.height=e.height;let i=ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(oi(t[i]/255)*255):t[i]=oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ep=0,Oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ho(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ap=0,rn=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ts,s=ts,r=zn,a=ns,o=Ln,c=li,l=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Wr(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cl:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cl:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Qu;rn.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(f+1)/2,I=(p+1)/2,R=(h+d)/4,P=(u+v)/4,U=(g+m)/4;return E>y&&E>I?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=R/i,r=P/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=U/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=P/r,s=U/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Ui{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Oa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*v,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let I=Math.sqrt(E),R=Math.atan2(I,p*b);m=Math.sin(m*R)/I,o=Math.sin(o*R)/I}let y=o*b;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new B,au=new Hn,hi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),oa.subVectors(this.max,wr),Ms.subVectors(e.a,wr),bs.subVectors(e.b,wr),Ss.subVectors(e.c,wr),wi.subVectors(bs,Ms),Ti.subVectors(Ss,bs),Xi.subVectors(Ms,Ss);let t=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!Wo(t,Ms,bs,Ss,oa)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,Ms,bs,Ss,oa))?!1:(la.crossVectors(wi,Ti),t=[la.x,la.y,la.z],Wo(t,Ms,bs,Ss,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,aa=new hi,Ms=new B,bs=new B,Ss=new B,wi=new B,Ti=new B,Xi=new B,wr=new B,oa=new B,la=new B,qi=new B;function Wo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qi.fromArray(n,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=e.dot(qi),l=t.dot(qi),h=i.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Cp=new hi,Tr=new B,Xo=new B,ss=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Xo)),this.expandByPoint(Tr.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new B,qo=new B,ca=new B,Ei=new B,Yo=new B,ha=new B,Zo=new B,ka=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qo.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(qo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ca),o=Ei.dot(this.direction),c=-Ei.dot(ca),l=Ei.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qo).addScaledVector(ca,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,s,r){Yo.subVectors(t,e),ha.subVectors(i,e),Zo.crossVectors(Yo,ha);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,e);let c=o*this.direction.dot(ha.crossVectors(Ei,ha));if(c<0)return null;let l=o*this.direction.dot(Yo.cross(Ei));if(l<0||c+l>a)return null;let h=-o*Ei.dot(Zo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Ip)}lookAt(e,t,i){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Ai.crossVectors(i,jt),Ai.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Ai.crossVectors(i,jt)),Ai.normalize(),ua.crossVectors(jt,Ai),s[0]=Ai.x,s[4]=ua.x,s[8]=jt.x,s[1]=Ai.y,s[5]=ua.y,s[9]=jt.y,s[2]=Ai.z,s[6]=ua.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],E=i[7],y=i[11],I=i[15],R=s[0],P=s[4],U=s[8],T=s[12],M=s[1],D=s[5],Y=s[9],X=s[13],Z=s[2],ne=s[6],N=s[10],A=s[14],q=s[3],he=s[7],xe=s[11],_e=s[15];return r[0]=a*R+o*M+c*Z+l*q,r[4]=a*P+o*D+c*ne+l*he,r[8]=a*U+o*Y+c*N+l*xe,r[12]=a*T+o*X+c*A+l*_e,r[1]=h*R+u*M+d*Z+f*q,r[5]=h*P+u*D+d*ne+f*he,r[9]=h*U+u*Y+d*N+f*xe,r[13]=h*T+u*X+d*A+f*_e,r[2]=g*R+v*M+m*Z+p*q,r[6]=g*P+v*D+m*ne+p*he,r[10]=g*U+v*Y+m*N+p*xe,r[14]=g*T+v*X+m*A+p*_e,r[3]=b*R+E*M+y*Z+I*q,r[7]=b*P+E*D+y*ne+I*he,r[11]=b*U+E*Y+y*N+I*xe,r[15]=b*T+E*X+y*A+I*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+v*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,E=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,y=h*v*l-g*u*l+g*o*f-a*v*f-h*o*p+a*u*p,I=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,R=t*b+i*E+s*y+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return e[0]=b*P,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*P,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*p+i*c*p)*P,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*P,e[4]=E*P,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*P,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*P,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*P,e[8]=y*P,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*p-t*u*p)*P,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*p+t*o*p)*P,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*P,e[12]=I*P,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*m+t*u*m)*P,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*P,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,b=c*l,E=c*h,y=c*u,I=i.x,R=i.y,P=i.z;return s[0]=(1-(v+p))*I,s[1]=(f+y)*I,s[2]=(g-E)*I,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+E)*P,s[9]=(m-b)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),o=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let l=1/r,h=1/a,u=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ai){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(o===ai)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Na)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ai){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*l,f=(i+s)*h,g,v;if(o===ai)g=(a+r)*u,v=-2*u;else if(o===Na)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ws=new B,Rn=new lt,Rp=new B(0,0,0),Ip=new B(1,1,1),Ai=new B,ua=new B,jt=new B,ou=new lt,lu=new Hn,pn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pp=0,cu=new B,Ts=new Hn,ti=new lt,fa=new B,Er=new B,Lp=new B,Dp=new Hn,hu=new B(1,0,0),uu=new B(0,1,0),fu=new B(0,0,1),du={type:"added"},Up={type:"removed"},Es={type:"childadded",child:null},Jo={type:"childremoved",child:null},kt=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new pn,i=new Hn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ye}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Er,fa,this.up):ti.lookAt(fa,Er,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ti),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kt.DEFAULT_UP=new B(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new B,ni=new B,$o=new B,ii=new B,As=new B,Cs=new B,pu=new B,Ko=new B,jo=new B,Qo=new B,el=new At,tl=new At,nl=new At,Qi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){In.subVectors(s,t),ni.subVectors(i,t),$o.subVectors(e,t);let a=In.dot(In),o=In.dot(ni),c=In.dot($o),l=ni.dot(ni),h=ni.dot($o),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,i),nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(el,r.x),a.addScaledVector(tl,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(e,t,i,s){return In.subVectors(i,t),ni.subVectors(e,t),In.cross(ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),In.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,i),Cs.subVectors(r,i),Ko.subVectors(e,i);let c=As.dot(Ko),l=Cs.dot(Ko);if(c<=0&&l<=0)return t.copy(i);jo.subVectors(e,s);let h=As.dot(jo),u=Cs.dot(jo);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(As,a);Qo.subVectors(e,r);let f=As.dot(Qo),g=Cs.dot(Qo);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Cs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return pu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(pu,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(As,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},da={h:0,s:0,l:0};function il(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Mp(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=il(a,r,e+1/3),this.g=il(a,r,e),this.b=il(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return nt.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Bt(Gt.r*255,0,255))*65536+Math.round(Bt(Gt.g*255,0,255))*256+Math.round(Bt(Gt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Gt.copy(this),t);let i=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=dn){nt.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,s=Gt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(da);let i=zo(Ci.h,da.h,t),s=zo(Ci.s,da.s,t),r=zo(Ci.l,da.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new je;je.NAMES=df;var Np=0,rs=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Wr(),this.name="",this.blending=Fs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=_l,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},za=class extends rs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new B,pa=new Ie,sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Sr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}};var Va=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ha=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fp=0,fn=new lt,sl=new kt,Rs=new B,Qt=new hi,Ar=new hi,Ot=new B,Dn=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ff(e)?Ha:Va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(Qt.min,Ar.min),Qt.expandByPoint(Ot),Ot.addVectors(Qt.max,Ar.max),Qt.expandByPoint(Ot)):(Qt.expandByPoint(Ar.min),Qt.expandByPoint(Ar.max))}Qt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ot.fromBufferAttribute(o,l),c&&(Rs.fromBufferAttribute(e,l),Ot.add(Rs)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<i.count;U++)o[U]=new B,c[U]=new B;let l=new B,h=new B,u=new B,d=new Ie,f=new Ie,g=new Ie,v=new B,m=new B;function p(U,T,M){l.fromBufferAttribute(i,U),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[U].add(v),o[T].add(v),o[M].add(v),c[U].add(m),c[T].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,T=b.length;U<T;++U){let M=b[U],D=M.start,Y=M.count;for(let X=D,Z=D+Y;X<Z;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let E=new B,y=new B,I=new B,R=new B;function P(U){I.fromBufferAttribute(s,U),R.copy(I);let T=o[U];E.copy(T),E.sub(I.multiplyScalar(I.dot(T))).normalize(),y.crossVectors(R,T);let D=y.dot(c[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,D)}for(let U=0,T=b.length;U<T;++U){let M=b[U],D=M.start,Y=M.count;for(let X=D,Z=D+Y;X<Z;X+=3)P(e.getX(X+0)),P(e.getX(X+1)),P(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new lt,Yi=new ka,ma=new ss,gu=new B,ga=new B,xa=new B,_a=new B,rl=new B,va=new B,xu=new B,ya=new B,tn=class extends kt{constructor(e=new Dn,t=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(rl.fromBufferAttribute(u,e),a?va.addScaledVector(rl,h):va.addScaledVector(rl.sub(t),h))}t.add(va)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ma.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ma,gu)===null||Yi.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(mu),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,I=E;y<I;y+=3){let R=o.getX(y),P=o.getX(y+1),U=o.getX(y+2);s=Ma(this,p,e,i,l,h,u,R,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=Ma(this,a,e,i,l,h,u,b,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,I=E;y<I;y+=3){let R=y,P=y+1,U=y+2;s=Ma(this,p,e,i,l,h,u,R,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=m,E=m+1,y=m+2;s=Ma(this,a,e,i,l,h,u,b,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Op(n,e,t,i,s,r,a,o){let c;if(e.side===Zt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Di,o),c===null)return null;ya.copy(o),ya.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ya);return l<t.near||l>t.far?null:{distance:l,point:ya.clone(),object:n}}function Ma(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ga),n.getVertexPosition(c,xa),n.getVertexPosition(l,_a);let h=Op(n,e,t,i,ga,xa,_a,xu);if(h){let u=new B;Qi.getBarycoord(xu,ga,xa,_a,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,o,c,l,u,new Ie)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,o,c,l,u,new Ie)),a&&(h.normal=Qi.getInterpolatedAttribute(a,o,c,l,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};Qi.getNormal(ga,xa,_a,d.normal),h.face=d,h.barycoord=u}return h}var as=class n extends Dn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(v,m,p,b,E,y,I,R,P,U,T){let M=y/P,D=I/U,Y=y/2,X=I/2,Z=R/2,ne=P+1,N=U+1,A=0,q=0,he=new B;for(let xe=0;xe<N;xe++){let _e=xe*D-X;for(let ye=0;ye<ne;ye++){let Pe=ye*M-Y;he[v]=Pe*b,he[m]=_e*E,he[p]=Z,l.push(he.x,he.y,he.z),he[v]=0,he[m]=0,he[p]=R>0?1:-1,h.push(he.x,he.y,he.z),u.push(ye/P),u.push(1-xe/U),A+=1}}for(let xe=0;xe<U;xe++)for(let _e=0;_e<P;_e++){let ye=d+_e+ne*xe,Pe=d+_e+ne*(xe+1),re=d+(_e+1)+ne*(xe+1),le=d+(_e+1)+ne*xe;c.push(ye,Pe,le),c.push(Pe,re,le),q+=6}o.addGroup(f,q,T),f+=q,d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function Bp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var kp={clone:Xs,merge:Xt},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends rs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ga=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new B,_u=new Ie,vu=new Ie,en=class extends Ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ic*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,_u,vu),t.subVectors(vu,_u)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ps=1,oc=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Is,Ps,e,t);s.layers=this.layers,this.add(s);let r=new en(Is,Ps,e,t);r.layers=this.layers,this.add(r);let a=new en(Is,Ps,e,t);a.layers=this.layers,this.add(a);let o=new en(Is,Ps,e,t);o.layers=this.layers,this.add(o);let c=new en(Is,Ps,e,t);c.layers=this.layers,this.add(c);let l=new en(Is,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wa=class extends rn{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new as(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Pi});r.uniforms.tEquirect.value=t;let a=new tn(s,r),o=t.minFilter;return t.minFilter===ns&&(t.minFilter=zn),new oc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},al=new B,Hp=new B,Gp=new Ye,Pn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=al.subVectors(i,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(al),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gp.getNormalMatrix(e),s=this.coplanarPoint(al).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new ss,ba=new B,Or=class{constructor(e=new Pn,t=new Pn,i=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],b=s[13],E=s[14],y=s[15];if(i[0].setComponents(c-r,d-l,m-f,y-p).normalize(),i[1].setComponents(c+r,d+l,m+f,y+p).normalize(),i[2].setComponents(c+a,d+h,m+g,y+b).normalize(),i[3].setComponents(c-a,d-h,m-g,y-b).normalize(),i[4].setComponents(c-o,d-u,m-v,y-E).normalize(),t===ai)i[5].setComponents(c+o,d+u,m+v,y+E).normalize();else if(t===Na)i[5].setComponents(o,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Wp(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Xa=class n extends Dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let E=0;E<l;E++){let y=E*u-r;g.push(y,-b,0),v.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let E=b+l*p,y=b+l*(p+1),I=b+1+l*(p+1),R=b+1+l*p;f.push(E,y,R),f.push(y,I,R)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,s0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,r0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,p0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,m0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,g0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,O0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,G0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,em=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,km=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Km=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ig=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ug=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:Jp,alphatest_pars_fragment:$p,aomap_fragment:Kp,aomap_pars_fragment:jp,batching_pars_vertex:Qp,batching_vertex:e0,begin_vertex:t0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,cube_uv_reflection_fragment:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:_0,emissivemap_fragment:v0,emissivemap_pars_fragment:y0,colorspace_fragment:M0,colorspace_pars_fragment:b0,envmap_fragment:S0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:O0,envmap_vertex:A0,fog_vertex:C0,fog_pars_vertex:R0,fog_fragment:I0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:D0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:N0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:k0,lights_phong_fragment:z0,lights_phong_pars_fragment:V0,lights_physical_fragment:H0,lights_physical_pars_fragment:G0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:$0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:em,metalnessmap_fragment:tm,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:xm,opaque_fragment:_m,packing:vm,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Am,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Im,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Um,specularmap_pars_fragment:Nm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:km,uv_pars_fragment:zm,uv_pars_vertex:Vm,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Jm,depth_vert:$m,depth_frag:Km,distanceRGBA_vert:jm,distanceRGBA_frag:Qm,equirect_vert:eg,equirect_frag:tg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:hg,meshnormal_frag:ug,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:xg,points_vert:_g,points_frag:vg,shadow_vert:yg,shadow_frag:Mg,sprite_vert:bg,sprite_frag:Sg},Me={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},kn={basic:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Xt([Me.common,Me.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Xt([Me.lights,Me.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};kn.physical={uniforms:Xt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Sa={r:0,b:0,g:0},Ji=new pn,wg=new lt;function Tg(n,e,t,i,s,r,a){let o=new je(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let E=b.isScene===!0?b.background:null;return E&&E.isTexture&&(E=(b.backgroundBlurriness>0?t:e).get(E)),E}function v(b){let E=!1,y=g(b);y===null?p(o,c):y&&y.isColor&&(p(y,1),E=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,E){let y=g(E);y&&(y.isCubeTexture||y.mapping===lo)?(h===void 0&&(h=new tn(new as(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Xs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(E.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Ji)),h.material.toneMapped=nt.getTransfer(y.colorSpace)!==ft,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new tn(new Xa(2,2),new Gn({name:"BackgroundMaterial",uniforms:Xs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=nt.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,E){b.getRGB(Sa,pf(n)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(b,E=1){o.set(b),c=E,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:v,addToRenderList:m}}function Eg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,D,Y,X,Z){let ne=!1,N=u(X,Y,D);r!==N&&(r=N,l(r.object)),ne=f(M,X,Y,Z),ne&&g(M,X,Y,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,y(M,D,Y,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,D,Y){let X=Y.wireframe===!0,Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let ne=Z[D.id];ne===void 0&&(ne={},Z[D.id]=ne);let N=ne[X];return N===void 0&&(N=d(c()),ne[X]=N),N}function d(M){let D=[],Y=[],X=[];for(let Z=0;Z<t;Z++)D[Z]=0,Y[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:X,object:M,attributes:{},index:null}}function f(M,D,Y,X){let Z=r.attributes,ne=D.attributes,N=0,A=Y.getAttributes();for(let q in A)if(A[q].location>=0){let xe=Z[q],_e=ne[q];if(_e===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),xe===void 0||xe.attribute!==_e||_e&&xe.data!==_e.data)return!0;N++}return r.attributesNum!==N||r.index!==X}function g(M,D,Y,X){let Z={},ne=D.attributes,N=0,A=Y.getAttributes();for(let q in A)if(A[q].location>=0){let xe=ne[q];xe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor));let _e={};_e.attribute=xe,xe&&xe.data&&(_e.data=xe.data),Z[q]=_e,N++}r.attributes=Z,r.attributesNum=N,r.index=X}function v(){let M=r.newAttributes;for(let D=0,Y=M.length;D<Y;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){let Y=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;Y[M]=1,X[M]===0&&(n.enableVertexAttribArray(M),X[M]=1),Z[M]!==D&&(n.vertexAttribDivisor(M,D),Z[M]=D)}function b(){let M=r.newAttributes,D=r.enabledAttributes;for(let Y=0,X=D.length;Y<X;Y++)D[Y]!==M[Y]&&(n.disableVertexAttribArray(Y),D[Y]=0)}function E(M,D,Y,X,Z,ne,N){N===!0?n.vertexAttribIPointer(M,D,Y,Z,ne):n.vertexAttribPointer(M,D,Y,X,Z,ne)}function y(M,D,Y,X){v();let Z=X.attributes,ne=Y.getAttributes(),N=D.defaultAttributeValues;for(let A in ne){let q=ne[A];if(q.location>=0){let he=Z[A];if(he===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){let xe=he.normalized,_e=he.itemSize,ye=e.get(he);if(ye===void 0)continue;let Pe=ye.buffer,re=ye.type,le=ye.bytesPerElement,ve=re===n.INT||re===n.UNSIGNED_INT||he.gpuType===Gc;if(he.isInterleavedBufferAttribute){let de=he.data,ke=de.stride,He=he.offset;if(de.isInstancedInterleavedBuffer){for(let Je=0;Je<q.locationSize;Je++)p(q.location+Je,de.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Je=0;Je<q.locationSize;Je++)m(q.location+Je);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let Je=0;Je<q.locationSize;Je++)E(q.location+Je,_e/q.locationSize,re,xe,ke*le,(He+_e/q.locationSize*Je)*le,ve)}else{if(he.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)p(q.location+de,he.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let de=0;de<q.locationSize;de++)m(q.location+de);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let de=0;de<q.locationSize;de++)E(q.location+de,_e/q.locationSize,re,xe,_e*le,_e/q.locationSize*de*le,ve)}}else if(N!==void 0){let xe=N[A];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(q.location,xe);break;case 3:n.vertexAttrib3fv(q.location,xe);break;case 4:n.vertexAttrib4fv(q.location,xe);break;default:n.vertexAttrib1fv(q.location,xe)}}}}b()}function I(){U();for(let M in i){let D=i[M];for(let Y in D){let X=D[Y];for(let Z in X)h(X[Z].object),delete X[Z];delete D[Y]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let Y in D){let X=D[Y];for(let Z in X)h(X[Z].object),delete X[Z];delete D[Y]}delete i[M.id]}function P(M){for(let D in i){let Y=i[D];if(Y[M.id]===void 0)continue;let X=Y[M.id];for(let Z in X)h(X[Z].object),delete X[Z];delete Y[M.id]}}function U(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Ag(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Cg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Ln&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let U=P===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==li&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Vn&&!U)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:I,maxSamples:R}}function Rg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Pn,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:i,E=b*4,y=p.clippingState||null;c.value=y,y=h(g,d,E,f);for(let I=0;I!==E;++I)y[I]=t[I];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==v;++E,y+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ig(n){let e=new WeakMap;function t(a,o){return o===El?a.mapping=Vs:o===Al&&(a.mapping=Hs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===El||o===Al)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new lc(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qs=class extends Ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Us=4,yu=[.125,.215,.35,.446,.526,.582],es=20,ol=new qs,Mu=new je,ll=null,cl=0,hl=0,ul=!1,Ki=(1+Math.sqrt(5))/2,Ls=1/Ki,bu=[new B(-Ki,Ls,0),new B(Ki,Ls,0),new B(-Ls,0,Ki),new B(Ls,0,Ki),new B(0,Ki,-Ls),new B(0,Ki,Ls),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],qa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=ul,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Gr,format:Ln,colorSpace:Ks,depthBuffer:!1},s=Su(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(r)),this._blurMaterial=Lg(r,e,t)}return s}_compileMaterial(e){let t=new tn(this._lodPlanes[0],e);this._renderer.compile(t,ol)}_sceneToCubeUV(e,t,i,s){let o=new en(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mu),h.toneMapping=Li,h.autoClear=!1;let f=new za({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new tn(new as,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Mu),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):b===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let E=this._cubeSize;wa(s,b*E,p>2?E:0,E,E),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;wa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ol)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bu[(s-r-1)%bu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tn(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*es-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],b=0;for(let P=0;P<es;++P){let U=P/v,T=Math.exp(-U*U/2);p.push(T),P===0?b+=T:P<m&&(b+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;let y=this._sizeLods[s],I=3*y*(s>E-Us?s-E+Us:0),R=4*(this._cubeSize-y);wa(t,I,R,3*y,2*y),c.setRenderTarget(t),c.render(u,ol)}};function Pg(n){let e=[],t=[],i=[],s=n,r=n-Us+1+yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Us?c=yu[a-n+Us-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),E=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let R=0;R<f;R++){let P=R%3*2/3-1,U=R>2?0:-1,T=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];b.set(T,v*g*R),E.set(d,m*g*R);let M=[R,R,R,R,R,R];y.set(M,p*g*R)}let I=new Dn;I.setAttribute("position",new sn(b,v)),I.setAttribute("uv",new sn(E,m)),I.setAttribute("faceIndex",new sn(y,p)),e.push(I),s>Us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Su(n,e,t){let i=new ci(n,e,t);return i.texture.mapping=lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Lg(n,e,t){let i=new Float32Array(es),s=new B(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function wu(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Tu(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function $c(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===El||c===Al,h=c===Vs||c===Hs;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new qa(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new qa(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ug(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ng(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let E=0,y=b.length;E<y;E+=3){let I=b[E+0],R=b[E+1],P=b[E+2];d.push(I,R,R,P,P,I)}}else if(g!==void 0){let b=g.array;v=g.version;for(let E=0,y=b.length/3-1;E<y;E+=3){let I=E+0,R=E+1,P=E+2;d.push(I,R,R,P,P,I)}}else return;let m=new(ff(d)?Ha:Va)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Fg(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Og(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Bg(n,e,t){let i=new WeakMap,s=new At;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let y=o.attributes.position.count*E,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*I*4*u),P=new Ba(R,y,I,u);P.type=Vn,P.needsUpdate=!0;let U=E*4;for(let M=0;M<u;M++){let D=m[M],Y=p[M],X=b[M],Z=y*I*4*M;for(let ne=0;ne<D.count;ne++){let N=ne*U;f===!0&&(s.fromBufferAttribute(D,ne),R[Z+N+0]=s.x,R[Z+N+1]=s.y,R[Z+N+2]=s.z,R[Z+N+3]=0),g===!0&&(s.fromBufferAttribute(Y,ne),R[Z+N+4]=s.x,R[Z+N+5]=s.y,R[Z+N+6]=s.z,R[Z+N+7]=0),v===!0&&(s.fromBufferAttribute(X,ne),R[Z+N+8]=s.x,R[Z+N+9]=s.y,R[Z+N+10]=s.z,R[Z+N+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Ie(y,I)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function kg(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Ya=class extends rn{constructor(e,t,i,s,r,a,o,c,l,h=Os){if(h!==Os&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Os&&(i=is),i===void 0&&h===Ws&&(i=Gs),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gf=new rn,Eu=new Ya(1,1),xf=new Ba,_f=new ac,vf=new Wa,Au=[],Cu=[],Ru=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ho(n,e){let t=Cu[e];t===void 0&&(t=new Int32Array(e),Cu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function Gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function Wg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),Ut(t,i)}}function Xg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),Ut(t,i)}}function qg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),Ut(t,i)}}function Yg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function $g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function Kg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function Qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=uf,r=Eu):r=gf,t.setTexture2D(e||r,s)}function nx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_f,s)}function ix(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||vf,s)}function sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xf,s)}function rx(n){switch(n){case 5126:return zg;case 35664:return Vg;case 35665:return Hg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(n,e){n.uniform1fv(this.addr,e)}function ox(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function lx(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function cx(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function hx(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ux(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fx(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dx(n,e){n.uniform1iv(this.addr,e)}function px(n,e){n.uniform2iv(this.addr,e)}function mx(n,e){n.uniform3iv(this.addr,e)}function gx(n,e){n.uniform4iv(this.addr,e)}function xx(n,e){n.uniform1uiv(this.addr,e)}function _x(n,e){n.uniform2uiv(this.addr,e)}function vx(n,e){n.uniform3uiv(this.addr,e)}function yx(n,e){n.uniform4uiv(this.addr,e)}function Mx(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||gf,r[a])}function bx(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_f,r[a])}function Sx(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||vf,r[a])}function wx(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xf,r[a])}function Tx(n){switch(n){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}var cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},fl=/(\w+)(\])?(\[|\.)?/g;function Lu(n,e){n.seq.push(e),n.map[e.id]=e}function Ex(n,e,t){let i=n.name,s=i.length;for(fl.lastIndex=0;;){let r=fl.exec(i),a=fl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Lu(t,l===void 0?new cc(o,n,e):new hc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new uc(o),Lu(t,u)),t=u}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ex(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Du(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ax=37297,Cx=0;function Rx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Uu=new Ye;function Ix(n){nt._getMatrix(Uu,nt.workingColorSpace,n);let e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case co:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Rx(n.getShaderSource(e),a)}else return s}function Px(n,e){let t=Ix(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lx(n,e){let t;switch(e){case ip:t="Linear";break;case sp:t="Reinhard";break;case rp:t="Cineon";break;case ap:t="ACESFilmic";break;case lp:t="AgX";break;case cp:t="Neutral";break;case op:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ta=new B;function Dx(){nt.getLuminanceCoefficients(Ta);let n=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Nx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Pr(n){return n!==""}function Fu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(n){return n.replace(Ox,kx)}var Bx=new Map;function kx(n,e){let t=Ze[e];if(t===void 0){let i=Bx.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fc(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(n){return n.replace(zx,Vx)}function Vx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Hx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function Gx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function Xx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hc:e="ENVMAP_BLENDING_MULTIPLY";break;case tp:e="ENVMAP_BLENDING_MIX";break;case np:e="ENVMAP_BLENDING_ADD";break}return e}function qx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Yx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Hx(t),l=Gx(t),h=Wx(t),u=Xx(t),d=qx(t),f=Ux(t),g=Nx(r),v=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Li?Lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=fc(a),a=Fu(a,t),a=Ou(a,t),o=fc(o),o=Fu(o,t),o=Ou(o,t),a=Bu(a),o=Bu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=b+m+a,y=b+p+o,I=Du(s,s.VERTEX_SHADER,E),R=Du(s,s.FRAGMENT_SHADER,y);s.attachShader(v,I),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(D){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(I).trim(),Z=s.getShaderInfoLog(R).trim(),ne=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,R);else{let A=Nu(s,I,"vertex"),q=Nu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+A+`
`+q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||Z==="")&&(N=!1);N&&(D.diagnostics={runnable:ne,programLog:Y,vertexShader:{log:X,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(I),s.deleteShader(R),U=new ks(s,v),T=Fx(s,v)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Ax)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=R,this}var Zx=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pc(e),t.set(e,i)),i}},pc=class{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}};function Jx(n,e,t,i,s,r,a){let o=new Fr,c=new dc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,M,D,Y,X){let Z=Y.fog,ne=X.geometry,N=T.isMeshStandardMaterial?Y.environment:null,A=(T.isMeshStandardMaterial?t:e).get(T.envMap||N),q=A&&A.mapping===lo?A.image.height:null,he=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let xe=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_e=xe!==void 0?xe.length:0,ye=0;ne.morphAttributes.position!==void 0&&(ye=1),ne.morphAttributes.normal!==void 0&&(ye=2),ne.morphAttributes.color!==void 0&&(ye=3);let Pe,re,le,ve;if(he){let ht=kn[he];Pe=ht.vertexShader,re=ht.fragmentShader}else Pe=T.vertexShader,re=T.fragmentShader,c.update(T),le=c.getVertexShaderID(T),ve=c.getFragmentShaderID(T);let de=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),He=X.isInstancedMesh===!0,Je=X.isBatchedMesh===!0,gt=!!T.map,Qe=!!T.matcap,xt=!!A,G=!!T.aoMap,L=!!T.lightMap,K=!!T.bumpMap,W=!!T.normalMap,C=!!T.displacementMap,S=!!T.emissiveMap,j=!!T.metalnessMap,x=!!T.roughnessMap,_=T.anisotropy>0,F=T.clearcoat>0,Q=T.dispersion>0,ie=T.iridescence>0,ee=T.sheen>0,Te=T.transmission>0,ge=_&&!!T.anisotropyMap,be=F&&!!T.clearcoatMap,$e=F&&!!T.clearcoatNormalMap,fe=F&&!!T.clearcoatRoughnessMap,Re=ie&&!!T.iridescenceMap,ae=ie&&!!T.iridescenceThicknessMap,ue=ee&&!!T.sheenColorMap,oe=ee&&!!T.sheenRoughnessMap,Be=!!T.specularMap,Ve=!!T.specularColorMap,ct=!!T.specularIntensityMap,O=Te&&!!T.transmissionMap,Se=Te&&!!T.thicknessMap,te=!!T.gradientMap,ce=!!T.alphaMap,Ce=T.alphaTest>0,Ee=!!T.alphaHash,Xe=!!T.extensions,Et=Li;T.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Et=n.toneMapping);let Vt={shaderID:he,shaderType:T.type,shaderName:T.name,vertexShader:Pe,fragmentShader:re,defines:T.defines,customVertexShaderID:le,customFragmentShaderID:ve,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Je,batchingColor:Je&&X._colorsTexture!==null,instancing:He,instancingColor:He&&X.instanceColor!==null,instancingMorph:He&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ks,alphaToCoverage:!!T.alphaToCoverage,map:gt,matcap:Qe,envMap:xt,envMapMode:xt&&A.mapping,envMapCubeUVHeight:q,aoMap:G,lightMap:L,bumpMap:K,normalMap:W,displacementMap:d&&C,emissiveMap:S,normalMapObjectSpace:W&&T.normalMapType===dp,normalMapTangentSpace:W&&T.normalMapType===hf,metalnessMap:j,roughnessMap:x,anisotropy:_,anisotropyMap:ge,clearcoat:F,clearcoatMap:be,clearcoatNormalMap:$e,clearcoatRoughnessMap:fe,dispersion:Q,iridescence:ie,iridescenceMap:Re,iridescenceThicknessMap:ae,sheen:ee,sheenColorMap:ue,sheenRoughnessMap:oe,specularMap:Be,specularColorMap:Ve,specularIntensityMap:ct,transmission:Te,transmissionMap:O,thicknessMap:Se,gradientMap:te,opaque:T.transparent===!1&&T.blending===Fs&&T.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ce,alphaHash:Ee,combine:T.combine,mapUv:gt&&v(T.map.channel),aoMapUv:G&&v(T.aoMap.channel),lightMapUv:L&&v(T.lightMap.channel),bumpMapUv:K&&v(T.bumpMap.channel),normalMapUv:W&&v(T.normalMap.channel),displacementMapUv:C&&v(T.displacementMap.channel),emissiveMapUv:S&&v(T.emissiveMap.channel),metalnessMapUv:j&&v(T.metalnessMap.channel),roughnessMapUv:x&&v(T.roughnessMap.channel),anisotropyMapUv:ge&&v(T.anisotropyMap.channel),clearcoatMapUv:be&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:$e&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:oe&&v(T.sheenRoughnessMap.channel),specularMapUv:Be&&v(T.specularMap.channel),specularColorMapUv:Ve&&v(T.specularColorMap.channel),specularIntensityMapUv:ct&&v(T.specularIntensityMap.channel),transmissionMapUv:O&&v(T.transmissionMap.channel),thicknessMapUv:Se&&v(T.thicknessMap.channel),alphaMapUv:ce&&v(T.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(W||_),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ne.attributes.uv&&(gt||ce),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:X.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ye,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:gt&&T.map.isVideoTexture===!0&&nt.getTransfer(T.map.colorSpace)===ft,decodeVideoTextureEmissive:S&&T.emissiveMap.isVideoTexture===!0&&nt.getTransfer(T.emissiveMap.colorSpace)===ft,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ri,flipSided:T.side===Zt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Xe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&T.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)M.push(D),M.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(b(M,T),E(M,T),M.push(n.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function b(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function E(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let M=g[T.type],D;if(M){let Y=kn[M];D=kp.clone(Y.uniforms)}else D=T.uniforms;return D}function I(T,M){let D;for(let Y=0,X=h.length;Y<X;Y++){let Z=h[Y];if(Z.cacheKey===M){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new Yx(n,M,T,r),h.push(D)),D}function R(T){if(--T.usedTimes===0){let M=h.indexOf(T);h[M]=h[h.length-1],h.pop(),T.destroy()}}function P(T){c.remove(T)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:U}}function $x(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Kx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Kx),i.length>1&&i.sort(d||zu),s.length>1&&s.sort(d||zu)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function jx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Vu,n.set(i,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new je};break;case"SpotLight":t={position:new B,direction:new B,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function e_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var t_=0;function n_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function i_(n){let e=new Qx,t=e_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new lt,a=new lt;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,E=0,y=0,I=0,R=0,P=0;l.sort(n_);for(let T=0,M=l.length;T<M;T++){let D=l[T],Y=D.color,X=D.intensity,Z=D.distance,ne=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Y.r*X,u+=Y.g*X,d+=Y.b*X;else if(D.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(D.sh.coefficients[N],X);P++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let A=D.shadow,q=t.get(D);q.shadowIntensity=A.intensity,q.shadowBias=A.bias,q.shadowNormalBias=A.normalBias,q.shadowRadius=A.radius,q.shadowMapSize=A.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=ne,i.directionalShadowMatrix[f]=D.shadow.matrix,b++}i.directional[f]=N,f++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(Y).multiplyScalar(X),N.distance=Z,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,i.spot[v]=N;let A=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,A.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=A.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=A.intensity,q.shadowBias=A.bias,q.shadowNormalBias=A.normalBias,q.shadowRadius=A.radius,q.shadowMapSize=A.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=ne,y++}v++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(Y).multiplyScalar(X),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=N,m++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let A=D.shadow,q=t.get(D);q.shadowIntensity=A.intensity,q.shadowBias=A.bias,q.shadowNormalBias=A.normalBias,q.shadowRadius=A.radius,q.shadowMapSize=A.mapSize,q.shadowCameraNear=A.camera.near,q.shadowCameraFar=A.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=N,g++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(X),N.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==b||U.numPointShadows!==E||U.numSpotShadows!==y||U.numSpotMaps!==I||U.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+I-R,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,U.directionalLength=f,U.pointLength=g,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=b,U.numPointShadows=E,U.numSpotShadows=y,U.numSpotMaps=I,U.numLightProbes=P,i.version=t_++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let E=l[p];if(E.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(E.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Hu(n){let e=new i_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function s_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hu(n),e.set(s,[o])):r>=a.length?(o=new Hu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var mc=class extends rs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends rs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o_(n,e,t){let i=new Or,s=new Ie,r=new Ie,a=new At,o=new mc({depthPacking:fp}),c=new gc,l={},h=t.maxTextureSize,u={[Di]:Zt,[Zt]:Di,[ri]:ri},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Dn;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let p=this.type;this.render=function(R,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Pi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=p!==si&&this.type===si,Z=p===si&&this.type!==si;for(let ne=0,N=R.length;ne<N;ne++){let A=R[ne],q=A.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let he=q.getFrameExtents();if(s.multiply(he),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,q.mapSize.y=r.y)),q.map===null||X===!0||Z===!0){let _e=this.type!==si?{minFilter:nn,magFilter:nn}:{};q.map!==null&&q.map.dispose(),q.map=new ci(s.x,s.y,_e),q.map.texture.name=A.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let xe=q.getViewportCount();for(let _e=0;_e<xe;_e++){let ye=q.getViewport(_e);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),Y.viewport(a),q.updateMatrices(A,_e),i=q.getFrustum(),y(P,U,q.camera,A,this.type)}q.isPointLightShadow!==!0&&this.type===si&&b(q,U),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,M,D)};function b(R,P){let U=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(P,null,U,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(P,null,U,f,v,null)}function E(R,P,U,T){let M=null,D=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)M=D;else if(M=U.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Y=M.uuid,X=P.uuid,Z=l[Y];Z===void 0&&(Z={},l[Y]=Z);let ne=Z[X];ne===void 0&&(ne=M.clone(),Z[X]=ne,P.addEventListener("dispose",I)),M=ne}if(M.visible=P.visible,M.wireframe=P.wireframe,T===si?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=n.properties.get(M);Y.light=U}return M}function y(R,P,U,T,M){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===si)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let X=e.update(R),Z=R.material;if(Array.isArray(Z)){let ne=X.groups;for(let N=0,A=ne.length;N<A;N++){let q=ne[N],he=Z[q.materialIndex];if(he&&he.visible){let xe=E(R,he,T,M);R.onBeforeShadow(n,R,P,U,X,xe,q),n.renderBufferDirect(U,null,X,xe,R,q),R.onAfterShadow(n,R,P,U,X,xe,q)}}}else if(Z.visible){let ne=E(R,Z,T,M);R.onBeforeShadow(n,R,P,U,X,ne,null),n.renderBufferDirect(U,null,X,ne,R,null),R.onAfterShadow(n,R,P,U,X,ne,null)}}let Y=R.children;for(let X=0,Z=Y.length;X<Z;X++)y(Y[X],P,U,T,M)}function I(R){R.target.removeEventListener("dispose",I);for(let U in l){let T=l[U],M=R.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var l_={[vl]:yl,[Ml]:wl,[bl]:Tl,[zs]:Sl,[yl]:vl,[wl]:Ml,[Tl]:bl,[Sl]:zs};function c_(n,e){function t(){let O=!1,Se=new At,te=null,ce=new At(0,0,0,0);return{setMask:function(Ce){te!==Ce&&!O&&(n.colorMask(Ce,Ce,Ce,Ce),te=Ce)},setLocked:function(Ce){O=Ce},setClear:function(Ce,Ee,Xe,Et,Vt){Vt===!0&&(Ce*=Et,Ee*=Et,Xe*=Et),Se.set(Ce,Ee,Xe,Et),ce.equals(Se)===!1&&(n.clearColor(Ce,Ee,Xe,Et),ce.copy(Se))},reset:function(){O=!1,te=null,ce.set(-1,0,0,0)}}}function i(){let O=!1,Se=!1,te=null,ce=null,Ce=null;return{setReversed:function(Ee){if(Se!==Ee){let Xe=e.get("EXT_clip_control");Se?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let Et=Ce;Ce=null,this.setClear(Et)}Se=Ee},getReversed:function(){return Se},setTest:function(Ee){Ee?de(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(Ee){te!==Ee&&!O&&(n.depthMask(Ee),te=Ee)},setFunc:function(Ee){if(Se&&(Ee=l_[Ee]),ce!==Ee){switch(Ee){case vl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){Ce!==Ee&&(Se&&(Ee=1-Ee),n.clearDepth(Ee),Ce=Ee)},reset:function(){O=!1,te=null,ce=null,Ce=null,Se=!1}}}function s(){let O=!1,Se=null,te=null,ce=null,Ce=null,Ee=null,Xe=null,Et=null,Vt=null;return{setTest:function(ht){O||(ht?de(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(ht){Se!==ht&&!O&&(n.stencilMask(ht),Se=ht)},setFunc:function(ht,Tn,$n){(te!==ht||ce!==Tn||Ce!==$n)&&(n.stencilFunc(ht,Tn,$n),te=ht,ce=Tn,Ce=$n)},setOp:function(ht,Tn,$n){(Ee!==ht||Xe!==Tn||Et!==$n)&&(n.stencilOp(ht,Tn,$n),Ee=ht,Xe=Tn,Et=$n)},setLocked:function(ht){O=ht},setClear:function(ht){Vt!==ht&&(n.clearStencil(ht),Vt=ht)},reset:function(){O=!1,Se=null,te=null,ce=null,Ce=null,Ee=null,Xe=null,Et=null,Vt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,E=null,y=null,I=null,R=null,P=new je(0,0,0),U=0,T=!1,M=null,D=null,Y=null,X=null,Z=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,A=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(q)[1]),N=A>=1):q.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),N=A>=2);let he=null,xe={},_e=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),Pe=new At().fromArray(_e),re=new At().fromArray(ye);function le(O,Se,te,ce){let Ce=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(O,Ee),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<te;Xe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(Se+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Ee}let ve={};ve[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(zs),K(!1),W(Wh),de(n.CULL_FACE),G(Pi);function de(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function ke(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function He(O,Se){return u[O]!==Se?(n.bindFramebuffer(O,Se),u[O]=Se,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Se),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function Je(O,Se){let te=f,ce=!1;if(O){te=d.get(Se),te===void 0&&(te=[],d.set(Se,te));let Ce=O.textures;if(te.length!==Ce.length||te[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Xe=Ce.length;Ee<Xe;Ee++)te[Ee]=n.COLOR_ATTACHMENT0+Ee;te.length=Ce.length,ce=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ce=!0);ce&&n.drawBuffers(te)}function gt(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let Qe={[ji]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[kd]:n.FUNC_REVERSE_SUBTRACT};Qe[zd]=n.MIN,Qe[Vd]=n.MAX;let xt={[Hd]:n.ZERO,[Gd]:n.ONE,[Wd]:n.SRC_COLOR,[xl]:n.SRC_ALPHA,[$d]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[_l]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Yd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[ep]:n.ONE_MINUS_CONSTANT_ALPHA};function G(O,Se,te,ce,Ce,Ee,Xe,Et,Vt,ht){if(O===Pi){v===!0&&(ke(n.BLEND),v=!1);return}if(v===!1&&(de(n.BLEND),v=!0),O!==Od){if(O!==m||ht!==T){if((p!==ji||y!==ji)&&(n.blendEquation(n.FUNC_ADD),p=ji,y=ji),ht)switch(O){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xh:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,E=null,I=null,R=null,P.set(0,0,0),U=0,m=O,T=ht}return}Ce=Ce||Se,Ee=Ee||te,Xe=Xe||ce,(Se!==p||Ce!==y)&&(n.blendEquationSeparate(Qe[Se],Qe[Ce]),p=Se,y=Ce),(te!==b||ce!==E||Ee!==I||Xe!==R)&&(n.blendFuncSeparate(xt[te],xt[ce],xt[Ee],xt[Xe]),b=te,E=ce,I=Ee,R=Xe),(Et.equals(P)===!1||Vt!==U)&&(n.blendColor(Et.r,Et.g,Et.b,Vt),P.copy(Et),U=Vt),m=O,T=!1}function L(O,Se){O.side===ri?ke(n.CULL_FACE):de(n.CULL_FACE);let te=O.side===Zt;Se&&(te=!te),K(te),O.blending===Fs&&O.transparent===!1?G(Pi):G(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ce=O.stencilWrite;o.setTest(ce),ce&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),S(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function W(O){O!==Ud?(de(n.CULL_FACE),O!==D&&(O===Wh?n.cullFace(n.BACK):O===Nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),D=O}function C(O){O!==Y&&(N&&n.lineWidth(O),Y=O)}function S(O,Se,te){O?(de(n.POLYGON_OFFSET_FILL),(X!==Se||Z!==te)&&(n.polygonOffset(Se,te),X=Se,Z=te)):ke(n.POLYGON_OFFSET_FILL)}function j(O){O?de(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function x(O){O===void 0&&(O=n.TEXTURE0+ne-1),he!==O&&(n.activeTexture(O),he=O)}function _(O,Se,te){te===void 0&&(he===null?te=n.TEXTURE0+ne-1:te=he);let ce=xe[te];ce===void 0&&(ce={type:void 0,texture:void 0},xe[te]=ce),(ce.type!==O||ce.texture!==Se)&&(he!==te&&(n.activeTexture(te),he=te),n.bindTexture(O,Se||ve[O]),ce.type=O,ce.texture=Se)}function F(){let O=xe[he];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $e(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(O){Pe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Pe.copy(O))}function oe(O){re.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),re.copy(O))}function Be(O,Se){let te=l.get(Se);te===void 0&&(te=new WeakMap,l.set(Se,te));let ce=te.get(O);ce===void 0&&(ce=n.getUniformBlockIndex(Se,O.name),te.set(O,ce))}function Ve(O,Se){let ce=l.get(Se).get(O);c.get(Se)!==ce&&(n.uniformBlockBinding(Se,ce,O.__bindingPointIndex),c.set(Se,ce))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},he=null,xe={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,E=null,y=null,I=null,R=null,P=new je(0,0,0),U=0,T=!1,M=null,D=null,Y=null,X=null,Z=null,Pe.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:ke,bindFramebuffer:He,drawBuffers:Je,useProgram:gt,setBlending:G,setMaterial:L,setFlipSided:K,setCullFace:W,setLineWidth:C,setPolygonOffset:S,setScissorTest:j,activeTexture:x,bindTexture:_,unbindTexture:F,compressedTexImage2D:Q,compressedTexImage3D:ie,texImage2D:Re,texImage3D:ae,updateUBOMapping:Be,uniformBlockBinding:Ve,texStorage2D:$e,texStorage3D:fe,texSubImage2D:ee,texSubImage3D:Te,compressedTexSubImage2D:ge,compressedTexSubImage3D:be,scissor:ue,viewport:oe,reset:ct}}function Gu(n,e,t,i){let s=h_(i);switch(t){case sf:return n*e;case af:return n*e;case of:return n*e*2;case qc:return n*e/s.components*s.byteLength;case Yc:return n*e/s.components*s.byteLength;case lf:return n*e*2/s.components*s.byteLength;case Zc:return n*e*2/s.components*s.byteLength;case rf:return n*e*3/s.components*s.byteLength;case Ln:return n*e*4/s.components*s.byteLength;case Jc:return n*e*4/s.components*s.byteLength;case Ra:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Dl:return Math.max(n,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(n,8)*Math.max(e,8)/2;case Ul:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Da:case Kl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cf:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ec:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(n){switch(n){case li:case ef:return{byteLength:1,components:1};case Nr:case tf:case Gr:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case is:case Gc:case Vn:return{byteLength:4,components:1};case nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function u_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,_){return f?new OffscreenCanvas(x,_):Fa("canvas")}function v(x,_,F){let Q=1,ie=j(x);if((ie.width>F||ie.height>F)&&(Q=F/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let ee=Math.floor(Q*ie.width),Te=Math.floor(Q*ie.height);u===void 0&&(u=g(ee,Te));let ge=_?g(ee,Te):u;return ge.width=ee,ge.height=Te,ge.getContext("2d").drawImage(x,0,0,ee,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ee+"x"+Te+")."),ge}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),x;return x}function m(x){return x.generateMipmaps}function p(x){n.generateMipmap(x)}function b(x){return x.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?n.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(x,_,F,Q,ie=!1){if(x!==null){if(n[x]!==void 0)return n[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let ee=_;if(_===n.RED&&(F===n.FLOAT&&(ee=n.R32F),F===n.HALF_FLOAT&&(ee=n.R16F),F===n.UNSIGNED_BYTE&&(ee=n.R8)),_===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(ee=n.R8UI),F===n.UNSIGNED_SHORT&&(ee=n.R16UI),F===n.UNSIGNED_INT&&(ee=n.R32UI),F===n.BYTE&&(ee=n.R8I),F===n.SHORT&&(ee=n.R16I),F===n.INT&&(ee=n.R32I)),_===n.RG&&(F===n.FLOAT&&(ee=n.RG32F),F===n.HALF_FLOAT&&(ee=n.RG16F),F===n.UNSIGNED_BYTE&&(ee=n.RG8)),_===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(ee=n.RG8UI),F===n.UNSIGNED_SHORT&&(ee=n.RG16UI),F===n.UNSIGNED_INT&&(ee=n.RG32UI),F===n.BYTE&&(ee=n.RG8I),F===n.SHORT&&(ee=n.RG16I),F===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),F===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),F===n.UNSIGNED_INT&&(ee=n.RGB32UI),F===n.BYTE&&(ee=n.RGB8I),F===n.SHORT&&(ee=n.RGB16I),F===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),F===n.UNSIGNED_INT&&(ee=n.RGBA32UI),F===n.BYTE&&(ee=n.RGBA8I),F===n.SHORT&&(ee=n.RGBA16I),F===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),_===n.RGBA){let Te=ie?co:nt.getTransfer(Q);F===n.FLOAT&&(ee=n.RGBA32F),F===n.HALF_FLOAT&&(ee=n.RGBA16F),F===n.UNSIGNED_BYTE&&(ee=Te===ft?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(x,_){let F;return x?_===null||_===is||_===Gs?F=n.DEPTH24_STENCIL8:_===Vn?F=n.DEPTH32F_STENCIL8:_===Nr&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===is||_===Gs?F=n.DEPTH_COMPONENT24:_===Vn?F=n.DEPTH_COMPONENT32F:_===Nr&&(F=n.DEPTH_COMPONENT16),F}function I(x,_){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==nn&&x.minFilter!==zn?Math.log2(Math.max(_.width,_.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?_.mipmaps.length:1}function R(x){let _=x.target;_.removeEventListener("dispose",R),U(_),_.isVideoTexture&&h.delete(_)}function P(x){let _=x.target;_.removeEventListener("dispose",P),M(_)}function U(x){let _=i.get(x);if(_.__webglInit===void 0)return;let F=x.source,Q=d.get(F);if(Q){let ie=Q[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(x),Object.keys(Q).length===0&&d.delete(F)}i.remove(x)}function T(x){let _=i.get(x);n.deleteTexture(_.__webglTexture);let F=x.source,Q=d.get(F);delete Q[_.__cacheKey],a.memory.textures--}function M(x){let _=i.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),i.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let ie=0;ie<_.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(_.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=x.textures;for(let Q=0,ie=F.length;Q<ie;Q++){let ee=i.get(F[Q]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(F[Q])}i.remove(x)}let D=0;function Y(){D=0}function X(){let x=D;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),D+=1,x}function Z(x){let _=[];return _.push(x.wrapS),_.push(x.wrapT),_.push(x.wrapR||0),_.push(x.magFilter),_.push(x.minFilter),_.push(x.anisotropy),_.push(x.internalFormat),_.push(x.format),_.push(x.type),_.push(x.generateMipmaps),_.push(x.premultiplyAlpha),_.push(x.flipY),_.push(x.unpackAlignment),_.push(x.colorSpace),_.join()}function ne(x,_){let F=i.get(x);if(x.isVideoTexture&&C(x),x.isRenderTargetTexture===!1&&x.version>0&&F.__version!==x.version){let Q=x.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(F,x,_);return}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+_)}function N(x,_){let F=i.get(x);if(x.version>0&&F.__version!==x.version){re(F,x,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+_)}function A(x,_){let F=i.get(x);if(x.version>0&&F.__version!==x.version){re(F,x,_);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+_)}function q(x,_){let F=i.get(x);if(x.version>0&&F.__version!==x.version){le(F,x,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+_)}let he={[Cl]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[Rl]:n.MIRRORED_REPEAT},xe={[nn]:n.NEAREST,[hp]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Oo]:n.LINEAR_MIPMAP_NEAREST,[ns]:n.LINEAR_MIPMAP_LINEAR},_e={[pp]:n.NEVER,[yp]:n.ALWAYS,[mp]:n.LESS,[uf]:n.LEQUAL,[gp]:n.EQUAL,[vp]:n.GEQUAL,[xp]:n.GREATER,[_p]:n.NOTEQUAL};function ye(x,_){if(_.type===Vn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===zn||_.magFilter===Oo||_.magFilter===ra||_.magFilter===ns||_.minFilter===zn||_.minFilter===Oo||_.minFilter===ra||_.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(x,n.TEXTURE_WRAP_S,he[_.wrapS]),n.texParameteri(x,n.TEXTURE_WRAP_T,he[_.wrapT]),(x===n.TEXTURE_3D||x===n.TEXTURE_2D_ARRAY)&&n.texParameteri(x,n.TEXTURE_WRAP_R,he[_.wrapR]),n.texParameteri(x,n.TEXTURE_MAG_FILTER,xe[_.magFilter]),n.texParameteri(x,n.TEXTURE_MIN_FILTER,xe[_.minFilter]),_.compareFunction&&(n.texParameteri(x,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(x,n.TEXTURE_COMPARE_FUNC,_e[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===nn||_.minFilter!==ra&&_.minFilter!==ns||_.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(x,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Pe(x,_){let F=!1;x.__webglInit===void 0&&(x.__webglInit=!0,_.addEventListener("dispose",R));let Q=_.source,ie=d.get(Q);ie===void 0&&(ie={},d.set(Q,ie));let ee=Z(_);if(ee!==x.__cacheKey){ie[ee]===void 0&&(ie[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ie[ee].usedTimes++;let Te=ie[x.__cacheKey];Te!==void 0&&(ie[x.__cacheKey].usedTimes--,Te.usedTimes===0&&T(_)),x.__cacheKey=ee,x.__webglTexture=ie[ee].texture}return F}function re(x,_,F){let Q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=n.TEXTURE_3D);let ie=Pe(x,_),ee=_.source;t.bindTexture(Q,x.__webglTexture,n.TEXTURE0+F);let Te=i.get(ee);if(ee.version!==Te.__version||ie===!0){t.activeTexture(n.TEXTURE0+F);let ge=nt.getPrimaries(nt.workingColorSpace),be=_.colorSpace===Ii?null:nt.getPrimaries(_.colorSpace),$e=_.colorSpace===Ii||ge===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let fe=v(_.image,!1,s.maxTextureSize);fe=S(_,fe);let Re=r.convert(_.format,_.colorSpace),ae=r.convert(_.type),ue=E(_.internalFormat,Re,ae,_.colorSpace,_.isVideoTexture);ye(Q,_);let oe,Be=_.mipmaps,Ve=_.isVideoTexture!==!0,ct=Te.__version===void 0||ie===!0,O=ee.dataReady,Se=I(_,fe);if(_.isDepthTexture)ue=y(_.format===Ws,_.type),ct&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,ue,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,ue,fe.width,fe.height,0,Re,ae,null));else if(_.isDataTexture)if(Be.length>0){Ve&&ct&&t.texStorage2D(n.TEXTURE_2D,Se,ue,Be[0].width,Be[0].height);for(let te=0,ce=Be.length;te<ce;te++)oe=Be[te],Ve?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,Re,ae,oe.data):t.texImage2D(n.TEXTURE_2D,te,ue,oe.width,oe.height,0,Re,ae,oe.data);_.generateMipmaps=!1}else Ve?(ct&&t.texStorage2D(n.TEXTURE_2D,Se,ue,fe.width,fe.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe.width,fe.height,Re,ae,fe.data)):t.texImage2D(n.TEXTURE_2D,0,ue,fe.width,fe.height,0,Re,ae,fe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ve&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ue,Be[0].width,Be[0].height,fe.depth);for(let te=0,ce=Be.length;te<ce;te++)if(oe=Be[te],_.format!==Ln)if(Re!==null)if(Ve){if(O)if(_.layerUpdates.size>0){let Ce=Gu(oe.width,oe.height,_.format,_.type);for(let Ee of _.layerUpdates){let Xe=oe.data.subarray(Ee*Ce/oe.data.BYTES_PER_ELEMENT,(Ee+1)*Ce/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Ee,oe.width,oe.height,1,Re,Xe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,fe.depth,Re,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,ue,oe.width,oe.height,fe.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,fe.depth,Re,ae,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,ue,oe.width,oe.height,fe.depth,0,Re,ae,oe.data)}else{Ve&&ct&&t.texStorage2D(n.TEXTURE_2D,Se,ue,Be[0].width,Be[0].height);for(let te=0,ce=Be.length;te<ce;te++)oe=Be[te],_.format!==Ln?Re!==null?Ve?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,Re,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,te,ue,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,Re,ae,oe.data):t.texImage2D(n.TEXTURE_2D,te,ue,oe.width,oe.height,0,Re,ae,oe.data)}else if(_.isDataArrayTexture)if(Ve){if(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ue,fe.width,fe.height,fe.depth),O)if(_.layerUpdates.size>0){let te=Gu(fe.width,fe.height,_.format,_.type);for(let ce of _.layerUpdates){let Ce=fe.data.subarray(ce*te/fe.data.BYTES_PER_ELEMENT,(ce+1)*te/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,fe.width,fe.height,1,Re,ae,Ce)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,ae,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,fe.width,fe.height,fe.depth,0,Re,ae,fe.data);else if(_.isData3DTexture)Ve?(ct&&t.texStorage3D(n.TEXTURE_3D,Se,ue,fe.width,fe.height,fe.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,ae,fe.data)):t.texImage3D(n.TEXTURE_3D,0,ue,fe.width,fe.height,fe.depth,0,Re,ae,fe.data);else if(_.isFramebufferTexture){if(ct)if(Ve)t.texStorage2D(n.TEXTURE_2D,Se,ue,fe.width,fe.height);else{let te=fe.width,ce=fe.height;for(let Ce=0;Ce<Se;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,ue,te,ce,0,Re,ae,null),te>>=1,ce>>=1}}else if(Be.length>0){if(Ve&&ct){let te=j(Be[0]);t.texStorage2D(n.TEXTURE_2D,Se,ue,te.width,te.height)}for(let te=0,ce=Be.length;te<ce;te++)oe=Be[te],Ve?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Re,ae,oe):t.texImage2D(n.TEXTURE_2D,te,ue,Re,ae,oe);_.generateMipmaps=!1}else if(Ve){if(ct){let te=j(fe);t.texStorage2D(n.TEXTURE_2D,Se,ue,te.width,te.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,ae,fe)}else t.texImage2D(n.TEXTURE_2D,0,ue,Re,ae,fe);m(_)&&p(Q),Te.__version=ee.version,_.onUpdate&&_.onUpdate(_)}x.__version=_.version}function le(x,_,F){if(_.image.length!==6)return;let Q=Pe(x,_),ie=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,x.__webglTexture,n.TEXTURE0+F);let ee=i.get(ie);if(ie.version!==ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+F);let Te=nt.getPrimaries(nt.workingColorSpace),ge=_.colorSpace===Ii?null:nt.getPrimaries(_.colorSpace),be=_.colorSpace===Ii||Te===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let $e=_.isCompressedTexture||_.image[0].isCompressedTexture,fe=_.image[0]&&_.image[0].isDataTexture,Re=[];for(let ce=0;ce<6;ce++)!$e&&!fe?Re[ce]=v(_.image[ce],!0,s.maxCubemapSize):Re[ce]=fe?_.image[ce].image:_.image[ce],Re[ce]=S(_,Re[ce]);let ae=Re[0],ue=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),Be=E(_.internalFormat,ue,oe,_.colorSpace),Ve=_.isVideoTexture!==!0,ct=ee.__version===void 0||Q===!0,O=ie.dataReady,Se=I(_,ae);ye(n.TEXTURE_CUBE_MAP,_);let te;if($e){Ve&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Be,ae.width,ae.height);for(let ce=0;ce<6;ce++){te=Re[ce].mipmaps;for(let Ce=0;Ce<te.length;Ce++){let Ee=te[Ce];_.format!==Ln?ue!==null?Ve?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,Ee.width,Ee.height,ue,Ee.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,Be,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,Ee.width,Ee.height,ue,oe,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,Be,Ee.width,Ee.height,0,ue,oe,Ee.data)}}}else{if(te=_.mipmaps,Ve&&ct){te.length>0&&Se++;let ce=j(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Be,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(fe){Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Re[ce].width,Re[ce].height,ue,oe,Re[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,Re[ce].width,Re[ce].height,0,ue,oe,Re[ce].data);for(let Ce=0;Ce<te.length;Ce++){let Xe=te[Ce].image[ce].image;Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,Xe.width,Xe.height,ue,oe,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,Be,Xe.width,Xe.height,0,ue,oe,Xe.data)}}else{Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ue,oe,Re[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,ue,oe,Re[ce]);for(let Ce=0;Ce<te.length;Ce++){let Ee=te[Ce];Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,ue,oe,Ee.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,Be,ue,oe,Ee.image[ce])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),ee.__version=ie.version,_.onUpdate&&_.onUpdate(_)}x.__version=_.version}function ve(x,_,F,Q,ie,ee){let Te=r.convert(F.format,F.colorSpace),ge=r.convert(F.type),be=E(F.internalFormat,Te,ge,F.colorSpace),$e=i.get(_),fe=i.get(F);if(fe.__renderTarget=_,!$e.__hasExternalTextures){let Re=Math.max(1,_.width>>ee),ae=Math.max(1,_.height>>ee);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ee,be,Re,ae,_.depth,0,Te,ge,null):t.texImage2D(ie,ee,be,Re,ae,0,Te,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,x),W(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ie,fe.__webglTexture,0,K(_)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ie,fe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(x,_,F){if(n.bindRenderbuffer(n.RENDERBUFFER,x),_.depthBuffer){let Q=_.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,ee=y(_.stencilBuffer,ie),Te=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=K(_);W(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ee,_.width,_.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ee,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ee,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,x)}else{let Q=_.textures;for(let ie=0;ie<Q.length;ie++){let ee=Q[ie],Te=r.convert(ee.format,ee.colorSpace),ge=r.convert(ee.type),be=E(ee.internalFormat,Te,ge,ee.colorSpace),$e=K(_);F&&W(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,be,_.width,_.height):W(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,be,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,be,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(x,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,x),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ne(_.depthTexture,0);let ie=Q.__webglTexture,ee=K(_);if(_.depthTexture.format===Os)W(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(_.depthTexture.format===Ws)W(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function He(x){let _=i.get(x),F=x.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==x.depthTexture){let Q=x.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=Q}if(x.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ke(_.__webglFramebuffer,x)}else if(F){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=n.createRenderbuffer(),de(_.__webglDepthbuffer[Q],x,!1);else{let ie=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),de(_.__webglDepthbuffer,x,!1);else{let Q=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(x,_,F){let Q=i.get(x);_!==void 0&&ve(Q.__webglFramebuffer,x,x.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&He(x)}function gt(x){let _=x.texture,F=i.get(x),Q=i.get(_);x.addEventListener("dispose",P);let ie=x.textures,ee=x.isWebGLCubeRenderTarget===!0,Te=ie.length>1;if(Te||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=_.version,a.memory.textures++),ee){F.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ge]=[];for(let be=0;be<_.mipmaps.length;be++)F.__webglFramebuffer[ge][be]=n.createFramebuffer()}else F.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ge=0;ge<_.mipmaps.length;ge++)F.__webglFramebuffer[ge]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ge=0,be=ie.length;ge<be;ge++){let $e=i.get(ie[ge]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),a.memory.textures++)}if(x.samples>0&&W(x)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ge=0;ge<ie.length;ge++){let be=ie[ge];F.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[ge]);let $e=r.convert(be.format,be.colorSpace),fe=r.convert(be.type),Re=E(be.internalFormat,$e,fe,be.colorSpace,x.isXRRenderTarget===!0),ae=K(x);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Re,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,F.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),x.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),de(F.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ye(n.TEXTURE_CUBE_MAP,_);for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)ve(F.__webglFramebuffer[ge][be],x,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,be);else ve(F.__webglFramebuffer[ge],x,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ge=0,be=ie.length;ge<be;ge++){let $e=ie[ge],fe=i.get($e);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture),ye(n.TEXTURE_2D,$e),ve(F.__webglFramebuffer,x,$e,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),m($e)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ge=x.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,Q.__webglTexture),ye(ge,_),_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)ve(F.__webglFramebuffer[be],x,_,n.COLOR_ATTACHMENT0,ge,be);else ve(F.__webglFramebuffer,x,_,n.COLOR_ATTACHMENT0,ge,0);m(_)&&p(ge),t.unbindTexture()}x.depthBuffer&&He(x)}function Qe(x){let _=x.textures;for(let F=0,Q=_.length;F<Q;F++){let ie=_[F];if(m(ie)){let ee=b(x),Te=i.get(ie).__webglTexture;t.bindTexture(ee,Te),p(ee),t.unbindTexture()}}}let xt=[],G=[];function L(x){if(x.samples>0){if(W(x)===!1){let _=x.textures,F=x.width,Q=x.height,ie=n.COLOR_BUFFER_BIT,ee=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(x),ge=_.length>1;if(ge)for(let be=0;be<_.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<_.length;be++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let $e=i.get(_[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,F,Q,0,0,F,Q,ie,n.NEAREST),c===!0&&(xt.length=0,G.length=0,xt.push(n.COLOR_ATTACHMENT0+be),x.depthBuffer&&x.resolveDepthBuffer===!1&&(xt.push(ee),G.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let be=0;be<_.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let $e=i.get(_[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){let _=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function K(x){return Math.min(s.maxSamples,x.samples)}function W(x){let _=i.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function C(x){let _=a.render.frame;h.get(x)!==_&&(h.set(x,_),x.update())}function S(x,_){let F=x.colorSpace,Q=x.format,ie=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||F!==Ks&&F!==Ii&&(nt.getTransfer(F)===ft?(Q!==Ln||ie!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function j(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=ne,this.setTexture2DArray=N,this.setTexture3D=A,this.setTextureCube=q,this.rebindTextures=Je,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=W}function f_(n,e){function t(i,s=Ii){let r,a=nt.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ef)return n.BYTE;if(i===tf)return n.SHORT;if(i===Nr)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Gr)return n.HALF_FLOAT;if(i===sf)return n.ALPHA;if(i===rf)return n.RGB;if(i===Ln)return n.RGBA;if(i===af)return n.LUMINANCE;if(i===of)return n.LUMINANCE_ALPHA;if(i===Os)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===qc)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===lf)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===Jc)return n.RGBA_INTEGER;if(i===Ra||i===Ia||i===Pa||i===La)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Pl||i===Ll||i===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Nl||i===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ul||i===Nl)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===Bl||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ol)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Da||i===Kl||i===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Da)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cf||i===Ql||i===ec||i===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ns=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ns;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gn({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Xa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends Ui{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=new _c,m=t.getContextAttributes(),p=null,b=null,E=[],y=[],I=new Ie,R=null,P=new en;P.viewport=new At;let U=new en;U.viewport=new At;let T=[P,U],M=new xc,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let le=E[re];return le===void 0&&(le=new Lr,E[re]=le),le.getTargetRaySpace()},this.getControllerGrip=function(re){let le=E[re];return le===void 0&&(le=new Lr,E[re]=le),le.getGripSpace()},this.getHand=function(re){let le=E[re];return le===void 0&&(le=new Lr,E[re]=le),le.getHandSpace()};function X(re){let le=y.indexOf(re.inputSource);if(le===-1)return;let ve=E[le];ve!==void 0&&(ve.update(re.inputSource,re.frame,l||a),ve.dispatchEvent({type:re.type,data:re.inputSource}))}function Z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ne);for(let re=0;re<E.length;re++){let le=y[re];le!==null&&(y[re]=null,E[re].disconnect(le))}D=null,Y=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ne),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ci(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,ve=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?Ws:Os,ve=m.stencil?Gs:is);let ke={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ci(d.textureWidth,d.textureHeight,{format:Ln,type:li,depthTexture:new Ya(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ne(re){for(let le=0;le<re.removed.length;le++){let ve=re.removed[le],de=y.indexOf(ve);de>=0&&(y[de]=null,E[de].disconnect(ve))}for(let le=0;le<re.added.length;le++){let ve=re.added[le],de=y.indexOf(ve);if(de===-1){for(let He=0;He<E.length;He++)if(He>=y.length){y.push(ve),de=He;break}else if(y[He]===null){y[He]=ve,de=He;break}if(de===-1)break}let ke=E[de];ke&&ke.connect(ve)}}let N=new B,A=new B;function q(re,le,ve){N.setFromMatrixPosition(le.matrixWorld),A.setFromMatrixPosition(ve.matrixWorld);let de=N.distanceTo(A),ke=le.projectionMatrix.elements,He=ve.projectionMatrix.elements,Je=ke[14]/(ke[10]-1),gt=ke[14]/(ke[10]+1),Qe=(ke[9]+1)/ke[5],xt=(ke[9]-1)/ke[5],G=(ke[8]-1)/ke[0],L=(He[8]+1)/He[0],K=Je*G,W=Je*L,C=de/(-G+L),S=C*-G;if(le.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(S),re.translateZ(C),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),ke[10]===-1)re.projectionMatrix.copy(le.projectionMatrix),re.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let j=Je+C,x=gt+C,_=K-S,F=W+(de-S),Q=Qe*gt/x*j,ie=xt*gt/x*j;re.projectionMatrix.makePerspective(_,F,Q,ie,j,x),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function he(re,le){le===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(le.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let le=re.near,ve=re.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),M.near=U.near=P.near=le,M.far=U.far=P.far=ve,(D!==M.near||Y!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,Y=M.far),P.layers.mask=re.layers.mask|2,U.layers.mask=re.layers.mask|4,M.layers.mask=P.layers.mask|U.layers.mask;let de=re.parent,ke=M.cameras;he(M,de);for(let He=0;He<ke.length;He++)he(ke[He],de);ke.length===2?q(M,P,U):M.projectionMatrix.copy(P.projectionMatrix),xe(re,M,de)};function xe(re,le,ve){ve===null?re.matrix.copy(le.matrixWorld):(re.matrix.copy(ve.matrixWorld),re.matrix.invert(),re.matrix.multiply(le.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(le.projectionMatrix),re.projectionMatrixInverse.copy(le.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ic*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(re){c=re,d!==null&&(d.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let _e=null;function ye(re,le){if(h=le.getViewerPose(l||a),g=le,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let de=!1;ve.length!==M.cameras.length&&(M.cameras.length=0,de=!0);for(let He=0;He<ve.length;He++){let Je=ve[He],gt=null;if(f!==null)gt=f.getViewport(Je);else{let xt=u.getViewSubImage(d,Je);gt=xt.viewport,He===0&&(e.setRenderTargetTextures(b,xt.colorTexture,d.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(b))}let Qe=T[He];Qe===void 0&&(Qe=new en,Qe.layers.enable(He),Qe.viewport=new At,T[He]=Qe),Qe.matrix.fromArray(Je.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Je.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(gt.x,gt.y,gt.width,gt.height),He===0&&(M.matrix.copy(Qe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),de===!0&&M.cameras.push(Qe)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let He=u.getDepthInformation(ve[0]);He&&He.isValid&&He.texture&&v.init(e,He,s.renderState)}}for(let ve=0;ve<E.length;ve++){let de=y[ve],ke=E[ve];de!==null&&ke!==void 0&&ke.update(de,le,l||a)}_e&&_e(re,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let Pe=new mf;Pe.setAnimationLoop(ye),this.setAnimationLoop=function(re){_e=re},this.dispose=function(){}}},$i=new pn,g_=new lt;function x_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,pf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),E=b.envMap,y=b.envMapRotation;E&&(m.envMap.value=E,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler($i)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function __(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){let y=E.program;i.uniformBlockBinding(b,y)}function l(b,E){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let I=E.program;i.updateUBOMapping(b,I);let R=e.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function h(b){let E=u();b.__bindingPointIndex=E;let y=n.createBuffer(),I=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let E=s[b.id],y=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let R=0,P=y.length;R<P;R++){let U=Array.isArray(y[R])?y[R]:[y[R]];for(let T=0,M=U.length;T<M;T++){let D=U[T];if(f(D,R,T,I)===!0){let Y=D.__offset,X=Array.isArray(D.value)?D.value:[D.value],Z=0;for(let ne=0;ne<X.length;ne++){let N=X[ne],A=v(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,Y+Z,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,Z),Z+=A.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,E,y,I){let R=b.value,P=E+"_"+y;if(I[P]===void 0)return typeof R=="number"||typeof R=="boolean"?I[P]=R:I[P]=R.clone(),!0;{let U=I[P];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return I[P]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function g(b){let E=b.uniforms,y=0,I=16;for(let P=0,U=E.length;P<U;P++){let T=Array.isArray(E[P])?E[P]:[E[P]];for(let M=0,D=T.length;M<D;M++){let Y=T[M],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let Z=0,ne=X.length;Z<ne;Z++){let N=X[Z],A=v(N),q=y%I,he=q%A.boundary,xe=q+he;y+=he,xe!==0&&I-xe<A.storage&&(y+=I-xe),Y.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=y,y+=A.storage}}}let R=y%I;return R>0&&(y+=I-R),b.__size=y,b.__cache={},this}function v(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){let E=b.target;E.removeEventListener("dispose",m);let y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Za=class{constructor(e={}){let{canvas:t=bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=Li,this.toneMappingExposure=1;let y=this,I=!1,R=0,P=0,U=null,T=-1,M=null,D=new At,Y=new At,X=null,Z=new je(0),ne=0,N=t.width,A=t.height,q=1,he=null,xe=null,_e=new At(0,0,N,A),ye=new At(0,0,N,A),Pe=!1,re=new Or,le=!1,ve=!1,de=new lt,ke=new lt,He=new B,Je=new At,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function xt(){return U===null?q:1}let G=i;function L(w,V){return t.getContext(w,V)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),G===null){let V="webgl2";if(G=L(V,w),G===null)throw L(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let K,W,C,S,j,x,_,F,Q,ie,ee,Te,ge,be,$e,fe,Re,ae,ue,oe,Be,Ve,ct,O;function Se(){K=new Ug(G),K.init(),Ve=new f_(G,K),W=new Cg(G,K,e,Ve),C=new c_(G,K),W.reverseDepthBuffer&&d&&C.buffers.depth.setReversed(!0),S=new Og(G),j=new $x,x=new u_(G,K,C,j,W,Ve,S),_=new Ig(y),F=new Dg(y),Q=new Wp(G),ct=new Eg(G,Q),ie=new Ng(G,Q,S,ct),ee=new kg(G,ie,Q,S),ue=new Bg(G,W,x),fe=new Rg(j),Te=new Jx(y,_,F,K,W,ct,fe),ge=new x_(y,j),be=new jx,$e=new s_(K),ae=new Tg(y,_,F,C,ee,f,c),Re=new o_(y,ee,W),O=new __(G,S,W,C),oe=new Ag(G,K,S),Be=new Fg(G,K,S),S.programs=Te.programs,y.capabilities=W,y.extensions=K,y.properties=j,y.renderLists=be,y.shadowMap=Re,y.state=C,y.info=S}Se();let te=new vc(y,G);this.xr=te,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=K.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=K.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(N,A,!1))},this.getSize=function(w){return w.set(N,A)},this.setSize=function(w,V,J=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,A=V,t.width=Math.floor(w*q),t.height=Math.floor(V*q),J===!0&&(t.style.width=w+"px",t.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(N*q,A*q).floor()},this.setDrawingBufferSize=function(w,V,J){N=w,A=V,q=J,t.width=Math.floor(w*J),t.height=Math.floor(V*J),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,V,J,$){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,V,J,$),C.viewport(D.copy(_e).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,V,J,$){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,V,J,$),C.scissor(Y.copy(ye).multiplyScalar(q).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(w){C.setScissorTest(Pe=w)},this.setOpaqueSort=function(w){he=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(w=!0,V=!0,J=!0){let $=0;if(w){let H=!1;if(U!==null){let pe=U.texture.format;H=pe===Jc||pe===Zc||pe===Yc}if(H){let pe=U.texture.type,Ae=pe===li||pe===is||pe===Nr||pe===Gs||pe===Wc||pe===Xc,De=ae.getClearColor(),Ue=ae.getClearAlpha(),Ge=De.r,qe=De.g,Ne=De.b;Ae?(g[0]=Ge,g[1]=qe,g[2]=Ne,g[3]=Ue,G.clearBufferuiv(G.COLOR,0,g)):(v[0]=Ge,v[1]=qe,v[2]=Ne,v[3]=Ue,G.clearBufferiv(G.COLOR,0,v))}else $|=G.COLOR_BUFFER_BIT}V&&($|=G.DEPTH_BUFFER_BIT),J&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),be.dispose(),$e.dispose(),j.dispose(),_.dispose(),F.dispose(),ee.dispose(),ct.dispose(),O.dispose(),Te.dispose(),te.dispose(),te.removeEventListener("sessionstart",Th),te.removeEventListener("sessionend",Eh),Gi.stop()};function ce(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=S.autoReset,V=Re.enabled,J=Re.autoUpdate,$=Re.needsUpdate,H=Re.type;Se(),S.autoReset=w,Re.enabled=V,Re.autoUpdate=J,Re.needsUpdate=$,Re.type=H}function Ee(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xe(w){let V=w.target;V.removeEventListener("dispose",Xe),Et(V)}function Et(w){Vt(w),j.remove(w)}function Vt(w){let V=j.get(w).programs;V!==void 0&&(V.forEach(function(J){Te.releaseProgram(J)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,J,$,H,pe){V===null&&(V=gt);let Ae=H.isMesh&&H.matrixWorld.determinant()<0,De=Sd(w,V,J,$,H);C.setMaterial($,Ae);let Ue=J.index,Ge=1;if($.wireframe===!0){if(Ue=ie.getWireframeAttribute(J),Ue===void 0)return;Ge=2}let qe=J.drawRange,Ne=J.attributes.position,st=qe.start*Ge,_t=(qe.start+qe.count)*Ge;pe!==null&&(st=Math.max(st,pe.start*Ge),_t=Math.min(_t,(pe.start+pe.count)*Ge)),Ue!==null?(st=Math.max(st,0),_t=Math.min(_t,Ue.count)):Ne!=null&&(st=Math.max(st,0),_t=Math.min(_t,Ne.count));let bt=_t-st;if(bt<0||bt===1/0)return;ct.setup(H,$,De,J,Ue);let qt,at=oe;if(Ue!==null&&(qt=Q.get(Ue),at=Be,at.setIndex(qt)),H.isMesh)$.wireframe===!0?(C.setLineWidth($.wireframeLinewidth*xt()),at.setMode(G.LINES)):at.setMode(G.TRIANGLES);else if(H.isLine){let Fe=$.linewidth;Fe===void 0&&(Fe=1),C.setLineWidth(Fe*xt()),H.isLineSegments?at.setMode(G.LINES):H.isLineLoop?at.setMode(G.LINE_LOOP):at.setMode(G.LINE_STRIP)}else H.isPoints?at.setMode(G.POINTS):H.isSprite&&at.setMode(G.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)at.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))at.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Fe=H._multiDrawStarts,Kn=H._multiDrawCounts,ot=H._multiDrawCount,En=Ue?Q.get(Ue).bytesPerElement:1,ds=j.get($).currentProgram.getUniforms();for(let Kt=0;Kt<ot;Kt++)ds.setValue(G,"_gl_DrawID",Kt),at.render(Fe[Kt]/En,Kn[Kt])}else if(H.isInstancedMesh)at.renderInstances(st,bt,H.count);else if(J.isInstancedBufferGeometry){let Fe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Kn=Math.min(J.instanceCount,Fe);at.renderInstances(st,bt,Kn)}else at.render(st,bt)};function ht(w,V,J){w.transparent===!0&&w.side===ri&&w.forceSinglePass===!1?(w.side=Zt,w.needsUpdate=!0,ia(w,V,J),w.side=Di,w.needsUpdate=!0,ia(w,V,J),w.side=ri):ia(w,V,J)}this.compile=function(w,V,J=null){J===null&&(J=w),p=$e.get(J),p.init(V),E.push(p),J.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==J&&w.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let $=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let De=pe[Ae];ht(De,J,H),$.add(De)}else ht(pe,J,H),$.add(pe)}),E.pop(),p=null,$},this.compileAsync=function(w,V,J=null){let $=this.compile(w,V,J);return new Promise(H=>{function pe(){if($.forEach(function(Ae){j.get(Ae).currentProgram.isReady()&&$.delete(Ae)}),$.size===0){H(w);return}setTimeout(pe,10)}K.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Tn=null;function $n(w){Tn&&Tn(w)}function Th(){Gi.stop()}function Eh(){Gi.start()}let Gi=new mf;Gi.setAnimationLoop($n),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(w){Tn=w,te.setAnimationLoop(w),w===null?Gi.stop():Gi.start()},te.addEventListener("sessionstart",Th),te.addEventListener("sessionend",Eh),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(V),V=te.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,V,U),p=$e.get(w,E.length),p.init(V),E.push(p),ke.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),re.setFromProjectionMatrix(ke),ve=this.localClippingEnabled,le=fe.init(this.clippingPlanes,ve),m=be.get(w,b.length),m.init(),b.push(m),te.enabled===!0&&te.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&Io(pe,V,-1/0,y.sortObjects)}Io(w,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(he,xe),Qe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Qe&&ae.addToRenderList(m,w),this.info.render.frame++,le===!0&&fe.beginShadows();let J=p.state.shadowsArray;Re.render(J,w,V),le===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let pe=V.cameras;if(H.length>0)for(let Ae=0,De=pe.length;Ae<De;Ae++){let Ue=pe[Ae];Ch($,H,w,Ue)}Qe&&ae.render(w);for(let Ae=0,De=pe.length;Ae<De;Ae++){let Ue=pe[Ae];Ah(m,w,Ue,Ue.viewport)}}else H.length>0&&Ch($,H,w,V),Qe&&ae.render(w),Ah(m,w,V);U!==null&&(x.updateMultisampleRenderTarget(U),x.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(y,w,V),ct.resetDefaultState(),T=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],le===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Io(w,V,J,$){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||re.intersectsSprite(w)){$&&Je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ke);let Ae=ee.update(w),De=w.material;De.visible&&m.push(w,Ae,De,J,Je.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||re.intersectsObject(w))){let Ae=ee.update(w),De=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Je.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Je.copy(Ae.boundingSphere.center)),Je.applyMatrix4(w.matrixWorld).applyMatrix4(ke)),Array.isArray(De)){let Ue=Ae.groups;for(let Ge=0,qe=Ue.length;Ge<qe;Ge++){let Ne=Ue[Ge],st=De[Ne.materialIndex];st&&st.visible&&m.push(w,Ae,st,J,Je.z,Ne)}}else De.visible&&m.push(w,Ae,De,J,Je.z,null)}}let pe=w.children;for(let Ae=0,De=pe.length;Ae<De;Ae++)Io(pe[Ae],V,J,$)}function Ah(w,V,J,$){let H=w.opaque,pe=w.transmissive,Ae=w.transparent;p.setupLightsView(J),le===!0&&fe.setGlobalState(y.clippingPlanes,J),$&&C.viewport(D.copy($)),H.length>0&&na(H,V,J),pe.length>0&&na(pe,V,J),Ae.length>0&&na(Ae,V,J),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Ch(w,V,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ci(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Gr:li,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[$.id],Ae=$.viewport||D;pe.setSize(Ae.z,Ae.w);let De=y.getRenderTarget();y.setRenderTarget(pe),y.getClearColor(Z),ne=y.getClearAlpha(),ne<1&&y.setClearColor(16777215,.5),y.clear(),Qe&&ae.render(J);let Ue=y.toneMapping;y.toneMapping=Li;let Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),le===!0&&fe.setGlobalState(y.clippingPlanes,$),na(w,J,$),x.updateMultisampleRenderTarget(pe),x.updateRenderTargetMipmap(pe),K.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ne=0,st=V.length;Ne<st;Ne++){let _t=V[Ne],bt=_t.object,qt=_t.geometry,at=_t.material,Fe=_t.group;if(at.side===ri&&bt.layers.test($.layers)){let Kn=at.side;at.side=Zt,at.needsUpdate=!0,Rh(bt,J,$,qt,at,Fe),at.side=Kn,at.needsUpdate=!0,qe=!0}}qe===!0&&(x.updateMultisampleRenderTarget(pe),x.updateRenderTargetMipmap(pe))}y.setRenderTarget(De),y.setClearColor(Z,ne),Ge!==void 0&&($.viewport=Ge),y.toneMapping=Ue}function na(w,V,J){let $=V.isScene===!0?V.overrideMaterial:null;for(let H=0,pe=w.length;H<pe;H++){let Ae=w[H],De=Ae.object,Ue=Ae.geometry,Ge=$===null?Ae.material:$,qe=Ae.group;De.layers.test(J.layers)&&Rh(De,V,J,Ue,Ge,qe)}}function Rh(w,V,J,$,H,pe){w.onBeforeRender(y,V,J,$,H,pe),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,V,J,$,w,pe),H.transparent===!0&&H.side===ri&&H.forceSinglePass===!1?(H.side=Zt,H.needsUpdate=!0,y.renderBufferDirect(J,V,$,H,w,pe),H.side=Di,H.needsUpdate=!0,y.renderBufferDirect(J,V,$,H,w,pe),H.side=ri):y.renderBufferDirect(J,V,$,H,w,pe),w.onAfterRender(y,V,J,$,H,pe)}function ia(w,V,J){V.isScene!==!0&&(V=gt);let $=j.get(w),H=p.state.lights,pe=p.state.shadowsArray,Ae=H.state.version,De=Te.getParameters(w,H.state,pe,V,J),Ue=Te.getProgramCacheKey(De),Ge=$.programs;$.environment=w.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(w.isMeshStandardMaterial?F:_).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",Xe),Ge=new Map,$.programs=Ge);let qe=Ge.get(Ue);if(qe!==void 0){if($.currentProgram===qe&&$.lightsStateVersion===Ae)return Ph(w,De),qe}else De.uniforms=Te.getUniforms(w),w.onBeforeCompile(De,y),qe=Te.acquireProgram(De,Ue),Ge.set(Ue,qe),$.uniforms=De.uniforms;let Ne=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=fe.uniform),Ph(w,De),$.needsLights=Td(w),$.lightsStateVersion=Ae,$.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.lightProbe.value=H.state.probe,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.directionalShadowMap.value=H.state.directionalShadowMap,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotShadowMap.value=H.state.spotShadowMap,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMap.value=H.state.pointShadowMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=qe,$.uniformsList=null,qe}function Ih(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=ks.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Ph(w,V){let J=j.get(w);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Sd(w,V,J,$,H){V.isScene!==!0&&(V=gt),x.resetTextureUnits();let pe=V.fog,Ae=$.isMeshStandardMaterial?V.environment:null,De=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ks,Ue=($.isMeshStandardMaterial?F:_).get($.envMap||Ae),Ge=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qe=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!J.morphAttributes.position,st=!!J.morphAttributes.normal,_t=!!J.morphAttributes.color,bt=Li;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=y.toneMapping);let qt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,at=qt!==void 0?qt.length:0,Fe=j.get($),Kn=p.state.lights;if(le===!0&&(ve===!0||w!==M)){let un=w===M&&$.id===T;fe.setState($,w,un)}let ot=!1;$.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Kn.state.version||Fe.outputColorSpace!==De||H.isBatchedMesh&&Fe.batching===!1||!H.isBatchedMesh&&Fe.batching===!0||H.isBatchedMesh&&Fe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Fe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Fe.instancing===!1||!H.isInstancedMesh&&Fe.instancing===!0||H.isSkinnedMesh&&Fe.skinning===!1||!H.isSkinnedMesh&&Fe.skinning===!0||H.isInstancedMesh&&Fe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Fe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Fe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Fe.instancingMorph===!1&&H.morphTexture!==null||Fe.envMap!==Ue||$.fog===!0&&Fe.fog!==pe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==fe.numPlanes||Fe.numIntersection!==fe.numIntersection)||Fe.vertexAlphas!==Ge||Fe.vertexTangents!==qe||Fe.morphTargets!==Ne||Fe.morphNormals!==st||Fe.morphColors!==_t||Fe.toneMapping!==bt||Fe.morphTargetsCount!==at)&&(ot=!0):(ot=!0,Fe.__version=$.version);let En=Fe.currentProgram;ot===!0&&(En=ia($,V,H));let ds=!1,Kt=!1,xr=!1,St=En.getUniforms(),Bn=Fe.uniforms;if(C.useProgram(En.program)&&(ds=!0,Kt=!0,xr=!0),$.id!==T&&(T=$.id,Kt=!0),ds||M!==w){C.buffers.depth.getReversed()?(de.copy(w.projectionMatrix),wp(de),Tp(de),St.setValue(G,"projectionMatrix",de)):St.setValue(G,"projectionMatrix",w.projectionMatrix),St.setValue(G,"viewMatrix",w.matrixWorldInverse);let yi=St.map.cameraPosition;yi!==void 0&&yi.setValue(G,He.setFromMatrixPosition(w.matrixWorld)),W.logarithmicDepthBuffer&&St.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&St.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Kt=!0,xr=!0)}if(H.isSkinnedMesh){St.setOptional(G,H,"bindMatrix"),St.setOptional(G,H,"bindMatrixInverse");let un=H.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),St.setValue(G,"boneTexture",un.boneTexture,x))}H.isBatchedMesh&&(St.setOptional(G,H,"batchingTexture"),St.setValue(G,"batchingTexture",H._matricesTexture,x),St.setOptional(G,H,"batchingIdTexture"),St.setValue(G,"batchingIdTexture",H._indirectTexture,x),St.setOptional(G,H,"batchingColorTexture"),H._colorsTexture!==null&&St.setValue(G,"batchingColorTexture",H._colorsTexture,x));let _r=J.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&ue.update(H,J,En),(Kt||Fe.receiveShadow!==H.receiveShadow)&&(Fe.receiveShadow=H.receiveShadow,St.setValue(G,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Bn.envMap.value=Ue,Bn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(Bn.envMapIntensity.value=V.environmentIntensity),Kt&&(St.setValue(G,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&wd(Bn,xr),pe&&$.fog===!0&&ge.refreshFogUniforms(Bn,pe),ge.refreshMaterialUniforms(Bn,$,q,A,p.state.transmissionRenderTarget[w.id]),ks.upload(G,Ih(Fe),Bn,x)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ks.upload(G,Ih(Fe),Bn,x),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&St.setValue(G,"center",H.center),St.setValue(G,"modelViewMatrix",H.modelViewMatrix),St.setValue(G,"normalMatrix",H.normalMatrix),St.setValue(G,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let un=$.uniformsGroups;for(let yi=0,Mi=un.length;yi<Mi;yi++){let Lh=un[yi];O.update(Lh,En),O.bind(Lh,En)}}return En}function wd(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Td(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,V,J){j.get(w.texture).__webglTexture=V,j.get(w.depthTexture).__webglTexture=J;let $=j.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,V){let J=j.get(w);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,J=0){U=w,R=V,P=J;let $=!0,H=null,pe=!1,Ae=!1;if(w){let Ue=j.get(w);if(Ue.__useDefaultFramebuffer!==void 0)C.bindFramebuffer(G.FRAMEBUFFER,null),$=!1;else if(Ue.__webglFramebuffer===void 0)x.setupRenderTarget(w);else if(Ue.__hasExternalTextures)x.rebindTextures(w,j.get(w.texture).__webglTexture,j.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ne=w.depthTexture;if(Ue.__boundDepthTexture!==Ne){if(Ne!==null&&j.has(Ne)&&(w.width!==Ne.image.width||w.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ae=!0);let qe=j.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[V])?H=qe[V][J]:H=qe[V],pe=!0):w.samples>0&&x.useMultisampledRTT(w)===!1?H=j.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[J]:H=qe,D.copy(w.viewport),Y.copy(w.scissor),X=w.scissorTest}else D.copy(_e).multiplyScalar(q).floor(),Y.copy(ye).multiplyScalar(q).floor(),X=Pe;if(C.bindFramebuffer(G.FRAMEBUFFER,H)&&$&&C.drawBuffers(w,H),C.viewport(D),C.scissor(Y),C.setScissorTest(X),pe){let Ue=j.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ue.__webglTexture,J)}else if(Ae){let Ue=j.get(w.texture),Ge=V||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.__webglTexture,J||0,Ge)}T=-1},this.readRenderTargetPixels=function(w,V,J,$,H,pe,Ae){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=j.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){C.bindFramebuffer(G.FRAMEBUFFER,De);try{let Ue=w.texture,Ge=Ue.format,qe=Ue.type;if(!W.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-$&&J>=0&&J<=w.height-H&&G.readPixels(V,J,$,H,Ve.convert(Ge),Ve.convert(qe),pe)}finally{let Ue=U!==null?j.get(U).__webglFramebuffer:null;C.bindFramebuffer(G.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(w,V,J,$,H,pe,Ae){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=j.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){let Ue=w.texture,Ge=Ue.format,qe=Ue.type;if(!W.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=w.width-$&&J>=0&&J<=w.height-H){C.bindFramebuffer(G.FRAMEBUFFER,De);let Ne=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ne),G.bufferData(G.PIXEL_PACK_BUFFER,pe.byteLength,G.STREAM_READ),G.readPixels(V,J,$,H,Ve.convert(Ge),Ve.convert(qe),0);let st=U!==null?j.get(U).__webglFramebuffer:null;C.bindFramebuffer(G.FRAMEBUFFER,st);let _t=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Sp(G,_t,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ne),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pe),G.deleteBuffer(Ne),G.deleteSync(_t),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,V=null,J=0){w.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1]);let $=Math.pow(2,-J),H=Math.floor(w.image.width*$),pe=Math.floor(w.image.height*$),Ae=V!==null?V.x:0,De=V!==null?V.y:0;x.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ae,De,H,pe),C.unbindTexture()},this.copyTextureToTexture=function(w,V,J=null,$=null,H=0){w.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],V=arguments[2],H=arguments[3]||0,J=null);let pe,Ae,De,Ue,Ge,qe,Ne,st,_t,bt=w.isCompressedTexture?w.mipmaps[H]:w.image;J!==null?(pe=J.max.x-J.min.x,Ae=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,Ue=J.min.x,Ge=J.min.y,qe=J.isBox3?J.min.z:0):(pe=bt.width,Ae=bt.height,De=bt.depth||1,Ue=0,Ge=0,qe=0),$!==null?(Ne=$.x,st=$.y,_t=$.z):(Ne=0,st=0,_t=0);let qt=Ve.convert(V.format),at=Ve.convert(V.type),Fe;V.isData3DTexture?(x.setTexture3D(V,0),Fe=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(x.setTexture2DArray(V,0),Fe=G.TEXTURE_2D_ARRAY):(x.setTexture2D(V,0),Fe=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let Kn=G.getParameter(G.UNPACK_ROW_LENGTH),ot=G.getParameter(G.UNPACK_IMAGE_HEIGHT),En=G.getParameter(G.UNPACK_SKIP_PIXELS),ds=G.getParameter(G.UNPACK_SKIP_ROWS),Kt=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,bt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,bt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ue),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ge),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qe);let xr=w.isDataArrayTexture||w.isData3DTexture,St=V.isDataArrayTexture||V.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Bn=j.get(w),_r=j.get(V),un=j.get(Bn.__renderTarget),yi=j.get(_r.__renderTarget);C.bindFramebuffer(G.READ_FRAMEBUFFER,un.__webglFramebuffer),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let Mi=0;Mi<De;Mi++)xr&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,j.get(w).__webglTexture,H,qe+Mi),w.isDepthTexture?(St&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,j.get(V).__webglTexture,H,_t+Mi),G.blitFramebuffer(Ue,Ge,pe,Ae,Ne,st,pe,Ae,G.DEPTH_BUFFER_BIT,G.NEAREST)):St?G.copyTexSubImage3D(Fe,H,Ne,st,_t+Mi,Ue,Ge,pe,Ae):G.copyTexSubImage2D(Fe,H,Ne,st,_t+Mi,Ue,Ge,pe,Ae);C.bindFramebuffer(G.READ_FRAMEBUFFER,null),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else St?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Fe,H,Ne,st,_t,pe,Ae,De,qt,at,bt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Fe,H,Ne,st,_t,pe,Ae,De,qt,bt.data):G.texSubImage3D(Fe,H,Ne,st,_t,pe,Ae,De,qt,at,bt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,H,Ne,st,pe,Ae,qt,at,bt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,H,Ne,st,bt.width,bt.height,qt,bt.data):G.texSubImage2D(G.TEXTURE_2D,H,Ne,st,pe,Ae,qt,at,bt);G.pixelStorei(G.UNPACK_ROW_LENGTH,Kn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ot),G.pixelStorei(G.UNPACK_SKIP_PIXELS,En),G.pixelStorei(G.UNPACK_SKIP_ROWS,ds),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt),H===0&&V.generateMipmaps&&G.generateMipmap(Fe),C.unbindTexture()},this.copyTextureToTexture3D=function(w,V,J=null,$=null,H=0){return w.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,w=arguments[2],V=arguments[3],H=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,V,J,$,H)},this.initRenderTarget=function(w){j.get(w).__webglFramebuffer===void 0&&x.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?x.setTextureCube(w,0):w.isData3DTexture?x.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?x.setTexture2DArray(w,0):x.setTexture2D(w,0),C.unbindTexture()},this.resetState=function(){R=0,P=0,U=null,C.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Ja=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var yc=class extends rn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=nn,h=nn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $a=class extends sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ds=new lt,Wu=new lt,Ea=[],Xu=new hi,v_=new lt,Cr=new tn,Rr=new ss,Ka=class extends tn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,v_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),Xu.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),Rr.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Wu.multiplyMatrices(i,Ds),Cr.matrixWorld=Wu,Cr.raycast(e,Ea);for(let a=0,o=Ea.length;a<o;a++){let c=Ea[a];c.instanceId=r,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(s*this.count),s,this.count,qc,Vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ie:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new B,s=[],r=[],a=[],o=new B,c=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Bt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Bt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Br=class extends mn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ie){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends Br{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Aa=new B,dl=new Kc,pl=new Kc,ml=new Kc,bc=class extends mn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Aa.subVectors(s[0],s[1]).add(s[0]),l=Aa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),dl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),pl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),ml.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),pl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ml.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(dl.calc(c),pl.calc(c),ml.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function y_(n,e){let t=1-n;return t*t*e}function M_(n,e){return 2*(1-n)*n*e}function b_(n,e){return n*n*e}function Dr(n,e,t,i){return y_(n,e)+M_(n,t)+b_(n,i)}function S_(n,e){let t=1-n;return t*t*t*e}function w_(n,e){let t=1-n;return 3*t*t*n*e}function T_(n,e){return 3*(1-n)*n*n*e}function E_(n,e){return n*n*n*e}function Ur(n,e,t,i,s){return S_(n,e)+w_(n,t)+T_(n,i)+E_(n,s)}var ja=class extends mn{constructor(e=new Ie,t=new Ie,i=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends mn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y),Ur(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends mn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends mn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends mn{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(e,s.x,r.x,a.x),Dr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends mn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(e,s.x,r.x,a.x),Dr(e,s.y,r.y,a.y),Dr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(qu(o,c.x,l.x,h.x,u.x),qu(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Yu=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:bc,CubicBezierCurve:ja,CubicBezierCurve3:Sc,EllipseCurve:Br,LineCurve:Qa,LineCurve3:wc,QuadraticBezierCurve:eo,QuadraticBezierCurve3:Tc,SplineCurve:to}),Ec=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Yu[s.type]().fromJSON(s))}return this}},Ac=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Qa(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new eo(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ja(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s),new Ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new to(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Br(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cc=class n extends Dn{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new B,d=new Ie,f=new B,g=new B,v=new B,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let b=0;b<=t;b++){let E=i+b*h*s,y=Math.sin(E),I=Math.cos(E);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*y,u.y=e[R].y,u.z=e[R].x*I,a.push(u.x,u.y,u.z),d.x=b/t,d.y=R/(e.length-1),o.push(d.x,d.y);let P=c[3*R+0]*y,U=c[3*R+1],T=c[3*R+0]*I;l.push(P,U,T)}}for(let b=0;b<t;b++)for(let E=0;E<e.length-1;E++){let y=E+b*e.length,I=y,R=y+e.length,P=y+e.length+1,U=y+1;r.push(I,R,U),r.push(P,U,R)}this.setIndex(r),this.setAttribute("position",new Ct(a,3)),this.setAttribute("uv",new Ct(o,2)),this.setAttribute("normal",new Ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ys=class n extends Cc{constructor(e=1,t=1,i=4,s=8){let r=new Ac;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Zs=class n extends Dn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;b(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function b(){let y=new B,I=new B,R=0,P=(t-e)/i;for(let U=0;U<=r;U++){let T=[],M=U/r,D=M*(t-e)+e;for(let Y=0;Y<=s;Y++){let X=Y/s,Z=X*c+o,ne=Math.sin(Z),N=Math.cos(Z);I.x=D*ne,I.y=-M*i+m,I.z=D*N,u.push(I.x,I.y,I.z),y.set(ne,P,N).normalize(),d.push(y.x,y.y,y.z),f.push(X,1-M),T.push(g++)}v.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let M=v[T][U],D=v[T+1][U],Y=v[T+1][U+1],X=v[T][U+1];(e>0||T!==0)&&(h.push(M,D,X),R+=3),(t>0||T!==r-1)&&(h.push(D,Y,X),R+=3)}l.addGroup(p,R,0),p+=R}function E(y){let I=g,R=new Ie,P=new B,U=0,T=y===!0?e:t,M=y===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let D=g;for(let Y=0;Y<=s;Y++){let Z=Y/s*c+o,ne=Math.cos(Z),N=Math.sin(Z);P.x=T*N,P.y=m*M,P.z=T*ne,u.push(P.x,P.y,P.z),d.push(0,M,0),R.x=ne*.5+.5,R.y=N*.5*M+.5,f.push(R.x,R.y),g++}for(let Y=0;Y<s;Y++){let X=I+Y,Z=D+Y;y===!0?h.push(Z,Z+1,X):h.push(Z+1,Z,X),U+=3}l.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class n extends Zs{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class n extends Dn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let E=new B,y=new B,I=new B;for(let R=0;R<t.length;R+=3)f(t[R+0],E),f(t[R+1],y),f(t[R+2],I),c(E,y,I,b)}function c(b,E,y,I){let R=I+1,P=[];for(let U=0;U<=R;U++){P[U]=[];let T=b.clone().lerp(y,U/R),M=E.clone().lerp(y,U/R),D=R-U;for(let Y=0;Y<=D;Y++)Y===0&&U===R?P[U][Y]=T:P[U][Y]=T.clone().lerp(M,Y/D)}for(let U=0;U<R;U++)for(let T=0;T<2*(R-U)-1;T++){let M=Math.floor(T/2);T%2===0?(d(P[U][M+1]),d(P[U+1][M]),d(P[U][M])):(d(P[U][M+1]),d(P[U+1][M+1]),d(P[U+1][M]))}}function l(b){let E=new B;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(b),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let b=new B;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];let y=m(b)/2/Math.PI+.5,I=p(b)/Math.PI+.5;a.push(y,1-I)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let E=a[b+0],y=a[b+2],I=a[b+4],R=Math.max(E,y,I),P=Math.min(E,y,I);R>.9&&P<.1&&(E<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),I<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,E){let y=b*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){let b=new B,E=new B,y=new B,I=new B,R=new Ie,P=new Ie,U=new Ie;for(let T=0,M=0;T<r.length;T+=9,M+=6){b.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),R.set(a[M+0],a[M+1]),P.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),I.copy(b).add(E).add(y).divideScalar(3);let D=m(I);v(R,M+0,b,D),v(P,M+2,E,D),v(U,M+4,y,D)}}function v(b,E,y,I){I<0&&b.x===1&&(a[E]=b.x-1),y.x===0&&y.z===0&&(a[E]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},zr=class n extends no{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Js=class n extends no{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Vr=class n extends Dn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new B,u=new B,d=new B;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;a.push(v,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hr=class extends rs{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ca(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function A_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,o=2*t-i;break;case $h:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:a=e,c=2*i-t;break;case $h:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+b*a[l+I]+E*a[c+I]+y*a[u+I];return r}},Ic=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Pc=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case nc:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&A_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=nc;var os=class extends Un{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ua;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Un{};Lc.prototype.ValueTypeName="color";var Dc=class extends Un{};Dc.prototype.ValueTypeName="number";var Uc=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},io=class extends Un{InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Un{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ua;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Un{};Nc.prototype.ValueTypeName="vector";var Fc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},C_=new Fc,Oc=class{constructor(e){this.manager=e!==void 0?e:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends so{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gl=new lt,Zu=new B,Ju=new B,Bc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var kc=class extends Bc{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jc="\\[\\]\\.:\\/",R_=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",I_="[^"+jc.replace("\\.","")+"]",P_=/((?:WC+[\/:])*)/.source.replace("WC",Qc),L_=/(WCOD+)?/.source.replace("WCOD",I_),D_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),U_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),N_=new RegExp("^"+P_+L_+D_+U_+"$"),F_=["material","materials","bones","map"],zc=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R_,"")}static parseTrackName(e){let t=N_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);F_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=zc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oy=new Float32Array(1);var $u=new lt,oo=class{constructor(e,t,i=0,s=1/0){this.ray=new ka(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,i=[]){return Vc(e,this,i,t),i.sort(Ku),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vc(e[s],this,i,t);return i.sort(Ku),i}};function Ku(n,e){return n.distance-e.distance}function Vc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Vc(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var er=document.querySelector("canvas"),po=new Za({canvas:er,alpha:!0,antialias:!1,powerPreference:"low-power"}),rr=new Ja,gn=new qs(-17,17,11,-11,.1,180);rr.add(new ro(16775661,9012155,1.9));var yn=new ao(16772040,2.2);yn.position.set(-10,22,10);rr.add(yn);yn.castShadow=!0;Object.assign(yn.shadow.camera,{left:-19,right:19,bottom:-17,top:17,near:1,far:58});yn.shadow.camera.updateProjectionMatrix();yn.shadow.mapSize.set(1024,1024);yn.shadow.normalBias=.048;yn.shadow.bias=-45e-5;var Jr=2791423,fi=16730208,Oe=2433861,Fn=16773317,Le=16761912,et=16776698,uo=[Jr,fi],B_=new Ys(.5,1,4,12).scale(1,.5,1),nh=new zr(1,1),k_=new Ys(.5,.6,2,8).scale(1,.62,1);{let n=nh.attributes.position;for(let e=0;e<n.count;e++){let t=1+.13*Math.sin(e*12.9898)*Math.cos(e*4.1414);n.setXYZ(e,n.getX(e)*t,n.getY(e)*t,n.getZ(e)*t)}nh.computeVertexNormals()}var Df=[new as,new Js(1,0),new Js(1,2),new kr(1,1,14),new Zs(1,1,1,18),new Vr(.8,.2,8,24).rotateX(Math.PI/2),B_,nh,k_],yf=new Hr({flatShading:!0}),z_=new Hr({transparent:!0,opacity:.38,depthWrite:!1}),Xr=new kt,Mf=new je;function sh(n,e=yf,t=Df){let i=t.map(s=>{let r=new Ka(s,e,n);return r.castShadow=r.receiveShadow=e===yf,r.count=0,r.frustumCulled=!1,rr.add(r),r});return{collection:i,clear(){for(let s of i)s.count=0},flush(){for(let s of i)s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)},putM(s,r,a=0){let o=i[a];o.count>=n||(o.setMatrixAt(o.count,r),o.setColorAt(o.count++,Mf.set(s)))},put(s,r,a,o,c,l,h,u=0,d=0,f=0,g=0){let v=i[u];v.count>=n||(Xr.position.set(r,a,o),Xr.scale.set(c,l,h),Xr.rotation.set(g,f,d),Xr.updateMatrix(),v.setMatrixAt(v.count,Xr.matrix),v.setColorAt(v.count++,Mf.set(s)))}}}var di=sh(4e3),zt=sh(16e3),ir=sh(600,z_),wt,Wn,Xn="home",Nn=0,fo=0,qn=0,_n=.73,pi=1,vn=[0,0];var V_=null,mi=1,H_=[8767828,13086328,11919093,16039014,7359334,6662229,9620884,15052136,13674349,5273493,8896374,11511002,14584148,14269068,9553265,15135480,5588815,7323466,9225834,6262618,4168266,12105412],Uf={15:["radial-gradient(ellipse at 60% 80%,#f4fbff 0%,#bfe3f5 40%,#7aa6d6)",15398655,2.3],16:["radial-gradient(ellipse at 60% 85%,#ff9a3c 0%,#a3324a 38%,#2b1630)",16751196,2.4],17:["linear-gradient(#6f7c96,#aab7c9 60%,#c7d1dc)",14673648,1.6],18:["radial-gradient(ellipse at 60% 80%,#ffe7b0 0%,#9fd3f0 45%,#5aa0d8)",16773328,2.3],19:["radial-gradient(ellipse at 50% 70%,#6b6f9a 0%,#3a3d63 45%,#1b1c35)",12043007,1.5],20:["radial-gradient(ellipse at 60% 80%,#f6ffb0 0%,#77c08a 40%,#2d6b56)",16774082,2.1],21:["radial-gradient(ellipse at 50% 60%,#3a3f74 0%,#15173a 50%,#07081a)",14542591,2.5]};function eh(n,e,t,i){let s=di.put,r=i===16?3812143:7819331;if(i===16){s(r,n,.7*t,e,.14*t,1.4*t,.14*t,4);for(let l of[-1,1])s(r,n+l*.22*t,1.15*t,e,.07*t,.6*t,.07*t,4,-l*.7),s(16742959,n+l*.42*t,1.36*t,e,.06*t,.06*t,.06*t,2);return}if(i===20){for(let l=0;l<5;l++)s(l%2?9071173:7755834,n+l*.04*t,(.3+l*.42)*t,e,.15*t,.44*t,.15*t,4,-.08);for(let l=0;l<7;l++){let h=l/7*Math.PI*2;s(l%2?3116874:4630618,n+.2*t+Math.cos(h)*.45*t,2.15*t,e+Math.sin(h)*.45*t,.9*t,.06*t,.22*t,8,.45,-h)}s(7031338,n+.2*t,2.05*t,e,.12*t,.12*t,.12*t,2);return}let a=i===2||i===15,o=a?2977370:i===12?16756532:i===19?2775624:2589282,c=a?4164204:i===12?16761694:i===19?3633498:4957018;s(r,n,.45*t,e,.14*t,.9*t,.14*t,4),s(an(r,.2,Oe),n,.05*t,e,.24*t,.1*t,.24*t,4),[[1.05,.78,1.05,o],[1.55,.64,.95,c],[2,.48,.85,o]].forEach(([l,h,u,d],f)=>{s(d,n,l*t,e,h*t,u*t,h*t,3,0,f*.4),a&&s(et,n,(l+.2)*t,e,h*.55*t,u*.45*t,h*.55*t,3,0,f*.4)})}function bf(n,e,t,i,s=.24){di.put(i,n,s,e,t,t*1.15,t,7,.2,n*3.1+e),di.put(an(i,.25,Oe),n+t*.55,.08,e+t*.3,t*.35,t*.3,t*.35,7,0,e)}function Sf(n,e,t,i){let s=di.put;s(Fn,n,t*.5,e,1.55,t,1.5),s(i,n,t+.38,e,1.38,1.2,1.38,3,0,.4),s(Oe,n,t*.34,e+.76,.44,t*.68,.04),s(Le,n+.5,t*.64,e+.76,.29,.38,.05)}function G_(n,e){let t=di.put,{x:i,z:s,r,k:a}=n;if(a==="ice"){t(12577275,i,.012,s,r,.02,r,4),t(15268095,i-r*.2,.024,s-r*.15,r*.55,.01,r*.4,4);for(let o=0;o<7;o++){let c=o*.9+i;t(9422045,i+Math.cos(c)*r*.45,.03,s+Math.sin(c)*r*.45,r*.7,.006,.03,0,0,c)}}if(a==="lava"){t(2958896,i,.03,s,r*1.12,.06,r*1.12,4),t(16734751,i,.045,s,r,.06,r,4),t(16758858,i,.06,s,r*.6,.05,r*.6,4);for(let o=0;o<10;o++){let c=o/10*Math.PI*2;t(2958896,i+Math.cos(c)*r*1.05,.12,s+Math.sin(c)*r*1.05,.22,.2,.22,7,o)}for(let o=0;o<4;o++)t(3877675,i+Math.cos(o*1.9)*r*.5,.08,s+Math.sin(o*1.9)*r*.5,.25,.04,.18,8,0,o)}if(a==="mud"){t(7228466,i,.012,s,r,.02,r*.85,4);for(let o=0;o<5;o++)t(o%2?5913638:8675391,i+Math.cos(o*1.3)*r*.5,.028,s+Math.sin(o*1.3)*r*.45,r*.3,.012,r*.24,4);t(9287625,i+r*.2,.034,s-r*.2,r*.22,.005,r*.16,4)}if(a==="pit"){[[1,5918790],[.93,3813954],[.8,2235699],[.62,1380906],[.4,723224]].forEach(([o,c],l)=>t(c,i,.012+l*.004,s,r*o,.02,r*o,4));for(let o=0;o<22;o++){let c=o/22*Math.PI*2,l=i+Math.cos(c)*r,h=s+Math.sin(c)*r;t(o%2?9076076:7234391,l,.08,h,.3,.22,.3,7,o)}for(let o=0;o<9;o++){let c=Math.PI*(Math.sign(s)>0?1.15:.15)+o*.09,l=i+Math.cos(c)*(r+.4)*(Math.sign(s)>0,1),h=s+Math.sin(c)*(r+.4);Math.abs(h)>7.8||t(tr,l,.35,h,.05,.7,.05,4)}}}function us(n,e,t=0,i=0,s=[],r=[]){ih=0,cs=-1,rr.children[0].intensity=1.9,po.shadowMap.enabled=mi===1&&e==="play";let a=Uf[n];document.body.style.background=a&&e!=="home"?a[0]:"",yn.color.set(a&&e!=="home"?a[1]:16772040),yn.intensity=a&&e!=="home"?a[2]:2.2,wt=n,Wn=Mr(n),Xn=e,fo=t,Nn=i,pi=1,_n=e==="deploy"?1.04:.74,qn=0,vn=[0,0],di.clear();let o=di.put,c=H_[n]??[9555558,11516620,14001011,9015471,16768146,13799528,6665582,14983513,7777896,8871914,11647438,8489112][n-22];for(let l=n>=22?-2:0;l<(n>=22?17:15);l++)for(let h=0;h<8;h++){let u=l*2-14,d=h*2-7,f=Wn.river&&u===0,g=e==="deploy"||e==="home"?0:Lt(n,u,d);o(f?n===4?16737079:n===6?8945349:3520732:c+(l+h)%2*197122,u,g-.36-(f?.26:0),d,2.005,.71,2.005),o(7754858,u,g-1.13,d,2,1.02+(l*13+h*11)%6*.14,2)}if(Wn.river){for(let l of Wn.lanes)if(!r.some(h=>h.z===l)){for(let h=-3;h<=3;h++)o(h%2?13010264:14855016,h*.44,.025,l,.4,.15,2.7);for(let h of[-1,1])for(let u of[-1,1])o(7623242,h*1.31,.28,l+u*1.35,.2,.6,.2)}}if(e!=="home"){for(let l of Wn.blocks)if(!s.some(h=>h.x===l.x&&h.z===l.z)){if(e==="play"&&[23,24,25,30,32].includes(n)){o(15448708,l.x,.63,l.z,1.3,1.28,.45),o(4083817,l.x,1.49,l.z,1.56,.2,.56);for(let h of[-1,1])o(8905727,l.x+h*.32,.89,l.z+.24,.5,.66,.08);continue}if(e==="play"&&n===0){for(let h of[-1,1])o(9458989,l.x+h*.46,.39,l.z,.14,.77,.17);o(16234343,l.x,.78,l.z,1.29,.14,.74),o(4351875,l.x,.96,l.z,.57,.23,.4);continue}if(e==="play"&&n===7){for(let h=-1;h<=1;h++)o(16767378,l.x,.55,l.z+h*.53,.17,1.1,.41);o(9458989,l.x,.64,l.z,.25,.2,1.65);continue}if([1,10,11].includes(n))Sf(l.x,l.z,1.6,14769489);else if(n===5)eh(l.x,l.z,1.4,n);else if(n===20){o(12037524,l.x,.75,l.z,l.r*.8,1.5,l.r*.8,4),o(13616554,l.x,.05,l.z,l.r*1.1,.12,l.r*1.1,8),o(13616554,l.x+.1,1.6,l.z,l.r*.95,.2,l.r*.95,0,.18);for(let h=0;h<4;h++)o(4168266,l.x+Math.cos(h*1.6)*l.r*.82,.3+h*.32,l.z+Math.sin(h*1.6)*l.r*.82,.14,.22,.14,2)}else n===21?(o(14672878,l.x,0,l.z,l.r,l.r*.9,l.r,2),o(8378111,l.x,.4,l.z,l.r*1.01,.12,l.r*1.01,4),o(Oe,l.x,1.2,l.z,.04,.8,.04,4),o(16730208,l.x,1.62,l.z,.08,.08,.08,2)):n===19?(bf(l.x,l.z,l.r,6119283),o(13224406,l.x,1.5,l.z,.04,1.6,.04,4),o(Le,l.x,2.32,l.z,.08,.08,.08,2)):bf(l.x,l.z,l.r,n===3?11302982:n===15?12575474:n===16?2958896:7830917);n===16&&o(16738858,l.x,.5,l.z+l.r*.6,.05,.6,.04,0,.4)}for(let l of Wn.zones||[])G_(l,n);if(n<15||![16,21].includes(n))for(let l=0;l<70;l++){let h=l*9.73%28-14,u=l*5.17%15-7.5;if([...Wn.zones||[],...Wn.blocks].some(f=>(h-f.x)**2+(u-f.z)**2<(f.r+.3)**2))continue;let d=e==="deploy"?0:Lt(n,h,u);o(an(c,.22,Oe),h,d+.08,u,.07,.2,.07,3,.2,l),o(an(c,.12,Oe),h+.09,d+.06,u+.03,.05,.14,.05,3,-.3,l),l%6===0&&o([16773544,16752578,et][l%3],h-.05,d+.17,u,.05,.05,.05,2)}if(n===16||n===21)for(let l=0;l<24;l++){let h=l*9.73%26-13,u=l*5.17%14-7;n===21?o(9999784,h,.01,u,.35+l%3*.15,.08,.35+l%3*.15,5):o(2958896,h,.06,u,.12,.1,.12,7,l)}if(n===17)for(let l of[-1,1]){for(let h of[-1.2,1.2])o(et,l*14.4,1.6,h,.07,3.2,.07,4);o(et,l*14.4,1.2,0,.07,2.4,.07,4,Math.PI/2)}}for(let l of[-1,1]){for(let h=0;h<14;h++){let u=2*h-13,d=l*8.4;if(l===-1&&[1,9,10,11,13].includes(n))Sf(u,d,1.2+h%3*.54,h%2?fi:Jr);else if(n===21)h%3===0?(o(14672878,u,0,d,.8,.75,.8,2),o(8378111,u,.35,d+.5,.25,.18,.08,2)):o(9999784,u,.1,d,.45,.35,.45,7,h);else if(n===17&&l>0&&h>1&&h<12)for(let f=0;f<3;f++)o(f%2?14278118:12633812,u,.2+f*.3,d+f*.35,1.9,.3,.4);else l<0||h<2||h>11?eh(u,d,.58+h*17%7*.12,n):o(n===15?15135480:5016934,u,.15,d,.5,.38,.53,7,0,h)}for(let h of[-6,0,6])o(Oe,l*(vt(n)+1),1.3,h,.1,3,.11),o(l<0?Jr:fi,l*(vt(n)+1)+.62,2.39,h,1.2,.78,.08),o(Le,l*(vt(n)+1),2.9,h,.14,.14,.14,1)}if(n>=22)for(let l of[-11,-5,5,11])if([23,24,25,27,30,32,33].includes(n)){let h=n===25?6:n===30?4:3;o(n===30?9737884:14269607,l,h/2,-10,5,h,3),o(5257301,l,h,-10,5.3,.3,3.2);for(let u=-2;u<=2;u++)for(let d=.7;d<h;d+=1.3)o(7130850,l+u*.89,d,-8.47,.63,.89,.09);if(n===30)for(let u=-2;u<=2;u++)o(8817047,l+u,h+.4,-9,.61,.65,.66)}else n===22?(o(Le,l,1,-8,1.45,.16,4,0,0,0,.46),o(fi,l,1.14,-9,.21,2.28,.22)):n===26&&eh(l,-9,1.6,20);if(e==="deploy"){for(let l of[-1,1])for(let h=-7;h<=7;h++)for(let u=4;u<=vt(n);u++){let d=0;o(l<0?3767972:12080483,l*u,d+.043,h,.965,.035,.965),o(l<0?6731229:14649738,l*u,d+.07,h,.89,.025,.89)}for(let l=-7;l<=7;l++)o(et,0,.18,l,.08,.08,.55)}di.flush()}var Nf=new lt,wf=new lt,Tf=new lt,Ff=new Hn,mo=new pn,Of=new B,Bf=new B,Ni=new B,Ef=[Le,Fn,9563581,16750933,et,9559549,14584575,9625762,15706187,16499821,6356978,Le,13500277,16764738,16360918,16763972,16497407,14212582,8257456,13220095,16769126],qr=14673646,tr=9067068,go=8386303,sr=12578815,$r=10132134,Yr=Fn,Af=16757672,W_={22:3,23:6,24:2,25:1,26:7,27:8,28:9,29:5},X_=new Set([0,1,4,5,16,17,19,24,26,28]),q_=new Set([2,6,7,20,22,23]),Y_=new Set([25,27,29]),Z_=new Set([0,1,4,17,28]),J_=new Set([3,6,7,22]);function $_(n,e,t,i,s,r,a){Nf.compose(Of.set(n,e,t),Ff.setFromEuler(mo.set(s,i,r,"YXZ")),Bf.set(a,a,a))}function k(n,e,t,i,s,r,a,o=0,c=0,l=0,h=0,u=zt){wf.compose(Of.set(e,t,i),Ff.setFromEuler(mo.set(c,l,h,"XYZ")),Bf.set(s,r,a)),Tf.multiplyMatrices(Nf,wf),u.putM(n,Tf,o)}function hs(n,e,t,i,s,r,a,o,c=0,l=6,h=0){Ni.set(0,-1,0).applyEuler(mo.set(o,0,c,"XYZ"));let u=Ni.x,d=Ni.y,f=Ni.z,g=h+r/2;return k(n,e+u*g,t+d*g,i+f*g,s,r,a,l,o,0,c),[e+u*(h+r),t+d*(h+r),i+f*(h+r)]}var Rt=(n,e,t,i,s,r,a=r,o=0,c=0)=>hs(n,e[0],e[1],e[2],r,s,a,t-Math.PI/2,i,o,c);function nr(n,e,t,i,s,r){let a=t-Math.PI/2;Ni.set(0,-1,0).applyEuler(mo.set(a,0,i,"XYZ"));let o=s/2,c=e[0]+Ni.x*o,l=e[1]+Ni.y*o,h=e[2]+Ni.z*o;k(n,c,l,h,r,s,r,3,a+Math.PI,0,-i)}var Cf=(n,e,t,i=2)=>k(n,e[0],e[1],e[2],t,t,t,i);function th(n,e,t,i,s,r,a,o=!1){let c=n.r,l=a.t;if(c===0||c===1){Rt(Oe,e,t,i,.12,.07,.07,4),Rt(Le,e,t,i,.05,.3,.08,8,.1);let h=Rt(qr,e,t,i,.46,.1,.035,0,.12);nr(qr,h,t,i,.12,.07),Cf(Le,e,.06)}else if(c===2){let h=Rt(Oe,e,t,i,.42,.13,.13,4,-.06);k(r,h[0],h[1],h[2],.1,.1,.1,2),Rt(s,e,t,i,.18,.2,.22,8,.02),Rt(r,e,t,i,.04,.22,.24,0,.12)}else if([3,6,7,20,22,23].includes(c)){Rt(tr,e,t+.2,i,1,.055,.055,4,-.32),Rt(Le,e,t+.2,i,.06,.09,.09,4,.58);let h=Rt(tr,e,t+.2,i,.001,.01,.01,0,.7);if(c===22){nr(sr,h,t+.2,i,.34,.12);for(let u of[-1,1])k(sr,h[0]+u*.08,h[1]-.02,h[2],.05,.18,.05,3,0,0,u*.6)}else c===23?(k(10479871,h[0],h[1]+.08,h[2],.18,.18,.18,2),k(Le,h[0],h[1]+.08,h[2],.17,.17,.17,5,.3+l*.003)):(Cf(c===3?6946718:c===6?Le:c===7?13073919:go,[h[0],h[1]+.05,h[2]],.17),k(r,h[0],h[1]+.05,h[2],.16,.16,.16,5,l*.004))}else if(c===4){Rt(tr,e,t,i,.78,.06,.06,4,-.1);let h=Rt(Oe,e,t,i,.001,.01,.01,0,.62);k(7172736,h[0],h[1],h[2],.44,.28,.28,8,t,0,Math.PI/2),k(r,h[0],h[1],h[2],.46,.08,.3,0,t)}else if(c===5||c===24){Rt(Oe,e,t,i,.1,.06,.06,4);let h=Rt(c===24?14137599:qr,e,t,i,.26,.07,.03,0,.08);nr(c===24?14137599:qr,h,t,i,.1,.05)}else if(c===16){Rt(Oe,e,t,i,.16,.06,.06,4),Rt(Le,e,t,i,.03,.17,.12,4,.14);let h=Rt(16054527,e,t,i,.66,.06,.025,0,.16);nr(16054527,h,t,i,.1,.045)}else if(c===19){Rt(tr,e,t,i,.55,.05,.05,4,-.05);let h=Rt(Oe,e,t,i,.001,.01,.01,0,.42);k(qr,h[0],h[1],h[2],.05,.32,.24,8,t,0,i)}else if(c===25){if(a.swing>.05)return;for(let h of[-1,1])k(h<0?r:s,e[0]+h*.04,e[1]-.12,e[2],.13,.04,.13,4,0,0,Math.PI/2)}else if(c===26){let h=Rt(et,e,t,i,.5,.04,.04,4,-.05);k(16736162,h[0],h[1],h[2],.26,.05,.26,4,Math.PI/2+t),k(et,h[0],h[1],h[2]+.03,.17,.17,.17,5,Math.PI/2+t+l*.01)}else if(c===27){if(a.swing>.2)return;k(7061306,e[0],e[1]-.05,e[2],.22,.22,.22,2),k(Oe,e[0],e[1]+.08,e[2],.06,.06,.06,4),k(11992954,e[0],e[1]+.16,e[2],.05,.05,.05,1,l*.05)}else if(c===28)k($r,e[0],e[1],e[2],.32,.3,.32,7,l*2e-4);else if(c===29&&o){k(11039807,e[0],e[1]+.08,e[2]+.06,.3,.38,.03,8),k(et,e[0],e[1]+.06,e[2]+.08,.24,.28,.02);for(let h=0;h<3;h++)k(8029864,e[0],e[1]+.13-h*.07,e[2]+.095,.16,.015,.01)}}function K_(n,e,t,i,s,r){let a=s.t;if(n===0)for(let o of[-1,0,1])k(Le,.21*o,e+.5,0,.135,.34,.135,3);if(n===1){k(i,0,e+.2,0,.42,.09,.38,4);for(let o=0;o<2;o++)k(i,.04*o,e+.18-o*.05,-.32-o*.12,.1,.08,.3,8,-.5-o*.3)}if(n===2)for(let o of[-1,1])k(et,o*.3,e+.4,0,.13,.28,.13,3,0,0,-o*.6),k(et,o*.42,e+.56,0,.08,.22,.08,3,0,0,-o*1.05);if(n===3&&(k(t,0,e+.25,0,.47,.05,.47,4),k(t,0,e+.58,-.02,.37,.69,.37,3,-.19),k(i,0,e+.31,0,.42,.08,.42,4),k(Le,0,e+.34,.2,.08,.08,.03,1)),n===4){k(Oe,0,e+.06,.05,.42,.07,.36,4);for(let o of[-1,1])k(4936035,o*.12,e+.06,.2,.15,.13,.08,4,Math.PI/2),k(go,o*.12,e+.06,.24,.11,.09,.03,4,Math.PI/2)}if(n===5&&(k(2502746,0,e+.25,-.02,.44,.16,.42,4),k(2502746,0,e+.17,.2,.36,.04,.22,8),k(Le,0,e+.29,.21,.1,.1,.03,2)),n===6&&k(Le,0,e+.5+Math.sin(a*.004)*.04,0,.3,.3,.3,5),n===7)for(let o=0;o<7;o++){let c=o/7*Math.PI*2;k([16736162,8250367,16769126][o%3],Math.cos(c)*.15,e+.32,Math.sin(c)*.15-.03,.1,.3,.1,3,Math.sin(c)*.6,0,-Math.cos(c)*.6)}if(n===8){k(6120560,0,e-.06,.16,.34,.24,.16,2),k(Oe,0,e-.12,.3,.1,.1,.12,4,Math.PI/2);for(let o of[-1,1])k(10479792,o*.11,e+.05,.24,.1,.1,.04,4,Math.PI/2)}n===9&&(k($r,0,e+.17,.05,.46,.2,.38,7,.2),k($r,-.12,e+.34,-.06,.18,.16,.16,7))}function Rf(n,e,t,i,s=0){let r=n.r,a=i.seat?0:Math.sin(i.phase)*(i.move?.75:0),o=i.move&&!i.seat?Math.abs(Math.sin(i.phase))*.06:0,c=Math.sin(i.t*.004+n.id)*.012,l=(n.build===1?1.34:1.16)+o+c+s,h=i.swing,u=i.air>.15?Math.sin(i.t*.04)*.9:0,d=i.act&8,f=s+o,g=an(e,.35,Oe);if(r===23)k(e,0,.42+f,0,.5,.84,.46,3),k(t,0,.12+f,0,.5,.05,.46,4);else for(let N of[-1,1]){let A=i.seat?-1.35:i.act&1?-.6+N*.4:N*a+u*N,q=i.seat?N*.35:0,he=hs(Oe,N*.145,.44+f,0,.17,.34,.2,A,q);k(e,he[0],he[1]+.03,he[2]+.05,.22,.15,.32,2),k(g,he[0],he[1]-.02,he[2]+.05,.23,.04,.33,8)}if(k(Oe,0,.5+f,0,.36,.2,.28,2),k(e,0,.7+f,0,.35,.46,.28,2),k(Oe,0,.52+f,0,.5,.1,.37,8),k(Le,0,.52+f,.18,.09,.07,.03,0),k(t,0,.94+f,0,.17,.17,.17,5),k(t,0,.82+f,.13,.26,.08,.06,8),Z_.has(r))for(let N of[-1,1])k(r===28?$r:t,N*.3,.92+f,0,.22,.14,.24,r===28?7:2),k(Le,N*.3,.98+f,0,.06,.06,.06,1);if(J_.has(r)||r===23){let N=.15+(i.move?.25:0)+Math.sin(i.t*.005+n.id)*.06;k(g,0,.66+f,-.2-N*.15,.46,.64,.05,8,N)}if((r===3||r===23)&&(k(et,0,.7+f,.15,.08,.24,.04),k(et,0,.72+f,.15,.24,.08,.04)),r===29&&k(16742959,0,.72+f,.02,.08,.58,.32,0,0,0,.75),r===20){k(4936035,0,.78+f,-.2,.3,.36,.16,8),k(14060090,0,1.08+f,-.22,.07,.42,.07,4);let N=.16+.05*Math.sin(i.t*.05);k(go,0,1.32+f,-.22,N,N,N,1,i.t*.01);for(let A=0;A<3;A++)k(14060090,0,.95+A*.11+f,-.22,.2,.2,.2,5)}if(r===24){for(let N=0;N<4;N++)k(e,Math.sin(i.t*.006+N)*.06,.55+f+N*.06,-.2-N*.1,.06,.06,.12,6,.8);nr(e,[0,.8+f,-.6],-.3,0,.14,.1)}let v=r!==21,m=X_.has(r),p=q_.has(r),b=Y_.has(r),E=m?-.35-2.2*h*h:p?-1.45+.35*h:b?h>0?-2.6+1.7*(1-h):-.6:-.4,y=.86+f,I=d?-.2+Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===19&&h>0?-1.5:i.act&1?-2.6:v?E+(i.move&&!p?a*.3:0):-a,R=d?-.2-Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===4||r===28?E:r===1||r===29?-.9:r===19&&h>0?-1.5:i.act&1?-2.6:r===5||r===24?E*.7:a*.8-(p?.6:0)+u,P=r===19&&h>0?1.15:d?.9:.29,U=r===28?.2:.15,T=hs(e,-.3,y,.02,U,.42,U+.04,I,-P),M=hs(e,.3,y,.02,U,.42,U+.04,R,P);if(k(t,...T,.15,.15,.15,2),k(t,...M,.15,.15,.15,2),th(n,T,I,-P,e,t,i),(r===5||r===19||r===24||r===28)&&th(n,M,R,P,e,t,i),r===29&&th(n,M,R,P,e,t,i,!0),r===1&&(k(t,M[0]+.04,M[1]+.06,M[2]+.12,.46,.54,.1,8),k(e,M[0]+.04,M[1]+.06,M[2]+.17,.3,.32,.04,2),k(Le,M[0]+.04,M[1]+.06,M[2]+.2,.1,.1,.05,2)),r===17){let N=-1+.25*h;Rt(Le,T,N,-.1,.12,.2,.2,3,-.05);let A=Rt(n.f===18?14277081:Le,T,N,-.1,1.7,.08,.08,4,-.4);nr(n.f===18?3645514:e,A,N,-.1,.42,.14)}if(r===21){let N=.08+.05*Math.abs(Math.sin(i.t*.07+n.id));k(3947080,0,l+.68,.05,.5,.5,.5,2),k(16742959,0,l+.96,.05,.22,.2,.22,3),k(Le,0,l+1.12,.05,N,N,N,1,i.t*.02)}k(Yr,0,l-.2,0,.12,.12,.12,4),k(Yr,0,l,.01,.36,.355,.33,2);for(let N of[-1,1])k(Yr,N*.18,l+.01,-.01,.07,.11,.06,2),k(Af,N*.12,l-.09,.27,.07,.04,.03,2);if(k(an(Yr,.15,Af),0,l-.04,.33,.06,.06,.06,2),n.gear===1||n.boss)for(let N=0;N<4;N++)k(t,0,.83-N*.18,-.27-N*.06+Math.sin(i.t*.009-N)*.055,.55+N*.055,.23,.09);if(n.gear===2&&k(t,0,.63,-.33,.48,.58,.25,8),n.gear===3)for(let N of[-1,1])k(Oe,N*.38,l,0,.19,.29,.3,2);if(n.eyes)for(let N of[-1,1])(N===1||n.eyes!==3)&&k(Oe,N*.142,l+.035,.37,.12,.12,.025,n.eyes===2?0:5);if(n.hair)for(let N=-2;N<=2;N++)k(6043691,N*.112,l+.25,n.hair===3?.27:-.19,.16,.27,.17,n.hair===1?3:2);n.build===3&&k(Yr,0,l,-.14,.49,.44,.46,2),n.build===2&&k(e,0,.68,0,.76,.58,.48,8);let D=W_[r]??(n.f===16?n.look:n.f===18?4:n.f%4),Y=D===6||D===9;Y||k(e,0,l+.19,-.035,.406,.288,.36,2),r!==16&&!Y&&D!==5&&D!==3&&k(t,0,l+.22,.19,.6,.08,.34,8);let X=(i.t*.001+n.id*.37)%4<.08?.03:1,Z=i.hit>.3||d,ne=h>.3||i.act&4;for(let N of[-1,1])k(et,N*.142,l+.035,.27,.137,.15*X,.111,2),k(Oe,N*.13,l+.045,.33,Z?.09:.055,Z?.02:.071*X,.035,Z?0:2,0,0,Z?N*.6:0),Z||k(et,N*.12,l+.07,.345,.02,.02,.01,1),k(Oe,N*.14,l+.14,.3,.13,.028,.03,0,0,0,ne?-N*.35:N*.1);if(k(Oe,0,l-.13,.29,Z||h>.5?.12:.1,Z||h>.5?.07:.03,.04,Z||h>.5?2:0),r===29&&k(14277081,.03,l-.13,.36,.05,.05,.12,4,Math.PI/2),r===16){k(Oe,0,l-.07,.16,.38,.14,.12,8);for(let N=0;N<3;N++)k(t,Math.sin(i.t*.012+N)*.05,l+.2-N*.04,-.28-N*.2,.12,.07,.22,8)}if(K_(D,l,e,t,i,r),d)for(let N=0;N<3;N++){let A=i.t*.008+N*Math.PI*2/3;k(Le,Math.cos(A)*.32,l+.55,Math.sin(A)*.32,.1,.1,.1,1,A)}if(i.act&4)for(let N=0;N<2;N++){let A=(i.t*.002+N*.5+n.id*.3)%1;k(et,(N-.5)*.25,l+.4+A*.6,-.05,.12*(1-A),.12*(1-A),.12*(1-A),2)}}function j_(n,e,t,i){let s=i.phase,r=i.move?1:0;if(n.f===18){k(3645514,0,.42,.05,.82,.36,1.15,8),k(3049280,0,.62,.46,.72,.24,.42,8,-.25),k(14286800,0,.66,.68,.1,.08,.04,2),k(e,0,.62,-.25,.5,.12,.46,8),k(Oe,0,.88,-.48,.5,.42,.1,8),k(Oe,0,.9,.22,.05,.5,.05,4,-.5),k(Oe,0,1.12,.1,.32,.32,.32,5,-.5),k(Le,0,.52,.66,.5,.08,.04),k(7172736,0,.2,.05,.9,.06,.7,4);for(let l of[-1,1])for(let h of[-1,1]){let u=h>0?.16:.24;k(Oe,l*.44,u,h*.4,u,.14,u,4,s*2,0,Math.PI/2),k(Le,l*.5,u,h*.4,u*.45,.02,u*.45,4,s*2,0,Math.PI/2)}return .25}let a=n.id%2?15984332:10118208,o=n.id%2?13218959:3941912,c=r*Math.abs(Math.sin(s))*.08;k(a,0,.82+c,0,.52,.5,1.1,6,Math.PI/2),k(e,0,.84+c,-.05,.6,.36,.84,8),k(t,0,1.03+c,-.05,.62,.05,.86,8),k(Oe,0,1.08+c,.05,.4,.1,.4,8),k(a,0,1.16+c,.54,.26,.52,.28,6,-.55),k(a,0,1.34+c,.78,.26,.26,.46,8,.2),k(an(a,.3,Oe),0,1.27+c,.99,.2,.16,.12,2);for(let l=0;l<4;l++)k(o,0,1.4+c-l*.08,.56-l*.07,.07,.14,.1,8,-.55);k(o,0,.95+c,-.62,.1,.46,.1,6,.5+r*Math.sin(s*2)*.3);for(let l of[-1,1]){k(et,l*.12,1.4+c,.86,.06,.07,.06,2),k(Oe,l*.12,1.41+c,.89,.03,.04,.03,2),k(a,l*.09,1.52+c,.7,.05,.14,.05,3);for(let h of[-1,1]){let u=r*Math.sin(s+(l*h>0?0:Math.PI))*.8,d=hs(a,l*.17,.66+c,h*.4,.14,.55,.14,u);k(Oe,d[0],d[1]+.03,d[2],.15,.08,.17,4)}}return .64+c}function Q_(n,e,t,i){let s=n.f===18?15721676:tr,r=i.phase*1.4;k(s,0,.32,0,.82,.14,1.2,8);for(let h of[-.4,0,.4])k(an(s,.2,Oe),0,.4,h,.84,.03,.08);for(let h of[-1,1]){k(e,h*.42,.42,0,.05,.22,1.05,8),k(s,h*.26,.8,-.15,.1,.9,.1,0,.12),k(s,h*.26,.62,.22,.08,.7,.08,0,-.5);for(let u of[-1,1]){k(Oe,h*.47,.22,u*.42,.22,.1,.22,4,r,0,Math.PI/2),k(Le,h*.53,.22,u*.42,.07,.02,.07,4,r,0,Math.PI/2);for(let d=0;d<3;d++)k(s,h*.52,.22,u*.42,.03,.4,.03,0,r+d*Math.PI/3)}}k(Oe,0,1.2,-.12,.08,.62,.08,4,0,0,Math.PI/2);let a=i.swing,o=Math.PI-.75+1.35*a,c=hs(s,0,1.2,-.12,.1,1.15,.1,o,0,8,-.25),l=hs(s,0,1.2,-.12,.08,.3,.08,o+Math.PI,0,0);k(n.f===18?5687551:6249060,l[0],l[1]-.12,l[2],.3,.26,.26,8),k(Oe,c[0],c[1],c[2],.3,.12,.3,4,o),a<.25&&k(n.f===18?5687551:8089446,c[0],c[1]+.14,c[2],.26,.26,.26,n.f===18?2:7),k(Oe,.3,1.45,-.5,.04,.7,.04,4),k(e,.48,1.65,-.5,.34,.24,.03,0,0,Math.sin(i.t*.006)*.3),k(t,0,.42,.6,.6,.1,.06,8)}function ev(n,e,t){let i=n.r,s=[1,2.3,1.55,.18,1.6,3,1.2,1.35][i-8];if(k(Oe,0,s*.45,0,.92,s*.9,.9,8),k(e,0,s*.51,0,.96,s*.57,.94),k(Le,0,s*.8,0,.98,.09,.96),k(an(e,.3,Oe),0,.06,0,1.04,.12,1.02,8),s>1)for(let r of[-1,1])k(Oe,r*.25,s*.55,.48,.16,.22,.03),k(16770977,r*.25,s*.55,.49,.11,.16,.02);if(i===13||i===9||i===12){k(e,0,s+.17,0,.8,.89,.8,3);for(let r of[-1,1])for(let a of[-1,1])k(Le,r*.4,s*.92,a*.4,.14,.18,.14,0);k(Le,0,s+.7,0,.08,.08,.08,2)}else k(Fn,0,s,0,.38,.24,.38,2);if(i===9&&k(Le,0,s*.72,0,.3,.3,.3,3,Math.PI),i===10&&(k(et,0,.85,.5,.58,.15,.08),k(et,0,.85,.5,.15,.58,.08),k(6946718,0,s+.4+Math.sin(t.t*.004)*.08,0,.2,.2,.2,2)),i===14&&k(10479871,0,s+.3,0,.25,.25,.25,5,t.t*.003),i===15)for(let r=0;r<3;r++)k(Le,0,.22+r*.09,.62,.22,.06,.22,4)}var tv=new je,nv=new je;function an(n,e,t=5985896){return tv.set(n).lerp(nv.set(t),e).getHex()}function ui(n,e,t,i,s){let r=(s.size??1)*n.size,a=s.team,o=s.act??0,c=s.flash?et:s.corpse?an(uo[a],.45):uo[a],l=s.corpse?an(Ef[n.f]??Le,.45):Ef[n.f]??Le;if(n.tint&&!s.flash&&(c=[c,16747298,9694531,12547327][n.tint]),n.squad&&(l=[l,Le,5238971,12478463][n.squad]),n.veteran>=3&&(l=Le),n.gait===1&&(t+=Math.abs(Math.sin(s.phase||0))*.22),n.gait===2&&(s.roll=Math.sin(s.phase||0)*.31),n.gait===3&&(t+=.28,s.move=!1),n.boss&&Xn==="play"&&!s.corpse){let u=Math.max(0,1-(s.t/100-n.born)/10);t+=u*u*4,s.yaw+=u*6.28}if(!s.flash&&o&16&&(c=an(c,.55,sr)),!s.flash&&o&4&&(c=an(c,.3+.2*Math.sin((s.t??0)*.02),16722474)),$_(e,t,i,s.yaw??0,s.pitch??0,s.roll??0,r),(n.leader||n.boss||n.veteran>=3)&&k(Le,0,2,0,.34,.34,.34,1,0,(s.t||0)*.004),n.squad&&k(l,0,1.92,0,.26,.24,.26,1),mi<.5&&!n.boss&&n.f!==16&&n.speed){k(c,0,.57,0,.56,.82,.49),k(Fn,0,1.13,0,.6,.55,.6),k(l,0,1.43,0,.67,.17,.65);for(let u of[-1,1])k(Oe,u*.14,1.17,.32,.08,.12,.04),k(c,u*.34,.62,0,.17,.54,.18,0,u*Math.sin(s.phase||0)*.6);if(!s.show)return}let h={phase:s.phase??0,move:!!s.move,swing:s.swing??0,hit:s.hit??0,air:s.air??0,act:o,t:s.t??0,seat:!1};if(n.boss===5){k(Le,0,.62,0,1.2,.92,2.34,8),k(c,0,1.15,-.15,1.18,.52,1.95,8);for(let u=-1;u<=1;u++)k(Oe,0,1.12,u*.52-.12,1.21,.36,.4);for(let u of[-1,1]){k(et,u*.26,.83,1.18,.18,.17,.08,2);for(let d of[-1,1])k(Oe,u*.59,.25,d*.74,.32,.21,.32,4,0,0,1.57)}}else if(n.boss===6){k(et,0,.79,0,.62,.62,.64,2),k(Fn,0,1.34,.25,.4,.45,.4,2),k(fi,0,1.78,.19,.12,.24,.27,2),k(Le,0,1.26,.68,.18,.35,.17,3,1.57);for(let u of[-1,1])k(Oe,u*.19,1.42,.58,.055,.08,.05,2),k(c,u*.54,.86,0,.2,.4,.4,2,0,0,u*Math.sin(h.t*.01)),k(Le,u*.2,.24,0,.1,.46,.13)}else if(n.boss===3)k(Fn,0,.77,0,1.12,1.31,.89,8),k(c,0,1.47,0,1.2,.18,.96,8),k(Oe,0,.87,.46,.88,.22,.06),k(et,0,.86,.62+h.swing*.31,.76,.04,.45),k(7796106,.34,1.17,.47,.1,.1,.03);else if(n.r>=8&&n.r<16)ev(n,c,h);else if(n.r===18)Q_(n,c,l,h);else if(n.r===17){let u=j_(n,c,l,h);h.seat=!0,Rf(n,c,l,h,u)}else Rf(n,c,l,h);if(o&16)for(let u=0;u<4;u++){let d=u*1.57+n.id;k(sr,Math.cos(d)*.32,.12,Math.sin(d)*.32,.12,.3,.12,3,0,0,Math.cos(d)*.3)}if(o&32&&k(8382719,0,.85,0,.85,1.05,.85,2,0,(s.t??0)*.001,0,ir),s.show&&s.hp>0){let u=t+(n.r>=8&&n.r<16?3:n.r===17?2.7:2.18)*r;zt.put(Oe,e,u,i,.92,.105,.12),zt.put(c,e-.44*(1-s.hp),u+.038,i+.05,.88*s.hp,.08,.115)}}function iv(){let n=er.clientWidth,e=er.clientHeight;if(!n||!e)return;let t=mi*Math.min(1,1460/n);(er.width!==Math.floor(n*t)||er.height!==Math.floor(e*t))&&po.setSize(Math.floor(n*t),Math.floor(e*t),!1);let i=(Xn==="home"?Math.max(10,7*n/e):Math.max(vt(wt)*2+5,(Xn==="deploy"?17:19)*n/e))/pi,s=i*e/n/2;gn.left=-i/2,gn.right=i/2,gn.top=s,gn.bottom=-s,gn.updateProjectionMatrix();let[r,a]=vn,o=48*Math.cos(_n);if(gn.position.set(r+Math.sin(qn)*o,48*Math.sin(_n),a+Math.cos(qn)*o),gn.lookAt(r,0,a),xn>.01){let c=performance.now();gn.translateX(Math.sin(c*.091)*xn*.35),gn.translateY(Math.cos(c*.077)*xn*.35)}gn.updateMatrixWorld()}var If=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},sv={4:1.1,6:.9,11:1.4,17:1.7,18:1.3,19:.85,21:1.9};function rv(n){if(n.fling)return n.fling;let e={},t=(i,s)=>n.frames[Math.min(n.frames.length-1,Math.floor(s/2))][i];for(let[i,s,r]of n.events){let a=t(r,i);if(!a)continue;if(s===-2){e[r]={dx:Math.cos(r*2.4),dz:Math.sin(r*2.4),power:1.3};continue}if(s<0){e[r]={drown:!0,pit:s===-1&&!Wn.river};continue}let o=t(s,i)||[n.all[s].x,n.all[s].z],c=a[0]-o[0],l=a[1]-o[1],h=Math.hypot(c,l)||1,u=sv[n.all[s].r]??.6;h>6&&(u=Math.max(u,1.1)),e[r]={dx:c/h,dz:l/h,power:u}}return n.fling=e}var xn=0,Qs=null;function Pf(n,e,t,i){for(let[s,r,a,o]of n)ui({...s,id:o},r,.11,a,{team:e,yaw:(e?-1:1)*.95,phase:0,t:t+o*97,swing:0,flash:i})}function av(n,e){xn=0;for(let[t,i,s,r,a,o,c,l=4]of n.bursts){let h=e-t,u=h/l;if(u<0||u>1)continue;let d=zt.put;if(c===4)d(Le,r,1+7*(1-u),a,1,.9,1,2),d(16745271,r+.64,1+7*(1-u),a+.67,.65,.23,.6),xn+=u>.8?.3:0;else if(c===5||c===11){let f=i+(r-i)*u,g=s+(a-s)*u,v=1.8+Math.hypot(r-i,a-s)*.38,m=1.6*(1-u)+.3+Math.sin(u*Math.PI)*v;c===11?d(5687551,f,m,g,.3,.3,.3,2):d(8089446,f,m,g,.34,.34,.34,1,e*.3,e*.2),d(4345944,f,.03+Lt(wt,f,g),g,.2,.01,.2,4)}else if(c===6){if(Math.floor(e)%2&&u>.5)continue;let f=6,g=i,v=s,m=1.3;for(let p=1;p<=f;p++){let b=p/f,E=p===f?0:Math.sin(t*13.7+p*7.1+Math.floor(e))*.35,y=i+(r-i)*b+E,I=s+(a-s)*b-E*.5,R=1.3-.4*b+Math.cos(t+p*3.3)*.25,P=Math.hypot(y-g,I-v,R-m),U=Math.atan2(-(I-v),y-g),T=Math.asin((R-m)/(P||1));d(p%2?go:et,(g+y)/2,(m+R)/2,(v+I)/2,P,.07,.07,0,T,U),g=y,v=I,m=R}d(et,r,1,a,.4*(1-u),.4*(1-u),.4*(1-u),1,e)}else if(c===7||c===12){let f=c===12,g=Lt(wt,r,a);xn+=(1-u)*(f?.18:.45);let v=.4+1.5*Math.sqrt(u);if(!f&&u<.55){let m=v*(1-u)*.9;d(u<.25?16773544:16747052,r,g+.45+u*.6,a,m,m,m,2,e*.1)}if(!f)for(let m=0;m<4;m++){let p=m*1.57+t,b=.35*Math.sin(u*Math.PI);d(m%2?9406358:11775160,r+Math.cos(p)*v*.45,g+.5+u*1.8+m*.15,a+Math.sin(p)*v*.45,b,b,b,2,p)}d(f?8378111:6051168,r,g+.012,a,v*.7,.006,v*.7,4);for(let m=0;m<12;m++){let p=m*.5236+t,b=v*(.8+m%3*.2),E=Math.sin(u*Math.PI)*(f?1.6:1.2)*(1+m%2);d(f?m%2?et:5687551:m%3?16738858:Le,r+Math.cos(p)*b,g+.2+E,a+Math.sin(p)*b,.16*(1-u*.6),.16*(1-u*.6),.16*(1-u*.6),1,e*.4+m)}}else if(c===8||c===9||c===10){let f=Lt(wt,i,s),g=c===10?1.15:.4+(c===9?2.2:1.8)*u,v=c===10?10:16;c===9&&(xn+=(1-u)*.35);for(let m=0;m<v;m++){let p=m/v*Math.PI*2+(c===10?-u*6:0);d(c===9?m%2?Le:et:c===10?et:15918793,i+Math.cos(p)*g,f+(c===10?.9:.12),s+Math.sin(p)*g,.15*(1-u),(c===10?.06:.15)*(1-u)+.01,.15*(1-u)+(c===10?.25:0),c===10?0:1,0,-p)}if(c===9)for(let m=0;m<6;m++){let p=m*1.047+t;d(Le,r+Math.cos(p)*.6*u,1.2+u*.4,a+Math.sin(p)*.6*u,.14,.5*(1-u),.14,3,0,-p,Math.PI/2)}}else if(c>=14)ov(c,t,i,s,r,a,u,h,e);else{let f=i+(r-i)*u,g=s+(a-s)*u;d(c===3?6946718:c===2?Le:uo[o],f,1.1+Math.sin(u*Math.PI)+Lt(wt,f,g),g,.15,.15,.15,1)}}xn=Math.min(.7,xn)}function ov(n,e,t,i,s,r,a,o,c){let l=zt.put,h=ir.put,u=Lt(wt,t,i),d=(f,g)=>f+(g-f)*a;if(n===14){let f=d(t,s),g=d(i,r),v=Math.atan2(-(r-i),s-t);l(sr,f,1.1+u,g,.12,.42,.12,3,-Math.PI/2,v);for(let m=1;m<4;m++){let p=Math.max(0,a-m*.08);l(et,d(t,s)-(s-t)*m*.08,1.1+u,d(i,r)-(r-i)*m*.08,.07*(1-m/4),.07*(1-m/4),.07*(1-m/4),1,c+m)}if(a>.85)for(let m=0;m<6;m++)l(sr,s+Math.cos(m)*.4,.2,r+Math.sin(m)*.4,.08,.3,.08,3)}else if(n===15){for(let f=0;f<6;f++){let g=f/6;l(Le,t+(s-t)*g,1.2+Math.sin(g*Math.PI)*.6,i+(r-i)*g,.08,.08,.08,2)}h(8382719,s,.9,r,.4+a*.6,.4+a*.7,.4+a*.6,2)}else if(n===16){for(let f=0;f<10;f++){let g=f*.628+e,v=.2+a*.8;l(f%2?11563519:4922490,t+Math.cos(g)*v,.3+a*1.2+f%3*.2,i+Math.sin(g)*v,.2*(1-a),.2*(1-a),.2*(1-a),2)}h(11563519,t,.8,i,.6*(1-a)+.1,1.2*(1-a)+.1,.6*(1-a)+.1,4)}else if(n===17){let f=a<.5?a*2:2-a*2,g=t+(s-t)*f,v=i+(r-i)*f,m=Math.hypot(g-t,v-i),p=Math.atan2(-(v-i),g-t);m>.05&&l(et,(t+g)/2,.95,(i+v)/2,m,.02,.02,0,0,p),l(16736162,g,.95,v,.16,.16,.06,4,0,p,Math.PI/2),l(Le,g,.95,v,.17,.17,.17,5,c,p)}else if(n===18)for(let f=0;f<12;f++){let g=f*.5236,v=.4+a*1.4;l([16736162,8250367,16769126][f%3],t+Math.cos(g)*v,1+Math.sin(a*Math.PI)*.8,i+Math.sin(g)*v,.12,.12,.12,0,c,g)}else if(n===19){let f=d(t,s),g=d(i,r);l(7061306,f,.9+Math.sin(a*Math.PI)*1.8,g,.2,.2,.2,2,c)}else if(n===24){if(o<5)return;let f=Math.min(1,(o-5)/6)*Math.min(1,(65-o)/10);for(let g=0;g<5;g++){let v=g*1.256+c*.03,m=.7+.25*Math.sin(c*.05+g);h(g%2?9296974:6270510,t+Math.cos(v)*m*.8,.35+g%3*.25,i+Math.sin(v)*m*.8,m*f,m*.7*f,m*f,2)}Math.floor(c)%3===0&&l(11992954,t+Math.sin(c)*.8,.3+c%10*.12,i+Math.cos(c)*.8,.06,.06,.06,1)}else if(n===20){xn+=(1-a)*.5;for(let f=0;f<14;f++){let g=f/14*Math.PI*2,v=.5+a*2.6;l($r,t+Math.cos(g)*v,u+.1+Math.sin(a*Math.PI)*.9*(f%3/2+.3),i+Math.sin(g)*v,.2*(1-a*.5),.18*(1-a*.5),.2*(1-a*.5),7,c*.2+f)}l(6051168,t,u+.012,i,.8+a*2,.006,.8+a*2,4)}else if(n===21)for(let f=0;f<3;f++){let g=(a+f*.25)%1,v=.4+g*3.4;l(f%2?16742959:et,t,1.25,i,v,1-g,v,5)}else if(n===22){let f=1.7-a*.9;l(Le,t,u+.04,i,f,.25,f,5),Math.floor(c)%2&&l(et,t,u+.03,i,f*.6,.02,f*.6,4)}else if(n===23){xn+=(1-a)*.6;let f=t,g=i,v=12;for(let m=1;m<=7;m++){let p=12-12*m/7,b=t+(m===7?0:Math.sin(e*3.1+m*2.3)*.5),E=i+(m===7?0:Math.cos(e*1.7+m*1.9)*.4),y=Math.hypot(b-f,p-v,E-g);Zr.set(b-f,p-v,E-g).normalize(),l(a<.5?et:14087935,(f+b)/2,(v+p)/2,(g+E)/2,.14*(1-a*.6),y,.14*(1-a*.6),0,Math.atan2(-Zr.x,Zr.y),0,Math.atan2(Zr.z,Zr.y)),f=b,v=p,g=E}l(3879744,t,u+.012,i,1.3,.006,1.3,4);for(let m=0;m<8;m++){let p=m*.785;l(Le,t+Math.cos(p)*a*1.6,u+.2+Math.sin(a*Math.PI),i+Math.sin(p)*a*1.6,.1,.1,.1,1)}}}var Zr=new B;function lv(n){let e=zt.put,t=wt;if(t===15)for(let i=0;i<140;i++){let s=i*7.31%32-16+Math.sin(n*6e-4+i)*.6,r=i*3.77%18-9,a=9-(n*.0012+i*.37)%9;e(et,s,a,r,.07,.07,.07,1,i)}if(t===17||t===19||Xn==="play"&&t<15&&n>13500&&n<23500&&mi===1)for(let i=0;i<170;i++){let s=i*7.31%32-16,r=i*3.77%18-9,a=10-(n*.012+i*.53)%10;e(11131135,s+a*.05,a,r,.025,.45,.025,0,.1)}if(t===16)for(let i=0;i<90;i++){let s=i*7.31%30-15,r=i*3.77%16-8,a=(n*.0015+i*.29)%6,o=1-a/6;e(i%3?16742959:Le,s+Math.sin(n*.002+i)*.3,a,r,.07*o,.07*o,.07*o,1,i)}if(t===20)for(let i=0;i<40;i++){let s=Math.max(0,Math.sin(n*.003+i*1.7));s<.2||e(15400811,i*7.31%28-14+Math.sin(n*7e-4+i)*.8,.6+i*1.3%2.4+Math.sin(n*.001+i)*.3,i*3.77%15-7.5,.06*s,.06*s,.06*s,2)}if(t===18)for(let i=0;i<30;i++){let s=(n*.006*(i%2?1:-1)+i*3.1)%34-17,r=i*5.3%18-9;e(et,s,.5+i*.7%3,r,.9,.015,.015)}if(t===21)for(let i=0;i<30;i++){let s=.5+.5*Math.sin(n*.004+i);e(et,i*7.31%36-18,7+i*1.7%4,-10-i*2.3%5,.06*s,.06*s,.06*s,1)}}var ih="",cs=-1;function cv(n,e){let t=zt.put,i=wt-22;if(Nn===5||Nn===13){let s=Nn===5?3:Math.max(1,17-e*.04);for(let r=0;r<72;r++){let a=s*Math.cos(r*Math.PI/36),o=s*Math.sin(r*Math.PI/36);t(Nn===5?Le:16730946,a,Lt(wt,a,o)+.1,o,.18,.15,.18,1)}}if(Nn===10)for(let{x:s,z:r,side:a}of n.timeline.slice(Math.max(0,Math.floor(e-1)*2),Math.floor(e)*2))for(let o=-1;o<=1;o++)ui({...Ke[28],id:o+2},s+o*.65,.1,r,{team:a>0?0:1,t:e*100,move:!0,phase:e,yaw:a>0?3:0,flash:!0});if(mi===1)for(let s=0;s<26;s++){let r=s-13,a=.62+Math.abs(Math.sin(e*.36+s))*.27;t(s<13?Jr:fi,r,a,-8,.38,.56,.36,8),t(Fn,r,a+.42,-8,.24,.26,.24,2);for(let o of[-1,1])t(Le,r+o*.26,a+.32,-8,.1,.45,.1,0,o*Math.sin(e+s))}if(!(i<0)){if(i===0){for(let r of[-1,1])t(fi,r,1.85,0,.13,3.7,.17);t(Le,0,3.6,0,2.2,.16,.17);let s=Math.sin(e*.15)*1.2;for(let r of[-.52,.52])t(Oe,r,3.6-1.55*Math.cos(s),1.55*Math.sin(s),.05,3.1,.05,0,0,0,-s);t(Jr,0,3.6-3.1*Math.cos(s),3.1*Math.sin(s),1.3,.17,.6,0,0,0,-s)}if(i===1)for(let s=-10;s<=10;s++)for(let r of[-1,1])t(s%2?3426149:5531784,r,.15+Math.max(0,4-Math.abs(s*.5))*.13,s*.5+r*(e*.12%.5),1.85,.16,.49);if(i===2){let s=Math.min(1,Math.max(0,(e-120)/9));for(let r=-4;r<=4;r++)t(r%2?13463619:14850151,r,.52-s*.42,0,.99,.12,7,0,s*Math.sin(r));for(let r=-2;r<=2;r++)t(15045704,r*1.5,.94+Math.sin(s*3.14)*2,-3+s*7,.58,.7,.6,8,s*6)}if(i===4)for(let s=-15;s<16;s++)t(5295342,s,.39,8-e%80*.28,1.1,.8,1.2,8);if(i===5)for(let s of[-3,3])t(Fn,s,1,-4,1.2,2,1.2,4),t(5715234,s,2,-4,1.12,.09,1.12,4),t(Fn,s+1,1,-4,.78,.78,.15,5);if(i===6)for(let s of[-1,1])t(9462585,s,1.1,0,.4,4,.4,4,Math.min(1,e%65/9)*1.5*s);if(i===7||i===11)for(let s=0;s<(i===7?5:1);s++){let r=e%80*.2-8,a=(s-2)*.8;if(i===7)ui({...Ke[10],id:s},a,.08,r,{team:s%2,move:!0,phase:e,t:e*100});else{t(fi,0,.49,r,2.1,.8,3,8),t(Oe,0,1,r,1.8,.6,1.8,8);for(let o of[-1,1])for(let c of[-1,1])t(Oe,o,.4,r+c,.41,.33,.41,4,1.57)}}if(i===8&&e<106)for(let s=-3;s<=3;s++)t(9855031,0,1.45+Math.max(0,e-100)*.65,s*.45,.35,3,.39);if(i===9)for(let s of[-1,1])t(2697539,s*4,.07,s*2,1.55,.09,1.55,4),t(2350810,s*4,.17,s*2,1.19,.1,1.19,4);if(i===10)for(let s=0;s<26;s++)t(s%2?Oe:6712196,(s+e*.15)%26-13,.05,0,.97,.12,4)}}function hv(n,e,t,i){cv(n,e);let s=zt.put,r=e*.28,a=n.wreck.filter(l=>l.tick<=e),o=n.broken.filter(l=>l.tick<=e),c=100*a.length+o.length;if(c!==ih){let l=[qn,_n,pi,vn];us(wt,"play",fo,Nn,a,o),[qn,_n,pi,vn]=l,ih=c}if(t.light!==cs){cs=t.light;let l=Uf[wt];document.body.style.background=[l?.[0]||"","linear-gradient(#5b3d86,#ff8c66,#ffda85)","radial-gradient(ellipse at bottom,#475d9b,#0a102b)"][cs],yn.color.set([l?.[1]||16772040,16748890,10079231][cs]),yn.intensity=[l?.[2]||2.2,2.5,1.25][cs],rr.children[0].intensity=[1.9,1.5,.92][cs]}for(let l of[...a,...o])for(let h=0;h<13;h++){let u=Math.min(1,(e-l.tick)/9),d=h*.14*u;s(h%2?11167043:16764288,(l.x||0)+Math.cos(h*4)*d,.15+Math.sin(u*Math.PI)*(1+h%3),l.z+Math.sin(h*4)*d,.16,.12,.21,7,u*h)}for(let l of[-1,1])for(let h=0;h<9;h++)s(uo[+(l>0)],l*(vt(wt)+1+h*.19),2.35,Math.sin(r-h*.55)*.22,.21,1.22,.06),h===4&&s(Le,l*(vt(wt)+1+h*.19),2.35,Math.sin(r-h*.55)*.22+.05,.34,.34,.08,0,.78);if(mi===1){for(let l=0;l<46;l++){let h=l*7.87%29-14.5,u=l%2?7.66:-7.66;s(7640135,h,.16,u,.09,.33,.1,3,Math.sin(l+r*.45)*.4),Wn.river&&s(11597306,Math.sin(l*42)*.96,-.22,(l*.97+e*.06)%16-8,.16,.025,.055),l<14&&wt!==21&&wt!==16&&s(6526808,h+Math.sin(r*.4+l)*.08,1.95,-8.5,.22,.41,.22,1,r*.4+l)}for(let[l,,,h,u,,d]of n.bursts)e>=l&&e-l<42&&[7,8,9,23].includes(d)&&s(6309176,h,Lt(wt,h,u)+.027,u,.65,.019,.65,4);for(let l of[4,8,12])n.frames[Math.floor((e-l)/2)]?.forEach(([h,u,d,,,,f],g)=>{d&&g%2===0&&i[g]?.[0]!==h&&s(8942678,h,Lt(wt,h,u)+.022,u,.087,.018,.17,0,0,f)})}for(let l of n.show){let h=e-l.tick;if(h<0||h>42||l.kind<0||l.kind===void 0)continue;let u=l.x,d=l.z,f=h/24;if(l.kind===0)for(let g=0;g<48;g++){let v=.25+g*.038,m=r*2+g*.93;s(g%3?12900579:7897513,u+v*Math.sin(m),g*.09,d+v*Math.cos(m),.34,.17,.33,1,m)}if(l.kind===1){u+=h*1.4-3,s(Le,u,.85,d,4,1.4,1.65,8);for(let g=-1;g<=1;g++)s(Oe,u+g,1.1,d,.77,.54,1.69);for(let g of[-1,1])s(Oe,u+g,.39,d,.48,1.86,.48,4,0,0,1.57)}if(l.kind===2)for(let g=0;g<38;g++)s(g%2?Le:16730418,u+Math.sin(g)*f*4,6*f*(1-f)+g%3*.4,d+Math.cos(g)*f*4,.22,.22,.22,1,r);if(l.kind===3&&mi===1)for(let g=0;g<104;g++){let v=(g*5.73+h*.54)%30-15,m=g*4.57%15-7.5,p=.19+Math.abs(Math.sin(h+g))*.18;s(et,v,p,m,.19,.18,.16,2),s(fi,v+.08,p+.17,m,.062,.068,.062,1),s(Le,v+.18,p+.04,m,.07,.05,.05,1)}if(l.kind===4)for(let g=-14;g<=14;g++)s(5491439,g,.38+.27*Math.sin(r+g),h*.74-8,1.12,1.1,1.43,8);if(l.kind===5&&(s(9107965,u,4.5,d,1.3,.65,1.3,2),s(Oe,u,4,d,1.8,.3,1.8,2),ir.put(10353842,u,2,d,1.6,4,1.6,3)),l.kind===8&&s(16758840,u,Lt(wt,u,d)+.045,d,1.7,.025,1.7,4),(l.kind===6||l.kind===7)&&h<15)for(let g=0;g<24;g++)s(Le,u+f*9*Math.sin(g*6.283/24),1,d+f*9*Math.cos(g*6.283/24),.12,.12,.12,2)}}function kf(n,e,t,i,s={}){if(zt.clear(),ir.clear(),xn=0,Xn==="home"){vn=[0,0],_n=.32,qn=.13;let r=[[2,22],[67,68],[69,73],[5,71],[72,13]];for(let a of[-1,1]){let o=Ke[a<0?2:22];ui({...o,id:a},a*1.85,.07,1.2,{team:a<0?0:1,yaw:-a*.55,pitch:.06*Math.sin(n*.003+a),phase:n*.002,swing:Math.max(0,Math.sin(n*.003))**3,size:a<0?1.6:2.2,t:n});for(let c=0;c<4;c++){let l=Ke[r[c+1][a<0?0:1]];ui({...l,id:c*7+a},a*(3+c*.85),0,-1.1+c*.9,{team:a<0?0:1,yaw:-a*.7,phase:n*.009+c,move:!0,swing:Math.max(0,Math.sin(n*.004+c*1.7))**4,size:1.24,t:n})}}}else if(Xn==="deploy"){for(let{army:r,team:a}of s.teams||[{army:e,team:fo}]){let o=r.list.map(([c,l,h],u)=>[{...Ft(r,c),squad:r.squads?.[u]},l*(a?1:-1),h,u+a*100]);(Nn===2||Nn===6||Nn===12&&!a)&&o.push([Nn===6?{...Ke[2],leader:!0}:{r:13,f:15,size:1.5,id:0},(a?1:-1)*vt(wt),0,900+a]),Pf(o,a,n,!1)}if(s.box){let[[r,a],[o,c]]=s.box;for(let l=Math.min(r,o);l<=Math.max(r,o);l++)for(let h=Math.min(a,c);h<=Math.max(a,c);h++)Math.abs(l)<=vt(wt)&&Math.abs(h)<8&&zt.put(Le,l,.14,h,.93,.04,.93)}if(s.hover){let[r,a]=s.hover;if(zt.put(Le,r,.145,a,.94,.06,.94),s.ghost&&!s.taken&&Pf([[s.ghost,r,a,999]],s.side??fo,n,Math.floor(n/300)%2===0),s.reach)for(let o=0;o<36;o++){let c=o*Math.PI/18+n*4e-4;zt.put(Fn,r+s.reach*Math.cos(c),.45,a+s.reach*Math.sin(c),.064,.064,.064,1)}}}else if(t){let r=i>=t.result.tick?t.frames.length-1:i/2,a=Math.min(t.frames.length-1,Math.floor(r)),o=t.frames[a],c=t.frames[a+1]||o,l=r-a,h=rv(t);if(V_=o,n=i*100,hv(t,i,s,o),o.forEach(([u,d,f,g,v,m,p,b,E],y)=>{let I=t.all[y],R=c[y]||o[y];u+=(R[0]-u)*l,d+=(R[1]-d)*l,b+=(R[7]-b)*l,p+=If(p,R[6])*l;let P=I.throws?.find(q=>i>=q.tick-4&&i<q.tick+2);if(P&&o[P.k]){let[q,he,,,,,xe]=o[P.k],_e=Math.min(1,(i-P.tick+4)/3,(P.tick+2-i)/2);u+=(q+Math.sin(xe)*.7-u)*_e,d+=(he+Math.cos(xe)*.7-d)*_e,b+=_e*1.15*t.all[P.k].size}let U=Lt(wt,u,d),T=R[0]!==o[y][0]||R[1]!==o[y][1],M=Math.max(0,1-(i-v)/3),D=Math.max(0,1-(i-m)/(I.r===18?10:4)),Y=I.speed*(E&2?2.4:1)*(E&16?.4:1)*(E&4?1.5:1);if(!f){let q=Math.max(0,i-(I.dead??i)),he=h[y];if(I.r===21)return;if(I.r>=8&&I.r<16||he?.drown){if(q>10)return;if(he?.pit){if(q>16)return;let ke=Math.sign(d)||1;ui(I,u,U-q*q*.05,d+ke*q*.08,{team:I.i,yaw:p,pitch:q*.4,roll:q*.2,t:n,air:1,hit:1});return}ui(I,u,U+.08-q*.14,d,{team:I.i,yaw:p,pitch:he?.drown?.4:0,size:1-q*.06,t:n,corpse:!0});return}let xe=Math.min(1,q/12),_e=1-(1-xe)**2,ye=he?.power??.6,Pe=he?.dx??-Math.sin(p),re=he?.dz??-Math.cos(p),le=ye>1.25?Math.PI*2:0,ve=Lt(wt,u,d);ve>.1&&(d+=Math.sign(d-3||1)*ve*2*xe,le+=6),u+=Pe*ye*1.9*_e,d+=re*ye*1.9*_e;let de=Lt(wt,u,d)+Math.sin(Math.min(1,q/10)*Math.PI)*ye*1.5;zt.put(4345944,u,Lt(wt,u,d)+.025,d,.42*I.size,.018,.33*I.size,4),ui(I,u,de+.08+.2*_e*I.size,d,{team:I.i,yaw:Math.atan2(-Pe,-re),pitch:-(Math.PI/2+le)*_e,roll:Math.sin(y*1.7)*.5*_e,air:xe<1?1:0,t:xe<1?n:0,corpse:xe>=1,hit:1});return}let X=I.cheers?.some(q=>i>=q&&i<q+9)||i>t.result.tick-6&&t.result.winner===I.i;!X&&f<I.max*.22&&I.speed&&(D=.65+.3*Math.sin(i+y),p+=.28*Math.sin(i*1.7)),X&&(D=.85+.15*Math.cos(i));let Z=b>.02?b:0;if(zt.put(4345944,u,U+.025,d,.33*I.size*(I.r===17||I.r===18?1.8:1)/(1+Z*.4),.018,.29*I.size*(I.r===17||I.r===18?2.4:1)/(1+Z*.4),4),T&&!Z&&(E&2||E&4||I.speed>=2.5||I.r===17))for(let q=0;q<2;q++){let he=(i*.12*Y+y*.37+q*.5)%1,xe=.35+he*.9;zt.put(I.f===18&&I.r===17?7327578:15392711,u-Math.sin(p)*xe*I.size,U+.12+he*.3,d-Math.cos(p)*xe*I.size,.2*(1-he)*I.size,.2*(1-he)*I.size,.2*(1-he)*I.size,1,he*4)}let ne=I.r===19&&D>0?(1-D)*Math.PI*2:0,N=!(E&1)&&Z>.15,A=E&8?Math.sin(n*.012+y)*.18:0;ui(I,u,U+.08+Z+(X?.41*Math.abs(Math.sin(i*.59)):0)+M*.12,d,{team:I.i,yaw:p+ne+(X?.55*Math.sin(i):0),pitch:(E&1?.35:N?-Math.min(1.4,Z*1.1):0)+(T?E&2?.32:.1:0)+([0,1,4,5,16,17].includes(I.r)?D*.22:-D*.1)-M*.22,roll:(X?.27*Math.sin(i):0)+(N?.7*Math.sin(i):0)+(T?.07*Math.sin(i*Y*.62+y):0)+A,phase:T?i*Y*.62+y:0,move:T,swing:D,hit:M,air:N?Z:0,act:E,t:n,hp:f/I.max,show:s.bars,flash:i-v<1.5})}),av(t,i),s.camera==="Cinema"){let u=s.shot,d=o[u?.id],f=u?Math.min(1,(14-Math.abs(i-u.tick))/6):0;f=f*f*(3-2*f);let g=Math.max(0,1-i/20);if(!u&&i>20){let m=o.map((p,b)=>p[2]>0?b:-1).filter(p=>p!==-1);m.length<=4&&m.length&&(d=o[m[0]],f=.45)}qn=Math.sin(i*.013)*.36+g*.55,_n=.75-f*.31-g*.36;let v=Math.min(1,Math.max(0,(o.length-35)/85));pi=1.06+f*(1.48-v*1.1)+g*.21,_n+=v*.28,vn=[(1-.45*v)*f*(d?.[0]??u?.x??0),(1-.45*v)*f*((d?.[1]??u?.z??0)-(d?.[7]||0)*.8)]}if(s.camera==="Follow"||s.camera==="POV"){let u=o[s.follow]||o[0],d=(u[6]??0)+Math.PI;vn=[u[0],u[1]],pi=s.camera==="POV"?4.2:2.6,_n=s.camera==="POV"?.22:.62,Qs=Qs===null?d:Qs+If(Qs,d)*.06,qn=Qs}else Qs=null}Xn!=="home"&&lv(n),iv(),zt.flush(),ir.flush(),po.render(rr,gn)}function rh(n){let e=er.getBoundingClientRect(),t=new oo;t.setFromCamera(new Ie((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),gn);let i=new B;for(let s=0;s<3;s++)t.ray.intersectPlane(new Pn(new B(0,1,0),-.1),i);return[Math.round(i.x),Math.round(i.z)]}function zf(n,e,t=!1){t?(vn[0]=Math.max(-14,Math.min(14,vn[0]-n*.03)),vn[1]=Math.max(-7,Math.min(7,vn[1]-e*.03))):(qn+=n*.009,_n=Math.min(1.52,Math.max(.16,_n+e*.007)))}function Vf(n){pi=Math.min(5,Math.max(.65,pi*n))}function ah(){pi=1,qn=0,_n=Xn==="deploy"?1.04:.74,vn=[0,0]}var Lf={2:new Js(1,1),3:new kr(1,1,8),4:new Zs(1,1,1,10),5:new Vr(.8,.2,5,12).rotateX(Math.PI/2),6:new Ys(.5,1,2,6).scale(1,.5,1),7:new zr(1,0)};function ar(n,e=!1){mi=e?.48:n?.65:1,po.shadowMap.enabled=mi===1&&Xn==="play";for(let t of[di,zt,ir])for(let i in Lf)t.collection[i].geometry=n?Lf[i]:Df[i]}var me=n=>document.getElementById(n),mr=me("ui"),ln=me("modal"),ki=me("stage"),pt=localStorage,We=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),se=(n,e,t="",i=!1)=>"<button "+(i?"disabled":"")+' class="'+t+'" onclick="'+e+'">'+n+"</button>",yt=(n,e,t,i="")=>'<select aria-label="'+n+'" id="'+n+'" onchange="'+i+'">'+e.map((s,r)=>'<option value="'+r+'" '+(t===r?"selected":"")+">"+We(s)+"</option>").join("")+"</select>",Zn,z,we,ze,dt,Mt=!0,Hf,_o,Fi=0,lh,Mn,Oi,On=!1,zi=[],ur=[],cn=0,bn=0,vo=0,on=0,Bi=1,lr=0,jr=!1,Qr,Kr,it=0,hn=!1,fr=1,tt={},ch=0,oh=0,xi=pt.lowSim==="true",Wt=!1,ut=0,Jt=null,or={mode:0,map:0,budget:1800,manual:!0},uv=["\u2726","\u2B1F","\u25CE","\u271A","\u265B","\u27A4","\u2739","\u265F","\u25A6","\u265C","\u271A","\u2715","\u2302","\u265C","\u25C8","\u25C6","\u2934","\u265E","\u2604","\u273A","\u21AF","\u2738","\u2744","\u25CD","\u2727","\u229A","\u2668","\u2601","\u26F0","\u266A"],hh=!0,Gf={16:"Leaps onto enemies 2.5\u20137 m away every 7.5 s and slams on landing.",17:"Charges targets 2.6\u20139 m away, trampling and launching them.",18:"Lobs slow area shells from 10 m. Moving targets can dodge.",19:"Spins to hit every enemy within reach.",20:"Zaps a target, then chains to two more nearby.",21:"Sprints in and explodes, launching everything nearby.",22:"Ice bolts slow the target to a crawl for 4.5 s.",23:"Bubbles up to three nearby allies with a 60-point shield.",24:"Teleports behind the frailest enemy, backstabs, then vanishes for a moment.",25:"Yo-yo yanks enemies towards your lines.",26:"Below half health, flies into a sugar rage: faster and harder hitting.",27:"Lobs stink bombs that leave a poison cloud for 6 s.",28:"Stomps the ground, knocking back and stunning everyone nearby.",29:"Blows the whistle to stun two or more nearby enemies."},fv={ice:"slippery ice",lava:"lava pools",mud:"slowing mud",pit:"bottomless drops"};function xo(n){if(n>=22)return Uh[n-22];let e=Mr(n),t=[...new Set((e.zones||[]).map(i=>fv[i.k]))];return e.wind&&t.push("gusting wind"),e.storm&&t.push("lightning strikes"),e.moon&&t.push("low gravity"),t.length?"Hazards: "+t.join(", ")+".":""}var dh=()=>z?.solo||hh,dv=["Single","Line of 5","Wedge","Square 3\xD73","Column of 4","Copied squad"],qf=["One independent battle at a time. Mix factions freely.","First to three wins. Bank spare credits and invest in upgrades between rounds.","Defend your keep and destroy theirs. Both keeps start in the back row.","Win districts across a 24-territory campaign. Own 13 or lead after 24 rounds.",...Fh],pv=["Keep the credits","+6.5% team power next round","+6% team health next round","Earn 300 credits next round"],$t=(n,e)=>Fo(pt.pdToken,n,e);function rt(n){if(ln.open){me("error").textContent=n;return}clearTimeout(Hf),me("toast").textContent=n,Hf=setTimeout(()=>me("toast").textContent="",3300)}window.onunhandledrejection=n=>{rt(n.reason?.message||"Connection lost. Try again."),Wt=!1};function mt(n,e){me("toast").textContent="",ln.innerHTML=se("\u2715","closeBox()","close")+"<small>Professional Destructions</small><h2>"+n+"</h2>"+e+"<p id=error class=err></p>",ln.open||ln.showModal()}function Pt(){ln.close()}function ea(n){Fi++,clearTimeout(lh),Pt(),dt=n,document.body.className=n,Mt=!0,Mn=Oi=null,mr.innerHTML="",hn=!1}var Yf=()=>"<div class=brand><span class=crest>PD</span> Staffroom league</div>",mv=()=>Zn?.id||"local",Hi=n=>"war5."+mv()+"."+n,ph=()=>Hi("draft."+z.code+"."+z.turn),Zf={name:"Deputy Duck",r:4,hp:205,dmg:22,speed:2,size:1.3,look:0},cr=()=>({...wn("school",{}),list:[],power:0,at:8,perk:0,custom:JSON.parse(pt[Hi("custom")]||"null")||Zf});function ta(){!gi&&location.hash.startsWith("#watch-")&&window.history.replaceState(null,"",location.pathname+location.search),ea("home"),z=null,ze=null,_o=null,us(0,"home"),ar(xi||Yn,Yn),mr.innerHTML="<header>"+Yf()+"<div class=row>"+se("Standings","ladder()","plain")+se("How to play","guide()","plain")+se(Zn?We(Zn.name):"Sign in","account()")+"</div></header><div class=splash><main><span class=kicker>1V1 &nbsp; / &nbsp; AUTO BATTLER</span><h1><span>Professional</span><em>Destructions</em></h1><p>Plan in secret. Lock in. Watch the chaos later.</p><div class=launch>"+se("Host a battle <span>\u2192</span>","configure(false)","primary")+se("Join a room","joinBox()")+se("Solo sandbox","configure(true)")+se("My battles &nbsp; \xB7 &nbsp; Resume or replay","rooms()","quiet")+"</div></main></div><footer><div class=row>"+se("School","school()")+se("Report","archive()")+se("Unit creator","creator()")+se("Settings","preferences()")+'<a class=link href="./paintball.html">Play paintball \u2197</a></div><span class=muted>Silent play &nbsp; \xB7 &nbsp; No planning timer</span></footer>'}function gv(){mt("Your first battle","<p>Try Chaos Mode for surprise events, or pick one modifier. Watch in Cinema for slow-motion close-ups. Use \u2039 and \u203A to step through the action, Studio to inspect or bookmark, and Highlights for the best moments.</p><div class=mode><b>1 &nbsp; Enter a room</b><p>Sign in with your paintball key or create a profile. Host a room and share its code privately. Either teacher can deploy first.</p><b>2 &nbsp; Build an army</b><p>Your half is highlighted by your team colour. Pick a faction, then click or drag to place a squad. Right-click removes pieces. Try Auto-fill for a starter army.</p><b>3 &nbsp; Lock in</b><p>Each submission is final. Wait for confirmation before closing. The second submission triggers the battle. Open My battles anytime to watch it.</p></div><p>Hold position lasts 20 seconds. Guard stays near its starting point for 14 seconds. Command powers trigger at your chosen time. If time expires, surviving combat health breaks ties. Buildings other than keeps and recruitment halls need active fighters to stay in play.</p>"+se("Try the sandbox","configure(true)","primary"))}function Jf(){mt("Settings","<p>Sound is always off. Laptop mode lowers the 3D resolution while keeping the menus sharp.</p>"+se("Laptop mode \xB7 "+(xi?"On":"Off"),"qualityToggle()",xi?"active":"")+" <div class=form><label>Frame limit"+yt("fps",[24,40,60],[24,40,60].indexOf(bh),"graphics()")+"</label><label>Potato mode"+yt("potato",["Off","On"],+Yn,"graphics()")+"</label><label>Auto optimise"+yt("auto",["Off","On"],+Sh,"graphics()")+"</label></div>"+se("Fullscreen","document.documentElement.requestFullscreen()"))}function xv(){xi=!xi,pt.lowSim=xi,ar(xi||Yn,Yn),Mt=!0,Jf()}function dr(n){return Zn?!1:(_o=n,mh(),!0)}function mh(){if(Zn)return mt("Player profile","<p>Signed in as <strong>"+We(Zn.name)+"</strong>. This private key restores your account on another laptop. Save it somewhere safe.</p><details><summary>Show recovery key</summary><code>"+We(pt.pdToken)+"</code>"+se("Copy key","copyKey()")+"</details><p></p>"+se("Sign out","logout()")+" "+se(_o?"Continue \u2192":"Back to lobby","continueLogin()","primary"));mt("Sign in or register",'<p>Already played paintball here? Use the same recovery key. Your original account still works.</p><form onsubmit="event.preventDefault();login(false)" class=row><input id=token autocomplete=off type=password placeholder="Recovery key" required>'+se("Sign in","void 0","primary")+'</form><div class=mode><b>New player</b><p>Create a permanent profile and save your key.</p><form class=row onsubmit="event.preventDefault();login(true)"><input id=name maxlength=16 required placeholder="Nickname">'+se("Create account","void 0")+"</form></div>")}async function _v(n){if(Wt)return;let e=me("name").value.trim(),t=n?crypto.randomUUID():me("token").value.trim();if(n&&!e)return rt("Enter a name.");Wt=!0;try{Zn=await Fo(t,n?"new":"getUser",{name:e}),pt.pdToken=t}finally{Wt=!1}n?mh():$f()}function $f(){let n=_o;ta(),n?.()}function vv(){delete pt.pdToken,delete pt.pdRoom,Zn=null,ta()}async function yv(){await navigator.clipboard.writeText(pt.pdToken),me("error").textContent="Key copied."}async function Kf(){if(dr(Kf))return;mt("48-hour standings","Loading\u2026");let n=await $t("board");if(!ln.open)return;let e=n.find(t=>t.mine);mt("48-hour standings","<p>Battle simulator wins over the last two days. Paintball has a separate table.</p>"+(e?"<div class=mode>Career &nbsp; "+e.totalwins+" W \xB7 "+e.losses+" L \xB7 "+e.career+" games</div>":"")+(n.filter(t=>t.games).map((t,i)=>'<div class="room mode"><b>'+(i+1)+" &nbsp; "+We(t.name)+(t.mine?" (you)":"")+"</b><em>"+t.wins+" wins / "+t.games+" games</em></div>").join("")||"No duels yet."))}async function jf(){if(dr(jf))return;mt("My battles","Checking your rooms\u2026");let n=await $t("list");ln.open&&mt("My battles",n.map(e=>se("<span>"+jn[e.mode]+" \xB7 "+We(e.rival||"Awaiting rival")+"<small>"+We(e.code)+" &nbsp; / &nbsp; Round "+e.turn+"</small></span><em>"+e.status+" \u2192</em>","openRoom('"+e.code+"')","room")).join("")||"<p>No rooms yet. Host a private battle or enter a friend\u2019s code.</p>")}function Qf(){dr(Qf)||mt("Join a room",'<p>Enter your co-teacher\u2019s eight-character room code.</p><div class=row><input id=code maxlength=8 placeholder="Room code">'+se("Join \u2192","openRoom(document.getElementById('code').value.trim().toUpperCase(),true)","primary")+"</div>")}async function yo(n,e=!1,t){if(!/^[A-F0-9]{8}$/.test(n))return rt("Check the eight-character code.");let i=await $t(e?"join":"get",{code:n,turn:t});Sn(i)}function gh(n){if(!n&&dr(()=>gh(!1)))return;let e=or;!n&&!hh&&e.map>=gs&&(e.map=0),mt(n?"Solo sandbox":"Host a battle","<div class=form><label>Mode"+yt("mode",jn,e.mode,"changeMode("+n+")")+"</label><label>Map"+yt("map",n||hh?An:An.slice(0,gs),e.map,"changeMode("+n+")")+"</label><label>Base budget"+yt("budget",[1e3,1800,3e3,5e3],[1e3,1800,3e3,5e3].indexOf(e.budget))+"</label><label>Command"+yt("manual",["Hands off","Scheduled powers"],+e.manual)+"</label><label>Modifier"+yt("rule",br,e.rule||0,"changeMode("+n+")")+"</label><label>Battle events"+yt("chaos",["Off","Chaos Mode"],+!!e.chaos,"changeMode("+n+")")+"</label></div><div class=mode><b>"+(e.rule===11?"Blue\u2019s first mobile unit becomes a giant. Red brings a full army.<br>":"")+(e.chaos?"A surprise event every 6.8 seconds.<br>":"")+jn[e.mode]+"</b><p>"+qf[e.mode]+"</p>"+(xo(e.map)?"<p><b>"+An[e.map]+"</b> \xB7 "+xo(e.map)+"</p>":"")+"</div><p>"+(n?"Experiment against a computer opponent. Results stay on this device for this session.":"There\u2019s no deployment deadline. You\u2019ll get a code to share.")+"</p>"+se(n?"Plan army \u2192":"Create room \u2192","createRoom("+n+")","primary full"))}function ed(){or={mode:+me("mode").value,map:+me("map").value,budget:[1e3,1800,3e3,5e3][+me("budget").value],rule:+me("rule").value,chaos:!!+me("chaos").value,manual:!!+me("manual").value}}function Mv(n){ed(),gh(n)}async function bv(n){if(!Wt){if(ed(),n){let{mode:e,map:t,budget:i,manual:s}=or;Sn({solo:!0,run:crypto.randomUUID(),state:Do(e,t,i,s,or.rule,or.chaos),turn:1,latest:1,code:"SOLO",names:[Zn?.name||"You","Coach Byte"],side:0,locked:[!1,!1],armies:[null,null]});return}Wt=!0;try{Sn(await $t("host",{settings:or}))}finally{Wt=!1}}}function Sn(n){if(ar(xi||Yn,Yn),z=n,Nt=[],fs=null,Vi=null,hr=!1,xd=0,n.state.phase)return ry();if(n.result)return ud();if(n.locked[n.side])return Tv();n.solo?(n.teams||=[cr(),cr()],Jt=n.teams,ut=0,we=Jt[0]):(Jt=null,ut=n.side,we=JSON.parse(pt[ph()]||"null")||cr()),zi=[],ur=[],cn=0,bn=0,On=!1,vo=0,on=0,Qr=null,jr=!1,Bi=1,lr=0,ea("deploy"),us(n.state.map,"deploy",n.side,n.state.mode),n.state.mode===16&&(cn=n.state.picks[ut][0],bn=Ke[cn].f),td(),n.state.mode===16&&rt("Your picks \xB7 "+n.state.picks[ut].map(e=>Ke[e].name).join(", ")+" \xB7 Open Find for your pool"),n.state.mode===4&&n.state.garrisons[n.state.target]&&rt("Defending garrison \xB7 "+n.state.garrisons[n.state.target].map(e=>Ke[e].name).join(", ")),n.solo||Mo()}function Mo(){let n=Fi;clearTimeout(lh),lh=setTimeout(async()=>{if(n===Fi){try{let e=await $t("get",{code:z.code,turn:z.turn});if(n!==Fi)return;if(dt==="prep"&&e.state.revision!==z.state.revision||e.result||e.locked[e.side]&&dt==="deploy"){Sn(e);return}z=e,me("rival")&&(me("rival").textContent=bo())}catch{n===Fi&&rt("Reconnecting to your room\u2026")}n===Fi&&Mo()}},dt==="prep"?4e3:dt==="wait"?6e3:13e3)}function bo(){return(z.state.rule?br[z.state.rule]+" \xB7 ":"")+(z.state.chaos?"Chaos \xB7 ":"")+Sv()}function Sv(){if(z.solo)return Jt?.[1].list.length?"Red \xB7 "+Jt[1].list.length+" placed by you":"Red \xB7 Coach Byte auto-fills";let n=1-z.side;return z.names[n]?z.names[n]+(z.locked[n]?" \xB7 Locked":" \xB7 Planning"):"Waiting for rival"}function So(){return z.viewer?"<b>Screening</b>":z.solo?"<b>Sandbox</b>":se("Room <em>"+z.code+"</em> \u29C9","copyRoom()")}async function wv(){await navigator.clipboard.writeText(z.code),rt("Room code copied")}function Tv(){ea("wait"),us(z.state.map,"deploy",z.side,z.state.mode),we=z.armies[z.side],mr.innerHTML="<header>"+Yf()+se("Lobby","home()")+"</header><div class=waitbox><small>Orders received</small><h2>Army locked in</h2>"+So()+"<p id=rival>"+We(bo())+"</p><p>You can close this tab. Come back to <strong>My battles</strong> for the replay when both sides are ready.</p>"+se("Back to lobby","home()","primary")+"</div>",Mo()}function td(){let n=z.state,e=z.side;mr.innerHTML="<header><div class=row>"+se("\u2190 Lobby","home()")+So()+(z.solo?"<div class=teams role=group aria-label='Team to place'>"+se("Blue \xB7 left","switchTeam(0)",ut?"":"on blue")+se("Red \xB7 right","switchTeam(1)",ut?"on red":"")+"</div>":'<b class="'+(e?"red":"blue")+'">'+(e?"RED \xB7 RIGHT":"BLUE \xB7 LEFT")+"</b>")+"</div><div class=row><span id=rival class=muted>"+We(bo())+"</span>"+se("Find","catalogue()")+se("Round "+z.turn+" \xB7 "+jn[n.mode],"worldMap()")+'</div></header><div class="strip between"><div class=row>'+yt("faction",dh()?yr:yr.slice(0,17),bn,"chooseFaction()")+yt("formation",dv,on,"formationChange()")+yt("order",sa,vo,"orderChange()")+"</div><div class=row>"+se("\u21B6 Undo","undoArmy()")+se("Redo","redoArmy()")+se("Erase","eraseMode()")+(z.solo?se(ut?"Copy blue \u2192 red":"Copy red \u2192 blue","mirrorTeam()")+se("Clear "+(ut?"red":"blue"),"clearArmy()"):"")+se("Command","commandPanel()")+"</div></div><div class=float><span class=status>"+An[n.map]+" \xB7 "+(ut?"Deploy on red \u2192":"\u2190 Deploy on blue")+"</span>"+(xo(n.map)?"<span class=status>"+xo(n.map):"<span hidden>")+"</span><span class=status>Drag to place \xB7 Right-click to remove</span></div><div class=dock><nav id=nav></nav><div id=cards class=cards></div><div class=action><div><span class=total id=budget></span><small id=count></small></div><p id=detail></p><div class=row>"+se("Auto-fill","autoFill()")+se("Orders","ordersBox()")+se(z.solo?"Start battle \u2192":"Lock in \u2192","confirmBattle()","primary")+"</div></div></div>",vi()}function Ev(){let n=[["Staff",0],["Students",1],["Australia",2],["Medieval",3],["Fantasy",6],["Undead",7],["Animals",11],["Buildings",15],["Custom",16]];dh()&&n.splice(0,0,["Legends",22],["Staffroom",21],["Mythic",19],["Playground",20],["Warband",17],["Science Fair",18]),me("nav").innerHTML=n.map(([e,t])=>se(e,"switchFac("+t+")",bn===t?"tab on":"tab")).join("")+se("Unit creator +","creator()")}function vi(){me("cards").classList.toggle("many",bn===22||bn===21),me("faction").value=bn,Ev();let n=bn===16?[-1]:Ke.map((e,t)=>e.f===bn?t:-2).filter(e=>e!==-2);me("cards").innerHTML=n.map(e=>{let t=Ft(we,e);return se("<i class=glyph>"+uv[t.r]+"</i><span>"+We(t.name)+"<small>"+t.trait+"</small><b>\u25C6 "+t.cost+"</b></span>","chooseUnit("+e+")",cn===e&&!On?"active":"",!xs(z.state,ut,e))}).join("");for(let e of me("cards").children)e.title=e.innerText+" \xB7 "+nd(Ft(we,n[[...me("cards").children].indexOf(e)]));_i()}function nd(n){return n.hp+" HP \xB7 "+n.dmg+" power \xB7 "+n.range+" reach \xB7 "+n.speed+" speed"}function xh(n){bn=n,cn=n===16?-1:Ke.findIndex(e=>e.f===n),On=!1,vi()}function Av(){xh(+me("faction").value)}function id(n){cn=n,On=!1,vi()}function Cv(){on=+me("formation").value,on===5&&!Qr&&(on=0,me("formation").value=0,rt("Copy a squad in Army tools first."))}function Rv(){vo=+me("order").value}function Iv(){On=!On,vi()}function _i(){let n=z.state,e=Si(n,ut)-Wi(we);me("budget").textContent=n.rule===9?"\u25C6 Unlimited":"\u25C6 "+e+" left",we.squads=we.list.map(i=>we.tags?.[i.slice(1,3)]||0),me("count").textContent=we.list.length+(n.rule===11&&!ut?" / 1 giant":n.rule===9?" / 96 pieces":" / 96 pieces \xB7 "+Si(n,ut)+" budget");let t=Ft(we,cn);me("detail").textContent=On?"Erase mode \xB7 select a unit to return":({"Substitute Teacher":"Occasionally runs the wrong way","Kindergarten Teacher":"Summons tiny helpers","IT Technician":"Reboots fallen Future units","Deputy Principal":"Sends one rival to detention","Canteen Lady":"Leaves slippery lunch spills",Librarian:"Delays nearby abilities","Union Rep":"Stops nearby teams for a meeting","PE Coach":"Sprints and celebrates KOs",Principal:"Rallies nearby staff","Class Clown":"Distracts nearby rivals"}[t.name]||nd(t))+(Gf[t.r]?" \xB7 "+Gf[t.r]:""),me("rival")&&(me("rival").textContent=bo()),z.solo||(pt[ph()]=JSON.stringify(we)),Mt=!0}function Jn(){zi.push(structuredClone(we)),zi.length>60&&zi.shift(),ur=[]}function wo(n){we=n,Jt&&(Jt[ut]=n)}function sd(){zi.length&&(ur.push(we),wo(zi.pop()),vi())}function rd(){ur.length&&(zi.push(we),wo(ur.pop()),vi())}function ad(n){!Jt||ut===n||(ut=n,we=Jt[n],z.state.mode===16&&(cn=z.state.picks[n][0],bn=Ke[cn].f),zi=[],ur=[],On=!1,td())}function Pv(){if(z.state.rule===11&&!ut)return rt("Choose a single mobile giant for Blue.");let n=Jt[1-ut];if(!n.list.length)return rt("Place the other team first.");Jn(),we.custom=n.custom,we.list=[];for(let e of n.list)Wi({...we,list:[...we.list,e]})<=Si(z.state,ut)&&we.list.push([...e]);_i(),rt("Copied "+we.list.length+" units")}function uh(n,e,t,i,s,r){return z.state.rule===11&&!r&&(n.list.length||!Ft(n,e).speed)||!xs(z.state,r,e)||z.state.mode===14&&n.list.length&&n.list[0][0]!==e||n.list.length>=(z.state.edition===13?96:80)||t<4||t>vt(z.state.map)||Math.abs(i)>7||(z.state.mode===2||z.state.mode===6||z.state.mode===12&&!r)&&t===vt(z.state.map)&&!i||n.list.some(a=>a[1]===t&&a[2]===i)||Wi(n)+Ft(n,e).cost>Si(z.state,r)?!1:(n.list.push([e,t,i,s]),!0)}function Wf(n,e,t){let i=ut;if(n*=i?1:-1,n<4||n>vt(z.state.map)||Math.abs(e)>7)return;if(t||On){we.list=we.list.filter(r=>r[1]!==n||r[2]!==e),_i();return}let s=on===5?Qr:[[0,0]];on===1&&(s=[-2,-1,0,1,2].map(r=>[0,r])),on===2&&(s=[[0,0],[1,1],[1,-1],[2,2],[2,-2]]),on===3&&(s=Array.from({length:9},(r,a)=>[a%3-1,Math.floor(a/3)-1])),on===4&&(s=[[0,0],[1,0],[2,0],[3,0]]);for(let[r,a,o=cn,c=vo]of s){for(let l=0;l<lr;l++)[r,a]=[-a,r];uh(we,o,n+r*Bi,e+a*Bi,c,i),jr&&uh(we,o,n+r*Bi,-e-a*Bi,c,i)}_i()}function od(n,e){let t=Array.from({length:60},(s,r)=>r);if(dh())for(let s=kh;s<Ke.length;s++)t.push(s);t=t.filter(s=>xs(z.state,e,s)),z.state.mode===14&&(t=[n.list[0]?.[0]??(e===ut?cn:4)]);let i=(z.turn*11+e*19+z.state.map)%t.length;for(let s=0;s<160;s++){let r=t[(s*7+i)%t.length];uh(n,r,5+s%5+Math.floor(s/75)*5,(s*7+Math.floor(s/15))%15-7,s%3?0:4,e)}}function Lv(){Jn(),od(we,ut),_i()}function To(){mt("Army tools","<div class=row>"+se("Rotate "+lr*90+"\xB0","turnGroup()")+se("Mirror "+(jr?"on":"off"),"mirrorGroup()")+se("Spacing "+Bi,"gapGroup()")+"</div><p>Copy the current formation and click a new origin to stamp it. Only legal, affordable cells are filled.</p><div class=row>"+se("Copy squad","copySquad()")+se("Clear army","clearArmy()")+se("Reset camera","resetView()")+"</div><div class=mode><small>Saved on this device</small><p class=row>"+yt("slot",["Slot 1","Slot 2","Slot 3"],0)+se("Save army","saveArmy()")+se("Load army","loadArmy()")+"</p></div><p>Press R to rotate. Scroll to zoom. Double-click a unit to inspect it. Ctrl+Z undoes the last stroke.</p>")}function Dv(){lr=(lr+1)%4,ln.open?To():rt("Rotation "+lr*90+"\xB0")}function Uv(){Bi=3-Bi,To()}function Nv(){jr=!jr,To()}function Fv(){if(!we.list.length)return rt("Place units first.");let[,n,e]=we.list[0];Qr=we.list.map(([t,i,s,r])=>[i-n,s-e,t,r]),on=5,me("formation").value=5,Pt()}function Ov(){Jn(),we.list=[],_i(),Pt()}function Bv(){ah(),Mt=!0,Pt()}function kv(){pt[Hi("slot"+me("slot").value)]=JSON.stringify(we),Pt(),rt("Army saved")}function zv(){let n=pt[Hi("slot"+me("slot").value)];if(!n)return rt("Empty slot");Jn(),wo(JSON.parse(n)),z.state.manual||(we.power=0),[1,3,4].includes(z.state.mode)||(we.perk=0),vi(),Pt()}function Vv(){let n=z.state;mt("Commander orders",(n.manual?"<div class=form><label>Power"+yt("power",Po,we.power)+'</label><label>Trigger after (seconds)<input id=delay type=number min=1 max=40 value="'+we.at+'"></label></div>':"<p>Hands-off match. Powers are disabled.</p>")+"<p>Schedule a single intervention before deployment. Both players can leave while the battle resolves.</p>"+([1,3,4].includes(n.mode)?"<label>Investment \xB7 200 credits"+yt("perk",Lo,we.perk)+"</label><p>"+pv.slice(1).join(" \xB7 ")+"</p>":"")+se("Save orders","saveOrders()","primary"))}function Hv(){Jn(),we.power=+(me("power")?.value||0),we.at=Math.max(1,Math.min(40,Math.round(+me("delay")?.value||8))),we.perk=+(me("perk")?.value||0),_i(),Pt()}function _h(){let n=dt==="deploy"?we.custom:JSON.parse(pt[Hi("custom")]||"null")||Zf;mt("Unit creator",'<div class=form><label>Name<input id=unitName maxlength=20 value="'+We(n.name)+'"></label><label>Specialty'+yt("role",ms.slice(0,8).map(t=>t[7]),n.r)+"</label><label>Appearance"+yt("look",zh,n.look)+"</label>"+[["hp",40,360,5],["dmg",8,48,1],["speed",1,4,.1],["size",.7,1.6,.1]].map(([t,i,s,r])=>"<label>"+{hp:"Health",dmg:"Power",speed:"Speed",size:"Size"}[t]+' <em id="'+t+'val"></em><input type=range id="'+t+'" value="'+n[t]+'" min='+i+" max="+s+" step="+r+"></label>").join("")+Object.entries(bd).map(([t,i])=>"<label>"+t+yt(t,i,n[t]||0)+"</label>").join("")+"</div><div class=between><strong id=quote class=total></strong>"+se("Save recruit","saveRecruit()","primary")+'</div><div class="row wrap">'+se("Training","trial()")+se("Copy design","shareUnit()")+yt("closet",["Saved designs",...wn("closet").map(t=>t.name)],0,"dress()")+'</div><div class=row><input id=blueprint placeholder="Paste design">'+se("Import","importUnit()")+"</div><p>One custom design per army. Editing updates all copies.</p>");function e(){let t=Eo();me("quote").textContent="\u25C6 "+_s(t).cost+" each";for(let i of["hp","dmg","speed","size"])me(i+"val").textContent=t[i]}ln.querySelector(".form").oninput=e,e()}function Eo(){return{...Object.fromEntries(Object.keys(bd).map(n=>[n,+me(n).value])),name:me("unitName").value.trim()||"Recruit",look:+me("look").value,r:+me("role").value,hp:+me("hp").value,dmg:+me("dmg").value,speed:+me("speed").value,size:+me("size").value}}function Gv(){let n=Eo();Ro(n),Pt(),rt("Recruit saved in Custom")}function ld(){if(!z.solo)try{Uo(we,z.state,z.side)}catch(n){return rt(n.message)}if(z.solo){let n=Jt[1];n.list.length||(n=cr(),od(n,1),z.state.manual&&(n.power=1));let e=0;try{z.armies=[Jt[0],n].map((t,i)=>(e=i,Uo(t,z.state,i)))}catch(t){return ad(e),rt((e?"Red: ":"Blue: ")+t.message)}return ud()}mt("Lock in "+we.list.length+" units?","<p>Your placement is final for this round. You can leave after confirmation and watch later from My battles.</p>"+se("Lock in army","submitArmy()","primary"))}async function Wv(){if(Wt)return;Wt=!0;let n=Fi,e=ph();try{let t=await $t("submit",{code:z.code,turn:z.turn,army:we});delete pt[e],n===Fi&&Sn(t)}finally{Wt=!1}}async function Xv(){if(z.solo)return Sn({...z,state:z.next,teams:[11,16].includes(z.state.mode)?null:z.teams,turn:z.turn+1,latest:z.turn+1,result:null,next:null,armies:[null,null]});if(z.turn<z.latest)return yo(z.code);if(!Wt){Wt=!0;try{Sn(await $t("next",{code:z.code,turn:z.turn}))}catch(n){let e=await $t("get",{code:z.code});if(e.turn===z.turn)throw n;Sn(e)}finally{Wt=!1}}}function vh(n){let e=[3,4].includes(n.mode)?[0,1].map(t=>n.lands.filter(i=>i===t).length):n.score;return"<p>"+([3,4].includes(n.mode)?"Districts":"Wins")+" &nbsp; "+e.join(" \u2013 ")+(n.champion!==void 0?n.champion<0?" \xB7 Championship drawn":" \xB7 Champion "+We(z.names[n.champion]):n.done?" \xB7 "+(e[0]===e[1]?"Series drawn":We(z.names[+(e[1]>e[0])])+" wins the series"):"")+"</p>"}function qv(){let n=z.next||z.state;mt(jn[n.mode],vh(n)+"<p>"+qf[n.mode]+"</p>"+(n.mode===4&&n.target>=0?"District "+(n.target+1)+" \xB7 "+(n.garrisons[n.target]||[]).map(e=>Ke[e].name).join(", "):"")+(n.mode===4?_d(n,!1):n.mode===3?"<div class=world>"+n.lands.map((e,t)=>'<div class="side'+e+(t===n.target&&!n.done?" target":"")+'">'+(t+1)+"</div>").join("")+"</div>"+(n.done?"":"Contested district "+(n.target+1)+" \xB7 "+An[n.map]):"")+z.names.map((e,t)=>'<p class="'+(t?"red":"blue")+'">'+We(e||"Open seat")+([1,3,4].includes(n.mode)?" \xB7 Bank "+n.bank[t]+" \xB7 Power level "+n.tech[t]+" \xB7 Health level "+n.fort[t]:"")+"</p>").join("")+(!z.solo&&!z.viewer?'<div class="row wrap">'+Array.from({length:z.latest},(e,t)=>se("R"+(t+1),"openRoom('"+z.code+"',false,"+(t+1)+")","",z.turn===t+1)).join("")+"</div>":"")+(z.result?se("Results","results()"):""))}var cd=["Free","Cinema","Follow","POV"],hd=[.25,.5,1,2,5,10];function ud(){ea("play"),ze=Hh(z.state,z.armies),z.result=ze.result,z.next=Vh(z.state,z.armies,ze.result.winner,ze.result),wy(),us(z.state.map,"play",z.side,z.state.mode),it=0,hn=!0,ch=performance.now(),fr=1,Gh(ze,z.names);let n=Hi("marks."+z.code+"."+z.turn);tt={camera:"Cinema",follow:0,bars:!1,light:0,key:n,marks:z.solo?[]:JSON.parse(pt[n]||"[]")},mr.innerHTML="<header><div class=row>"+se("\u2190 Lobby","home()")+So()+"</div>"+se(jn[z.state.mode]+" \xB7 Round "+z.turn,"worldMap()")+"<div class=row>"+(!z.solo&&!z.viewer?se("Room chat","social()"):"")+se("Studio","desk()")+se("Highlights","cuts()")+'<button id=light onclick="light()">Day</button>'+se("Results \u2192","results()","primary")+"</div></header><div id=legends></div><div id=callout></div><div class=score><span class=blue>"+We(z.names[0])+"</span><b id=alive></b><span class=red>"+We(z.names[1])+"</span></div><div class=feed id=feed></div><div class=toolbar><div class=row>"+se("\u21BA","restart()")+se("\u2039","step(-1)")+se("\u203A","step(1)")+'<button id=toggle onclick="toggle()">Pause</button><b id=time></b><input aria-label="Replay time" type=range min=0 step=0.1 max='+ze.result.tick+' id=seek oninput="seekTo(+this.value)">'+yt("speed",hd.map(e=>e+"\xD7"),2,"setSpeed()")+yt("camera",cd,1,"setCamera()")+yt("follow",ze.all.map((e,t)=>(e.i?"Red":"Blue")+" "+(t+1)+" \xB7 "+e.name),0,"followUnit()")+se("Health","bars()")+se("Reset","freeView()")+"</div></div>",z.viewer&&(Co(),it=Math.min(z.elapsed*10,ze.result.tick),hn=it<ze.result.tick),gi&&gi[1]===z.code&&+gi[2]===z.turn&&(gr(+gi[3]),gi=null)}function Yv(){fr=hd[+me("speed").value]}function Ao(){tt.camera=cd[+me("camera").value],ah(),Mt=!0}function Co(){me("camera").value=0,Ao()}function Zv(){tt.follow=+me("follow").value,tt.camera!=="POV"&&(me("camera").value=2),Ao()}function Jv(){tt.bars=!tt.bars,Mt=!0}function gr(n){tt.queue=null,hn=!1,it=Math.max(0,Math.min(n,ze.result.tick)),Mt=!0}function fd(){it>=ze.result.tick&&(it=0),hn=!hn,Mt=!0}function dd(){tt.queue=null,Pt(),it=0,hn=!0,Mt=!0}function yh(){gr(ze.result.tick);let n=ze.result;mt(n.winner<0?"Draw":We(z.names[n.winner])+" wins!","<p>"+We(n.reason)+" \xB7 "+n.tick/10+" seconds \xB7 "+n.alive.join(" \u2013 ")+" remaining</p><div class=mode><small>Most valuable unit</small><h2>"+We(n.mvp)+"</h2>"+We(z.names[n.star])+" \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs</div>"+vh(z.next)+'<div class="row wrap">'+se("Newspaper","headline()")+se("Awards","awards()")+se("Best moment","cuts(true)")+se("Highlights","cuts()")+se("Replay","restart()")+se("Series","worldMap()")+se("Lobby","home()")+(z.viewer||z.next.done?"":se(z.turn<z.latest?"Latest round":"Next round \u2192","nextRound()","primary"))+"</div>")}function $v(){sy();let n=[0,0];ze.frames[it>=ze.result.tick?ze.frames.length-1:Math.min(ze.frames.length-1,Math.floor(it/2))].forEach((i,s)=>{i[2]>0&&n[ze.all[s].i]++}),me("alive").textContent=z.state.mode===5?"Hill "+(ze.timeline[Math.max(0,Math.floor(it)-1)]||[0,0]).map(i=>(i/10).toFixed(1)).join(" / "):n.join(" : ");let e=ze.frames[Math.min(ze.frames.length-1,Math.floor(it/2))];me("legends")&&(me("legends").innerHTML=ze.all.filter(i=>(i.boss||i.leader)&&e[i.id]?.[2]).slice(0,4).map(i=>'<div class="'+(i.i?"red":"blue")+'">'+We(i.name)+'<progress max="'+i.max+'" value="'+e[i.id][2]+'"></progress></div>').join("")),me("seek").value=it,me("time").textContent=(it/10).toFixed(1)+"s",me("toggle").textContent=hn?"Pause":"Play";let t=ze.events.filter(i=>i[0]<=it&&i[0]>it-36).slice(-4).map(([,i,s])=>"<div>"+We(ze.all[i]?.name||(i===-2?"Hazard":"Fall"))+" \u203A "+We(ze.all[s].name)+"</div>").join("");tt.feed!==t&&(me("feed").innerHTML=t,tt.feed=t)}function pd(n){requestAnimationFrame(pd);let e=Math.max(0,Math.min(n-ch,250));if(ch=n,!(document.hidden||ln.open&&!Mt)){if(dt==="play"&&hn&&!ln.open){if(it+=e*fr/100*(tt.camera==="Cinema"&&fr===1&&tt.shot&&Math.abs(it-tt.shot.tick)<4?.38:1),tt.queue&&it>=tt.stop){md();return}it>=ze.result.tick&&yh(),Mt=!0}dt==="play"&&hn&&n-oh<1e3/bh||(dt==="play"&&hn&&Sh&&e>57&&++xd===12&&ar(!0,!0),!(!Mt&&(dt!=="home"||n-oh<45))&&(oh=n,Mt=!1,dt==="play"&&$v(),kf(n,we,ze,it,dt==="deploy"?{hover:Oi,box:fs,reach:On?0:Ft(we,cn).range,ghost:On?null:Ft(we,cn),side:ut,taken:Oi&&we.list.some(t=>t[1]===Oi[0]*(ut?1:-1)&&t[2]===Oi[1]),teams:Jt?Jt.map((t,i)=>({army:t,team:i})):[{army:we,team:z.side}]}:dt==="play"?tt:{})))}}window.onresize=()=>Mt=!0;ki.oncontextmenu=n=>n.preventDefault();ki.onpointerdown=n=>{if(["deploy","play"].includes(dt)&&(ki.setPointerCapture(n.pointerId),Mn={x:n.clientX,y:n.clientY,right:n.button===2},dt==="deploy")){if(hr||n.shiftKey){Vi=rh(n),fs=[Vi,Vi];return}Jn(),Kr=null,ki.onpointermove(n)}};ki.onpointermove=n=>{if(dt==="deploy"){let e=rh(n);if(Vi){fs=[Vi,e],Mt=!0;return}if(Oi=e[0]*(ut?1:-1)>=4&&Math.abs(e[0])<=vt(z.state.map)&&Math.abs(e[1])<=7?e:null,Mt=!0,Mn&&Oi&&String(e)!==Kr){if(Kr&&on===0){let[t,i]=Kr.split(",").map(Number),s=e[0]-t,r=e[1]-i,a=Math.max(Math.abs(s),Math.abs(r));for(let o=1;o<a;o++)Wf(Math.round(t+o*s/a),Math.round(i+o*r/a),Mn.right)}Kr=String(e),Wf(...e,Mn.right)}}else dt==="play"&&Mn&&(tt.camera!=="Free"&&Co(),zf(n.clientX-Mn.x,n.clientY-Mn.y,n.shiftKey||Mn.right),Mn.x=n.clientX,Mn.y=n.clientY,Mt=!0)};ki.onlostpointercapture=()=>{if(Mn=null,!Vi)return;let[[n,e],[t,i]]=fs;Vi=fs=null,hr=!1,Mt=!0,Nt=we.list.filter(([,s,r])=>(s*(ut?1:-1)-n)*(s*(ut?1:-1)-t)<=0&&(r-e)*(r-i)<=0),Nt.length?vd():rt("No units selected")};ki.onpointerleave=()=>{Oi=null,Mt=!0};ki.onwheel=n=>{(dt==="deploy"||dt==="play")&&(n.preventDefault(),Vf(Math.exp(-n.deltaY*.001)),Mt=!0)};window.onkeydown=n=>{ln.open||/INPUT|SELECT/.test(n.target.tagName)||(dt==="deploy"&&n.ctrlKey&&n.key==="z"&&(n.preventDefault(),n.shiftKey?rd():sd()),dt==="play"&&((n.key===","||n.key===".")&&gd(n.key===","?-1:1),n.code==="Space"&&(n.preventDefault(),fd()),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&gr(it+(n.key==="ArrowLeft"?-30:30))))};var gi=/^#watch-([A-F0-9]{8})-(\d+)-(\d+)$/.exec(location.hash);function Xf(){let n=/^#screen-([a-f0-9-]{36})$/.exec(location.hash);if(n){let t=()=>$t("spectate",{invite:n[1]}).then(Sn);dr(t)||t();return}if(!gi)return;let e=()=>yo(gi[1],!1,+gi[2]);dr(e)||e()}function Kv(n=!1){Pt(),me("camera").value=1,Ao(),fr=1,me("speed").value=2,tt.queue=n?[ze.best]:[...ze.cuts],md()}function md(){let n=tt.queue.shift();if(!n){yh();return}it=Math.max(0,n.tick-14),tt.stop=Math.min(ze.result.tick,n.tick+13),hn=!0,Mt=!0}function jv(n){Pt(),gr(n)}function gd(n){gr((n<0?Math.ceil(it/2)-1:Math.floor(it/2)+1)*2)}function Mh(){hn=!1,Mt=!0;let n=ze.all[tt.follow],e=n.id,t=r=>se((r/10).toFixed(1)+"s","jump("+r+")"),i=ze.frames[Math.min(ze.frames.length-1,Math.floor(it/2))],s=ze.hits.filter(([,r,a])=>r===e||a===e).map(([r,a,o,c])=>[r,(a===e?"+"+c+" to ":"\u2212"+c+" from ")+(ze.all[a===e?o:a]?.name||"the arena")]);for(let[r,a,o]of ze.events)(a===e||o===e)&&s.push([r,a===e?"KO \xB7 "+ze.all[o].name:"Eliminated by "+(ze.all[a]?.name||"the arena")]);mt("Replay studio",'<div class="row wrap">'+se("\u2605 Bookmark","markTime()")+(z.solo||z.viewer?"":se("Copy timestamp link","shareTime()"))+se("Highlights","cuts()")+se("Best moment","cuts(true)")+"</div><p>"+tt.marks.map(t).join(" ")+'</p><div class="mode">'+yt("inspect",ze.all.map((r,a)=>(r.i?"Red ":"Blue ")+(a+1)+" \xB7 "+r.name),e,"inspectUnit()")+" "+se("Follow","closeBox();followUnit()")+"<p>At "+(it/10).toFixed(1)+"s \xB7 "+(i[e]?.[2]??"Off field")+" HP<br>"+We(n.title||n.name)+" \xB7 "+(["Independent","Flanker","Protector","Tactician"][n.mind]||"Independent")+" \xB7 "+(n.veteran||0)+" survival streak<br>Full battle \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs \xB7 "+(n.airMiles||0).toFixed(1)+" m airborne</p></div><div class=history>"+s.sort((r,a)=>r[0]-a[0]).map(([r,a])=>"<div>"+t(r)+" "+We(a)+"</div>").join("")+"</div>"+se("Awards","awards()"))}function Qv(){tt.follow=+me("inspect").value,me("follow").value=tt.follow,Mh()}function ey(){tt.marks=[...new Set([...tt.marks,Math.round(it)])].slice(-20),z.solo||(pt[tt.key]=JSON.stringify(tt.marks)),Mh()}async function ty(){await navigator.clipboard.writeText(location.origin+location.pathname+"#watch-"+z.code+"-"+z.turn+"-"+Math.round(it)),rt("Link copied for your opponent. Sign in to open it.")}function ny(){mt("Staff awards",ze.awards.map(([n,e])=>'<div class="prize"><b>'+n+'</b><span class="'+(e.i?"red":"blue")+'">'+We(e.name)+" #"+(e.id+1)+"</span></div>").join("")+se("Results","results()")+" "+se("Highlights","cuts()","primary"))}function iy(){tt.light=(tt.light+1)%3,me("light").textContent=["Day","Sunset","Night"][tt.light],Mt=!0}function sy(){let n=ze.cuts.find(i=>Math.abs(it-i.tick)<14);tt.shot=n;let e=n&&it>=n.tick?n:ze.show.findLast(i=>it>=i.tick&&it-i.tick<15),t=it<15?An[z.state.map]+" \xB7 "+br[ze.rule]+(z.state.chaos?" \xB7 CHAOS":""):e?.label||"";tt.line!==t&&(me("callout").textContent=t,tt.line=t)}var hr=!1,Vi=null,fs=null,Nt=[],bh=+pt.rate||40,Yn=pt.potato==="1",Sh=pt.optimise!=="0",xd=0,wn=(n,e=[])=>JSON.parse(pt[Hi(n)]||JSON.stringify(e)),pr=(n,e)=>pt[Hi(n)]=JSON.stringify(e);function _d(n,e){return"<div class=district>"+n.lands.map((t,i)=>se(i+1+"<small>"+["Lab","Gym","Cafe"][i%3]+"</small>","act("+i+")","own"+t+(n.target===i?" chosen":""),!e||n.actor===t)).join("")+"</div>"}function ry(){let n=z.state,e=z.solo||z.side===n.actor;ea("prep"),us(n.map,"home");let t=n.phase==="attack"?"Choose a district":n.phase==="draft"?"Draft a recruit":"Staff auction",i=n.phase==="attack"?_d(n,e)+"<p>Captures earn 80 per lab, 55 per gym and 35 per cafe each round. Every ten minutes adds bank credits. Captured districts keep your first four standard fighters as permanent defenders. Lab, gym and cafe payouts stack.</p>"+se("Day two championship","act(54)","primary",!e||Date.now()-n.started<864e5):n.phase==="draft"?"<div class=lots>"+n.pool.map(s=>se(We(Ke[s].name)+" \xB7 "+Ke[s].cost,"act("+s+")","",!e)).join("")+"</div>":"<h2>"+Ke[n.pool[n.lot]].name+"</h2><p>"+tricks[n.pool[n.lot]-90]+" \xB7 Lot "+(n.lot+1)+" of 4 \xB7 Current bid "+n.offer+"</p>"+se("Bid "+(n.offer+50),"act(1)","primary",!e)+" "+se("Pass","act(0)","",!e)+"<p>Bids buy exclusive recruitment rights. Deployment costs still apply. Unaffordable lots can be skipped.</p>";mr.innerHTML="<header>"+se("Lobby","home()")+So()+(z.solo?"":se("Refresh","refreshPrep()"))+"</header><main class=board><small>"+jn[n.mode]+" / Round "+z.turn+"</small><h2>"+t+'</h2><p class="'+(n.actor?"red":"blue")+'">'+(n.actor?"Red":"Blue")+" to choose \xB7 "+(e?"Your turn":"Waiting for rival")+"</p>"+i+[0,1].map(s=>'<p class="'+(s?"red":"blue")+'">'+We(z.names[s]||"Open seat")+" \xB7 "+Si(n,s)+" credits \xB7 "+n.picks[s].map(r=>Ke[r].name).join(" / ")+"</p>").join("")+"</main>",z.solo||Mo()}function ay(){yo(z.code)}async function oy(n){if(Wt||dt!=="prep")return;let e=z;Wt=!0;try{if(e.solo)e.state=Bh(e.state,e.state.actor,n),Sn(e);else{let t=await $t("decide",{code:e.code,turn:e.turn,choice:n,revision:e.state.revision});z?.code===e.code&&dt==="prep"&&Sn(t)}}finally{Wt=!1}}function ly(){mt("Recruitment",'<div class=row><input id=query placeholder="Find a unit or faction" oninput="filterUnits()">'+se("\u2605 Favourites","filterUnits(true)")+"</div><p id=summary></p><div class=lots id=lots></div>"),wh(),me("query").focus()}function wh(n=!1){let e=wn("stars"),t=me("query").value.toLowerCase(),i=we.list.map(a=>Ft(we,a[0])),s=i.filter(a=>a.range>=3).length,r=i.filter(a=>a.r===3).length;me("summary").textContent=i.length+" deployed \xB7 "+s+" ranged \xB7 "+r+" healers \xB7 "+(i.length?s?r?s>i.length*.7?"Add a front line":"Mixed formation":"No healing support":"Add range":"Try a balanced line"),me("lots").innerHTML=Ke.map((a,o)=>xs(z.state,ut,o)&&(!n||e.includes(o))&&(a.name+" "+yr[a.f]+" "+a.trait).toLowerCase().includes(t)?"<div class=row>"+se(e.includes(o)?"\u2605":"\u2606","starUnit("+o+")")+se(a.name+" \xB7 "+a.cost+"<small>"+a.trait+" \xB7 "+a.speed+" speed \xB7 "+a.range+" reach</small>","recruit("+o+")")+"</div>":"").join("")}function cy(n){let e=wn("stars");pr("stars",e.includes(n)?e.filter(t=>t!==n):[...e,n]),wh()}function hy(n){bn=Ke[n].f,Pt(),id(n)}function uy(){Pt(),hr=!hr,Nt=[],fs=null,Mt=!0,rt(hr?"Drag a box around your squad":"Placement active")}function vd(){if(Nt=Nt.filter(n=>we.list.includes(n)),Nt.length||(Nt=we.list.slice()),!Nt.length)return rt("Place a squad first");mt("Squad \xB7 "+Nt.length,"<div class=form><label>Orders"+yt("orders2",sa,Nt[0][3])+"</label><label>Marker"+yt("colour",["Team","Gold","Mint","Violet"],we.tags?.[Nt[0].slice(1,3)]||0)+'</label></div><div class="row wrap">'+se("Apply","editSquad(0)","primary")+se("Rotate","editSquad(1)")+se("Duplicate","editSquad(2)")+se("Remove","editSquad(3)")+"</div>")}function fy(n){let e=Nt.map(a=>a.slice(1,3)),t=a=>Math.min(...e.map(o=>o[a])),i=a=>Math.max(...e.map(o=>o[a]));if(n===2){Qr=Nt.map(([a,o,c,l])=>[o-t(0),c-t(1),a,l]),on=5,me("formation").value=5,Pt(),rt("Click a free space to paste");return}let s=e.map(([a,o])=>[t(0)+i(1)-o,t(1)+a-t(0)]);if(n===1&&s.some(([a,o])=>a>vt(z.state.map)||o>7||z.state.mode===2&&a===vt(z.state.map)&&!o||we.list.some(c=>!Nt.includes(c)&&c[1]===a&&c[2]===o)))return rt("No room to rotate here");Jn(),we.tags??={};let r=e.map(a=>we.tags[a]||0);e.forEach(a=>delete we.tags[a]),Nt.forEach((a,o)=>{n===1&&([a[1],a[2]]=s[o]),n||(a[3]=+me("orders2").value),n!==3&&(we.tags[a.slice(1,3)]=n?r[o]:+me("colour").value)}),n===3&&(we.list=we.list.filter(a=>!Nt.includes(a))),Nt=[],Pt(),_i()}function yd(){let n=wn("presets");mt("Formation library",'<div class=row><input id=preset placeholder="Name your formation" maxlength=40>'+se("Save","keepArmy()","primary")+"</div><p>Presets stay in this browser. Online formations can also be recalled from earlier rounds.</p>"+(!z.solo&&z.turn>1?se("Recall previous defence","recall()"):"")+"<div class=lots>"+n.map(([e,t],i)=>se(We(e)+" \xB7 "+t.list.length,"restore("+i+")")).join("")+"</div>")}function dy(){let n=me("preset").value.trim();if(!n)return rt("Choose a name");pr("presets",[[n,we],...wn("presets").filter(e=>e[0]!==n)]),yd()}function py(n){Jn(),wo(wn("presets")[n][1]),z.state.manual||(we.power=0),[1,3,4].includes(z.state.mode)||(we.perk=0),vi(),Pt()}async function my(){let n=await $t("get",{code:z.code,turn:z.turn-1}),e=n.armies[ut];if(!e)return rt("No previous army");Jn(),we.list=e.list,we.custom=e.custom||we.custom,we.tags=Object.fromEntries(e.list.map((t,i)=>[t.slice(1,3),e.squads?.[i]||0])),vi(),Pt()}function gy(){mt("Command centre","<div class=lots>"+se("Select squad","selectBox()")+se("Edit entire army","subsetAll()")+se("Formation library","library()")+se("School identity","school()")+se("Full screen","document.documentElement.requestFullscreen();closeBox()")+se("Focus view","focusMode()")+se("Careers","careers()")+se("Formation tools","toolsBox()")+"</div><p>Drag to draw troops. Shift-drag selects a rectangle. Use two fingers to zoom, or right-click to erase.</p>")}function xy(){document.body.classList.toggle("focus"),Pt(),Mt=!0}function _y(){Nt=[],vd()}function vy(){let n=dt==="deploy"?we:wn("school",{});mt("Your school",'<div class=form><label>School name<input maxlength=24 id=schoolName value="'+We(n.school||"")+'"></label><label>Crest'+yt("crest",fh,Math.max(0,fh.indexOf(n.logo)))+'</label></div><label>Match message<input id=quip maxlength=90 value="'+We(n.taunt||"")+'"></label><p>Your opponent sees this after both armies lock in.</p>'+se("Save school","setSchool()","primary"))}var fh=["\u{1F989}","\u{1F413}","\u{1F409}","\u{1F3EB}","\u{1F34E}","\u{1F428}","\u26A1","\u{1F986}"];function yy(){let n={school:me("schoolName").value.trim(),logo:fh[+me("crest").value],taunt:me("quip").value};pr("school",n),dt==="deploy"&&(Object.assign(we,n),_i()),Pt()}function My(){let n=z.next||z.state;if(!n.careers)return rt("Start a new series for careers");mt("Hall of fame",[0,1].map(e=>{let t=Object.values(n.careers[e]).sort((i,s)=>s.kos-i.kos);return'<h3 class="'+(e?"red":"blue")+'">'+We(z.names[e]||"Open seat")+"</h3>"+t.slice(0,12).map(i=>"<p>"+We(i.name)+" \xB7 "+i.kos+" KOs \xB7 "+i.played+" matches \xB7 "+(i.alive>=3?"Legend":i.alive?"Veteran":"Rookie")+(i.rival?" \xB7 Rival "+We(i.rival):"")+"</p>").join("")+"<small>Memorial wall</small><p>"+t.filter(i=>i.deaths).slice(0,10).map(i=>We(i.name)+" \xD7"+i.deaths).join(", ")+"</p>"}).join(""))}function by(){let n=ze.result,e=z.armies.map((t,i)=>We((t.logo||"")+" "+(t.school||z.names[i])));mt("The Staffroom Times","<div class=paper><small>Sport / Round "+z.turn+" \xB7 "+An[z.state.map]+"</small><h2>"+(n.winner<0?"Staff meeting ends in stalemate":e[n.winner]+" claims victory")+"</h2><p>"+We(n.mvp)+" earned employee of the match with "+n.damage+" damage. "+n.fallen+" absences have been referred to administration.</p>"+e.map((t,i)=>"<p><b>"+t+"</b> \xB7 "+Wi(z.armies[i])+" credits \xB7 "+(i===n.winner?"A+":n.winner<0?"B":"Requires improvement")+"<br>"+We(z.armies[i].taunt||"No comment.")+"</p>").join("")+"</div>"+vh(z.next)+se("Careers","careers()")+" "+se("Results","results()"))}function Sy(){let n=wn("records"),e=new Date().toLocaleDateString(),t=n.filter(s=>s.day===e),i=t.filter(s=>s.win).length;mt("School report","<small>"+We(e)+"</small><h2>"+i+" wins from "+t.length+" matches</h2><p>Daily challenge \xB7 Win with at least one "+yr[new Date().getDate()%15]+" unit. "+(t.some(s=>s.challenge)?"\u2713 Complete":"In progress")+"</p><div class=mode>Achievements \xB7 "+[n.length&&"First bell",n.some(s=>s.win)&&"First win",n.some(s=>s.sweep)&&"Clean sweep",n.length>=10&&"Perfect attendance"].filter(Boolean).join(" \xB7 ")+"</div><p>Head to head on this browser</p>"+[...new Set(n.map(s=>s.rival))].map(s=>"<p>"+We(s)+" \xB7 "+n.filter(r=>r.rival===s&&r.win).length+" W / "+n.filter(r=>r.rival===s&&!r.win&&!r.draw).length+" L</p>").join("")+n.slice(0,40).map(s=>"<div class=prize>"+We(s.day+" \xB7 "+s.rival)+"<b>"+(s.win?"W":s.draw?"D":"L")+" \xB7 "+We(s.map)+"</b></div>").join(""))}function wy(){if(z.viewer)return;let n=wn("records"),e=(z.solo?z.run:z.code)+"-"+z.turn;if(n.some(a=>a.id===e))return;let t=z.side,i=z.armies[t],s=ze.result.winner===t,r=new Date;pr("records",[{id:e,win:s,draw:ze.result.winner<0,day:r.toLocaleDateString(),challenge:s&&i.list.some(a=>Ft(i,a[0]).f===r.getDate()%15),sweep:s&&ze.result.alive[t]>=i.list.length,rival:z.names[1-t],map:An[z.state.map]},...n])}function Md(){mt("Match room","<p>"+[0,1].map(n=>We(z.names[n])+" \xB7 "+We(z.reactions?.[n]||"No reaction")).join("<br>")+'</p><div class="row wrap">'+["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"].map((n,e)=>se(n,"react("+e+")")).join("")+se("Refresh","react(-1)")+"</div><p>Start a synchronised replay. Anyone signed in with your invite can view both armies and match messages for 15 minutes.</p>"+se("Start screening and copy link","screening()","primary"))}async function Ty(n){let e=await $t(n<0?"get":"react",{code:z.code,turn:z.turn,reaction:["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"][n]});z.reactions=e.reactions,Md()}async function Ey(){let n=await $t("screen",{code:z.code,turn:z.turn});await navigator.clipboard.writeText(location.origin+location.pathname+"#screen-"+n.invite),Co(),me("speed").value=2,fr=1,dd(),rt("Invite copied \xB7 15 minutes")}var bd={tint:["Team","Sunset","Lime","Purple"],hair:["Plain","Spikes","Bun","Fringe"],eyes:["Plain","Glasses","Visor","Monocle"],gear:["Basic","Cape","Backpack","Headphones"],build:["Regular","Tall","Stocky","Big head"],gait:["Walk","Skip","Waddle","Glide"],mind:["Adaptive","Flanker","Protector","Tactician"],gift:["None","Shield","Sprint","Heal"],bonus:["None","Slow","Stun","Launch"]};async function Ay(){await navigator.clipboard.writeText(JSON.stringify(Eo())),rt("Design copied. Paste it into Import on another laptop.")}function Cy(){try{let n=_s(JSON.parse(me("blueprint").value));Ro(n),_h()}catch{rt("Paste a valid design")}}function Ro(n){pr("custom",n),pr("closet",[n,...wn("closet").filter(e=>e.name!==n.name)]),dt==="deploy"&&(Jn(),we.custom=n,xh(16))}function Ry(){let n=wn("closet")[+me("closet").value-1];n&&(Ro(n),_h())}function Iy(){let n=Eo();if(_s(n),Ro(n),dt==="deploy"){rt("Saved. Use Training in the lobby creator to keep this formation.");return}let e=cr(),t=cr();e.list=[[-1,5,0,0]],t.list=[[4,5,0,0],[1,7,2,0]],Sn({solo:!0,run:crypto.randomUUID(),state:Do(0,7,5e3),turn:1,latest:1,code:"SOLO",names:["Training","Practice"],side:0,teams:[e,t],locked:[!1,!1],armies:[null,null]}),ld()}function Py(){pt.rate=bh=+me("fps").value==0?24:+me("fps").value==1?40:60,pt.potato=+me("potato").value,Yn=pt.potato==="1",pt.optimise=+me("auto").value,Sh=pt.optimise!=="0",ar(xi||Yn,Yn),Mt=!0}Object.assign(window,{act:oy,refreshPrep:ay,catalogue:ly,filterUnits:wh,starUnit:cy,recruit:hy,commandPanel:gy,selectBox:uy,subsetAll:_y,editSquad:fy,library:yd,restore:py,keepArmy:dy,recall:my,focusMode:xy,school:vy,setSchool:yy,careers:My,archive:Sy,headline:by,social:Md,react:Ty,screening:Ey,shareUnit:Ay,importUnit:Cy,dress:Ry,trial:Iy,graphics:Py,desk:Mh,inspectUnit:Qv,markTime:ey,shareTime:ty,step:gd,light:iy,cuts:Kv,jump:jv,awards:ny,closeBox:Pt,home:ta,account:mh,ladder:Kf,guide:gv,joinBox:Qf,rooms:jf,creator:_h,preferences:Jf,qualityToggle:xv,configure:gh,createRoom:bv,changeMode:Mv,openRoom:yo,copyRoom:wv,login:_v,continueLogin:$f,copyKey:yv,logout:vv,chooseFaction:Av,formationChange:Cv,orderChange:Rv,undoArmy:sd,redoArmy:rd,eraseMode:Iv,toolsBox:To,switchFac:xh,switchTeam:ad,mirrorTeam:Pv,chooseUnit:id,autoFill:Lv,ordersBox:Vv,confirmBattle:ld,turnGroup:Dv,mirrorGroup:Nv,gapGroup:Uv,copySquad:Fv,clearArmy:Ov,resetView:Bv,saveArmy:kv,loadArmy:zv,saveOrders:Hv,saveRecruit:Gv,worldMap:qv,submitArmy:Wv,nextRound:Xv,results:yh,restart:dd,toggle:fd,seekTo:gr,setSpeed:Yv,setCamera:Ao,followUnit:Zv,bars:Jv,freeView:Co});ta();requestAnimationFrame(pd);pt.pdToken?$t("getUser").then(n=>{Zn=n,dt==="home"&&!ln.open&&(ta(),Xf())}):Xf();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
