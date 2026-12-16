(()=>{var Bt=(n,e=!1)=>e?n>=22?30:24:n>=22?18:14,Xt=n=>n?13:7,cl=(n,e)=>e?n%80*.35-14:n%80*.2-8;function hl(n,e){return Math.max(1,n===17?17-e*.04:n-(n-1)*e/400)}var ul=(n,e)=>e?Math.ceil(Math.hypot(Bt(n,!0)+1,14)):17,p0=["School Playground","Shopping Centre","School Hall","Rooftop Rumble","Beach Excursion","Giant Staffroom","School Camp","Australian Outback","Medieval Castle","Trampoline Park","Airport","School Car Park"],gu=["Swings knock passing units aside","Escalators pull units up the central aisles","The stage collapses after 12 seconds","Mind the gaps between roofs","Waves pull teams toward the sea","Coffee spills erupt around the tables","Tree falls scatter nearby squads","Emus stampede through the centre","The castle gate gives way after 10 seconds","Bounce pads launch units","Conveyors move units sideways","Traffic sweeps along the central lane"],m0=["Regional Director","Inspector","Infinite Photocopier","Relief Teacher","School Bus","Megachicken","Curriculum Coordinator","Giant Kindergarten Teacher","IT Overlord","Education Minister"],xu=["Calls principals","Silences abilities","Copies allies","Changes role","Ploughs through crowds","Hatches chicks","Scrambles rivals","Throws squads","Hijacks bots","Cuts next budget"],g0=["School Wars","King of the Hill","Protect the Principal","Mystery Army","Evolution","Boss Rush","Battle Royale","Auction","Defend the School","Sudden Death","Clone Wars","Underdog","Draft"],_u=["Claim 54 districts. Take turns choosing a target. Save your formation for defence. A final showdown on day two decides the championship.","Hold the centre for 15 seconds or lead on time.","Keep your gold-crowned Principal alive.","Your roster is drawn at lock-in. Placement and orders stay yours.","Survivors earn health and power. Reuse their unit type and slot.","Boss waves join both sides every 12 seconds. Survive longer than your rival.","Two roaming computer patrols attack both schools.","Bid on four elite recruits. Only the winner can deploy each lot. Basic staff stay available.","Blue defends the school for 45 seconds. Red must knock down the keep.","The safe zone shrinks every second.","Choose one unit type and fill your ranks.","Each consecutive defeat grants an extra 350 credits.","Alternate picks from a shared pool. Deploy only your three chosen types."];function vu(n){return n.revision=0,n.picks=[[],[]],n.bids=[0,0],n.actor=(n.round-1)%2,n.phase="",n.mode===4&&(n.round===1&&(n.lands=Array.from({length:54},(e,t)=>t%9===0?0:t%9===8?1:-1),n.build=[[],[]],n.garrisons={},n.started=Date.now(),n.last=n.started),n.phase="attack",n.target=-1),(n.mode===16||n.mode===11)&&(n.phase=n.mode===16?"draft":"bid",n.pool=Array.from({length:10},(e,t)=>n.mode===16?(n.round*13+t*7)%60:90+(n.round+t)%10),n.offer=0,n.lot=0),n}function yu(n,e,t,i=Date.now()){let s=structuredClone(n);if(!s.phase||e!==s.actor||!Number.isInteger(t))throw Error("Wait for the other school.");if(s.phase==="attack"){if(t===54){if(i-s.started<864e5)throw Error("Championship opens after 24 hours.");s.final=!0,s.map=30}else{if(t<0||t>=54||s.lands[t]===e)throw Error("Choose a neutral or rival district.");s.target=t,s.map=(t+22)%Yn.length}for(let r of[0,1])s.bank[r]=Math.min(2400,s.bank[r]+Math.max(0,Math.floor((i-s.last)/6e5))*(25+s.build[r].length*5));s.last=i,s.phase=""}else if(s.phase==="draft"){if(!s.pool.includes(t))throw Error("Pick from the pool.");s.pool.splice(s.pool.indexOf(t),1),s.picks[e].push(t),s.pool.length===4&&(s.phase="")}else if(t===0)s.offer&&(s.picks[1-e].push(s.pool[s.lot]),s.bids[1-e]+=s.offer),s.offer=0,++s.lot===4&&(s.phase="");else if(t===1&&s.bids[e]+s.offer+50<=s.budget-200)s.offer+=50;else throw Error("Pass or keep 200 for deployment.");return s.actor=1-e,s.revision++,s}function zs(n,e,t){return n.edition!==13&&t>=90?!1:n.mode===16||n.mode===11&&t>=90?n.picks[e].includes(t):!0}var Xr=["School staff","Students","Australia","Medieval","Ancient","Nordic","Fantasy","Undead","Pirates","Prehistoric","Future","Animals","Modern","Divine","Secret","Buildings","Custom","Warband","Science Fair","Mythic","Playground","Staffroom","Legends"],Bs=[[82,15,1.05,2.4,9,.85,70,"Front line"],[172,19,1.25,1.53,12,1.06,145,"Guard"],[58,18,5.5,1.82,15,.9,130,"Long range"],[76,12,4.6,1.8,13,.95,160,"Heals allies"],[315,40,1.7,1.35,17,1.48,315,"Heavy push"],[80,23,1.1,3.65,9,.88,125,"Rush"],[85,24,4.7,1.6,20,1,215,"Area burst"],[160,15,3.1,1.42,14,1.1,250,"Summons allies"],[245,0,0,0,20,1,65,"Blocks movement"],[165,18,6,0,15,1,190,"Watch tower"],[120,13,4,0,16,1,145,"Healing shrine"],[60,55,1,0,1,1,60,"One-use trap"],[220,0,0,0,60,1,245,"Recruitment hall"],[550,16,5,0,16,1.5,0,"Keep"],[185,0,0,0,20,1,110,"Protective field"],[95,0,0,0,20,1,95,"Income next round"],[74,21,1.1,2.7,10,.86,150,"Leaps to back line"],[160,26,1.35,2.25,14,1.28,235,"Charges & tramples"],[120,30,10,.75,30,1.38,230,"Siege lob"],[130,14,1.25,2.5,8,1.05,180,"Whirlwind"],[76,18,5,1.6,15,.98,175,"Chain zap"],[62,72,.9,3.1,1,.92,120,"Explodes"],[78,17,5,1.6,14,.95,155,"Freezes"],[110,8,4.5,1.6,15,1,160,"Shields allies"],[80,24,1,2.2,9,.8,140,"Teleports"],[84,17,4.2,1.8,13,.92,150,"Pulls enemies"],[95,16,1.1,2.4,10,.9,140,"Rages when hurt"],[72,10,4.4,1.7,26,.95,165,"Poison cloud"],[380,34,1.5,1.1,18,1.6,340,"Ground stomp"],[120,15,3.6,1.9,14,1,150,"Whistle stun"]],x0=[["PE Coach","School Nurse","Principal","Art Teacher"],["Class Clown","Prefect","Tablet Kid","Exchange Student"],["Bin Chicken","Kangaroo","Emu","Outback Giant"],["Squire","Royal Guard","Court Jester","Queen"],["Runner","Legionnaire","Oracle","Colossus"],["Raider","Shield Bearer","Storm Caller","Frost Giant"],["Goblin","Forest Sprite","Wizard","Dragon"],["Skeleton","Spectre","Necromancer","Bone Giant"],["Deckhand","Parrot","Captain","Sea Monster"],["Gatherer","Raptor","Stone Caller","Mammoth"],["Mini Bot","Hover Drone","Mechanic","Mech"],["Chicken","Cheetah","Gorilla","Elephant"],["Courier","Rescuer","Medic","Sky Drone"],["Cherub","Guardian","Thunder God","Titan"],["Rubber Duck","Printer Jam","Giant Stapler","The Superintendent"],["Barricade","Bell Tower","Shrine","Glue Trap","Staff Tent","Force Field","Treasury"]],_0=[[5,3,4,6],[0,1,2,5],[0,5,2,4],[0,1,2,7],[5,1,3,4],[0,1,6,4],[0,3,6,4],[0,5,7,4],[0,5,2,6],[0,5,6,4],[0,2,3,4],[0,5,1,4],[5,1,3,2],[3,1,6,4],[0,6,4,7],[8,9,10,11,12,14,15]];function Wr(n,e,t,i,s,r,a,o=0){let[,,,,l,,c,u]=Bs[t];return{name:n,f:e,r:t,hp:i,dmg:s,speed:r,size:a,cd:l,cost:c,trait:u,range:Bs[t][2],look:o}}var nt=[...x0.flatMap((n,e)=>n.map((t,i)=>{let s=_0[e][i],[r,a,,o,,,]=Bs[s],l=Bs[s][5],c=Wr(t,e,s,r+e%3*5,a+(s<8?e%3:0),o,l,i);return c.cost+=5*(e%3),c})),...[["Ninja",17,16,74,21,2.7,.86,140],["Berserker",17,19,130,14,2.5,1.05,195],["Jousting Knight",17,17,190,28,2.25,1.3,205],["Trebuchet",17,18,150,40,.7,1.42,200],["Volcano Kid",18,21,55,58,3,.92,150],["Tesla Teacher",18,20,76,17,1.6,.98,185],["Ride-on Mower",18,17,185,26,2.5,1.25,180],["Balloon Launcher",18,18,120,32,.85,1.3,170],["Frost Witch",19,22,85,21,1.6,.95,140],["Bubble Monk",19,23,110,8,1.6,1,160],["Blink Imp",19,24,85,24,2.2,.8,145],["Stone Giant",19,28,380,34,1.1,1.6,310],["Yo-yo Kid",20,25,84,17,1.8,.92,150],["Sugar Rush Kid",20,26,95,16,2.4,.9,140],["Stink Bomber",20,27,72,10,1.7,.95,155],["Hall Monitor",20,29,120,15,1.9,1,150],...["Substitute Teacher","Kindergarten Teacher","IT Technician","Deputy Principal","Canteen Lady","Librarian","Union Rep"].map((n,e)=>[n,21,[0,7,2,1,2,4,1][e],e===0?85:140,16,2,.98,[65,245,180,185,155,190,175][e]])].map(([n,e,t,i,s,r,a,o],l)=>{let c=Wr(n,e,t,i,s,r,a,l%4);return c.cost=o,c})];nt.push(...m0.map((n,e)=>({...Wr(n,22,[4,2,1,4,17,7,2,28,20,4][e],510+e*12,39,1.55,1.85,e%4),boss:e+1,cost:750+25*e,trait:xu[e]})));var Mu=67,mu=Wr("Keep",15,13,550,16,0,1.5),Ua=["Advance","Hold","Left flank","Right flank","Weakest","Largest","Guard","Retreat","Delay 5s"],fl=["None","Healing rain","Speed surge","Reinforcements","Duck drop"],Yn=["Green Commons","Old Town","Glacier Gap","Sun Temple","Lava Run","Pine Hollow","Sky Islands","Grand Arena","Port Royale","Neon Plaza","Westside High","The Arcade","Red Centre","Staffroom","Twin Castles","Frozen Lake","Lava Crater","Muddy Oval","Cliffside Bridge","Thunder Plains","Jungle Ruins","Moon Base",...p0],ks=15,v0=[{zones:[[0,0,4.3,"ice"],[-7,-4.5,1.6,"ice"],[7,4.5,1.6,"ice"]],blocks:[[-2.6,-5.8,.7],[2.6,5.8,.7]]},{zones:[[0,-4.3,1.7,"lava"],[0,4.3,1.7,"lava"],[-5.5,.6,1.15,"lava"],[5.5,-.6,1.15,"lava"]],blocks:[[0,0,.9]]},{zones:[[-2.5,-3,1.9,"mud"],[2.5,3,1.9,"mud"],[0,0,1.5,"mud"],[-7,4,1.4,"mud"],[7,-4,1.4,"mud"]],blocks:[]},{zones:[[0,-5.3,2.3,"pit"],[0,5.3,2.3,"pit"]],blocks:[],wind:!0},{zones:[],blocks:[[-2,-4,.8],[2,4,.8],[0,0,.6]],storm:!0},{zones:[[-3,4.6,1.5,"mud"],[3,-4.6,1.5,"mud"]],blocks:[[-1.8,-1.6,.6],[1.8,1.6,.6],[-1.8,3,.6],[1.8,-3,.6],[0,-6,.75],[0,6,.75]]},{zones:[],blocks:[[-2.5,-2.2,.9],[2.5,2.2,.9]],moon:!0}],yi=["Skirmish","League","Siege","Conquest",...g0],dl=["No upgrade","Research","Fortify","Supply"],bu=["Crown","Headband","Horns","Wizard hat"];function Vs(n){if(!n||!Number.isInteger(n.r)||n.r<0||n.r>7||![0,1,2,3].includes(n.look))throw Error("Choose a valid custom role.");for(let[t,i,s]of[["hp",40,360],["dmg",8,48],["speed",1,4],["size",.7,1.6]])if(!Number.isFinite(n[t])||n[t]<i||n[t]>s)throw Error("Invalid recruit stats");let e=Wr(String(n.name||"Recruit").slice(0,20),16,n.r,n.hp,n.dmg,n.speed,n.size,n.look);e.cost=Math.ceil((40+n.hp*.49+n.dmg*3+n.speed*15+n.size*15+[0,26,60,80,50,15,95,140][n.r])/5)*5;for(let t of["tint","hair","gear","build","gait","mind","gift","bonus","eyes"])e[t]=Number.isInteger(n[t])&&n[t]>=0&&n[t]<=3?n[t]:0;return e.cost+=(e.gift?80:0)+(e.bonus?65:0)+(e.mind?25:0),e}function qr(n,e=!1){let t=y0(n);return e&&(t.lanes=t.lanes.map(i=>i*2),t.blocks.forEach(i=>i.z*=1.7),t.zones.forEach(i=>{i.x*=1.65,i.z*=1.65,i.r*=1.45})),t}function y0(n){if(n>=22){let s=n-22,r=[],a=[];for(let o of[-1,1]){for(let l of[-4,4])r.push({x:o*(s===8?1:2.7),z:l,r:s===8?1.28:.74});[3,7,9,5].includes(s)&&a.push({x:o*4,z:o*2,r:1.42,k:s===3?"pit":s===9?"ice":"mud"})}return{blocks:r,zones:a,river:s===8,lanes:[0],wind:s===3}}if(n>=ks){let s=v0[n-ks];return{river:!1,lanes:[-5,0,5],blocks:s.blocks.map(([r,a,o])=>({x:r,z:a,r:o})),zones:s.zones.map(([r,a,o,l])=>({x:r,z:a,r:o,k:l})),storm:!!s.storm,wind:!!s.wind,moon:!!s.moon}}let e=[],t=[2,4,6,8,14].includes(n),i=n===14?[0]:n===6?[-5,5]:[-5,0,5];for(let s of[-1,1])if(!t)for(let r=0;r<(n===7?1:3);r++)e.push({x:s*(1.6+(n+r)%3*.42),z:s*([-5,-1,4][r]+n%3-1),r:n===1||n===10?1.02:.72});return{river:t,lanes:i,blocks:e,zones:[]}}function Lt(n,e,t){return n===23||n===24?Math.abs(e)<4&&Math.abs(t)<4?.54:0:[0,3,5,12,20].includes(n)?Math.max(0,1.25-Math.abs(Math.abs(e)-6)*.28-Math.abs(t-3)*.17):0}var Yr=["Standard","Low gravity","Everyone is enormous","Tiny armies","10\xD7 knockback","Explosive eliminations","Double speed","Random mutations","Zombie infection","Unlimited budget","Mystery modifier","One giant vs army","Reinforcement waves"],M0=["Tornado","Runaway bus","Volcano","Chicken invasion","Flash flood","UFO abduction","Lunch bell","Departmental inspection"];function pl(n=0,e=0,t=1800,i=!0,s=0,r=!1,a=!0){if(!Number.isInteger(s)||!Yr[s])throw Error("Invalid modifier");if(!yi[n]||!Yn[e]||![1e3,1800,3e3,5e3].includes(t))throw Error("Invalid rules");return vu({mode:n,careers:[{},{}],cuts:[0,0],streak:[0,0],map:e,budget:t,manual:!!i,rule:s,chaos:!!r,edition:13,large:a===!0,surprise:n===7||r||s===10||s===7?crypto.getRandomValues(new Uint32Array(1))[0]:0,round:1,score:[0,0],bank:[0,0],tech:[0,0],fort:[0,0],lands:Array.from({length:24},(o,l)=>l%6===0?0:l%6===5?1:-1),target:8,done:!1})}var Vi=(n,e)=>n.rule===9?1e6:n.budget+n.bank[e]-(n.bids?.[e]||0)-(n.cuts?.[e]||0)+(n.mode===4?n.lands.filter(t=>t===e).length*35:0)+(n.mode===3?n.lands.filter(t=>t===e).length*45:0),qt=(n,e)=>e===-1?Vs(n.custom):nt[e],fs=n=>n.list.reduce((e,[t])=>e+qt(n,t).cost,0)+(n.perk?200:0);function ml(n,e,t){if(!n||!Array.isArray(n.list)||!n.list.length||n.list.length>(e.edition===13?96:80)||!Number.isInteger(n.power)||!Number.isInteger(n.perk)||!fl[n.power]||!dl[n.perk]||!Number.isInteger(n.at)||n.at<1||n.at>40)throw Error("Choose 1\u201396 units and valid orders.");if(e.rule===11&&!t&&(!Array.isArray(n.list[0])||n.list.length!==1||!qt(n,n.list[0]?.[0])?.speed))throw Error("Deploy one mobile giant on Blue.");if(!e.manual&&n.power||n.perk&&![1,3,4].includes(e.mode))throw Error("That upgrade is disabled.");if(e.phase)throw Error("Complete the pre-battle choices first.");if(e.mode===14&&new Set(n.list.map(s=>s[0])).size!==1)throw Error("Choose only one unit type.");let i=new Set;for(let s of n.list){if(!Array.isArray(s)||s.length!==4||!s.every(Number.isInteger))throw Error("Invalid formation.");let[r,a,o,l]=s,c=a*100+o;if(!zs(e,t,r)||!qt(n,r)||!Ua[l]||a<4||a>Bt(e.map,e.large)||o<-Xt(e.large)||o>Xt(e.large)||i.has(c)||(e.mode===2||e.mode===6||e.mode===12&&!t)&&a===Bt(e.map,e.large)&&!o)throw Error("Check placement and remove overlaps.");i.add(c)}if(fs(n)>Vi(e,t))throw Error("Over budget.");return{school:String(n.school||"").slice(0,24),logo:String(n.logo||"").slice(0,4),taunt:String(n.taunt||"").slice(0,90),squads:n.list.map((s,r)=>[0,1,2,3].includes(n.squads?.[r])?n.squads[r]:0),list:n.list,custom:n.list.some(s=>s[0]===-1)?Vs(n.custom):null,power:n.power,at:n.at,perk:n.perk}}function Su(n,e,t,i={}){let s=JSON.parse(JSON.stringify(n));if(s.round++,t>=0&&s.score[t]++,[1,3,4].includes(n.mode))for(let r of[0,1]){let a=e[r],o=Vi(n,r)-fs(a);s.bank[r]=Math.min(850,Math.floor(o*.25)+a.list.filter(l=>qt(a,l[0]).r===15).length*125+(a.perk===3?300:0)+(t===r?75:125)),a.perk===1&&(s.tech[r]=Math.min(5,s.tech[r]+1)),a.perk===2&&(s.fort[r]=Math.min(5,s.fort[r]+1))}if(n.mode===1&&(s.done=Math.max(...s.score)>=3),n.mode===3){t>=0&&(s.lands[n.target]=t),s.done=[0,1].some(o=>s.lands.filter(l=>l===o).length>=13)||s.round>24;let r=s.lands.map((o,l)=>({t:o,i:l})).filter(o=>o.t===-1),a=r.length?r:s.lands.map((o,l)=>({t:o,i:l})).filter(o=>o.t!==(t<0?n.round%2:t));s.target=a[n.round*7%a.length].i,s.map=s.target%ks}if(n.edition===13){for(let r of[0,1])s.cuts[r]=e[1-r].list.some(a=>a[0]===99)?150:0,s.streak[r]=t===1-r?n.streak[r]+1:0,n.mode===15&&(s.bank[r]=Math.min(1750,s.streak[r]*350)),n.mode===4&&(t===r&&n.target>=0&&(s.garrisons[n.target]=e[r].list.filter(a=>a[0]>=0&&a[0]<60).slice(0,4).map(a=>a[0]),s.lands[n.target]=r,s.build[1-r]=s.build[1-r].filter(a=>a!==n.target),s.build[r].push(n.target)),s.bank[r]+=s.build[r].reduce((a,o)=>a+[80,55,35][o%3],0),s.done=!!n.final||s.lands.filter(a=>a===r).length>=48||!!s.done);for(let r of i.roster||[]){let a=s.careers[r.i][r.key]??={name:r.name,kos:0,played:0,alive:0,deaths:0};a.played++,a.kos+=r.kills,a.alive=r.hp?a.alive+1:0,r.hp||a.deaths++,r.rival&&(a.rival=r.rival)}n.final&&(s.champion=t),s.done||vu(s)}return s}var Os=(n,e)=>Math.max(-e,Math.min(e,n)),zi=n=>Math.round(n*1e3)/1e3;function wu(n,e,t=!0){let i=Xt(n.large),s=i+.6,r=n.large?Bt(n.map,!0)-1:13,a=ul(n.map,n.large),o=(n.surprise||0)+9931+n.round*397+n.map*31,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,{river:c,lanes:u,blocks:h,zones:f,storm:d,wind:_,moon:y}=qr(n.map,n.large),m=[],p=[],T=[],C=[],E=[],B=[],I=[],L=[0,0],w=U=>U?1:-1,g=n.rule===10?[1,2,3,4,5,6,7,8,11,12][Math.floor(l()*10)]:n.rule||0,v=[],b=[],P=[],D=[],k=[],$=n.edition===13,F=[0,0],H=[],z=n.edition>=8,Q=(U,j,S=2,x=-1)=>{t&&v.push({tick:N,label:U,id:j.id,x:j.x,z:j.z,rank:S,kind:x})},re=0,N=0,Ne=-1,We="Time limit",se=0;function K(U,j,S,x,M=0){let G=Math.round(j.hp*(1+n.fort[U]*.06));if(j.speed){let R=g===2?1.65:g===3?.55:g===7?.55+l()*1.25:1;j={...j,size:j.size*R,speed:j.speed*(g===6?2:g===7?.6+l()*1.4:1),dmg:g===7?Math.round(j.dmg*R):j.dmg},g===11&&!U&&!N&&(G*=12,j.size*=2.6,j.dmg*=5,j.range+=2)}T.push({...j,i:U,id:T.length,x:S,z:x,start:S,order:M,hp:G,max:G,next:N+Math.floor(l()*6),vx:0,vz:0,damage:0,kills:0,born:N,dir:U?-1:1,face:U?-1.571:1.571,y:0,vy:0,skill:0,rush:0,jump:null})}for(let U=0;U<2;U++){if(n.mode===4&&n.lands[n.target]===U)for(let[S,x]of(n.garrisons[n.target]||[]).entries())K(U,nt[x],w(U)*r,-6+S*4,6);n.mode===6&&K(U,{...nt[2],leader:!0,hp:410,speed:.55},w(U)*Bt(n.map,n.large),0,1),n.mode===12&&!U&&K(U,{...mu,hp:850},-Bt(n.map,n.large),0),n.mode===2&&K(U,mu,w(U)*Bt(n.map,n.large),0);let j={};for(let[S,[x,M,G,R]]of e[U].list.entries()){if(!$){K(U,qt(e[U],x),w(U)*M,G,R);continue}n.mode===7&&(x=Math.floor(l()*60));let V=qt(e[U],x),ue=j[x]=(j[x]||0)+1,fe=x+"."+ue,ge=n.careers[U][fe],Ge=ge?.alive||0,de=["Darren","Jules","Bev","Kiran","Val","Lee","Kim","Sam","Jess","Gus","Mel","Jo","Ash","Rory","Kit","Ali"][(x*11+ue*5+U*3+n.map%2+32)%16],ye=1+Math.min(5,Ge)*(n.mode===8?.16:n.mode===4?.045:0),Pe=V.mind||(ue+x+U)%4;K(U,{...V,key:fe,title:ge?.name||de+" the "+V.name,veteran:Ge,mind:Pe,squad:e[U].squads?.[S]||0,hp:Math.round(V.hp*ye),dmg:Math.round(V.dmg*ye)},w(U)*M,G,R),V.boss&&Q(V.name+" enters the arena",T.at(-1),6)}}let oe=(U,j)=>(U.x-j.x)**2+(U.z-j.z)**2;function ie(U,j,S,x=4){t&&B.push([N,U.x,U.z,j.x,j.z,U.i,S,x])}function q(U,j){if(n.mode===9&&N%120===1&&T.length<220)for(let S of[0,1]){let x=nt[90+(n.round+Math.floor(N/120)+S)%10];K(S,x,w(S)*8,0),Q("Boss wave \xB7 "+x.name,T.at(-1),7)}if(n.mode===10)for(let S of[-1,1]){let x={x:Math.sin(N*.04)*6*S,z:S*(6-N%120*.1)};if(t&&H.push({...x,side:S,tick:N}),N%8===0)for(let M of Ie(j,x,6))Ze(M,24),M.vz-=S*.4}n.map===30&&N===100&&Q("Gates open",{x:0,z:0},6),n.map===24&&N===120&&Q("Stage collapse",{x:0,z:0},7);for(let S of j){if(!S.hp)continue;if(n.mode===13&&N%5===0&&Math.hypot(S.x,S.z)>hl(a,N)&&Ze(S,14),S.speed){if(S.mind&&N%4===0&&I.some(([V,ue,fe])=>V-N<7&&oe(S,{x:ue,z:fe})<3)&&(S.vz+=S.z>0?-.45:.45),(S.leader||S.boss||S.veteran>=3)&&N%65===0)for(let V of Ie(U[S.i],S,9))V.rush=N+9;let R=Math.abs(S.x)<2;n.map===22&&R&&Math.abs(S.z-3*Math.sin(N*.15))<.7&&(S.vx+=.33*Math.sign(S.x||1)),n.map===23&&R&&(S.vz+=.07*Math.sign(S.x||1)),n.map===24&&N===120&&Math.abs(S.x)<4&&(S.vy=.65,Ze(S,32)),n.map===26&&N%80<14&&(S.vz+=.105),n.map===27&&N%60===0&&Math.abs(S.x)<4&&(Ze(S,19),S.vy=.48,ie(S,S,7)),n.map===28&&N%65===0&&R&&(S.stun=N+13,Ze(S,13)),(n.map===29||n.map===33)&&Math.abs(S.z-cl(N,n.large))<.4&&R&&(S.vx+=.6,S.vy=.38,Ze(S,10)),n.map===30&&R&&N<100&&(S.x=w(S.i)*2),n.map===31&&!S.y&&N%20===0&&(S.vy=.69,S.vx+=S.dir*.48),n.map===32&&Math.abs(S.z)<2&&(S.vx+=.1*Math.sign(S.z||1))}if(S.gift&&N%56===1&&(S.gift===1&&(S.shield=35),S.gift===2&&(S.rush=N+18),S.gift===3))for(let R of Ie(U[S.i],S,6))R.hp=Math.min(R.max,R.hp+15);if(S.bonus&&N%74===4)for(let R of Ie(U[1-S.i],S,10))S.bonus===1&&(R.slow=N+20),S.bonus===2&&(R.stun=N+6),S.bonus===3&&(R.vy=.45);if(!S.boss||S.quiet>N||S.stun>N||N%65!==16)continue;let x=U[1-S.i].filter(R=>R.hp&&R.speed).sort((R,V)=>oe(S,R)-oe(S,V));if(!x[0])continue;let G=R=>{T.length<222&&K(S.i,R,S.x,S.z)};switch(Q(S.name+" \xB7 "+xu[S.boss-1],S,5),ie(S,S,8),S.boss){case 1:G(nt[2]);break;case 2:for(let R of x.slice(0,8))R.skill=R.quiet=N+32;break;case 3:{let R=Ie(U[S.i],S,36).find(V=>!V.boss&&V.speed);R&&G({...R,key:null,hp:R.max,threat:null,target:null,dead:null});break}case 4:{let R=nt[Math.floor(l()*60)];S.r=R.r,S.range=R.range,S.dmg=R.dmg*2,S.speed=R.speed,S.f=R.f;break}case 5:S.rush=N+34,S.vx=-w(S.i)*2;break;case 6:for(let R=0;R<4;R++)G(nt[44]);break;case 7:for(let R=0;R+1<Math.min(10,x.length);R+=2){let V=x[R],ue=x[R+1];[V.x,ue.x]=[ue.x,V.x],[V.z,ue.z]=[ue.z,V.z]}break;case 8:for(let R of Ie(x,S,9))me(R,S,22,2.4);break;case 9:{let R=x.find(V=>V.f===10);R&&T.length<222&&(G(nt.find(V=>V.name===R.name)||nt[40]),Ze(R,R.hp));break}}}}function me(U,j,S,x=0,M=j){if(U.hp<=0)return;(y||g===1)&&(x*=1.5),g===4&&(x*=10),z&&j.size>=1.45&&j.speed&&U.speed&&oe(j,U)<7&&N>=(j.toss||0)&&(j.toss=N+50,x+=2.3,t&&(U.throws??=[]).push({tick:N,k:j.id}),Q(j.name+" throws "+U.name,U,6));let G=Math.max(1,Math.round(S*(1+n.tech[j.i]*.065)*(U.guard?.65:1)*(U.r===1?.84:1)));if(U.shield>0){let V=Math.min(U.shield,G);if(U.shield-=V,G-=V,!G){U.hit=N;return}}t&&b.push([N,j.id,U.id,Math.min(G,U.hp)]),$&&U.i!==j.i&&(U.threat=j.id),j.damage+=Math.min(G,U.hp),U.hp=Math.max(0,U.hp-G),U.hit=N;let R=Math.sqrt(oe(U,M))||1;if(U.speed&&(U.vx+=x*(U.x-M.x)/R/U.size,U.vz+=x*(U.z-M.z)/R/U.size,x>.3&&(U.vy=Math.min(g===1||g===4?.95:y?.8:.55,Math.max(U.vy,x*.3/U.size)))),!U.hp){if($&&(U.leader||U.boss||U.name==="Principal"))for(let V of T)V.i===U.i&&V.hp&&V.speed&&oe(V,U)<15&&(V.vx+=w(V.i)*.6,V.stun=N+6);j.kills++,U.dead=N,E.push([N,j.id,U.id]),se++}}let Ie=(U,j,S)=>U.filter(x=>x.hp>0&&oe(x,j)<S);function Ze(U,j,S=-2){U.hp<=0||(t&&b.push([N,S,U.id,Math.min(U.hp,j)]),U.hp=Math.max(0,U.hp-j),U.hit=N,U.hp||(U.dead=N,E.push([N,S,U.id]),se++))}let Je=U=>f.find(j=>oe(U,j)<j.r*j.r),Pt=U=>{let j=Je(U);return j?.k==="mud"?.5:j?.k==="ice"?1.15:1};function J(U,j,S,x){if(U.r===17)if(U.rush>N){U.rush=0,ie(U,j,9,6);for(let M of Ie(S,j,1.8))M!==j&&me(M,U,Math.round(U.dmg*.8),1.3);me(j,U,U.dmg*2+Math.floor(l()*6),2.3)}else me(j,U,U.dmg+Math.floor(l()*4),.35);else if(U.r===18){let M=N+6+Math.round(Math.sqrt(oe(U,j))*.9);I.push([M,j.x,j.z,U]),ie(U,j,5,M-N)}else if(U.r===19){ie(U,U,10);for(let M of Ie(S,U,(x+.35)**2))me(M,U,U.dmg+Math.floor(l()*3),.4)}else if(U.r===20){let M=[j],G=j,R=U.dmg;ie(U,j,6,3),me(j,U,R,.12);for(let V=0;V<2;V++){let ue=null,fe=10.3;for(let ge of S)ge.hp>0&&!M.includes(ge)&&oe(G,ge)<fe&&(fe=oe(G,ge),ue=ge);if(!ue)break;R=Math.round(R*.7),ie(G,ue,6,3),me(ue,U,R,.12,G),M.push(ue),G=ue}}else if(U.r===21){ie(U,U,7,7);for(let M of Ie(S,U,6.5))me(M,U,U.dmg,1.7);U.hp=0,U.dead=N}else if(U.r===22)ie(U,j,14,4),me(j,U,U.dmg+Math.floor(l()*3),.1),j.slow=N+45;else if(U.r===25){if(ie(U,j,17,5),me(j,U,U.dmg+Math.floor(l()*3),0),j.speed&&j.hp>0){let M=Math.sqrt(oe(U,j))||1;j.vx+=(U.x-j.x)/M*.75/j.size,j.vz+=(U.z-j.z)/M*.75/j.size}}else U.r===26?(me(j,U,Math.round((U.dmg+Math.floor(l()*4))*(U.rage?1.6:1)),.2),U.rage&&(U.next=N+(U.cd>>1))):U.r===27?(m.push([N+60,j.x,j.z,U]),ie(U,j,19,5),ie(j,j,24,65)):U.r===28?me(j,U,U.dmg+Math.floor(l()*5),.6):me(j,U,U.dmg+Math.floor(l()*4),.16)}let ln=U=>Math.round(U*100)/100;function tt(){t&&C.push(T.map(U=>[U.x,U.z,U.hp,U.dir,U.hit??-10,U.strike??-10,ln(U.face),ln(U.y),(U.jump?1:U.rush>N?2:0)|(U.rage?4:0)|(U.stun>N?8:0)|(U.slow>N?16:0)|(U.shield>0?32:0)]))}for(tt(),N=1;N<=600;N++){let U=[[],[]];for(let x of T)x.hp>0&&U[x.i].push(x);if(g===12&&N%85===0&&N<360)for(let x of[0,1])for(let M=-2;M<=2&&T.length<($?222:194);M++)K(x,nt[(N+M+7)%60],w(x)*r,M*2),M||Q("Reinforcements arrive",T.at(-1),4);if(n.chaos&&N%68===28){let x=(Math.floor(l()*8)+n.round)%8,M=T.filter(G=>G.hp&&G.speed);if(M.length){let G=M[Math.floor(l()*M.length)];if(Q(M0[x],G,8,x),x===3)for(let R=0;R<20&&T.length<($?222:194);R++)K(R%2,nt[44],w(R%2)*7,R%10-5);for(let R of M){let V=oe(G,R)<16;x===0&&V&&(R.vx+=(G.z-R.z)*.36+.3,R.vz+=(R.x-G.x)*.36,R.vy=.78,R.stun=N+9),x===1&&Math.abs(R.z-G.z)<1.6&&(R.vx+=2,R.vy=.65,Ze(R,25)),x===2&&V&&(ie(R,R,8,8),Ze(R,38)),x===4&&(R.vz+=1,R.slow=N+26),x===5&&R===G&&(R.vy=1,R.hide=N+28,R.stun=N+28),x===6&&[1,20].includes(R.f)&&(R.vx=w(R.i)*2,R.rush=N+24,R.order=0),x===7&&[0,21].includes(R.f)&&(R.stun=N+22)}}}if(d){if(N%50===40){let x=U[0].concat(U[1]);if(x.length){let M=x[Math.floor(l()*x.length)];p.push([N+12,M.x,M.z]),ie(M,M,22,12)}}for(let x=p.length;x--;){let[M,G,R]=p[x];if(M!==N)continue;p.splice(x,1);let V={x:G,z:R,i:0};ie(V,V,23,6);for(let ue of T)if(ue.hp>0&&oe(ue,V)<3){let fe=Math.sqrt(oe(ue,V))||1;ue.speed&&(ue.vx+=(ue.x-G)/fe*.6,ue.vz+=(ue.z-R)/fe*.6,ue.vy=.45),Ze(ue,35)}}}for(let x of[0,1]){let M=e[x];if(M.at*10===N){if(M.power===1)for(let R of U[x])R.hp=Math.min(R.max,R.hp+43),ie(R,R,3);if(M.power===2&&(L[x]=N+70),M.power===3)for(let R of[-2,0,2])K(x,nt[4],w(x)*r,R);if(M.power===4&&U[1-x].length&&U[x].length){let R=U[1-x][Math.floor(l()*U[1-x].length)],V=U[x][0];ie(V,R,4);for(let ue of U[1-x])oe(R,ue)<12&&me(ue,V,68,1.05)}}for(let R=I.length;R--;){let[V,ue,fe,ge]=I[R];if(V!==N||ge.i!==x)continue;I.splice(R,1);let Ge={x:ue,z:fe,i:x};ie(Ge,Ge,7,6);for(let de of Ie(U[1-x],Ge,4))me(de,ge,ge.dmg,.95,Ge)}for(let R=m.length;R--;){let[V,ue,fe,ge]=m[R];if(ge.i===x){if(N>=V)m.splice(R,1);else if(N%5===0)for(let Ge of Ie(U[1-x],{x:ue,z:fe},2.6))me(Ge,ge,4,0,{x:ue,z:fe})}}let G=U[x].filter(R=>R.r===14);for(let R of U[x])R.guard=G.some(V=>oe(R,V)<12&&V!==R)}let j=U.flat();$&&q(U,j);for(let x=0;x<j.length;x++){let M=j[N%2?x:j.length-x-1];if(!M.hp)continue;if((M.r===7||M.r===12)&&N%66===0&&N<=330&&T.length<($?222:194)&&K(M.i,nt[M.r===7?28:4],M.x,M.z+.4),M.jump){let[he,we,O,pe,ne,ce]=M.jump,Me=(N-he)/we;if(Me>=1){M.x=zi(ne),M.z=zi(ce),M.jump=null,M.y=M.vy=0,M.next=N+3,ie(M,M,8,5);for(let Te of Ie(U[1-M.i],M,2.6))me(Te,M,Math.round(M.dmg*1.5),.55)}else M.x=zi(O+(ne-O)*Me),M.z=zi(pe+(ce-pe)*Me),M.y=6.4*Me*(1-Me);continue}if(M.stun>N)continue;if(z&&M.f!==16&&N%72===18&&!(M.quiet>N)){let he=U[1-M.i].filter(O=>O.hp&&O.speed).sort((O,pe)=>oe(M,O)-oe(M,pe)),we=he[0];if(we)switch(M.name){case"Principal":M.strike=N;for(let O of Ie(U[M.i],M,30))O.rush=N+16;Q("Principal \xB7 Motivational speech",M);break;case"PE Coach":M.rush=N+18;break;case"Class Clown":for(let O of Ie(he,M,14))O.stun=N+9;Q("Class Clown \xB7 Look over here!",M);break;case"Substitute Teacher":l()<.45&&(M.vx=w(M.i)*1.6,Q("Wrong classroom!",M));break;case"Kindergarten Teacher":for(let O=-1;O<=1&&T.length<($?222:194);O++)K(M.i,{...nt[4],name:"Tiny helper",size:.52,hp:28,dmg:7},M.x,M.z+O*.5);break;case"IT Technician":{let O=T.find(pe=>!pe.hp&&pe.i===M.i&&pe.f===10&&!pe.reboot);O&&T.length<($?222:194)&&(O.reboot=!0,K(M.i,nt.find(pe=>pe.name===O.name),M.x,M.z),Q("IT \xB7 Reboot complete",M,4))}break;case"Deputy Principal":we.stun=N+19,we.hide=N+19,Q(we.name+" sent to detention",we,4);break;case"Canteen Lady":k.push({x:we.x,z:we.z,tick:N}),Q("Slippery lunch!",we,3,8);break;case"Librarian":for(let O of he.slice(0,4))O.skill=N+36,O.quiet=N+36;Q("Quiet in the library",M);break;case"Union Rep":for(let O of Ie(U[0].concat(U[1]),M,25))O.stun=N+12;Q("Stop work meeting",M);break}}if(M.r===26&&!M.rage&&M.hp<M.max*.5&&(M.rage=!0,ie(M,M,18,8)),!M.dmg)continue;let G=null,R=1/0,V=U[1-M.i];if(M.r===3||M.r===10)for(let he of U[M.i])he.hp>0&&he.hp<he.max&&oe(M,he)<M.range**2&&he.hp/he.max<R&&(G=he,R=he.hp/he.max);if(!G&&M.r!==10)for(let he of V){if(!he.hp||he.hide>N)continue;let we=oe(M,he),O=we*(M.order===4?.3+he.hp/160:M.order===5?1/he.size**2:1);$&&(he.id===M.threat&&(O*=.56),M.mind===1&&he.range>3&&(O*=.55),M.mind===2&&T[he.target]?.hp&&T[he.target].range>3&&(O*=.35),M.mind===3&&U[M.i][0]?.target===he.id&&(O*=.65)),O<R&&(R=O,G=he)}if(!G)continue;$&&(M.target=G.id);let fe=M.order===1&&N<200||M.order===8&&N<50;if(M.r===16&&N>=M.skill&&!fe){let he=null,we=6.25;for(let O of V){let pe=O.hp>0?oe(M,O):0;pe>we&&pe<49&&(we=pe,he=O)}if(he){let O=Math.sqrt(we),pe=Os(he.x-(he.x-M.x)/O*.7,Bt(n.map,n.large)+.6),ne=Os(he.z-(he.z-M.z)/O*.7,s);M.jump=[N,9,M.x,M.z,pe,ne],M.skill=N+75,M.face=Math.atan2(pe-M.x,ne-M.z),M.dir=pe>M.x?1:-1;continue}}if(M.r===24&&N>=M.skill&&!fe){let he=G;for(let O of V)O.hp>0&&oe(M,O)<81&&O.hp<he.hp&&(he=O);G=he;let we=Math.sqrt(oe(M,G));we>2.2&&we<9&&(M.hide=N+12,ie(M,M,16,5),M.x=zi(Os(G.x+(G.x-M.x)/we*.8,Bt(n.map,n.large)+.6)),M.z=zi(Os(G.z+(G.z-M.z)/we*.8,s)),M.face=Math.atan2(G.x-M.x,G.z-M.z),M.skill=N+60,M.next=N+M.cd,M.strike=N,ie(M,M,16,5),me(G,M,Math.round(M.dmg*1.6),.5))}if(M.r===23&&N>=M.skill){let he=U[M.i].filter(we=>we.hp>0&&we!==M&&!(we.shield>0)&&oe(M,we)<20&&we.dmg).sort((we,O)=>we.hp/we.max-O.hp/O.max||we.id-O.id).slice(0,3);for(let we of he)we.shield=60,ie(M,we,15,5);he.length&&(M.skill=N+60)}if(M.r===28&&N>=M.skill){let he=Ie(V,M,7);if(he.length){M.skill=N+50,M.strike=N,ie(M,M,20,7);for(let we of he)me(we,M,Math.round(M.dmg*.8),1.4),we.stun=N+10}}if(M.r===29&&N>=M.skill){let he=Ie(V,M,13);if(he.length>=2){M.skill=N+70,ie(M,M,21,8);for(let we of he)we.stun=N+22}}if(M.r===17&&N>=M.skill&&!fe){let he=Math.sqrt(oe(M,G));he>2.6&&he<9&&(M.rush=N+30,M.skill=N+95)}let ge=Math.sqrt(oe(M,G)),Ge=M.range+.18*G.size+Math.max(0,Lt(n.map,M.x,M.z)-Lt(n.map,G.x,G.z))*.6;if(ge<=Ge&&N>=M.next)if(M.next=N+M.cd,M.strike=N,M.i===G.i)G.hp=Math.min(G.max,G.hp+M.dmg*2),ie(M,G,3);else if(M.r>=16)J(M,G,V,Ge);else if(ie(M,G,M.r===6?2:1),M.r===11||M.r===6){for(let he of V)oe(he,G)<(M.r===11?5:3)&&me(he,M,M.dmg,.44);M.r===11&&(M.hp=0,M.dead=N)}else me(G,M,M.dmg+Math.floor(l()*4),M.r===4?1.05:.16);if(!M.speed)continue;let de=G.x,ye=G.z;if((M.order===2||M.order===3)&&M.x*w(M.i)>1.3&&N<110&&(de=0,ye=M.order===2?-6:6),$){if(M.mind===1&&Math.abs(M.x)>4&&M.order===0&&(ye=M.id%2?4:-4),M.mind===2&&M.range>3&&M.hp<M.max*.45&&h.length){let he=h[M.id%h.length];he.gone||(de=he.x+w(M.i),ye=he.z)}M.mind===3&&M.hp<M.max*.24&&N<140&&(de=w(M.i)*10),n.mode===5&&Math.hypot(M.x,M.z)>2&&(de=0,ye=0),M.order===6&&N<90&&(de=w(M.i)*4,ye=M.id%(i*2+1)-i)}if(M.order===7&&M.hp<M.max*.3&&N<170&&(de=w(M.i)*r),c&&Math.abs(M.x)>1.1&&M.x*de<=0){let he=u.reduce((we,O)=>Math.abs(O-M.z)<Math.abs(we-M.z)?O:we);ye=he,Math.abs(M.z-he)>1&&(de=w(M.x>0?1:0)*1.35)}else c&&Math.abs(M.x)<=1.1&&(ye=u.reduce((he,we)=>Math.abs(we-M.z)<Math.abs(he-M.z)?we:he));let Pe=de-M.x,ze=ye-M.z,Ce=Math.sqrt(Pe*Pe+ze*ze)||1,st=M.order===1&&N<200||M.order===8&&N<50||M.order===6&&Math.abs(M.x-M.start)>3&&N<140;if((ge>Ge||n.mode===5&&Math.hypot(M.x,M.z)>2.6)&&!st){let he=M.speed*.1*(L[M.i]>N?1.55:1)*(M.rush>N?2.6:1)*(M.slow>N?.4:1)*(M.rage?1.5:1)*(f.length?Pt(M):1);M.x+=Pe/Ce*he,M.z+=ze/Ce*he}Math.abs(Pe)>.08&&(M.dir=Pe>0?1:-1),t&&(Pe||ze)&&(M.face=Math.atan2(Pe,ze))}for(let x of j){if(!x.hp||!x.speed||x.jump)continue;(x.vy||x.y)&&(x.y=Math.max(0,x.y+x.vy),x.vy=x.y?x.vy-(g===1?.035:.07):0),_&&x.speed&&(x.vz+=N%240<120?.012:-.012);let M=Math.abs(x.vx)+Math.abs(x.vz);z&&(N%4===0&&!(x.trip>N)&&!x.y&&T.some(R=>R.i===x.i&&R.dead&&N-R.dead<32&&oe(x,R)<.4)&&(x.trip=N+50,x.stun=N+6,x.vy=.25,x.vx=x.dir*.47,Q(x.name+" trips over a teammate",x,3)),k.some(R=>N-R.tick<42&&oe(R,x)<3)&&(x.vx+=.21*x.dir,x.vz+=.11),x.y===0&&M>.16&&Lt(n.map,x.x,x.z)>.2&&(x.vx+=Math.sign(Math.abs(x.x)-6)*Math.sign(x.x)*.13,x.vz+=Math.sign(x.z-3)*.1),M>.55&&(x.flight=Math.max(x.flight||0,M),x.stun=Math.max(x.stun||0,N+4)),Math.abs(x.x+x.vx)>Bt(n.map,n.large)+.6&&(x.vx*=-.75),Math.abs(x.z+x.vz)>s&&(x.vz*=-.75)),x.x+=x.vx,x.z+=x.vz;let G=y?.72:f.length&&Je(x)?.k==="ice"?.86:.55;x.vx*=G,x.vz*=G;for(let R of j){if(x===R||!R.hp||Math.abs(x.x-R.x)>1.7||Math.abs(x.z-R.z)>1.7)continue;let V=(x.size+R.size)*.32,ue=oe(x,R);if(ue>=V*V)continue;let fe=Math.sqrt(ue)||.01,ge=(V-fe)*(R.speed?.36:.88);z&&M>.65&&R.speed&&!(R.chain>N)&&(R.vx+=x.vx*.85,R.vz+=x.vz*.85,R.vy=.38,R.chain=N+8,Ze(R,7)),x.x+=ge*(x.x-R.x)/fe,x.z+=ge*((x.z-R.z)/fe||.09)}for(let R of h)if(!R.gone&&oe(x,R)<(R.r+.28)**2){z&&M>.38&&(x.vx*=-1.4,x.vz*=-1.4,x.vy=.32);let V=x.x-R.x,ue=x.z-R.z+(x.z>=R.z?.18:-.18),fe=Math.sqrt(V*V+ue*ue)||1;x.x=R.x+V/fe*(R.r+.29),x.z=R.z+ue/fe*(R.r+.29)}for(let R of f)if(!(oe(x,R)>=R.r*R.r)&&(R.k==="lava"&&N%5===0&&Ze(x,5),R.k==="pit"))if(M>.26)Ze(x,x.hp,-1);else{let V=x.x-R.x,ue=x.z-R.z,fe=Math.sqrt(V*V+ue*ue)||1;x.x=R.x+V/fe*(R.r+.02),x.z=R.z+ue/fe*(R.r+.02)}x.hp&&(c&&Math.abs(x.x)<1&&!u.some(R=>Math.abs(x.z-R)<1.35)&&(M>.33?(x.hp=0,x.dead=N,E.push([N,-1,x.id]),se++):x.x=Math.sign(x.x||1)*1.02),x.x=zi(Os(x.x,Bt(n.map,n.large)+.6)),x.z=zi(Os(x.z,s)))}for(;re<E.length;){let[x,M,G]=E[re++],R=T[G];if(g===5){ie(R,R,8,6);for(let V of Ie(T,R,5))V.vy=.5,V.vx+=(V.x-R.x)*.5,V.vz+=(V.z-R.z)*.5,Ze(V,32)}if(g===8&&M>=0&&R.speed&&T.length<($?222:194)&&(K(T[M].i,nt[28],R.x,R.z),Q("Infection spreads",R)),z){for(let V of h)!V.gone&&oe(V,R)<5&&(V.gone=!0,P.push({tick:N,x:V.x,z:V.z}),Q("Property damage!",V,4));for(let V of[...u])c&&u.length>1&&Math.abs(R.x)<2&&Math.abs(V-R.z)<1.7&&(u.splice(u.indexOf(V),1),D.push({tick:N,z:V}),Q("Bridge down!",{x:0,z:V},6))}}let S=U.map(x=>x.reduce((M,G)=>M+(G.hp>0&&(n.mode===2?G.r===13:G.dmg||G.r===12)?G.hp:0),0));if(z)for(let x of T)x.born===N&&x.hp&&n.mode!==2&&x.dmg&&(S[x.i]+=x.hp);if(n.mode===5){let x=U.map(M=>M.filter(G=>G.hp&&G.speed&&oe(G,{x:0,z:0})<9).length);x[0]!==x[1]&&F[+(x[1]>x[0])]++,t&&H.push([...F]),(Math.max(...F)>=150||N===600||(!S[0]||!S[1])&&F[0]!==F[1])&&(S=[...F],N<600&&(S[+(F[0]>F[1])]=0))}if(n.mode===6&&(S=U.map(x=>x.find(M=>M.leader)?.hp||0)),n.mode===12&&(S[0]=T[0].hp,N===450&&S[0]&&(S[1]=0)),N%2===0&&tt(),!S[0]||!S[1]||N===600){Ne=S[0]===S[1]?-1:S[0]>S[1]?0:1,(!S[0]||!S[1])&&(We=n.mode===2?"Keep fell":"Last squad standing"),n.mode===5&&(We="Hill control \xB7 "+F.map(x=>x/10+"s").join(" \u2013 ")),n.mode===6&&(We="Principal protection"),n.mode===12&&(We=S[0]?"School defended":"School fell"),N%2&&tt();break}}let et=T.reduce((U,j)=>U.damage>=j.damage?U:j);return{result:{...$?{roster:T.filter(U=>U.key).map(U=>({key:U.key,i:U.i,name:U.title,hp:U.hp,kills:U.kills,rival:T[U.threat]?.title||""}))}:{},winner:Ne,reason:We,tick:N,fallen:se,mvp:et.name,star:et.i,damage:et.damage,kills:et.kills,alive:[0,1].map(U=>T.filter(j=>j.i===U&&j.hp>0).length)},all:T,frames:C,timeline:H,events:E,bursts:B,show:v,hits:b,broken:D,wreck:P,rule:g}}function Tu(n,e=["Blue","Red"]){let{all:t,events:i,frames:s,show:r}=n,a=y=>(y.dead||n.result.tick)-y.born,o=i[0]?.[2],l,c=-1/0;for(let[y,m,p]of i){let T=t[m],C=t[p],E=T&&i.filter(([I,L])=>L===m&&I<=y&&I>y-12).length;T&&(T.cheers??=[],T.cheers.push(y),C.cost-T.cost>c&&(c=C.cost-T.cost,l=T));let B=T?E>1?E+"\xD7 KO \xB7 "+e[T.i]+"\u2019s "+T.name:T.name+" retires "+C.name:m===-1?C.name+" takes an unscheduled swim":C.name+" vs nature \xB7 nature wins";r.push({tick:y,id:p,label:B,rank:E>1?5+E:2})}let u=0,h,f=[!1,!1];s.forEach((y,m)=>{let p=[[],[]];y.forEach(([T,C,E,,,,,B],I)=>{let L=t[I];if(E&&p[L.i].push(I),B>.15){let w=s[m-1]?.[I]||y[I];L.airMiles=(L.airMiles||0)+Math.hypot(T-w[0],C-w[1]),B>u&&(u=B,h={tick:m*2,id:I,label:"Cleared for takeoff \xB7 "+L.name,rank:7})}});for(let T of[0,1])if(!f[T]&&p[T].length===1&&p[1-T].length>=2){f[T]=!0;let C=p[T][0];r.push({tick:m*2,id:C,label:"Against the odds \xB7 "+t[C].name+" vs "+p[1-T].length,rank:7})}}),h&&r.push(h);for(let[y,,,m,p,,T]of n.bursts)[7,8,9,23].includes(T)&&r.push({tick:y,x:m,z:p,label:{7:"Unscheduled fire drill",8:"Mind the landing",9:"Clear the corridor!",23:"Lightning interrupts PD"}[T],rank:4});r.sort((y,m)=>y.tick-m.tick||y.rank-m.rank),r.length||r.push({tick:Math.floor(n.result.tick/2),label:"The showdown",rank:1,id:0});let d=[];for(let y of[...r].sort((m,p)=>p.rank-m.rank))d.length<5&&!d.some(m=>Math.abs(m.tick-y.tick)<25)&&d.push(y);n.best=d[0],n.cuts=d.sort((y,m)=>y.tick-m.tick);let _=y=>t.reduce((m,p)=>y(p)>y(m)?p:m);n.awards=[["Employee of the Month",_(y=>y.kills)],["Frequent Flyer",h&&_(y=>y.airMiles||0)],["Paid to Do Nothing",_(y=>-y.damage)],["Workplace Incident",t[n.best.id]||t[o]],["Above My Pay Grade",c>0&&l],["Early Retirement",t[o]],["Outstanding Attendance",_(a)],["Budget Mismanagement",_(y=>y.cost/(1+y.damage))],["Needs More PD",_(y=>-y.kills*1e4-y.damage+1/(a(y)+1))]].filter(([,y])=>y)}var gl="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3eG1naWluZHpsd3Rnb3h0eGR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3ODMxMTgsImV4cCI6MjA5NDM1OTExOH0.Vr9dGi-m0uFA4aUiWwqLmUYoSZ7wIUkBD9epBUqmmhk";var b0="https://awxmgiindzlwtgoxtxdt.supabase.co";async function xl(n,e,t={}){let i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n)),s=Array.from(new Uint8Array(i),l=>l.toString(16).padStart(2,"0")).join(""),r=["getUser","new"].includes(e),a=await fetch(b0+(r?"/rest/v1/rpc/pd_play":"/functions/v1/pd-battles"),{method:"POST",headers:{apikey:gl,authorization:"Bearer "+gl,"content-type":"application/json"},body:JSON.stringify(r?{keyhash:s,op:e==="new"?"new":"get",arg:t}:{keyhash:s,op:e,...t})}),o=await a.json();if(!a.ok||o.error)throw Error(o.error||o.message||"Network error");return r?o.me:o}var S0=0,Eu=1,w0=2;var Ff=1,T0=2,Ei=3,ji=0,fn=1,Fn=2,Ji=0,ar=1,Au=2,Cu=3,Ru=4,E0=5,ys=100,A0=101,C0=102,R0=103,I0=104,P0=200,L0=201,D0=202,U0=203,$l=204,jl=205,N0=206,F0=207,O0=208,B0=209,k0=210,z0=211,V0=212,H0=213,G0=214,Kl=0,Ql=1,ec=2,hr=3,tc=4,nc=5,ic=6,sc=7,Bo=0,W0=1,X0=2,$i=0,q0=1,Y0=2,Z0=3,J0=4,$0=5,j0=6,K0=7;var Of=300,ur=301,fr=302,rc=303,ac=304,ko=306,oc=1e3,Ss=1001,lc=1002,Sn=1003,Q0=1004;var Na=1005;var li=1006,_l=1007;var ws=1008;var Ri=1009,Bf=1010,kf=1011,oa=1012,_h=1013,Ts=1014,ci=1015,_a=1016,vh=1017,yh=1018,dr=1020,zf=35902,Vf=1021,Hf=1022,Kn=1023,Gf=1024,Wf=1025,or=1026,pr=1027,Mh=1028,bh=1029,Xf=1030,Sh=1031;var wh=1033,ro=33776,ao=33777,oo=33778,lo=33779,cc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,Mc=37813,bc=37814,Sc=37815,wc=37816,Tc=37817,Ec=37818,Ac=37819,Cc=37820,Rc=37821,co=36492,Ic=36494,Pc=36495,qf=36283,Lc=36284,Dc=36285,Uc=36286;var ho=2300,Nc=2301,vl=2302,Iu=2400,Pu=2401,Lu=2402;var ep=3200,Th=3201;var Eh=0,tp=1,Zi="",Nn="srgb",br="srgb-linear",zo="linear",_t="srgb";var Hs=7680;var Du=519,np=512,ip=513,sp=514,Yf=515,rp=516,ap=517,op=518,lp=519,Uu=35044;var Nu="300 es",Ai=2e3,uo=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,na=Math.PI/180,la=180/Math.PI;function Sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Zt(n,e,t){return Math.max(e,Math.min(t,n))}function Ah(n,e){return(n%e+e)%e}function cp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function hp(n,e,t){return n!==e?(t-n)/(e-n):0}function ia(n,e,t){return(1-t)*n+t*e}function up(n,e,t,i){return ia(n,e,1-Math.exp(-t*i))}function fp(n,e=1){return e-Math.abs(Ah(n,e*2)-e)}function dp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gp(n,e){return n+Math.random()*(e-n)}function xp(n){return n*(.5-Math.random())}function _p(n){n!==void 0&&(Fu=n);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(n){return n*na}function yp(n){return n*la}function Mp(n){return(n&n-1)===0&&n!==0}function bp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ir(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zf={DEG2RAD:na,RAD2DEG:la,generateUUID:Sr,clamp:Zt,euclideanModulo:Ah,mapLinear:cp,inverseLerp:hp,lerp:ia,damp:up,pingpong:fp,smoothstep:dp,smootherstep:pp,randInt:mp,randFloat:gp,randFloatSpread:xp,seededRandom:_p,degToRad:vp,radToDeg:yp,isPowerOfTwo:Mp,ceilPowerOfTwo:bp,floorPowerOfTwo:Sp,setQuaternionFromProperEuler:wp,normalize:cn,denormalize:ir},Re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],_=i[8],y=s[0],m=s[3],p=s[6],T=s[1],C=s[4],E=s[7],B=s[2],I=s[5],L=s[8];return r[0]=a*y+o*T+l*B,r[3]=a*m+o*C+l*I,r[6]=a*p+o*E+l*L,r[1]=c*y+u*T+h*B,r[4]=c*m+u*C+h*I,r[7]=c*p+u*E+h*L,r[2]=f*y+d*T+_*B,r[5]=f*m+d*C+_*I,r[8]=f*p+d*E+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,_=t*h+i*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Ke;function Jf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tp(){let n=fo("canvas");return n.style.display="block",n}var Ou={};function ea(n){n in Ou||(Ou[n]=!0,console.warn(n))}function Ep(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ap(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Cp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:br,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zi?zo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bu=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],zu=[.3127,.329],Vu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[br]:{primaries:Bu,whitePoint:zu,transfer:zo,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:Bu,whitePoint:zu,transfer:_t,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});var Gs,Fc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=fo("canvas")),Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rp=0,po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ml(s[a].image)):r.push(Ml(s[a]))}else r=Ml(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ip=0,Tn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ss,s=Ss,r=li,a=ws,o=Kn,l=Ri,c=n.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Sr(),this.name="",this.source=new po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oc:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oc:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Of;Tn.DEFAULT_ANISOTROPY=1;var Ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,E=(d+1)/2,B=(p+1)/2,I=(u+f)/4,L=(h+y)/4,w=(_+m)/4;return C>E&&C>B?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=I/i,r=L/i):E>B?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=I/s,r=w/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=L/r,s=w/r),this.set(i,s,r,t),this}let T=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(h-y)/T,this.z=(f-u)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new po(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Oc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mo=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],_=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=y;return}if(h!==y||l!==f||c!==d||u!==_){let m=1-o,p=l*f+c*d+u*_+h*y,T=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){let B=Math.sqrt(C),I=Math.atan2(B,p*T);m=Math.sin(m*I)/B,o=Math.sin(o*I)/B}let E=o*T;if(l=l*m+f*E,c=c*m+d*E,u=u*m+_*E,h=h*m+y*E,m===1-o){let B=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=B,c*=B,u*=B,h*=B}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-o*d,e[t+2]=c*_+u*d+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new X,Gu=new En,Pi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Oa.subVectors(this.max,Zr),Ws.subVectors(e.a,Zr),Xs.subVectors(e.b,Zr),qs.subVectors(e.c,Zr),Hi.subVectors(Xs,Ws),Gi.subVectors(qs,Xs),ds.subVectors(Ws,qs);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return!Sl(t,Ws,Xs,qs,Oa)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,Ws,Xs,qs,Oa))?!1:(Ba.crossVectors(Hi,Gi),t=[Ba.x,Ba.y,Ba.z],Sl(t,Ws,Xs,qs,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new X,new X,new X,new X,new X,new X,new X,new X],Zn=new X,Fa=new Pi,Ws=new X,Xs=new X,qs=new X,Hi=new X,Gi=new X,ds=new X,Zr=new X,Oa=new X,Ba=new X,ps=new X;function Sl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ps.fromArray(n,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Pp=new Pi,Jr=new X,wl=new X,Es=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(wl)),this.expandByPoint(Jr.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new X,Tl=new X,ka=new X,Wi=new X,El=new X,za=new X,Al=new X,go=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tl.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Tl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Wi.dot(this.direction),l=-Wi.dot(ka),c=Wi.lengthSq(),u=Math.abs(1-a*a),h,f,d,_;if(u>0)if(h=a*l-o,f=a*o-l,_=r*u,h>=0)if(f>=-_)if(f<=_){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Tl).addScaledVector(ka,f),d}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,s,r){El.subVectors(t,e),za.subVectors(i,e),Al.crossVectors(El,za);let a=this.direction.dot(Al),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,e);let l=o*this.direction.dot(za.crossVectors(Wi,za));if(l<0)return null;let c=o*this.direction.dot(El.cross(Wi));if(c<0||l+c>a)return null;let u=-o*Wi.dot(Al);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,d,_,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,d,_,y,m)}set(e,t,i,s,r,a,o,l,c,u,h,f,d,_,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,_=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,_=c*u,y=c*h;t[0]=f+y*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-_,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,_=c*u,y=c*h;t[0]=f-y*o,t[4]=-a*h,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,_=o*u,y=o*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=y-f*h,t[8]=_*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*l,d=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=a*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Dp)}lookAt(e,t,i){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Xi.crossVectors(i,vn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Xi.crossVectors(i,vn)),Xi.normalize(),Va.crossVectors(vn,Xi),s[0]=Xi.x,s[4]=Va.x,s[8]=vn.x,s[1]=Xi.y,s[5]=Va.y,s[9]=vn.y,s[2]=Xi.z,s[6]=Va.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],_=i[2],y=i[6],m=i[10],p=i[14],T=i[3],C=i[7],E=i[11],B=i[15],I=s[0],L=s[4],w=s[8],g=s[12],v=s[1],b=s[5],P=s[9],D=s[13],k=s[2],$=s[6],F=s[10],H=s[14],z=s[3],Q=s[7],re=s[11],N=s[15];return r[0]=a*I+o*v+l*k+c*z,r[4]=a*L+o*b+l*$+c*Q,r[8]=a*w+o*P+l*F+c*re,r[12]=a*g+o*D+l*H+c*N,r[1]=u*I+h*v+f*k+d*z,r[5]=u*L+h*b+f*$+d*Q,r[9]=u*w+h*P+f*F+d*re,r[13]=u*g+h*D+f*H+d*N,r[2]=_*I+y*v+m*k+p*z,r[6]=_*L+y*b+m*$+p*Q,r[10]=_*w+y*P+m*F+p*re,r[14]=_*g+y*D+m*H+p*N,r[3]=T*I+C*v+E*k+B*z,r[7]=T*L+C*b+E*$+B*Q,r[11]=T*w+C*P+E*F+B*re,r[15]=T*g+C*D+E*H+B*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],y=e[7],m=e[11],p=e[15];return _*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*d-i*l*d)+y*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+m*(+t*c*h-t*o*d-r*a*h+i*a*d+r*o*u-i*c*u)+p*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],y=e[13],m=e[14],p=e[15],T=h*m*c-y*f*c+y*l*d-o*m*d-h*l*p+o*f*p,C=_*f*c-u*m*c-_*l*d+a*m*d+u*l*p-a*f*p,E=u*y*c-_*h*c+_*o*d-a*y*d-u*o*p+a*h*p,B=_*h*l-u*y*l-_*o*f+a*y*f+u*o*m-a*h*m,I=t*T+i*C+s*E+r*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=T*L,e[1]=(y*f*r-h*m*r-y*s*d+i*m*d+h*s*p-i*f*p)*L,e[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*p+i*l*p)*L,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*d-i*l*d)*L,e[4]=C*L,e[5]=(u*m*r-_*f*r+_*s*d-t*m*d-u*s*p+t*f*p)*L,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*p-t*l*p)*L,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*d+t*l*d)*L,e[8]=E*L,e[9]=(_*h*r-u*y*r-_*i*d+t*y*d+u*i*p-t*h*p)*L,e[10]=(a*y*r-_*o*r+_*i*c-t*y*c-a*i*p+t*o*p)*L,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*d-t*o*d)*L,e[12]=B*L,e[13]=(u*y*s-_*h*s+_*i*f-t*y*f-u*i*m+t*h*m)*L,e[14]=(_*o*s-a*y*s-_*i*l+t*y*l+a*i*m-t*o*m)*L,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,_=r*h,y=a*u,m=a*h,p=o*h,T=l*c,C=l*u,E=l*h,B=i.x,I=i.y,L=i.z;return s[0]=(1-(y+p))*B,s[1]=(d+E)*B,s[2]=(_-C)*B,s[3]=0,s[4]=(d-E)*I,s[5]=(1-(f+p))*I,s[6]=(m+T)*I,s[7]=0,s[8]=(_+C)*L,s[9]=(m-T)*L,s[10]=(1-(f+y))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),a=Ys.set(s[4],s[5],s[6]).length(),o=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let c=1/r,u=1/a,h=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ai){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,_;if(o===Ai)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===uo)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ai){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,d=(i+s)*u,_,y;if(o===Ai)_=(a+r)*h,y=-2*h;else if(o===uo)_=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new X,Jn=new mt,Lp=new X(0,0,0),Dp=new X(1,1,1),Xi=new X,Va=new X,vn=new X,Wu=new mt,Xu=new En,rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,qu=new X,Zs=new En,Si=new mt,Ha=new X,$r=new X,Np=new X,Fp=new En,Yu=new X(1,0,0),Zu=new X(0,1,0),Ju=new X(0,0,1),$u={type:"added"},Op={type:"removed"},Js={type:"childadded",child:null},Cl={type:"childremoved",child:null},jt=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new rn,i=new En,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ke}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Yu,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yu,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt($r,Ha,this.up):Si.lookAt(Ha,$r,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Si),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($u),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($u),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};jt.DEFAULT_UP=new X(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new X,wi=new X,Rl=new X,Ti=new X,$s=new X,js=new X,ju=new X,Il=new X,Pl=new X,Ll=new X,Dl=new Ft,Ul=new Ft,Nl=new Ft,Ms=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$n.subVectors(s,t),wi.subVectors(i,t),Rl.subVectors(e,t);let a=$n.dot($n),o=$n.dot(wi),l=$n.dot(Rl),c=wi.dot(wi),u=wi.dot(Rl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Dl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Ul,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(e,t,i,s){return $n.subVectors(i,t),wi.subVectors(e,t),$n.cross(wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),$n.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,i),js.subVectors(r,i),Il.subVectors(e,i);let l=$s.dot(Il),c=js.dot(Il);if(l<=0&&c<=0)return t.copy(i);Pl.subVectors(e,s);let u=$s.dot(Pl),h=js.dot(Pl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector($s,a);Ll.subVectors(e,r);let d=$s.dot(Ll),_=js.dot(Ll);if(_>=0&&d<=_)return t.copy(r);let y=d*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(js,o);let m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return ju.subVectors(r,s),o=(h-u)/(h-u+(d-_)),t.copy(s).addScaledVector(ju,o);let p=1/(m+y+f);return a=y*p,o=f*p,t.copy(i).addScaledVector($s,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=Ah(e,1),t=Zt(t,0,1),i=Zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fl(a,r,e+1/3),this.g=Fl(a,r,e),this.b=Fl(a,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let i=$f[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return ot.fromWorkingColorSpace(sn.copy(this),e),Math.round(Zt(sn.r*255,0,255))*65536+Math.round(Zt(sn.g*255,0,255))*256+Math.round(Zt(sn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(sn.copy(this),t);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Nn){ot.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,s=sn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Ga);let i=ia(qi.h,Ga.h,t),s=ia(qi.s,Ga.s,t),r=ia(qi.l,Ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new qe;qe.NAMES=$f;var Bp=0,Qi=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Sr(),this.name="",this.blending=ar,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=jl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xo=class extends Qi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new X,Wa=new Re,wn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uu,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ir(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uu&&(e.usage=this.usage),e}};var _o=class extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vo=class extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Dt=class extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},kp=0,Un=new mt,Ol=new jt,Ks=new X,yn=new Pi,jr=new Pi,Yt=new X,An=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jf(e)?vo:_o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(yn.min,jr.min),yn.expandByPoint(Yt),Yt.addVectors(yn.max,jr.max),yn.expandByPoint(Yt)):(yn.expandByPoint(jr.min),yn.expandByPoint(jr.max))}yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yt.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(e,c),Yt.add(Ks)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new X,l[w]=new X;let c=new X,u=new X,h=new X,f=new Re,d=new Re,_=new Re,y=new X,m=new X;function p(w,g,v){c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,g),h.fromBufferAttribute(i,v),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,g),_.fromBufferAttribute(r,v),u.sub(c),h.sub(c),d.sub(f),_.sub(f);let b=1/(d.x*_.y-_.x*d.y);isFinite(b)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(b),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(b),o[w].add(y),o[g].add(y),o[v].add(y),l[w].add(m),l[g].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,g=T.length;w<g;++w){let v=T[w],b=v.start,P=v.count;for(let D=b,k=b+P;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let C=new X,E=new X,B=new X,I=new X;function L(w){B.fromBufferAttribute(s,w),I.copy(B);let g=o[w];C.copy(g),C.sub(B.multiplyScalar(B.dot(g))).normalize(),E.crossVectors(I,g);let b=E.dot(l[w])<0?-1:1;a.setXYZW(w,C.x,C.y,C.z,b)}for(let w=0,g=T.length;w<g;++w){let v=T[w],b=v.start,P=v.count;for(let D=b,k=b+P;D<k;D+=3)L(e.getX(D+0)),L(e.getX(D+1)),L(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,h=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let p=0;p<u;p++)f[_++]=c[d++]}return new wn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ku=new mt,ms=new go,Xa=new Es,Qu=new X,qa=new X,Ya=new X,Za=new X,Bl=new X,Ja=new X,ef=new X,$a=new X,bn=class extends jt{constructor(e=new An,t=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Bl.fromBufferAttribute(h,e),a?Ja.addScaledVector(Bl,u):Ja.addScaledVector(Bl.sub(t),u))}t.add(Ja)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Xa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Xa,Qu)===null||ms.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Ku),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let m=f[_],p=a[m.materialIndex],T=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=T,B=C;E<B;E+=3){let I=o.getX(E),L=o.getX(E+1),w=o.getX(E+2);s=ja(this,p,e,i,c,u,h,I,L,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=_,p=y;m<p;m+=3){let T=o.getX(m),C=o.getX(m+1),E=o.getX(m+2);s=ja(this,a,e,i,c,u,h,T,C,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let m=f[_],p=a[m.materialIndex],T=Math.max(m.start,d.start),C=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=T,B=C;E<B;E+=3){let I=E,L=E+1,w=E+2;s=ja(this,p,e,i,c,u,h,I,L,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=_,p=y;m<p;m+=3){let T=m,C=m+1,E=m+2;s=ja(this,a,e,i,c,u,h,T,C,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zp(n,e,t,i,s,r,a,o){let l;if(e.side===fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;$a.copy(o),$a.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:n}}function ja(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,qa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,Za);let u=zp(n,e,t,i,qa,Ya,Za,ef);if(u){let h=new X;Ms.getBarycoord(ef,qa,Ya,Za,h),s&&(u.uv=Ms.getInterpolatedAttribute(s,o,l,c,h,new Re)),r&&(u.uv1=Ms.getInterpolatedAttribute(r,o,l,c,h,new Re)),a&&(u.normal=Ms.getInterpolatedAttribute(a,o,l,c,h,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};Ms.getNormal(qa,Ya,Za,f.normal),u.face=f,u.barycoord=h}return u}var As=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function _(y,m,p,T,C,E,B,I,L,w,g){let v=E/L,b=B/w,P=E/2,D=B/2,k=I/2,$=L+1,F=w+1,H=0,z=0,Q=new X;for(let re=0;re<F;re++){let N=re*b-D;for(let Ne=0;Ne<$;Ne++){let We=Ne*v-P;Q[y]=We*T,Q[m]=N*C,Q[p]=k,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[p]=I>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Ne/L),h.push(1-re/w),H+=1}}for(let re=0;re<w;re++)for(let N=0;N<L;N++){let Ne=f+N+$*re,We=f+N+$*(re+1),se=f+(N+1)+$*(re+1),K=f+(N+1)+$*re;l.push(Ne,We,K),l.push(We,se,K),z+=6}o.addGroup(d,z,g),d+=z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=mr(n[t]);for(let s in i)e[s]=i[s]}return e}function Vp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Hp={clone:mr,merge:hn},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Qi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=Vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new X,tf=new Re,nf=new Re,Mn=class extends yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,kc=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Qs,er,e,t);r.layers=this.layers,this.add(r);let a=new Mn(Qs,er,e,t);a.layers=this.layers,this.add(a);let o=new Mn(Qs,er,e,t);o.layers=this.layers,this.add(o);let l=new Mn(Qs,er,e,t);l.layers=this.layers,this.add(l);let c=new Mn(Qs,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Mo=class extends Tn{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Mo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Ji});r.uniforms.tEquirect.value=t;let a=new bn(s,r),o=t.minFilter;return t.minFilter===ws&&(t.minFilter=li),new kc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},kl=new X,Xp=new X,qp=new Ke,jn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=kl.subVectors(i,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(kl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qp.getNormalMatrix(e),s=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Es,Ka=new X,ha=class{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],_=s[9],y=s[10],m=s[11],p=s[12],T=s[13],C=s[14],E=s[15];if(i[0].setComponents(l-r,f-c,m-d,E-p).normalize(),i[1].setComponents(l+r,f+c,m+d,E+p).normalize(),i[2].setComponents(l+a,f+u,m+_,E+T).normalize(),i[3].setComponents(l-a,f-u,m-_,E-T).normalize(),i[4].setComponents(l-o,f-h,m-y,E-C).normalize(),t===Ai)i[5].setComponents(l+o,f+h,m+y,E+C).normalize();else if(t===uo)i[5].setComponents(o,h,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Yp(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],y=h[d];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bo=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],_=[],y=[],m=[];for(let p=0;p<u;p++){let T=p*f-a;for(let C=0;C<c;C++){let E=C*h-r;_.push(E,-T,0),y.push(0,0,1),m.push(C/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let C=T+c*p,E=T+c*(p+1),B=T+1+c*(p+1),I=T+1+c*p;d.push(C,E,I),d.push(E,B,I)}this.setIndex(d),this.setAttribute("position",new Dt(_,3)),this.setAttribute("normal",new Dt(y,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,_m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,Ym=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,t1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,y1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,T1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Zp,alphahash_pars_fragment:Jp,alphamap_fragment:$p,alphamap_pars_fragment:jp,alphatest_fragment:Kp,alphatest_pars_fragment:Qp,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:am,iridescence_fragment:om,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,cube_uv_reflection_fragment:_m,defaultnormal_vertex:vm,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:bm,emissivemap_pars_fragment:Sm,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Em,envmap_common_pars_fragment:Am,envmap_pars_fragment:Cm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:km,lights_toon_fragment:Vm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Jm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:Qm,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:ag,morphcolor_vertex:og,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:vg,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Sg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Eg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Pg,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:kg,tonemapping_pars_fragment:zg,transmission_fragment:Vg,transmission_pars_fragment:Hg,uv_pars_fragment:Gg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:$g,cube_vert:jg,cube_frag:Kg,depth_vert:Qg,depth_frag:e1,distanceRGBA_vert:t1,distanceRGBA_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:a1,meshbasic_vert:o1,meshbasic_frag:l1,meshlambert_vert:c1,meshlambert_frag:h1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:x1,meshphysical_frag:_1,meshtoon_vert:v1,meshtoon_frag:y1,points_vert:M1,points_frag:b1,shadow_vert:S1,shadow_frag:w1,sprite_vert:T1,sprite_frag:E1},be={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},oi={basic:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new qe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:hn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:hn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new qe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:hn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:hn([be.points,be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:hn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:hn([be.common,be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:hn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:hn([be.sprite,be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:hn([be.common,be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:hn([be.lights,be.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};oi.physical={uniforms:hn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Qa={r:0,b:0,g:0},xs=new rn,A1=new mt;function C1(n,e,t,i,s,r,a){let o=new qe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function _(T){let C=T.isScene===!0?T.background:null;return C&&C.isTexture&&(C=(T.backgroundBlurriness>0?t:e).get(C)),C}function y(T){let C=!1,E=_(T);E===null?p(o,l):E&&E.isColor&&(p(E,1),C=!0);let B=n.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,C){let E=_(C);E&&(E.isCubeTexture||E.mapping===ko)?(u===void 0&&(u=new bn(new As(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:mr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xs.copy(C.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(xs)),u.material.toneMapped=ot.getTransfer(E.colorSpace)!==_t,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new bn(new bo(2,2),new hi({name:"BackgroundMaterial",uniforms:mr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=ot.getTransfer(E.colorSpace)!==_t,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,C){T.getRGB(Qa,jf(n)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,C,a)}return{getClearColor:function(){return o},setClearColor:function(T,C=1){o.set(T),l=C,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:y,addToRenderList:m}}function R1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(v,b,P,D,k){let $=!1,F=h(D,P,b);r!==F&&(r=F,c(r.object)),$=d(v,D,P,k),$&&_(v,D,P,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,E(v,b,P,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,b,P){let D=P.wireframe===!0,k=i[v.id];k===void 0&&(k={},i[v.id]=k);let $=k[b.id];$===void 0&&($={},k[b.id]=$);let F=$[D];return F===void 0&&(F=f(l()),$[D]=F),F}function f(v){let b=[],P=[],D=[];for(let k=0;k<t;k++)b[k]=0,P[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:D,object:v,attributes:{},index:null}}function d(v,b,P,D){let k=r.attributes,$=b.attributes,F=0,H=P.getAttributes();for(let z in H)if(H[z].location>=0){let re=k[z],N=$[z];if(N===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(N=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(N=v.instanceColor)),re===void 0||re.attribute!==N||N&&re.data!==N.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function _(v,b,P,D){let k={},$=b.attributes,F=0,H=P.getAttributes();for(let z in H)if(H[z].location>=0){let re=$[z];re===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(re=v.instanceColor));let N={};N.attribute=re,re&&re.data&&(N.data=re.data),k[z]=N,F++}r.attributes=k,r.attributesNum=F,r.index=D}function y(){let v=r.newAttributes;for(let b=0,P=v.length;b<P;b++)v[b]=0}function m(v){p(v,0)}function p(v,b){let P=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;P[v]=1,D[v]===0&&(n.enableVertexAttribArray(v),D[v]=1),k[v]!==b&&(n.vertexAttribDivisor(v,b),k[v]=b)}function T(){let v=r.newAttributes,b=r.enabledAttributes;for(let P=0,D=b.length;P<D;P++)b[P]!==v[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function C(v,b,P,D,k,$,F){F===!0?n.vertexAttribIPointer(v,b,P,k,$):n.vertexAttribPointer(v,b,P,D,k,$)}function E(v,b,P,D){y();let k=D.attributes,$=P.getAttributes(),F=b.defaultAttributeValues;for(let H in $){let z=$[H];if(z.location>=0){let Q=k[H];if(Q===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){let re=Q.normalized,N=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;let We=Ne.buffer,se=Ne.type,K=Ne.bytesPerElement,oe=se===n.INT||se===n.UNSIGNED_INT||Q.gpuType===_h;if(Q.isInterleavedBufferAttribute){let ie=Q.data,q=ie.stride,me=Q.offset;if(ie.isInstancedInterleavedBuffer){for(let Ie=0;Ie<z.locationSize;Ie++)p(z.location+Ie,ie.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ie=0;Ie<z.locationSize;Ie++)m(z.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,We);for(let Ie=0;Ie<z.locationSize;Ie++)C(z.location+Ie,N/z.locationSize,se,re,q*K,(me+N/z.locationSize*Ie)*K,oe)}else{if(Q.isInstancedBufferAttribute){for(let ie=0;ie<z.locationSize;ie++)p(z.location+ie,Q.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ie=0;ie<z.locationSize;ie++)m(z.location+ie);n.bindBuffer(n.ARRAY_BUFFER,We);for(let ie=0;ie<z.locationSize;ie++)C(z.location+ie,N/z.locationSize,se,re,N*K,N/z.locationSize*ie*K,oe)}}else if(F!==void 0){let re=F[H];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(z.location,re);break;case 3:n.vertexAttrib3fv(z.location,re);break;case 4:n.vertexAttrib4fv(z.location,re);break;default:n.vertexAttrib1fv(z.location,re)}}}}T()}function B(){w();for(let v in i){let b=i[v];for(let P in b){let D=b[P];for(let k in D)u(D[k].object),delete D[k];delete b[P]}delete i[v]}}function I(v){if(i[v.id]===void 0)return;let b=i[v.id];for(let P in b){let D=b[P];for(let k in D)u(D[k].object),delete D[k];delete b[P]}delete i[v.id]}function L(v){for(let b in i){let P=i[b];if(P[v.id]===void 0)continue;let D=P[v.id];for(let k in D)u(D[k].object),delete D[k];delete P[v.id]}}function w(){g(),a=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:g,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function I1(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)a(c[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let _=0;for(let y=0;y<h;y++)_+=u[y]*f[y];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function P1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Kn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let w=L===_a&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ri&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ci&&!w)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:E,vertexTextures:B,maxSamples:I}}function L1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new jn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let T=r?0:i,C=T*4,E=p.clippingState||null;l.value=E,E=u(_,f,C,d);for(let B=0;B!==C;++B)E[B]=t[B];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,_){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let p=d+y*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,E=d;C!==y;++C,E+=4)a.copy(h[C]).applyMatrix4(T,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function D1(n){let e=new WeakMap;function t(a,o){return o===rc?a.mapping=ur:o===ac&&(a.mapping=fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===rc||o===ac)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zc(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var gr=class extends yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sr=4,sf=[.125,.215,.35,.446,.526,.582],bs=20,zl=new gr,rf=new qe,Vl=null,Hl=0,Gl=0,Wl=!1,vs=(1+Math.sqrt(5))/2,tr=1/vs,af=[new X(-vs,tr,0),new X(vs,tr,0),new X(-tr,0,vs),new X(tr,0,vs),new X(0,vs,-tr),new X(0,vs,tr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],So=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Vl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Hl,Gl),this._renderer.xr.enabled=Wl,e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:_a,format:Kn,colorSpace:br,depthBuffer:!1},s=of(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U1(r)),this._blurMaterial=N1(r,e,t)}return s}_compileMaterial(e){let t=new bn(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,i,s){let o=new Mn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(rf),u.toneMapping=$i,u.autoClear=!1;let d=new xo({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),_=new bn(new As,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(rf),y=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):T===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let C=this._cubeSize;eo(s,T*C,p>2?C:0,C,C),u.setRenderTarget(s),y&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ur||e.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new bn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;eo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,zl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=af[(s-r-1)%af.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new bn(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),y=r/_,m=isFinite(r)?1+Math.floor(u*y):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],T=0;for(let L=0;L<bs;++L){let w=L/y,g=Math.exp(-w*w/2);p.push(g),L===0?T+=g:L<m&&(T+=2*g)}for(let L=0;L<p.length;L++)p[L]=p[L]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:C}=this;f.dTheta.value=_,f.mipInt.value=C-i;let E=this._sizeLods[s],B=3*E*(s>C-sr?s-C+sr:0),I=4*(this._cubeSize-E);eo(t,B,I,3*E,2*E),l.setRenderTarget(t),l.render(h,zl)}};function U1(n){let e=[],t=[],i=[],s=n,r=n-sr+1+sf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-sr?l=sf[a-n+sr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,y=3,m=2,p=1,T=new Float32Array(y*_*d),C=new Float32Array(m*_*d),E=new Float32Array(p*_*d);for(let I=0;I<d;I++){let L=I%3*2/3-1,w=I>2?0:-1,g=[L,w,0,L+2/3,w,0,L+2/3,w+1,0,L,w,0,L+2/3,w+1,0,L,w+1,0];T.set(g,y*_*I),C.set(f,m*_*I);let v=[I,I,I,I,I,I];E.set(v,p*_*I)}let B=new An;B.setAttribute("position",new wn(T,y)),B.setAttribute("uv",new wn(C,m)),B.setAttribute("faceIndex",new wn(E,p)),e.push(B),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function of(n,e,t){let i=new Ii(n,e,t);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function N1(n,e,t){let i=new Float32Array(bs),s=new X(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function lf(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function cf(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function F1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===rc||l===ac,u=l===ur||l===fr;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new So(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new So(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function O1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ea("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function B1(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);for(let _ in f.morphAttributes){let y=f.morphAttributes[_];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let _ in f)e.update(f[_],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let _ in d){let y=d[_];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,_=h.attributes.position,y=0;if(d!==null){let T=d.array;y=d.version;for(let C=0,E=T.length;C<E;C+=3){let B=T[C+0],I=T[C+1],L=T[C+2];f.push(B,I,I,L,L,B)}}else if(_!==void 0){let T=_.array;y=_.version;for(let C=0,E=T.length/3-1;C<E;C+=3){let B=C+0,I=C+1,L=C+2;f.push(B,I,I,L,L,B)}}else return;let m=new(Jf(f)?vo:_o)(f,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function k1(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,_){_!==0&&(n.drawElementsInstanced(i,d,r,f*a,_),t.update(d,i,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,i,1)}function h(f,d,_,y){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,_);let p=0;for(let T=0;T<_;T++)p+=d[T]*y[T];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function z1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function V1(n,e,t){let i=new WeakMap,s=new Ft;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let g=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",g)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],C=0;d===!0&&(C=1),_===!0&&(C=2),y===!0&&(C=3);let E=o.attributes.position.count*C,B=1;E>e.maxTextureSize&&(B=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let I=new Float32Array(E*B*4*h),L=new mo(I,E,B,h);L.type=ci,L.needsUpdate=!0;let w=C*4;for(let v=0;v<h;v++){let b=m[v],P=p[v],D=T[v],k=E*B*4*v;for(let $=0;$<b.count;$++){let F=$*w;d===!0&&(s.fromBufferAttribute(b,$),I[k+F+0]=s.x,I[k+F+1]=s.y,I[k+F+2]=s.z,I[k+F+3]=0),_===!0&&(s.fromBufferAttribute(P,$),I[k+F+4]=s.x,I[k+F+5]=s.y,I[k+F+6]=s.z,I[k+F+7]=0),y===!0&&(s.fromBufferAttribute(D,$),I[k+F+8]=s.x,I[k+F+9]=s.y,I[k+F+10]=s.z,I[k+F+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:L,size:new Re(E,B)},i.set(o,f),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function H1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var wo=class extends Tn{constructor(e,t,i,s,r,a,o,l,c,u=or){if(u!==or&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===or&&(i=Ts),i===void 0&&u===pr&&(i=dr),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qf=new Tn,hf=new wo(1,1),ed=new mo,td=new Bc,nd=new Mo,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vo(n,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function G1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function Y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),Ht(t,i)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),Ht(t,i)}}function J1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),Ht(t,i)}}function $1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hf.compareFunction=Yf,r=hf):r=Qf,t.setTexture2D(e||r,s)}function rx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||td,s)}function ax(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nd,s)}function ox(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ed,s)}function lx(n){switch(n){case 5126:return G1;case 35664:return W1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return j1;case 35668:case 35672:return K1;case 35669:case 35673:return Q1;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}function cx(n,e){n.uniform1fv(this.addr,e)}function hx(n,e){let t=wr(e,this.size,2);n.uniform2fv(this.addr,t)}function ux(n,e){let t=wr(e,this.size,3);n.uniform3fv(this.addr,t)}function fx(n,e){let t=wr(e,this.size,4);n.uniform4fv(this.addr,t)}function dx(n,e){let t=wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function px(n,e){let t=wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mx(n,e){let t=wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gx(n,e){n.uniform1iv(this.addr,e)}function xx(n,e){n.uniform2iv(this.addr,e)}function _x(n,e){n.uniform3iv(this.addr,e)}function vx(n,e){n.uniform4iv(this.addr,e)}function yx(n,e){n.uniform1uiv(this.addr,e)}function Mx(n,e){n.uniform2uiv(this.addr,e)}function bx(n,e){n.uniform3uiv(this.addr,e)}function Sx(n,e){n.uniform4uiv(this.addr,e)}function wx(n,e,t){let i=this.cache,s=e.length,r=Vo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Qf,r[a])}function Tx(n,e,t){let i=this.cache,s=e.length,r=Vo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||td,r[a])}function Ex(n,e,t){let i=this.cache,s=e.length,r=Vo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nd,r[a])}function Ax(n,e,t){let i=this.cache,s=e.length,r=Vo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ed,r[a])}function Cx(n){switch(n){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return Mx;case 36295:return bx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Ax}}var Vc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}},Hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cx(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function gf(n,e){n.seq.push(e),n.map[e.id]=e}function Rx(n,e,t){let i=n.name,s=i.length;for(Xl.lastIndex=0;;){let r=Xl.exec(i),a=Xl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gf(t,c===void 0?new Vc(o,n,e):new Hc(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Gc(o),gf(t,h)),t=h}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Rx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ix=37297,Px=0;function Lx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var _f=new Ke;function Dx(n){ot._getMatrix(_f,ot.workingColorSpace,n);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case zo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Lx(n.getShaderSource(e),a)}else return s}function Ux(n,e){let t=Dx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nx(n,e){let t;switch(e){case q0:t="Linear";break;case Y0:t="Reinhard";break;case Z0:t="Cineon";break;case J0:t="ACESFilmic";break;case j0:t="AgX";break;case K0:t="Neutral";break;case $0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var to=new X;function Fx(){ot.getLuminanceCoefficients(to);let n=to.x.toFixed(4),e=to.y.toFixed(4),t=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Bx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ta(n){return n!==""}function yf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(zx,Hx)}var Vx=new Map;function Hx(n,e){let t=Qe[e];if(t===void 0){let i=Vx.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wc(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(Gx,Wx)}function Wx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Xx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ff?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===T0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function qx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case fr:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(e="ENVMAP_MODE_REFRACTION"),e}function Zx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bo:e="ENVMAP_BLENDING_MULTIPLY";break;case W0:e="ENVMAP_BLENDING_MIX";break;case X0:e="ENVMAP_BLENDING_ADD";break}return e}function Jx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $x(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Xx(t),c=qx(t),u=Yx(t),h=Zx(t),f=Jx(t),d=Ox(t),_=Bx(r),y=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Qe.tonemapping_pars_fragment:"",t.toneMapping!==$i?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Ux("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=Wc(a),a=yf(a,t),a=Mf(a,t),o=Wc(o),o=yf(o,t),o=Mf(o,t),a=bf(a),o=bf(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=T+m+a,E=T+p+o,B=xf(s,s.VERTEX_SHADER,C),I=xf(s,s.FRAGMENT_SHADER,E);s.attachShader(y,B),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(b){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(y).trim(),D=s.getShaderInfoLog(B).trim(),k=s.getShaderInfoLog(I).trim(),$=!0,F=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,B,I);else{let H=vf(s,B,"vertex"),z=vf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+H+`
`+z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||k==="")&&(F=!1);F&&(b.diagnostics={runnable:$,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(B),s.deleteShader(I),w=new cr(s,y),g=kx(s,y)}let w;this.getUniforms=function(){return w===void 0&&L(this),w};let g;this.getAttributes=function(){return g===void 0&&L(this),g};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Ix)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=B,this.fragmentShader=I,this}var jx=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new qc(e),t.set(e,i)),i}},qc=class{constructor(e){this.id=jx++,this.code=e,this.usedTimes=0}};function Kx(n,e,t,i,s,r,a){let o=new ca,l=new Xc,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,v,b,P,D){let k=P.fog,$=D.geometry,F=g.isMeshStandardMaterial?P.environment:null,H=(g.isMeshStandardMaterial?t:e).get(g.envMap||F),z=H&&H.mapping===ko?H.image.height:null,Q=_[g.type];g.precision!==null&&(d=s.getMaxPrecision(g.precision),d!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,N=re!==void 0?re.length:0,Ne=0;$.morphAttributes.position!==void 0&&(Ne=1),$.morphAttributes.normal!==void 0&&(Ne=2),$.morphAttributes.color!==void 0&&(Ne=3);let We,se,K,oe;if(Q){let xt=oi[Q];We=xt.vertexShader,se=xt.fragmentShader}else We=g.vertexShader,se=g.fragmentShader,l.update(g),K=l.getVertexShaderID(g),oe=l.getFragmentShaderID(g);let ie=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),me=D.isInstancedMesh===!0,Ie=D.isBatchedMesh===!0,Ze=!!g.map,Je=!!g.matcap,Pt=!!H,J=!!g.aoMap,ln=!!g.lightMap,tt=!!g.bumpMap,et=!!g.normalMap,Ve=!!g.displacementMap,U=!!g.emissiveMap,j=!!g.metalnessMap,S=!!g.roughnessMap,x=g.anisotropy>0,M=g.clearcoat>0,G=g.dispersion>0,R=g.iridescence>0,V=g.sheen>0,ue=g.transmission>0,fe=x&&!!g.anisotropyMap,ge=M&&!!g.clearcoatMap,Ge=M&&!!g.clearcoatNormalMap,de=M&&!!g.clearcoatRoughnessMap,ye=R&&!!g.iridescenceMap,Pe=R&&!!g.iridescenceThicknessMap,ze=V&&!!g.sheenColorMap,Ce=V&&!!g.sheenRoughnessMap,st=!!g.specularMap,he=!!g.specularColorMap,we=!!g.specularIntensityMap,O=ue&&!!g.transmissionMap,pe=ue&&!!g.thicknessMap,ne=!!g.gradientMap,ce=!!g.alphaMap,Me=g.alphaTest>0,Te=!!g.alphaHash,$e=!!g.extensions,Nt=$i;g.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let tn={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:We,fragmentShader:se,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&D._colorsTexture!==null,instancing:me,instancingColor:me&&D.instanceColor!==null,instancingMorph:me&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:br,alphaToCoverage:!!g.alphaToCoverage,map:Ze,matcap:Je,envMap:Pt,envMapMode:Pt&&H.mapping,envMapCubeUVHeight:z,aoMap:J,lightMap:ln,bumpMap:tt,normalMap:et,displacementMap:f&&Ve,emissiveMap:U,normalMapObjectSpace:et&&g.normalMapType===tp,normalMapTangentSpace:et&&g.normalMapType===Eh,metalnessMap:j,roughnessMap:S,anisotropy:x,anisotropyMap:fe,clearcoat:M,clearcoatMap:ge,clearcoatNormalMap:Ge,clearcoatRoughnessMap:de,dispersion:G,iridescence:R,iridescenceMap:ye,iridescenceThicknessMap:Pe,sheen:V,sheenColorMap:ze,sheenRoughnessMap:Ce,specularMap:st,specularColorMap:he,specularIntensityMap:we,transmission:ue,transmissionMap:O,thicknessMap:pe,gradientMap:ne,opaque:g.transparent===!1&&g.blending===ar&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:Me,alphaHash:Te,combine:g.combine,mapUv:Ze&&y(g.map.channel),aoMapUv:J&&y(g.aoMap.channel),lightMapUv:ln&&y(g.lightMap.channel),bumpMapUv:tt&&y(g.bumpMap.channel),normalMapUv:et&&y(g.normalMap.channel),displacementMapUv:Ve&&y(g.displacementMap.channel),emissiveMapUv:U&&y(g.emissiveMap.channel),metalnessMapUv:j&&y(g.metalnessMap.channel),roughnessMapUv:S&&y(g.roughnessMap.channel),anisotropyMapUv:fe&&y(g.anisotropyMap.channel),clearcoatMapUv:ge&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&y(g.sheenRoughnessMap.channel),specularMapUv:st&&y(g.specularMap.channel),specularColorMapUv:he&&y(g.specularColorMap.channel),specularIntensityMapUv:we&&y(g.specularIntensityMap.channel),transmissionMapUv:O&&y(g.transmissionMap.channel),thicknessMapUv:pe&&y(g.thicknessMap.channel),alphaMapUv:ce&&y(g.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(et||x),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!$.attributes.uv&&(Ze||ce),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:q,skinning:D.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:Ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ze&&g.map.isVideoTexture===!0&&ot.getTransfer(g.map.colorSpace)===_t,decodeVideoTextureEmissive:U&&g.emissiveMap.isVideoTexture===!0&&ot.getTransfer(g.emissiveMap.colorSpace)===_t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fn,flipSided:g.side===fn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$e&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&g.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function p(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let b in g.defines)v.push(b),v.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(T(v,g),C(v,g),v.push(n.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function T(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function C(g,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),g.push(o.mask)}function E(g){let v=_[g.type],b;if(v){let P=oi[v];b=Hp.clone(P.uniforms)}else b=g.uniforms;return b}function B(g,v){let b;for(let P=0,D=u.length;P<D;P++){let k=u[P];if(k.cacheKey===v){b=k,++b.usedTimes;break}}return b===void 0&&(b=new $x(n,v,g,r),u.push(b)),b}function I(g){if(--g.usedTimes===0){let v=u.indexOf(g);u[v]=u[u.length-1],u.pop(),g.destroy()}}function L(g){l.remove(g)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:B,releaseProgram:I,releaseShaderCache:L,programs:u,dispose:w}}function Qx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function e_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,d,_,y,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:y,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function o(h,f,d,_,y,m){let p=a(h,f,d,_,y,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,_,y,m){let p=a(h,f,d,_,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||e_),i.length>1&&i.sort(f||wf),s.length>1&&s.sort(f||wf)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function t_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Tf,n.set(i,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function n_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new qe};break;case"SpotLight":t={position:new X,direction:new X,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function i_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var s_=0;function r_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function a_(n){let e=new n_,t=i_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new mt,a=new mt;function o(c){let u=0,h=0,f=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let d=0,_=0,y=0,m=0,p=0,T=0,C=0,E=0,B=0,I=0,L=0;c.sort(r_);for(let g=0,v=c.length;g<v;g++){let b=c[g],P=b.color,D=b.intensity,k=b.distance,$=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=P.r*D,h+=P.g*D,f+=P.b*D;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],D);L++}else if(b.isDirectionalLight){let F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let H=b.shadow,z=t.get(b);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=b.shadow.matrix,T++}i.directional[d]=F,d++}else if(b.isSpotLight){let F=e.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(P).multiplyScalar(D),F.distance=k,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[y]=F;let H=b.shadow;if(b.map&&(i.spotLightMap[B]=b.map,B++,H.updateMatrices(b),b.castShadow&&I++),i.spotLightMatrix[y]=H.matrix,b.castShadow){let z=t.get(b);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=$,E++}y++}else if(b.isRectAreaLight){let F=e.get(b);F.color.copy(P).multiplyScalar(D),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=F,m++}else if(b.isPointLight){let F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){let H=b.shadow,z=t.get(b);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,i.pointShadow[_]=z,i.pointShadowMap[_]=$,i.pointShadowMatrix[_]=b.shadow.matrix,C++}i.point[_]=F,_++}else if(b.isHemisphereLight){let F=e.get(b);F.skyColor.copy(b.color).multiplyScalar(D),F.groundColor.copy(b.groundColor).multiplyScalar(D),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let w=i.hash;(w.directionalLength!==d||w.pointLength!==_||w.spotLength!==y||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==T||w.numPointShadows!==C||w.numSpotShadows!==E||w.numSpotMaps!==B||w.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=E+B-I,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,w.directionalLength=d,w.pointLength=_,w.spotLength=y,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=T,w.numPointShadows=C,w.numSpotShadows=E,w.numSpotMaps=B,w.numLightProbes=L,i.version=s_++)}function l(c,u){let h=0,f=0,d=0,_=0,y=0,m=u.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let C=c[p];if(C.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(C.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(C.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(C.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(m),f++}else if(C.isHemisphereLight){let E=i.hemi[y];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function Ef(n){let e=new a_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function o_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ef(n),e.set(s,[o])):r>=a.length?(o=new Ef(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ua=class extends Qi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends Qi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function h_(n,e,t){let i=new ha,s=new Re,r=new Re,a=new Ft,o=new ua({depthPacking:Th}),l=new Yc,c={},u=t.maxTextureSize,h={[ji]:fn,[fn]:ji,[Fn]:Fn},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new An;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new bn(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ff;let p=this.type;this.render=function(I,L,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let g=n.getRenderTarget(),v=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ji),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==Ei&&this.type===Ei,k=p===Ei&&this.type!==Ei;for(let $=0,F=I.length;$<F;$++){let H=I[$],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||D===!0||k===!0){let N=this.type!==Ei?{minFilter:Sn,magFilter:Sn}:{};z.map!==null&&z.map.dispose(),z.map=new Ii(s.x,s.y,N),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let re=z.getViewportCount();for(let N=0;N<re;N++){let Ne=z.getViewport(N);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),P.viewport(a),z.updateMatrices(H,N),i=z.getFrustum(),E(L,w,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===Ei&&T(z,w),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(g,v,b)};function T(I,L){let w=e.update(y);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,w,f,y,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,w,d,y,null)}function C(I,L,w,g){let v=null,b=w.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(b!==void 0)v=b;else if(v=w.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let P=v.uuid,D=L.uuid,k=c[P];k===void 0&&(k={},c[P]=k);let $=k[D];$===void 0&&($=v.clone(),k[D]=$,L.addEventListener("dispose",B)),v=$}if(v.visible=L.visible,v.wireframe=L.wireframe,g===Ei?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:h[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=n.properties.get(v);P.light=w}return v}function E(I,L,w,g,v){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&v===Ei)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld);let D=e.update(I),k=I.material;if(Array.isArray(k)){let $=D.groups;for(let F=0,H=$.length;F<H;F++){let z=$[F],Q=k[z.materialIndex];if(Q&&Q.visible){let re=C(I,Q,g,v);I.onBeforeShadow(n,I,L,w,D,re,z),n.renderBufferDirect(w,null,D,re,I,z),I.onAfterShadow(n,I,L,w,D,re,z)}}}else if(k.visible){let $=C(I,k,g,v);I.onBeforeShadow(n,I,L,w,D,$,null),n.renderBufferDirect(w,null,D,$,I,null),I.onAfterShadow(n,I,L,w,D,$,null)}}let P=I.children;for(let D=0,k=P.length;D<k;D++)E(P[D],L,w,g,v)}function B(I){I.target.removeEventListener("dispose",B);for(let w in c){let g=c[w],v=I.target.uuid;v in g&&(g[v].dispose(),delete g[v])}}}var u_={[Kl]:Ql,[ec]:ic,[tc]:sc,[hr]:nc,[Ql]:Kl,[ic]:ec,[sc]:tc,[nc]:hr};function f_(n,e){function t(){let O=!1,pe=new Ft,ne=null,ce=new Ft(0,0,0,0);return{setMask:function(Me){ne!==Me&&!O&&(n.colorMask(Me,Me,Me,Me),ne=Me)},setLocked:function(Me){O=Me},setClear:function(Me,Te,$e,Nt,tn){tn===!0&&(Me*=Nt,Te*=Nt,$e*=Nt),pe.set(Me,Te,$e,Nt),ce.equals(pe)===!1&&(n.clearColor(Me,Te,$e,Nt),ce.copy(pe))},reset:function(){O=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let O=!1,pe=!1,ne=null,ce=null,Me=null;return{setReversed:function(Te){if(pe!==Te){let $e=e.get("EXT_clip_control");pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let Nt=Me;Me=null,this.setClear(Nt)}pe=Te},getReversed:function(){return pe},setTest:function(Te){Te?ie(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(Te){ne!==Te&&!O&&(n.depthMask(Te),ne=Te)},setFunc:function(Te){if(pe&&(Te=u_[Te]),ce!==Te){switch(Te){case Kl:n.depthFunc(n.NEVER);break;case Ql:n.depthFunc(n.ALWAYS);break;case ec:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case tc:n.depthFunc(n.EQUAL);break;case nc:n.depthFunc(n.GEQUAL);break;case ic:n.depthFunc(n.GREATER);break;case sc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Te}},setLocked:function(Te){O=Te},setClear:function(Te){Me!==Te&&(pe&&(Te=1-Te),n.clearDepth(Te),Me=Te)},reset:function(){O=!1,ne=null,ce=null,Me=null,pe=!1}}}function s(){let O=!1,pe=null,ne=null,ce=null,Me=null,Te=null,$e=null,Nt=null,tn=null;return{setTest:function(xt){O||(xt?ie(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(xt){pe!==xt&&!O&&(n.stencilMask(xt),pe=xt)},setFunc:function(xt,Xn,_i){(ne!==xt||ce!==Xn||Me!==_i)&&(n.stencilFunc(xt,Xn,_i),ne=xt,ce=Xn,Me=_i)},setOp:function(xt,Xn,_i){(Te!==xt||$e!==Xn||Nt!==_i)&&(n.stencilOp(xt,Xn,_i),Te=xt,$e=Xn,Nt=_i)},setLocked:function(xt){O=xt},setClear:function(xt){tn!==xt&&(n.clearStencil(xt),tn=xt)},reset:function(){O=!1,pe=null,ne=null,ce=null,Me=null,Te=null,$e=null,Nt=null,tn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,y=!1,m=null,p=null,T=null,C=null,E=null,B=null,I=null,L=new qe(0,0,0),w=0,g=!1,v=null,b=null,P=null,D=null,k=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=H>=2);let Q=null,re={},N=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),We=new Ft().fromArray(N),se=new Ft().fromArray(Ne);function K(O,pe,ne,ce){let Me=new Uint8Array(4),Te=n.createTexture();n.bindTexture(O,Te),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ne;$e++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(pe+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Te}let oe={};oe[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(hr),tt(!1),et(Eu),ie(n.CULL_FACE),J(Ji);function ie(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function q(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function me(O,pe){return h[O]!==pe?(n.bindFramebuffer(O,pe),h[O]=pe,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ie(O,pe){let ne=d,ce=!1;if(O){ne=f.get(pe),ne===void 0&&(ne=[],f.set(pe,ne));let Me=O.textures;if(ne.length!==Me.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,$e=Me.length;Te<$e;Te++)ne[Te]=n.COLOR_ATTACHMENT0+Te;ne.length=Me.length,ce=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ne)}function Ze(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let Je={[ys]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[C0]:n.FUNC_REVERSE_SUBTRACT};Je[R0]=n.MIN,Je[I0]=n.MAX;let Pt={[P0]:n.ZERO,[L0]:n.ONE,[D0]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[k0]:n.SRC_ALPHA_SATURATE,[O0]:n.DST_COLOR,[N0]:n.DST_ALPHA,[U0]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[B0]:n.ONE_MINUS_DST_COLOR,[F0]:n.ONE_MINUS_DST_ALPHA,[z0]:n.CONSTANT_COLOR,[V0]:n.ONE_MINUS_CONSTANT_COLOR,[H0]:n.CONSTANT_ALPHA,[G0]:n.ONE_MINUS_CONSTANT_ALPHA};function J(O,pe,ne,ce,Me,Te,$e,Nt,tn,xt){if(O===Ji){y===!0&&(q(n.BLEND),y=!1);return}if(y===!1&&(ie(n.BLEND),y=!0),O!==E0){if(O!==m||xt!==g){if((p!==ys||E!==ys)&&(n.blendEquation(n.FUNC_ADD),p=ys,E=ys),xt)switch(O){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}T=null,C=null,B=null,I=null,L.set(0,0,0),w=0,m=O,g=xt}return}Me=Me||pe,Te=Te||ne,$e=$e||ce,(pe!==p||Me!==E)&&(n.blendEquationSeparate(Je[pe],Je[Me]),p=pe,E=Me),(ne!==T||ce!==C||Te!==B||$e!==I)&&(n.blendFuncSeparate(Pt[ne],Pt[ce],Pt[Te],Pt[$e]),T=ne,C=ce,B=Te,I=$e),(Nt.equals(L)===!1||tn!==w)&&(n.blendColor(Nt.r,Nt.g,Nt.b,tn),L.copy(Nt),w=tn),m=O,g=!1}function ln(O,pe){O.side===Fn?q(n.CULL_FACE):ie(n.CULL_FACE);let ne=O.side===fn;pe&&(ne=!ne),tt(ne),O.blending===ar&&O.transparent===!1?J(Ji):J(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ce=O.stencilWrite;o.setTest(ce),ce&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),U(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(O){v!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),v=O)}function et(O){O!==S0?(ie(n.CULL_FACE),O!==b&&(O===Eu?n.cullFace(n.BACK):O===w0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),b=O}function Ve(O){O!==P&&(F&&n.lineWidth(O),P=O)}function U(O,pe,ne){O?(ie(n.POLYGON_OFFSET_FILL),(D!==pe||k!==ne)&&(n.polygonOffset(pe,ne),D=pe,k=ne)):q(n.POLYGON_OFFSET_FILL)}function j(O){O?ie(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function S(O){O===void 0&&(O=n.TEXTURE0+$-1),Q!==O&&(n.activeTexture(O),Q=O)}function x(O,pe,ne){ne===void 0&&(Q===null?ne=n.TEXTURE0+$-1:ne=Q);let ce=re[ne];ce===void 0&&(ce={type:void 0,texture:void 0},re[ne]=ce),(ce.type!==O||ce.texture!==pe)&&(Q!==ne&&(n.activeTexture(ne),Q=ne),n.bindTexture(O,pe||oe[O]),ce.type=O,ce.texture=pe)}function M(){let O=re[Q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function R(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ze(O){We.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),We.copy(O))}function Ce(O){se.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function st(O,pe){let ne=c.get(pe);ne===void 0&&(ne=new WeakMap,c.set(pe,ne));let ce=ne.get(O);ce===void 0&&(ce=n.getUniformBlockIndex(pe,O.name),ne.set(O,ce))}function he(O,pe){let ce=c.get(pe).get(O);l.get(pe)!==ce&&(n.uniformBlockBinding(pe,ce,O.__bindingPointIndex),l.set(pe,ce))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,re={},h={},f=new WeakMap,d=[],_=null,y=!1,m=null,p=null,T=null,C=null,E=null,B=null,I=null,L=new qe(0,0,0),w=0,g=!1,v=null,b=null,P=null,D=null,k=null,We.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:q,bindFramebuffer:me,drawBuffers:Ie,useProgram:Ze,setBlending:J,setMaterial:ln,setFlipSided:tt,setCullFace:et,setLineWidth:Ve,setPolygonOffset:U,setScissorTest:j,activeTexture:S,bindTexture:x,unbindTexture:M,compressedTexImage2D:G,compressedTexImage3D:R,texImage2D:ye,texImage3D:Pe,updateUBOMapping:st,uniformBlockBinding:he,texStorage2D:Ge,texStorage3D:de,texSubImage2D:V,texSubImage3D:ue,compressedTexSubImage2D:fe,compressedTexSubImage3D:ge,scissor:ze,viewport:Ce,reset:we}}function Af(n,e,t,i){let s=d_(i);switch(t){case Vf:return n*e;case Gf:return n*e;case Wf:return n*e*2;case Mh:return n*e/s.components*s.byteLength;case bh:return n*e/s.components*s.byteLength;case Xf:return n*e*2/s.components*s.byteLength;case Sh:return n*e*2/s.components*s.byteLength;case Hf:return n*e*3/s.components*s.byteLength;case Kn:return n*e*4/s.components*s.byteLength;case wh:return n*e*4/s.components*s.byteLength;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:case fc:return Math.max(n,16)*Math.max(e,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(e,8)/2;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case co:case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qf:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Dc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d_(n){switch(n){case Ri:case Bf:return{byteLength:1,components:1};case oa:case kf:case _a:return{byteLength:2,components:1};case vh:case yh:return{byteLength:2,components:4};case Ts:case _h:case ci:return{byteLength:4,components:1};case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function p_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(S,x){return d?new OffscreenCanvas(S,x):fo("canvas")}function y(S,x,M){let G=1,R=j(S);if((R.width>M||R.height>M)&&(G=M/Math.max(R.width,R.height)),G<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let V=Math.floor(G*R.width),ue=Math.floor(G*R.height);h===void 0&&(h=_(V,ue));let fe=x?_(V,ue):h;return fe.width=V,fe.height=ue,fe.getContext("2d").drawImage(S,0,0,V,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+V+"x"+ue+")."),fe}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),S;return S}function m(S){return S.generateMipmaps}function p(S){n.generateMipmap(S)}function T(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(S,x,M,G,R=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let V=x;if(x===n.RED&&(M===n.FLOAT&&(V=n.R32F),M===n.HALF_FLOAT&&(V=n.R16F),M===n.UNSIGNED_BYTE&&(V=n.R8)),x===n.RED_INTEGER&&(M===n.UNSIGNED_BYTE&&(V=n.R8UI),M===n.UNSIGNED_SHORT&&(V=n.R16UI),M===n.UNSIGNED_INT&&(V=n.R32UI),M===n.BYTE&&(V=n.R8I),M===n.SHORT&&(V=n.R16I),M===n.INT&&(V=n.R32I)),x===n.RG&&(M===n.FLOAT&&(V=n.RG32F),M===n.HALF_FLOAT&&(V=n.RG16F),M===n.UNSIGNED_BYTE&&(V=n.RG8)),x===n.RG_INTEGER&&(M===n.UNSIGNED_BYTE&&(V=n.RG8UI),M===n.UNSIGNED_SHORT&&(V=n.RG16UI),M===n.UNSIGNED_INT&&(V=n.RG32UI),M===n.BYTE&&(V=n.RG8I),M===n.SHORT&&(V=n.RG16I),M===n.INT&&(V=n.RG32I)),x===n.RGB_INTEGER&&(M===n.UNSIGNED_BYTE&&(V=n.RGB8UI),M===n.UNSIGNED_SHORT&&(V=n.RGB16UI),M===n.UNSIGNED_INT&&(V=n.RGB32UI),M===n.BYTE&&(V=n.RGB8I),M===n.SHORT&&(V=n.RGB16I),M===n.INT&&(V=n.RGB32I)),x===n.RGBA_INTEGER&&(M===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),M===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),M===n.UNSIGNED_INT&&(V=n.RGBA32UI),M===n.BYTE&&(V=n.RGBA8I),M===n.SHORT&&(V=n.RGBA16I),M===n.INT&&(V=n.RGBA32I)),x===n.RGB&&M===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),x===n.RGBA){let ue=R?zo:ot.getTransfer(G);M===n.FLOAT&&(V=n.RGBA32F),M===n.HALF_FLOAT&&(V=n.RGBA16F),M===n.UNSIGNED_BYTE&&(V=ue===_t?n.SRGB8_ALPHA8:n.RGBA8),M===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),M===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function E(S,x){let M;return S?x===null||x===Ts||x===dr?M=n.DEPTH24_STENCIL8:x===ci?M=n.DEPTH32F_STENCIL8:x===oa&&(M=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ts||x===dr?M=n.DEPTH_COMPONENT24:x===ci?M=n.DEPTH_COMPONENT32F:x===oa&&(M=n.DEPTH_COMPONENT16),M}function B(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Sn&&S.minFilter!==li?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function I(S){let x=S.target;x.removeEventListener("dispose",I),w(x),x.isVideoTexture&&u.delete(x)}function L(S){let x=S.target;x.removeEventListener("dispose",L),v(x)}function w(S){let x=i.get(S);if(x.__webglInit===void 0)return;let M=S.source,G=f.get(M);if(G){let R=G[x.__cacheKey];R.usedTimes--,R.usedTimes===0&&g(S),Object.keys(G).length===0&&f.delete(M)}i.remove(S)}function g(S){let x=i.get(S);n.deleteTexture(x.__webglTexture);let M=S.source,G=f.get(M);delete G[x.__cacheKey],a.memory.textures--}function v(S){let x=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let R=0;R<x.__webglFramebuffer[G].length;R++)n.deleteFramebuffer(x.__webglFramebuffer[G][R]);else n.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)n.deleteFramebuffer(x.__webglFramebuffer[G]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let M=S.textures;for(let G=0,R=M.length;G<R;G++){let V=i.get(M[G]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove(M[G])}i.remove(S)}let b=0;function P(){b=0}function D(){let S=b;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),b+=1,S}function k(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function $(S,x){let M=i.get(S);if(S.isVideoTexture&&Ve(S),S.isRenderTargetTexture===!1&&S.version>0&&M.__version!==S.version){let G=S.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(M,S,x);return}}t.bindTexture(n.TEXTURE_2D,M.__webglTexture,n.TEXTURE0+x)}function F(S,x){let M=i.get(S);if(S.version>0&&M.__version!==S.version){se(M,S,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,M.__webglTexture,n.TEXTURE0+x)}function H(S,x){let M=i.get(S);if(S.version>0&&M.__version!==S.version){se(M,S,x);return}t.bindTexture(n.TEXTURE_3D,M.__webglTexture,n.TEXTURE0+x)}function z(S,x){let M=i.get(S);if(S.version>0&&M.__version!==S.version){K(M,S,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+x)}let Q={[oc]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},re={[Sn]:n.NEAREST,[Q0]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},N={[np]:n.NEVER,[lp]:n.ALWAYS,[ip]:n.LESS,[Yf]:n.LEQUAL,[sp]:n.EQUAL,[op]:n.GEQUAL,[rp]:n.GREATER,[ap]:n.NOTEQUAL};function Ne(S,x){if(x.type===ci&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===li||x.magFilter===_l||x.magFilter===Na||x.magFilter===ws||x.minFilter===li||x.minFilter===_l||x.minFilter===Na||x.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,Q[x.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,Q[x.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,Q[x.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,re[x.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,re[x.minFilter]),x.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,N[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Sn||x.minFilter!==Na&&x.minFilter!==ws||x.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let M=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function We(S,x){let M=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",I));let G=x.source,R=f.get(G);R===void 0&&(R={},f.set(G,R));let V=k(x);if(V!==S.__cacheKey){R[V]===void 0&&(R[V]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,M=!0),R[V].usedTimes++;let ue=R[S.__cacheKey];ue!==void 0&&(R[S.__cacheKey].usedTimes--,ue.usedTimes===0&&g(x)),S.__cacheKey=V,S.__webglTexture=R[V].texture}return M}function se(S,x,M){let G=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=n.TEXTURE_3D);let R=We(S,x),V=x.source;t.bindTexture(G,S.__webglTexture,n.TEXTURE0+M);let ue=i.get(V);if(V.version!==ue.__version||R===!0){t.activeTexture(n.TEXTURE0+M);let fe=ot.getPrimaries(ot.workingColorSpace),ge=x.colorSpace===Zi?null:ot.getPrimaries(x.colorSpace),Ge=x.colorSpace===Zi||fe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let de=y(x.image,!1,s.maxTextureSize);de=U(x,de);let ye=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),ze=C(x.internalFormat,ye,Pe,x.colorSpace,x.isVideoTexture);Ne(G,x);let Ce,st=x.mipmaps,he=x.isVideoTexture!==!0,we=ue.__version===void 0||R===!0,O=V.dataReady,pe=B(x,de);if(x.isDepthTexture)ze=E(x.format===pr,x.type),we&&(he?t.texStorage2D(n.TEXTURE_2D,1,ze,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,ze,de.width,de.height,0,ye,Pe,null));else if(x.isDataTexture)if(st.length>0){he&&we&&t.texStorage2D(n.TEXTURE_2D,pe,ze,st[0].width,st[0].height);for(let ne=0,ce=st.length;ne<ce;ne++)Ce=st[ne],he?O&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Ce.width,Ce.height,ye,Pe,Ce.data):t.texImage2D(n.TEXTURE_2D,ne,ze,Ce.width,Ce.height,0,ye,Pe,Ce.data);x.generateMipmaps=!1}else he?(we&&t.texStorage2D(n.TEXTURE_2D,pe,ze,de.width,de.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,ye,Pe,de.data)):t.texImage2D(n.TEXTURE_2D,0,ze,de.width,de.height,0,ye,Pe,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){he&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ze,st[0].width,st[0].height,de.depth);for(let ne=0,ce=st.length;ne<ce;ne++)if(Ce=st[ne],x.format!==Kn)if(ye!==null)if(he){if(O)if(x.layerUpdates.size>0){let Me=Af(Ce.width,Ce.height,x.format,x.type);for(let Te of x.layerUpdates){let $e=Ce.data.subarray(Te*Me/Ce.data.BYTES_PER_ELEMENT,(Te+1)*Me/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Te,Ce.width,Ce.height,1,ye,$e)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,Ce.width,Ce.height,de.depth,ye,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,ze,Ce.width,Ce.height,de.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,Ce.width,Ce.height,de.depth,ye,Pe,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,ze,Ce.width,Ce.height,de.depth,0,ye,Pe,Ce.data)}else{he&&we&&t.texStorage2D(n.TEXTURE_2D,pe,ze,st[0].width,st[0].height);for(let ne=0,ce=st.length;ne<ce;ne++)Ce=st[ne],x.format!==Kn?ye!==null?he?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,Ce.width,Ce.height,ye,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,ze,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?O&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Ce.width,Ce.height,ye,Pe,Ce.data):t.texImage2D(n.TEXTURE_2D,ne,ze,Ce.width,Ce.height,0,ye,Pe,Ce.data)}else if(x.isDataArrayTexture)if(he){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ze,de.width,de.height,de.depth),O)if(x.layerUpdates.size>0){let ne=Af(de.width,de.height,x.format,x.type);for(let ce of x.layerUpdates){let Me=de.data.subarray(ce*ne/de.data.BYTES_PER_ELEMENT,(ce+1)*ne/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,de.width,de.height,1,ye,Pe,Me)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ye,Pe,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,de.width,de.height,de.depth,0,ye,Pe,de.data);else if(x.isData3DTexture)he?(we&&t.texStorage3D(n.TEXTURE_3D,pe,ze,de.width,de.height,de.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ye,Pe,de.data)):t.texImage3D(n.TEXTURE_3D,0,ze,de.width,de.height,de.depth,0,ye,Pe,de.data);else if(x.isFramebufferTexture){if(we)if(he)t.texStorage2D(n.TEXTURE_2D,pe,ze,de.width,de.height);else{let ne=de.width,ce=de.height;for(let Me=0;Me<pe;Me++)t.texImage2D(n.TEXTURE_2D,Me,ze,ne,ce,0,ye,Pe,null),ne>>=1,ce>>=1}}else if(st.length>0){if(he&&we){let ne=j(st[0]);t.texStorage2D(n.TEXTURE_2D,pe,ze,ne.width,ne.height)}for(let ne=0,ce=st.length;ne<ce;ne++)Ce=st[ne],he?O&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ye,Pe,Ce):t.texImage2D(n.TEXTURE_2D,ne,ze,ye,Pe,Ce);x.generateMipmaps=!1}else if(he){if(we){let ne=j(de);t.texStorage2D(n.TEXTURE_2D,pe,ze,ne.width,ne.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Pe,de)}else t.texImage2D(n.TEXTURE_2D,0,ze,ye,Pe,de);m(x)&&p(G),ue.__version=V.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function K(S,x,M){if(x.image.length!==6)return;let G=We(S,x),R=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+M);let V=i.get(R);if(R.version!==V.__version||G===!0){t.activeTexture(n.TEXTURE0+M);let ue=ot.getPrimaries(ot.workingColorSpace),fe=x.colorSpace===Zi?null:ot.getPrimaries(x.colorSpace),ge=x.colorSpace===Zi||ue===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ge=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,ye=[];for(let ce=0;ce<6;ce++)!Ge&&!de?ye[ce]=y(x.image[ce],!0,s.maxCubemapSize):ye[ce]=de?x.image[ce].image:x.image[ce],ye[ce]=U(x,ye[ce]);let Pe=ye[0],ze=r.convert(x.format,x.colorSpace),Ce=r.convert(x.type),st=C(x.internalFormat,ze,Ce,x.colorSpace),he=x.isVideoTexture!==!0,we=V.__version===void 0||G===!0,O=R.dataReady,pe=B(x,Pe);Ne(n.TEXTURE_CUBE_MAP,x);let ne;if(Ge){he&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,st,Pe.width,Pe.height);for(let ce=0;ce<6;ce++){ne=ye[ce].mipmaps;for(let Me=0;Me<ne.length;Me++){let Te=ne[Me];x.format!==Kn?ze!==null?he?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Te.width,Te.height,ze,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,st,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Te.width,Te.height,ze,Ce,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,st,Te.width,Te.height,0,ze,Ce,Te.data)}}}else{if(ne=x.mipmaps,he&&we){ne.length>0&&pe++;let ce=j(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,st,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(de){he?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ye[ce].width,ye[ce].height,ze,Ce,ye[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,st,ye[ce].width,ye[ce].height,0,ze,Ce,ye[ce].data);for(let Me=0;Me<ne.length;Me++){let $e=ne[Me].image[ce].image;he?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,$e.width,$e.height,ze,Ce,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,st,$e.width,$e.height,0,ze,Ce,$e.data)}}else{he?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ze,Ce,ye[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,st,ze,Ce,ye[ce]);for(let Me=0;Me<ne.length;Me++){let Te=ne[Me];he?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,ze,Ce,Te.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,st,ze,Ce,Te.image[ce])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),V.__version=R.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function oe(S,x,M,G,R,V){let ue=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),ge=C(M.internalFormat,ue,fe,M.colorSpace),Ge=i.get(x),de=i.get(M);if(de.__renderTarget=x,!Ge.__hasExternalTextures){let ye=Math.max(1,x.width>>V),Pe=Math.max(1,x.height>>V);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?t.texImage3D(R,V,ge,ye,Pe,x.depth,0,ue,fe,null):t.texImage2D(R,V,ge,ye,Pe,0,ue,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),et(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,R,de.__webglTexture,0,tt(x)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,R,de.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(S,x,M){if(n.bindRenderbuffer(n.RENDERBUFFER,S),x.depthBuffer){let G=x.depthTexture,R=G&&G.isDepthTexture?G.type:null,V=E(x.stencilBuffer,R),ue=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=tt(x);et(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,V,x.width,x.height):M?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,V,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,V,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,S)}else{let G=x.textures;for(let R=0;R<G.length;R++){let V=G[R],ue=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),ge=C(V.internalFormat,ue,fe,V.colorSpace),Ge=tt(x);M&&et(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,ge,x.width,x.height):et(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,ge,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ge,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(x.depthTexture);G.__renderTarget=x,(!G.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let R=G.__webglTexture,V=tt(x);if(x.depthTexture.format===or)et(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,R,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,R,0);else if(x.depthTexture.format===pr)et(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,R,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,R,0);else throw new Error("Unknown depthTexture format")}function me(S){let x=i.get(S),M=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let G=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let R=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",R)};G.addEventListener("dispose",R),x.__depthDisposeCallback=R}x.__boundDepthTexture=G}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(M)throw new Error("target.depthTexture not supported in Cube render targets");q(x.__webglFramebuffer,S)}else if(M){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=n.createRenderbuffer(),ie(x.__webglDepthbuffer[G],S,!1);else{let R=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,V)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ie(x.__webglDepthbuffer,S,!1);else{let G=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,R)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(S,x,M){let G=i.get(S);x!==void 0&&oe(G.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),M!==void 0&&me(S)}function Ze(S){let x=S.texture,M=i.get(S),G=i.get(x);S.addEventListener("dispose",L);let R=S.textures,V=S.isWebGLCubeRenderTarget===!0,ue=R.length>1;if(ue||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=x.version,a.memory.textures++),V){M.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0){M.__webglFramebuffer[fe]=[];for(let ge=0;ge<x.mipmaps.length;ge++)M.__webglFramebuffer[fe][ge]=n.createFramebuffer()}else M.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){M.__webglFramebuffer=[];for(let fe=0;fe<x.mipmaps.length;fe++)M.__webglFramebuffer[fe]=n.createFramebuffer()}else M.__webglFramebuffer=n.createFramebuffer();if(ue)for(let fe=0,ge=R.length;fe<ge;fe++){let Ge=i.get(R[fe]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(S.samples>0&&et(S)===!1){M.__webglMultisampledFramebuffer=n.createFramebuffer(),M.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let fe=0;fe<R.length;fe++){let ge=R[fe];M.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,M.__webglColorRenderbuffer[fe]);let Ge=r.convert(ge.format,ge.colorSpace),de=r.convert(ge.type),ye=C(ge.internalFormat,Ge,de,ge.colorSpace,S.isXRRenderTarget===!0),Pe=tt(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,ye,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,M.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(M.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(M.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,x);for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)oe(M.__webglFramebuffer[fe][ge],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ge);else oe(M.__webglFramebuffer[fe],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let fe=0,ge=R.length;fe<ge;fe++){let Ge=R[fe],de=i.get(Ge);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),Ne(n.TEXTURE_2D,Ge),oe(M.__webglFramebuffer,S,Ge,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),m(Ge)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(fe=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,G.__webglTexture),Ne(fe,x),x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)oe(M.__webglFramebuffer[ge],S,x,n.COLOR_ATTACHMENT0,fe,ge);else oe(M.__webglFramebuffer,S,x,n.COLOR_ATTACHMENT0,fe,0);m(x)&&p(fe),t.unbindTexture()}S.depthBuffer&&me(S)}function Je(S){let x=S.textures;for(let M=0,G=x.length;M<G;M++){let R=x[M];if(m(R)){let V=T(S),ue=i.get(R).__webglTexture;t.bindTexture(V,ue),p(V),t.unbindTexture()}}}let Pt=[],J=[];function ln(S){if(S.samples>0){if(et(S)===!1){let x=S.textures,M=S.width,G=S.height,R=n.COLOR_BUFFER_BIT,V=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(S),fe=x.length>1;if(fe)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);let Ge=i.get(x[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,M,G,0,0,M,G,R,n.NEAREST),l===!0&&(Pt.length=0,J.length=0,Pt.push(n.COLOR_ATTACHMENT0+ge),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Pt.push(V),J.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);let Ge=i.get(x[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let x=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function tt(S){return Math.min(s.maxSamples,S.samples)}function et(S){let x=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ve(S){let x=a.render.frame;u.get(S)!==x&&(u.set(S,x),S.update())}function U(S,x){let M=S.colorSpace,G=S.format,R=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||M!==br&&M!==Zi&&(ot.getTransfer(M)===_t?(G!==Kn||R!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",M)),x}function j(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=$,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Ie,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=et}function m_(n,e){function t(i,s=Zi){let r,a=ot.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return n.BYTE;if(i===kf)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===_h)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===_a)return n.HALF_FLOAT;if(i===Vf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===Kn)return n.RGBA;if(i===Gf)return n.LUMINANCE;if(i===Wf)return n.LUMINANCE_ALPHA;if(i===or)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Xf)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===wh)return n.RGBA_INTEGER;if(i===ro||i===ao||i===oo||i===lo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===hc||i===uc||i===fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===pc||i===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===pc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===co||i===Ic||i===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===co)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qf||i===Lc||i===Dc||i===Uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Zc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},rr=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},g_={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hi({vertexShader:x_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bn(new bo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Ki{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null,y=new Jc,m=t.getContextAttributes(),p=null,T=null,C=[],E=[],B=new Re,I=null,L=new Mn;L.viewport=new Ft;let w=new Mn;w.viewport=new Ft;let g=[L,w],v=new Zc,b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let K=C[se];return K===void 0&&(K=new sa,C[se]=K),K.getTargetRaySpace()},this.getControllerGrip=function(se){let K=C[se];return K===void 0&&(K=new sa,C[se]=K),K.getGripSpace()},this.getHand=function(se){let K=C[se];return K===void 0&&(K=new sa,C[se]=K),K.getHandSpace()};function D(se){let K=E.indexOf(se.inputSource);if(K===-1)return;let oe=C[K];oe!==void 0&&(oe.update(se.inputSource,se.frame,c||a),oe.dispatchEvent({type:se.type,data:se.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let se=0;se<C.length;se++){let K=E[se];K!==null&&(E[se]=null,C[se].disconnect(K))}b=null,P=null,y.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,T=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Ii(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,oe=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=m.stencil?pr:or,oe=m.stencil?dr:Ts);let q={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(q),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Ii(f.textureWidth,f.textureHeight,{format:Kn,type:Ri,depthTexture:new wo(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function $(se){for(let K=0;K<se.removed.length;K++){let oe=se.removed[K],ie=E.indexOf(oe);ie>=0&&(E[ie]=null,C[ie].disconnect(oe))}for(let K=0;K<se.added.length;K++){let oe=se.added[K],ie=E.indexOf(oe);if(ie===-1){for(let me=0;me<C.length;me++)if(me>=E.length){E.push(oe),ie=me;break}else if(E[me]===null){E[me]=oe,ie=me;break}if(ie===-1)break}let q=C[ie];q&&q.connect(oe)}}let F=new X,H=new X;function z(se,K,oe){F.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(oe.matrixWorld);let ie=F.distanceTo(H),q=K.projectionMatrix.elements,me=oe.projectionMatrix.elements,Ie=q[14]/(q[10]-1),Ze=q[14]/(q[10]+1),Je=(q[9]+1)/q[5],Pt=(q[9]-1)/q[5],J=(q[8]-1)/q[0],ln=(me[8]+1)/me[0],tt=Ie*J,et=Ie*ln,Ve=ie/(-J+ln),U=Ve*-J;if(K.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(U),se.translateZ(Ve),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),q[10]===-1)se.projectionMatrix.copy(K.projectionMatrix),se.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let j=Ie+Ve,S=Ze+Ve,x=tt-U,M=et+(ie-U),G=Je*Ze/S*j,R=Pt*Ze/S*j;se.projectionMatrix.makePerspective(x,M,G,R,j,S),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Q(se,K){K===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(K.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let K=se.near,oe=se.far;y.texture!==null&&(y.depthNear>0&&(K=y.depthNear),y.depthFar>0&&(oe=y.depthFar)),v.near=w.near=L.near=K,v.far=w.far=L.far=oe,(b!==v.near||P!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,P=v.far),L.layers.mask=se.layers.mask|2,w.layers.mask=se.layers.mask|4,v.layers.mask=L.layers.mask|w.layers.mask;let ie=se.parent,q=v.cameras;Q(v,ie);for(let me=0;me<q.length;me++)Q(q[me],ie);q.length===2?z(v,L,w):v.projectionMatrix.copy(L.projectionMatrix),re(se,v,ie)};function re(se,K,oe){oe===null?se.matrix.copy(K.matrixWorld):(se.matrix.copy(oe.matrixWorld),se.matrix.invert(),se.matrix.multiply(K.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(K.projectionMatrix),se.projectionMatrixInverse.copy(K.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=la*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(se){l=se,f!==null&&(f.fixedFoveation=se),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let N=null;function Ne(se,K){if(u=K.getViewerPose(c||a),_=K,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let ie=!1;oe.length!==v.cameras.length&&(v.cameras.length=0,ie=!0);for(let me=0;me<oe.length;me++){let Ie=oe[me],Ze=null;if(d!==null)Ze=d.getViewport(Ie);else{let Pt=h.getViewSubImage(f,Ie);Ze=Pt.viewport,me===0&&(e.setRenderTargetTextures(T,Pt.colorTexture,f.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(T))}let Je=g[me];Je===void 0&&(Je=new Mn,Je.layers.enable(me),Je.viewport=new Ft,g[me]=Je),Je.matrix.fromArray(Ie.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Ie.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),me===0&&(v.matrix.copy(Je.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ie===!0&&v.cameras.push(Je)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")){let me=h.getDepthInformation(oe[0]);me&&me.isValid&&me.texture&&y.init(e,me,s.renderState)}}for(let oe=0;oe<C.length;oe++){let ie=E[oe],q=C[oe];ie!==null&&q!==void 0&&q.update(ie,K,c||a)}N&&N(se,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),_=null}let We=new Kf;We.setAnimationLoop(Ne),this.setAnimationLoop=function(se){N=se},this.dispose=function(){}}},_s=new rn,v_=new mt;function y_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,jf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,C,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,T,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),C=T.envMap,E=T.envMapRotation;C&&(m.envMap.value=C,_s.copy(E),_s.x*=-1,_s.y*=-1,_s.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(_s)),m.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=C*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function M_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,C){let E=C.program;i.uniformBlockBinding(T,E)}function c(T,C){let E=s[T.id];E===void 0&&(_(T),E=u(T),s[T.id]=E,T.addEventListener("dispose",m));let B=C.program;i.updateUBOMapping(T,B);let I=e.render.frame;r[T.id]!==I&&(f(T),r[T.id]=I)}function u(T){let C=h();T.__bindingPointIndex=C;let E=n.createBuffer(),B=T.__size,I=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,B,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,E),E}function h(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let C=s[T.id],E=T.uniforms,B=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let I=0,L=E.length;I<L;I++){let w=Array.isArray(E[I])?E[I]:[E[I]];for(let g=0,v=w.length;g<v;g++){let b=w[g];if(d(b,I,g,B)===!0){let P=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],k=0;for(let $=0;$<D.length;$++){let F=D[$],H=y(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+k,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,C,E,B){let I=T.value,L=C+"_"+E;if(B[L]===void 0)return typeof I=="number"||typeof I=="boolean"?B[L]=I:B[L]=I.clone(),!0;{let w=B[L];if(typeof I=="number"||typeof I=="boolean"){if(w!==I)return B[L]=I,!0}else if(w.equals(I)===!1)return w.copy(I),!0}return!1}function _(T){let C=T.uniforms,E=0,B=16;for(let L=0,w=C.length;L<w;L++){let g=Array.isArray(C[L])?C[L]:[C[L]];for(let v=0,b=g.length;v<b;v++){let P=g[v],D=Array.isArray(P.value)?P.value:[P.value];for(let k=0,$=D.length;k<$;k++){let F=D[k],H=y(F),z=E%B,Q=z%H.boundary,re=z+Q;E+=Q,re!==0&&B-re<H.storage&&(E+=B-re),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=E,E+=H.storage}}}let I=E%B;return I>0&&(E+=B-I),T.__size=E,T.__cache={},this}function y(T){let C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=48,C.storage=48):T.isMatrix4?(C.boundary=64,C.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),C}function m(T){let C=T.target;C.removeEventListener("dispose",m);let E=a.indexOf(C.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var To=class{constructor(e={}){let{canvas:t=Tp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let _=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,T=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=$i,this.toneMappingExposure=1;let E=this,B=!1,I=0,L=0,w=null,g=-1,v=null,b=new Ft,P=new Ft,D=null,k=new qe(0),$=0,F=t.width,H=t.height,z=1,Q=null,re=null,N=new Ft(0,0,F,H),Ne=new Ft(0,0,F,H),We=!1,se=new ha,K=!1,oe=!1,ie=new mt,q=new mt,me=new X,Ie=new Ft,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Pt(){return w===null?z:1}let J=i;function ln(A,Y){return t.getContext(A,Y)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Te,!1),J===null){let Y="webgl2";if(J=ln(Y,A),J===null)throw ln(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let tt,et,Ve,U,j,S,x,M,G,R,V,ue,fe,ge,Ge,de,ye,Pe,ze,Ce,st,he,we,O;function pe(){tt=new O1(J),tt.init(),he=new m_(J,tt),et=new P1(J,tt,e,he),Ve=new f_(J,tt),et.reverseDepthBuffer&&f&&Ve.buffers.depth.setReversed(!0),U=new z1(J),j=new Qx,S=new p_(J,tt,Ve,j,et,he,U),x=new D1(E),M=new F1(E),G=new Yp(J),we=new R1(J,G),R=new B1(J,G,U,we),V=new H1(J,R,G,U),ze=new V1(J,et,S),de=new L1(j),ue=new Kx(E,x,M,tt,et,we,de),fe=new y_(E,j),ge=new t_,Ge=new o_(tt),Pe=new C1(E,x,M,Ve,V,d,l),ye=new h_(E,V,et),O=new M_(J,U,et,Ve),Ce=new I1(J,tt,U),st=new k1(J,tt,U),U.programs=ue.programs,E.capabilities=et,E.extensions=tt,E.properties=j,E.renderLists=ge,E.shadowMap=ye,E.state=Ve,E.info=U}pe();let ne=new $c(E,J);this.xr=ne,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(F,H,!1))},this.getSize=function(A){return A.set(F,H)},this.setSize=function(A,Y,ee=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,H=Y,t.width=Math.floor(A*z),t.height=Math.floor(Y*z),ee===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(F*z,H*z).floor()},this.setDrawingBufferSize=function(A,Y,ee){F=A,H=Y,z=ee,t.width=Math.floor(A*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(N)},this.setViewport=function(A,Y,ee,te){A.isVector4?N.set(A.x,A.y,A.z,A.w):N.set(A,Y,ee,te),Ve.viewport(b.copy(N).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(Ne)},this.setScissor=function(A,Y,ee,te){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,Y,ee,te),Ve.scissor(P.copy(Ne).multiplyScalar(z).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(A){Ve.setScissorTest(We=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(A=!0,Y=!0,ee=!0){let te=0;if(A){let Z=!1;if(w!==null){let xe=w.texture.format;Z=xe===wh||xe===Sh||xe===bh}if(Z){let xe=w.texture.type,Ee=xe===Ri||xe===Ts||xe===oa||xe===dr||xe===vh||xe===yh,Le=Pe.getClearColor(),De=Pe.getClearAlpha(),Xe=Le.r,je=Le.g,Ue=Le.b;Ee?(_[0]=Xe,_[1]=je,_[2]=Ue,_[3]=De,J.clearBufferuiv(J.COLOR,0,_)):(y[0]=Xe,y[1]=je,y[2]=Ue,y[3]=De,J.clearBufferiv(J.COLOR,0,y))}else te|=J.COLOR_BUFFER_BIT}Y&&(te|=J.DEPTH_BUFFER_BIT),ee&&(te|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ge.dispose(),Ge.dispose(),j.dispose(),x.dispose(),M.dispose(),V.dispose(),we.dispose(),O.dispose(),ue.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",ou),ne.removeEventListener("sessionend",lu),us.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let A=U.autoReset,Y=ye.enabled,ee=ye.autoUpdate,te=ye.needsUpdate,Z=ye.type;pe(),U.autoReset=A,ye.enabled=Y,ye.autoUpdate=ee,ye.needsUpdate=te,ye.type=Z}function Te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){let Y=A.target;Y.removeEventListener("dispose",$e),Nt(Y)}function Nt(A){tn(A),j.remove(A)}function tn(A){let Y=j.get(A).programs;Y!==void 0&&(Y.forEach(function(ee){ue.releaseProgram(ee)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,ee,te,Z,xe){Y===null&&(Y=Ze);let Ee=Z.isMesh&&Z.matrixWorld.determinant()<0,Le=u0(A,Y,ee,te,Z);Ve.setMaterial(te,Ee);let De=ee.index,Xe=1;if(te.wireframe===!0){if(De=R.getWireframeAttribute(ee),De===void 0)return;Xe=2}let je=ee.drawRange,Ue=ee.attributes.position,ht=je.start*Xe,wt=(je.start+je.count)*Xe;xe!==null&&(ht=Math.max(ht,xe.start*Xe),wt=Math.min(wt,(xe.start+xe.count)*Xe)),De!==null?(ht=Math.max(ht,0),wt=Math.min(wt,De.count)):Ue!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,Ue.count));let At=wt-ht;if(At<0||At===1/0)return;we.setup(Z,te,Le,ee,De);let un,dt=Ce;if(De!==null&&(un=G.get(De),dt=st,dt.setIndex(un)),Z.isMesh)te.wireframe===!0?(Ve.setLineWidth(te.wireframeLinewidth*Pt()),dt.setMode(J.LINES)):dt.setMode(J.TRIANGLES);else if(Z.isLine){let Fe=te.linewidth;Fe===void 0&&(Fe=1),Ve.setLineWidth(Fe*Pt()),Z.isLineSegments?dt.setMode(J.LINES):Z.isLineLoop?dt.setMode(J.LINE_LOOP):dt.setMode(J.LINE_STRIP)}else Z.isPoints?dt.setMode(J.POINTS):Z.isSprite&&dt.setMode(J.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)dt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Fe=Z._multiDrawStarts,vi=Z._multiDrawCounts,pt=Z._multiDrawCount,qn=De?G.get(De).bytesPerElement:1,Fs=j.get(te).currentProgram.getUniforms();for(let _n=0;_n<pt;_n++)Fs.setValue(J,"_gl_DrawID",_n),dt.render(Fe[_n]/qn,vi[_n])}else if(Z.isInstancedMesh)dt.renderInstances(ht,At,Z.count);else if(ee.isInstancedBufferGeometry){let Fe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,vi=Math.min(ee.instanceCount,Fe);dt.renderInstances(ht,At,vi)}else dt.render(ht,At)};function xt(A,Y,ee){A.transparent===!0&&A.side===Fn&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Da(A,Y,ee),A.side=ji,A.needsUpdate=!0,Da(A,Y,ee),A.side=Fn):Da(A,Y,ee)}this.compile=function(A,Y,ee=null){ee===null&&(ee=A),p=Ge.get(ee),p.init(Y),C.push(p),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),A!==ee&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let te=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Ee=0;Ee<xe.length;Ee++){let Le=xe[Ee];xt(Le,ee,Z),te.add(Le)}else xt(xe,ee,Z),te.add(xe)}),C.pop(),p=null,te},this.compileAsync=function(A,Y,ee=null){let te=this.compile(A,Y,ee);return new Promise(Z=>{function xe(){if(te.forEach(function(Ee){j.get(Ee).currentProgram.isReady()&&te.delete(Ee)}),te.size===0){Z(A);return}setTimeout(xe,10)}tt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Xn=null;function _i(A){Xn&&Xn(A)}function ou(){us.stop()}function lu(){us.start()}let us=new Kf;us.setAnimationLoop(_i),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(A){Xn=A,ne.setAnimationLoop(A),A===null?us.stop():us.start()},ne.addEventListener("sessionstart",ou),ne.addEventListener("sessionend",lu),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(Y),Y=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,Y,w),p=Ge.get(A,C.length),p.init(Y),C.push(p),q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),se.setFromProjectionMatrix(q),oe=this.localClippingEnabled,K=de.init(this.clippingPlanes,oe),m=ge.get(A,T.length),m.init(),T.push(m),ne.enabled===!0&&ne.isPresenting===!0){let xe=E.xr.getDepthSensingMesh();xe!==null&&ll(xe,Y,-1/0,E.sortObjects)}ll(A,Y,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(Q,re),Je=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Je&&Pe.addToRenderList(m,A),this.info.render.frame++,K===!0&&de.beginShadows();let ee=p.state.shadowsArray;ye.render(ee,A,Y),K===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let xe=Y.cameras;if(Z.length>0)for(let Ee=0,Le=xe.length;Ee<Le;Ee++){let De=xe[Ee];hu(te,Z,A,De)}Je&&Pe.render(A);for(let Ee=0,Le=xe.length;Ee<Le;Ee++){let De=xe[Ee];cu(m,A,De,De.viewport)}}else Z.length>0&&hu(te,Z,A,Y),Je&&Pe.render(A),cu(m,A,Y);w!==null&&(S.updateMultisampleRenderTarget(w),S.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(E,A,Y),we.resetDefaultState(),g=-1,v=null,C.pop(),C.length>0?(p=C[C.length-1],K===!0&&de.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ll(A,Y,ee,te){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||se.intersectsSprite(A)){te&&Ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(q);let Ee=V.update(A),Le=A.material;Le.visible&&m.push(A,Ee,Le,ee,Ie.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||se.intersectsObject(A))){let Ee=V.update(A),Le=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ie.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ie.copy(Ee.boundingSphere.center)),Ie.applyMatrix4(A.matrixWorld).applyMatrix4(q)),Array.isArray(Le)){let De=Ee.groups;for(let Xe=0,je=De.length;Xe<je;Xe++){let Ue=De[Xe],ht=Le[Ue.materialIndex];ht&&ht.visible&&m.push(A,Ee,ht,ee,Ie.z,Ue)}}else Le.visible&&m.push(A,Ee,Le,ee,Ie.z,null)}}let xe=A.children;for(let Ee=0,Le=xe.length;Ee<Le;Ee++)ll(xe[Ee],Y,ee,te)}function cu(A,Y,ee,te){let Z=A.opaque,xe=A.transmissive,Ee=A.transparent;p.setupLightsView(ee),K===!0&&de.setGlobalState(E.clippingPlanes,ee),te&&Ve.viewport(b.copy(te)),Z.length>0&&La(Z,Y,ee),xe.length>0&&La(xe,Y,ee),Ee.length>0&&La(Ee,Y,ee),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function hu(A,Y,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Ii(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?_a:Ri,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let xe=p.state.transmissionRenderTarget[te.id],Ee=te.viewport||b;xe.setSize(Ee.z,Ee.w);let Le=E.getRenderTarget();E.setRenderTarget(xe),E.getClearColor(k),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),Je&&Pe.render(ee);let De=E.toneMapping;E.toneMapping=$i;let Xe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),K===!0&&de.setGlobalState(E.clippingPlanes,te),La(A,ee,te),S.updateMultisampleRenderTarget(xe),S.updateRenderTargetMipmap(xe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ue=0,ht=Y.length;Ue<ht;Ue++){let wt=Y[Ue],At=wt.object,un=wt.geometry,dt=wt.material,Fe=wt.group;if(dt.side===Fn&&At.layers.test(te.layers)){let vi=dt.side;dt.side=fn,dt.needsUpdate=!0,uu(At,ee,te,un,dt,Fe),dt.side=vi,dt.needsUpdate=!0,je=!0}}je===!0&&(S.updateMultisampleRenderTarget(xe),S.updateRenderTargetMipmap(xe))}E.setRenderTarget(Le),E.setClearColor(k,$),Xe!==void 0&&(te.viewport=Xe),E.toneMapping=De}function La(A,Y,ee){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,xe=A.length;Z<xe;Z++){let Ee=A[Z],Le=Ee.object,De=Ee.geometry,Xe=te===null?Ee.material:te,je=Ee.group;Le.layers.test(ee.layers)&&uu(Le,Y,ee,De,Xe,je)}}function uu(A,Y,ee,te,Z,xe){A.onBeforeRender(E,Y,ee,te,Z,xe),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(E,Y,ee,te,A,xe),Z.transparent===!0&&Z.side===Fn&&Z.forceSinglePass===!1?(Z.side=fn,Z.needsUpdate=!0,E.renderBufferDirect(ee,Y,te,Z,A,xe),Z.side=ji,Z.needsUpdate=!0,E.renderBufferDirect(ee,Y,te,Z,A,xe),Z.side=Fn):E.renderBufferDirect(ee,Y,te,Z,A,xe),A.onAfterRender(E,Y,ee,te,Z,xe)}function Da(A,Y,ee){Y.isScene!==!0&&(Y=Ze);let te=j.get(A),Z=p.state.lights,xe=p.state.shadowsArray,Ee=Z.state.version,Le=ue.getParameters(A,Z.state,xe,Y,ee),De=ue.getProgramCacheKey(Le),Xe=te.programs;te.environment=A.isMeshStandardMaterial?Y.environment:null,te.fog=Y.fog,te.envMap=(A.isMeshStandardMaterial?M:x).get(A.envMap||te.environment),te.envMapRotation=te.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",$e),Xe=new Map,te.programs=Xe);let je=Xe.get(De);if(je!==void 0){if(te.currentProgram===je&&te.lightsStateVersion===Ee)return du(A,Le),je}else Le.uniforms=ue.getUniforms(A),A.onBeforeCompile(Le,E),je=ue.acquireProgram(Le,De),Xe.set(De,je),te.uniforms=Le.uniforms;let Ue=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=de.uniform),du(A,Le),te.needsLights=d0(A),te.lightsStateVersion=Ee,te.needsLights&&(Ue.ambientLightColor.value=Z.state.ambient,Ue.lightProbe.value=Z.state.probe,Ue.directionalLights.value=Z.state.directional,Ue.directionalLightShadows.value=Z.state.directionalShadow,Ue.spotLights.value=Z.state.spot,Ue.spotLightShadows.value=Z.state.spotShadow,Ue.rectAreaLights.value=Z.state.rectArea,Ue.ltc_1.value=Z.state.rectAreaLTC1,Ue.ltc_2.value=Z.state.rectAreaLTC2,Ue.pointLights.value=Z.state.point,Ue.pointLightShadows.value=Z.state.pointShadow,Ue.hemisphereLights.value=Z.state.hemi,Ue.directionalShadowMap.value=Z.state.directionalShadowMap,Ue.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ue.spotShadowMap.value=Z.state.spotShadowMap,Ue.spotLightMatrix.value=Z.state.spotLightMatrix,Ue.spotLightMap.value=Z.state.spotLightMap,Ue.pointShadowMap.value=Z.state.pointShadowMap,Ue.pointShadowMatrix.value=Z.state.pointShadowMatrix),te.currentProgram=je,te.uniformsList=null,je}function fu(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=cr.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function du(A,Y){let ee=j.get(A);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function u0(A,Y,ee,te,Z){Y.isScene!==!0&&(Y=Ze),S.resetTextureUnits();let xe=Y.fog,Ee=te.isMeshStandardMaterial?Y.environment:null,Le=w===null?E.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:br,De=(te.isMeshStandardMaterial?M:x).get(te.envMap||Ee),Xe=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,je=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ue=!!ee.morphAttributes.position,ht=!!ee.morphAttributes.normal,wt=!!ee.morphAttributes.color,At=$i;te.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(At=E.toneMapping);let un=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,dt=un!==void 0?un.length:0,Fe=j.get(te),vi=p.state.lights;if(K===!0&&(oe===!0||A!==v)){let Dn=A===v&&te.id===g;de.setState(te,A,Dn)}let pt=!1;te.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==vi.state.version||Fe.outputColorSpace!==Le||Z.isBatchedMesh&&Fe.batching===!1||!Z.isBatchedMesh&&Fe.batching===!0||Z.isBatchedMesh&&Fe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Fe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Fe.instancing===!1||!Z.isInstancedMesh&&Fe.instancing===!0||Z.isSkinnedMesh&&Fe.skinning===!1||!Z.isSkinnedMesh&&Fe.skinning===!0||Z.isInstancedMesh&&Fe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Fe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Fe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Fe.instancingMorph===!1&&Z.morphTexture!==null||Fe.envMap!==De||te.fog===!0&&Fe.fog!==xe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==de.numPlanes||Fe.numIntersection!==de.numIntersection)||Fe.vertexAlphas!==Xe||Fe.vertexTangents!==je||Fe.morphTargets!==Ue||Fe.morphNormals!==ht||Fe.morphColors!==wt||Fe.toneMapping!==At||Fe.morphTargetsCount!==dt)&&(pt=!0):(pt=!0,Fe.__version=te.version);let qn=Fe.currentProgram;pt===!0&&(qn=Da(te,Y,Z));let Fs=!1,_n=!1,Hr=!1,Ct=qn.getUniforms(),ai=Fe.uniforms;if(Ve.useProgram(qn.program)&&(Fs=!0,_n=!0,Hr=!0),te.id!==g&&(g=te.id,_n=!0),Fs||v!==A){Ve.buffers.depth.getReversed()?(ie.copy(A.projectionMatrix),Ap(ie),Cp(ie),Ct.setValue(J,"projectionMatrix",ie)):Ct.setValue(J,"projectionMatrix",A.projectionMatrix),Ct.setValue(J,"viewMatrix",A.matrixWorldInverse);let Bi=Ct.map.cameraPosition;Bi!==void 0&&Bi.setValue(J,me.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&Ct.setValue(J,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ct.setValue(J,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,_n=!0,Hr=!0)}if(Z.isSkinnedMesh){Ct.setOptional(J,Z,"bindMatrix"),Ct.setOptional(J,Z,"bindMatrixInverse");let Dn=Z.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ct.setValue(J,"boneTexture",Dn.boneTexture,S))}Z.isBatchedMesh&&(Ct.setOptional(J,Z,"batchingTexture"),Ct.setValue(J,"batchingTexture",Z._matricesTexture,S),Ct.setOptional(J,Z,"batchingIdTexture"),Ct.setValue(J,"batchingIdTexture",Z._indirectTexture,S),Ct.setOptional(J,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ct.setValue(J,"batchingColorTexture",Z._colorsTexture,S));let Gr=ee.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&ze.update(Z,ee,qn),(_n||Fe.receiveShadow!==Z.receiveShadow)&&(Fe.receiveShadow=Z.receiveShadow,Ct.setValue(J,"receiveShadow",Z.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(ai.envMap.value=De,ai.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Y.environment!==null&&(ai.envMapIntensity.value=Y.environmentIntensity),_n&&(Ct.setValue(J,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&f0(ai,Hr),xe&&te.fog===!0&&fe.refreshFogUniforms(ai,xe),fe.refreshMaterialUniforms(ai,te,z,H,p.state.transmissionRenderTarget[A.id]),cr.upload(J,fu(Fe),ai,S)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(cr.upload(J,fu(Fe),ai,S),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ct.setValue(J,"center",Z.center),Ct.setValue(J,"modelViewMatrix",Z.modelViewMatrix),Ct.setValue(J,"normalMatrix",Z.normalMatrix),Ct.setValue(J,"modelMatrix",Z.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Dn=te.uniformsGroups;for(let Bi=0,ki=Dn.length;Bi<ki;Bi++){let pu=Dn[Bi];O.update(pu,qn),O.bind(pu,qn)}}return qn}function f0(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function d0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,Y,ee){j.get(A.texture).__webglTexture=Y,j.get(A.depthTexture).__webglTexture=ee;let te=j.get(A);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ee===void 0,te.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Y){let ee=j.get(A);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,ee=0){w=A,I=Y,L=ee;let te=!0,Z=null,xe=!1,Ee=!1;if(A){let De=j.get(A);if(De.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(J.FRAMEBUFFER,null),te=!1;else if(De.__webglFramebuffer===void 0)S.setupRenderTarget(A);else if(De.__hasExternalTextures)S.rebindTextures(A,j.get(A.texture).__webglTexture,j.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ue=A.depthTexture;if(De.__boundDepthTexture!==Ue){if(Ue!==null&&j.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ee=!0);let je=j.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[Y])?Z=je[Y][ee]:Z=je[Y],xe=!0):A.samples>0&&S.useMultisampledRTT(A)===!1?Z=j.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[ee]:Z=je,b.copy(A.viewport),P.copy(A.scissor),D=A.scissorTest}else b.copy(N).multiplyScalar(z).floor(),P.copy(Ne).multiplyScalar(z).floor(),D=We;if(Ve.bindFramebuffer(J.FRAMEBUFFER,Z)&&te&&Ve.drawBuffers(A,Z),Ve.viewport(b),Ve.scissor(P),Ve.setScissorTest(D),xe){let De=j.get(A.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,ee)}else if(Ee){let De=j.get(A.texture),Xe=Y||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,De.__webglTexture,ee||0,Xe)}g=-1},this.readRenderTargetPixels=function(A,Y,ee,te,Z,xe,Ee){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){Ve.bindFramebuffer(J.FRAMEBUFFER,Le);try{let De=A.texture,Xe=De.format,je=De.type;if(!et.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-te&&ee>=0&&ee<=A.height-Z&&J.readPixels(Y,ee,te,Z,he.convert(Xe),he.convert(je),xe)}finally{let De=w!==null?j.get(w).__webglFramebuffer:null;Ve.bindFramebuffer(J.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ee,te,Z,xe,Ee){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){let De=A.texture,Xe=De.format,je=De.type;if(!et.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=A.width-te&&ee>=0&&ee<=A.height-Z){Ve.bindFramebuffer(J.FRAMEBUFFER,Le);let Ue=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ue),J.bufferData(J.PIXEL_PACK_BUFFER,xe.byteLength,J.STREAM_READ),J.readPixels(Y,ee,te,Z,he.convert(Xe),he.convert(je),0);let ht=w!==null?j.get(w).__webglFramebuffer:null;Ve.bindFramebuffer(J.FRAMEBUFFER,ht);let wt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Ep(J,wt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ue),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,xe),J.deleteBuffer(Ue),J.deleteSync(wt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Y=null,ee=0){A.isTexture!==!0&&(ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1]);let te=Math.pow(2,-ee),Z=Math.floor(A.image.width*te),xe=Math.floor(A.image.height*te),Ee=Y!==null?Y.x:0,Le=Y!==null?Y.y:0;S.setTexture2D(A,0),J.copyTexSubImage2D(J.TEXTURE_2D,ee,0,0,Ee,Le,Z,xe),Ve.unbindTexture()},this.copyTextureToTexture=function(A,Y,ee=null,te=null,Z=0){A.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,A=arguments[1],Y=arguments[2],Z=arguments[3]||0,ee=null);let xe,Ee,Le,De,Xe,je,Ue,ht,wt,At=A.isCompressedTexture?A.mipmaps[Z]:A.image;ee!==null?(xe=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,Le=ee.isBox3?ee.max.z-ee.min.z:1,De=ee.min.x,Xe=ee.min.y,je=ee.isBox3?ee.min.z:0):(xe=At.width,Ee=At.height,Le=At.depth||1,De=0,Xe=0,je=0),te!==null?(Ue=te.x,ht=te.y,wt=te.z):(Ue=0,ht=0,wt=0);let un=he.convert(Y.format),dt=he.convert(Y.type),Fe;Y.isData3DTexture?(S.setTexture3D(Y,0),Fe=J.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(S.setTexture2DArray(Y,0),Fe=J.TEXTURE_2D_ARRAY):(S.setTexture2D(Y,0),Fe=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Y.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,Y.unpackAlignment);let vi=J.getParameter(J.UNPACK_ROW_LENGTH),pt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),qn=J.getParameter(J.UNPACK_SKIP_PIXELS),Fs=J.getParameter(J.UNPACK_SKIP_ROWS),_n=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,At.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,At.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,De),J.pixelStorei(J.UNPACK_SKIP_ROWS,Xe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,je);let Hr=A.isDataArrayTexture||A.isData3DTexture,Ct=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ai=j.get(A),Gr=j.get(Y),Dn=j.get(ai.__renderTarget),Bi=j.get(Gr.__renderTarget);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ve.bindFramebuffer(J.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let ki=0;ki<Le;ki++)Hr&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,j.get(A).__webglTexture,Z,je+ki),A.isDepthTexture?(Ct&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,j.get(Y).__webglTexture,Z,wt+ki),J.blitFramebuffer(De,Xe,xe,Ee,Ue,ht,xe,Ee,J.DEPTH_BUFFER_BIT,J.NEAREST)):Ct?J.copyTexSubImage3D(Fe,Z,Ue,ht,wt+ki,De,Xe,xe,Ee):J.copyTexSubImage2D(Fe,Z,Ue,ht,wt+ki,De,Xe,xe,Ee);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ct?A.isDataTexture||A.isData3DTexture?J.texSubImage3D(Fe,Z,Ue,ht,wt,xe,Ee,Le,un,dt,At.data):Y.isCompressedArrayTexture?J.compressedTexSubImage3D(Fe,Z,Ue,ht,wt,xe,Ee,Le,un,At.data):J.texSubImage3D(Fe,Z,Ue,ht,wt,xe,Ee,Le,un,dt,At):A.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Z,Ue,ht,xe,Ee,un,dt,At.data):A.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Z,Ue,ht,At.width,At.height,un,At.data):J.texSubImage2D(J.TEXTURE_2D,Z,Ue,ht,xe,Ee,un,dt,At);J.pixelStorei(J.UNPACK_ROW_LENGTH,vi),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,pt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,qn),J.pixelStorei(J.UNPACK_SKIP_ROWS,Fs),J.pixelStorei(J.UNPACK_SKIP_IMAGES,_n),Z===0&&Y.generateMipmaps&&J.generateMipmap(Fe),Ve.unbindTexture()},this.copyTextureToTexture3D=function(A,Y,ee=null,te=null,Z=0){return A.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,te=arguments[1]||null,A=arguments[2],Y=arguments[3],Z=arguments[4]||0),ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Y,ee,te,Z)},this.initRenderTarget=function(A){j.get(A).__webglFramebuffer===void 0&&S.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?S.setTextureCube(A,0):A.isData3DTexture?S.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?S.setTexture2DArray(A,0):S.setTexture2D(A,0),Ve.unbindTexture()},this.resetState=function(){I=0,L=0,w=null,Ve.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Eo=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var jc=class extends Tn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Sn,u=Sn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends wn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new mt,Cf=new mt,no=[],Rf=new Pi,b_=new mt,Kr=new bn,Qr=new Es,xr=class extends bn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,b_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),Rf.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),Qr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Cf.multiplyMatrices(i,nr),Kr.matrixWorld=Cf,Kr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,t.push(l)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jc(new Float32Array(s*this.count),s,this.count,Mh,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new X,s=[],r=[],a=[],o=new X,l=new mt;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fa=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kc=class extends fa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var io=new X,ql=new Rh,Yl=new Rh,Zl=new Rh,da=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new X){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),c=io);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=io),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),ql.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,_,y,m),Yl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,_,y,m),Zl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,_,y,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Yl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Zl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(ql.calc(l),Yl.calc(l),Zl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function If(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function S_(n,e){let t=1-n;return t*t*e}function w_(n,e){return 2*(1-n)*n*e}function T_(n,e){return n*n*e}function ra(n,e,t,i){return S_(n,e)+w_(n,t)+T_(n,i)}function E_(n,e){let t=1-n;return t*t*t*e}function A_(n,e){let t=1-n;return 3*t*t*n*e}function C_(n,e){return 3*(1-n)*n*n*e}function R_(n,e){return n*n*n*e}function aa(n,e,t,i,s){return E_(n,e)+A_(n,t)+C_(n,i)+R_(n,s)}var Ao=class extends On{constructor(e=new Re,t=new Re,i=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(aa(e,s.x,r.x,a.x,o.x),aa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qc=class extends On{constructor(e=new X,t=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(aa(e,s.x,r.x,a.x,o.x),aa(e,s.y,r.y,a.y,o.y),aa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends On{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends On{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends On{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ra(e,s.x,r.x,a.x),ra(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends On{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ra(e,s.x,r.x,a.x),ra(e,s.y,r.y,a.y),ra(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(If(o,l.x,c.x,u.x,h.x),If(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Pf=Object.freeze({__proto__:null,ArcCurve:Kc,CatmullRomCurve3:da,CubicBezierCurve:Ao,CubicBezierCurve3:Qc,EllipseCurve:fa,LineCurve:Co,LineCurve3:eh,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:th,SplineCurve:Io}),nh=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Pf[s.type]().fromJSON(s))}return this}},ih=class extends nh{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Co(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ro(this.currentPoint.clone(),new Re(e,t),new Re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ao(this.currentPoint.clone(),new Re(e,t),new Re(i,s),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Io(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new fa(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sh=class n extends An{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Zt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new X,f=new Re,d=new X,_=new X,y=new X,m=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(_)}for(let T=0;T<=t;T++){let C=i+T*u*s,E=Math.sin(C),B=Math.cos(C);for(let I=0;I<=e.length-1;I++){h.x=e[I].x*E,h.y=e[I].y,h.z=e[I].x*B,a.push(h.x,h.y,h.z),f.x=T/t,f.y=I/(e.length-1),o.push(f.x,f.y);let L=l[3*I+0]*E,w=l[3*I+1],g=l[3*I+0]*B;c.push(L,w,g)}}for(let T=0;T<t;T++)for(let C=0;C<e.length-1;C++){let E=C+T*e.length,B=E,I=E+e.length,L=E+e.length+1,w=E+1;r.push(B,I,w),r.push(L,w,I)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(o,2)),this.setAttribute("normal",new Dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},_r=class n extends sh{constructor(e=1,t=1,i=4,s=8){let r=new ih;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var vr=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],_=0,y=[],m=i/2,p=0;T(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function T(){let E=new X,B=new X,I=0,L=(t-e)/i;for(let w=0;w<=r;w++){let g=[],v=w/r,b=v*(t-e)+e;for(let P=0;P<=s;P++){let D=P/s,k=D*l+o,$=Math.sin(k),F=Math.cos(k);B.x=b*$,B.y=-v*i+m,B.z=b*F,h.push(B.x,B.y,B.z),E.set($,L,F).normalize(),f.push(E.x,E.y,E.z),d.push(D,1-v),g.push(_++)}y.push(g)}for(let w=0;w<s;w++)for(let g=0;g<r;g++){let v=y[g][w],b=y[g+1][w],P=y[g+1][w+1],D=y[g][w+1];(e>0||g!==0)&&(u.push(v,b,D),I+=3),(t>0||g!==r-1)&&(u.push(b,P,D),I+=3)}c.addGroup(p,I,0),p+=I}function C(E){let B=_,I=new Re,L=new X,w=0,g=E===!0?e:t,v=E===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),_++;let b=_;for(let P=0;P<=s;P++){let k=P/s*l+o,$=Math.cos(k),F=Math.sin(k);L.x=g*F,L.y=m*v,L.z=g*$,h.push(L.x,L.y,L.z),f.push(0,v,0),I.x=$*.5+.5,I.y=F*.5*v+.5,d.push(I.x,I.y),_++}for(let P=0;P<s;P++){let D=B+P,k=b+P;E===!0?u.push(k,k+1,D):u.push(k+1,k,D),w+=3}c.addGroup(p,w,E===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pa=class n extends vr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Po=class n extends An{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let C=new X,E=new X,B=new X;for(let I=0;I<t.length;I+=3)d(t[I+0],C),d(t[I+1],E),d(t[I+2],B),l(C,E,B,T)}function l(T,C,E,B){let I=B+1,L=[];for(let w=0;w<=I;w++){L[w]=[];let g=T.clone().lerp(E,w/I),v=C.clone().lerp(E,w/I),b=I-w;for(let P=0;P<=b;P++)P===0&&w===I?L[w][P]=g:L[w][P]=g.clone().lerp(v,P/b)}for(let w=0;w<I;w++)for(let g=0;g<2*(I-w)-1;g++){let v=Math.floor(g/2);g%2===0?(f(L[w][v+1]),f(L[w+1][v]),f(L[w][v])):(f(L[w][v+1]),f(L[w+1][v+1]),f(L[w+1][v]))}}function c(T){let C=new X;for(let E=0;E<r.length;E+=3)C.x=r[E+0],C.y=r[E+1],C.z=r[E+2],C.normalize().multiplyScalar(T),r[E+0]=C.x,r[E+1]=C.y,r[E+2]=C.z}function u(){let T=new X;for(let C=0;C<r.length;C+=3){T.x=r[C+0],T.y=r[C+1],T.z=r[C+2];let E=m(T)/2/Math.PI+.5,B=p(T)/Math.PI+.5;a.push(E,1-B)}_(),h()}function h(){for(let T=0;T<a.length;T+=6){let C=a[T+0],E=a[T+2],B=a[T+4],I=Math.max(C,E,B),L=Math.min(C,E,B);I>.9&&L<.1&&(C<.2&&(a[T+0]+=1),E<.2&&(a[T+2]+=1),B<.2&&(a[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,C){let E=T*3;C.x=e[E+0],C.y=e[E+1],C.z=e[E+2]}function _(){let T=new X,C=new X,E=new X,B=new X,I=new Re,L=new Re,w=new Re;for(let g=0,v=0;g<r.length;g+=9,v+=6){T.set(r[g+0],r[g+1],r[g+2]),C.set(r[g+3],r[g+4],r[g+5]),E.set(r[g+6],r[g+7],r[g+8]),I.set(a[v+0],a[v+1]),L.set(a[v+2],a[v+3]),w.set(a[v+4],a[v+5]),B.copy(T).add(C).add(E).divideScalar(3);let b=m(B);y(I,v+0,T,b),y(L,v+2,C,b),y(w,v+4,E,b)}}function y(T,C,E,B){B<0&&T.x===1&&(a[C]=T.x-1),E.x===0&&E.z===0&&(a[C]=B/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ma=class n extends Po{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var yr=class n extends Po{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ga=class n extends An{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new X,h=new X,f=new X;for(let d=0;d<=i;d++)for(let _=0;_<=s;_++){let y=_/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let _=1;_<=s;_++){let y=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,T=(s+1)*d+_;a.push(y,m,T),a.push(m,p,T)}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lo=class extends Qi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xa=class extends Qi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function so(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function I_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends Mr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,o=2*t-i;break;case Lu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=e,l=2*i-t;break;case Lu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(i-t)/(s-t),y=_*_,m=y*_,p=-f*m+2*f*y-f*_,T=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*_+1,C=(-1-d)*m+(1.5+d)*y+.5*_,E=d*m-d*y;for(let B=0;B!==o;++B)r[B]=p*a[u+B]+T*a[c+B]+C*a[l+B]+E*a[h+B];return r}},ah=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},oh=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case Nc:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return Nc;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&I_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let _=0;_!==i;++_){let y=t[h+_];if(y!==t[f+_]||y!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Nc;var Rs=class extends Qn{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ho;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends Qn{};lh.prototype.ValueTypeName="color";var ch=class extends Qn{};ch.prototype.ValueTypeName="number";var hh=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Do=class extends Qn{InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Qn{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=ho;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends Qn{};uh.prototype.ValueTypeName="vector";var fh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null}}},P_=new fh,dh=class{constructor(e){this.manager=e!==void 0?e:P_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},No=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jl=new mt,Lf=new X,Df=new X,ph=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mh=class extends ph{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ih="\\[\\]\\.:\\/",L_=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",D_="[^"+Ih.replace("\\.","")+"]",U_=/((?:WC+[\/:])*)/.source.replace("WC",Ph),N_=/(WCOD+)?/.source.replace("WCOD",D_),F_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),O_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),B_=new RegExp("^"+U_+N_+F_+O_+"$"),k_=["material","materials","bones","map"],gh=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L_,"")}static parseTrackName(e){let t=B_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);k_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=gh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vy=new Float32Array(1);var Uf=new mt,Oo=class{constructor(e,t,i=0,s=1/0){this.ray=new go(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uf),this}intersectObject(e,t=!0,i=[]){return xh(e,this,i,t),i.sort(Nf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,i,t);return i.sort(Nf),i}};function Nf(n,e){return n.distance-e.distance}function xh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)xh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ve=-1,Lh=Math.PI*2,Li=X;function sd(n=1){let e=[],t=[],i=[],s=[],r=[],a=new qe,o=[0,0,0,0],l,c,u=n===2?20:n?10:6;function h(I){c=+(I===ve),l=a.set(c?16777215:I)}function f(I,L=1){e.push(I.x,I.y,I.z),i.push(l.r*L,l.g*L,l.b*L),r.push(c),s.push(...o)}function d(I=0,L=0,w=0,g=0){o=[L,w,g,I]}function _(I,L,w,g,v=!1){h(I);let b=e.length/3;for(let P=0;P<=L;P++)for(let D=0;D<w;D++)if(g(P/L,D*Lh/w,P),P<L){let k=b+P*w+D,$=b+P*w+(D+1)%w;v?t.push(k,$,k+w,$,$+w,k+w):t.push(k,k+w,$,$,k+w,$+w)}}let y=(I,L)=>Math.sign(I)*Math.abs(I)**L;function m(I,L,w,g,v,b=v,P=v,D=0,k=0,$=0,F=1,H=0){let z=new En().setFromEuler(new rn(D,k,$)),Q=new Li,re=new Li(L,w,g),N=Math.max(5,Math.round(u*(Math.max(v,b,P)<.115?.68:1)));F<.8&&(N=Math.ceil(N/4)*4),_(I,Math.max(4,Math.ceil(N*.62)),N,(Ne,We)=>{let se=(Ne-.5)*3.14,K=y(Math.cos(se),F),oe=y(Math.sin(se),F);Q.set(v*K*y(Math.cos(We),F)*(1+H*oe),b*oe,P*K*y(Math.sin(We),F)).applyQuaternion(z).add(re),f(Q,.76+.24*Ne)})}function p(I,L,w,g,v,b,P,D=0,k=0,$=0){m(I,L,w,g,v,b,P,D,k,$,.34)}function T(I,L,w=0,g=0){let v=new Li;_(I,L.length-1,u,(b,P,D)=>{let[k,$,F=$,H=0]=L[D];f(v.set(w+Math.cos(P)*$,k,g+Math.sin(P)*F+H),.7+.3*b)})}function C(I,...L){let w=new da(L.map(H=>new Li(...H.slice(0,3)))),g=L.length-1,v=Math.max(4,Math.round(u*.58)),b,P=new Li,D=new Li,k,$,F=new Li;_(I,g*(n===2?4:n?2:1),v,(H,z)=>{if(!z){k=w.getPoint(H),b=w.getTangent(H),H===0&&P.set(0,1,0),Math.abs(P.dot(b))>.998&&P.set(1,0,0),P.addScaledVector(b,-b.dot(P)).normalize(),D.crossVectors(b,P);let Q=Math.min(g-1,Math.floor(H*g));$=Zf.lerp(L[Q][3],L[Q+1][3],H*g-Q)}f(F.copy(k).addScaledVector(P,Math.cos(z)*$).addScaledVector(D,Math.sin(z)*$),.88+.12*Math.cos(z))},!0)}function E(I,L,w,g,v,b,P=0,D=0){let k=new En().setFromEuler(new rn(P,D,0)),$=new Li,F=new Li(L,w,g);_(I,n===2?28:14,n?8:4,(H,z)=>{let Q=v+b*Math.cos(z);f($.set(Q*Math.cos(H*Lh),Math.sin(z)*b,Q*Math.sin(H*Lh)).applyQuaternion(k).add(F))},!0)}function B(){let I=new An;for(let[L,w,g]of[["position",e,3],["color",i,3],["badge",r,1],["hinge",s,4]])I.setAttribute(L,new Dt(w,g));return I.setIndex(t),I.computeVertexNormals(),I.computeBoundingBox(),I}return{pivot:d,oval:m,block:p,arc:C,hoop:E,loft:T,finish:B,detail:n}}function z_(n){n.vertexShader=`attribute vec4 hinge; attribute vec4 motion; attribute float eyelid; attribute float badge;
`+n.vertexShader.replace("#include <color_vertex>","vColor = mix(color.rgb,instanceColor.rgb*color.rgb,badge); vColor = motion.w<0.?vColor*.42:mix(vColor,vec3(1.),motion.w);").replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=rig()*objectNormal;`).replace("#include <begin_vertex>","vec3 transformed=rig()*(position-hinge.xyz)+hinge.xyz;").replace("void main() {",`
 mat3 rig(){
   float k=abs(hinge.w),s=sign(hinge.w),a=0.;
   vec3 axis=vec3(1.,0.,0.);
   if(k==1.)a=s*motion.x;
   if(k==2.)a=-s*motion.x*.7-motion.y;
   if(k==3.){a=s*motion.z;axis=vec3(0.,0.,1.);}
   if(k==4.){a=s*motion.z*.64;axis=vec3(0.,1.,0.);}
   if(k==5.)a=-motion.y*.55+motion.z*.14;
   if(k==6.){a=s*motion.z*.16;axis=vec3(0.,0.,1.);}
   if(k==7.)return mat3(1.,0.,0.,0.,eyelid,0.,0.,0.,1.);
   float c=cos(a),b=sin(a);
   return mat3(c)+outerProduct(axis,axis)*(1.-c)+mat3(0.,axis.z,-axis.y,-axis.z,0.,axis.x,axis.y,-axis.x,0.)*b;
 }
 void main() {`)}function rd(n,e){let t=new Lo({vertexColors:!0,shininess:24,specular:3223616,side:Fn}),i=new ua({depthPacking:Th,side:Fn});t.onBeforeCompile=i.onBeforeCompile=z_;let s=new Map,r=new qe,a=0;function o(){a++;for(let u of s.values())u.count=0}function l(u,h,f,d,_,y){let m=u*3+h,p=s.get(m);if(!p){let E=e(u,h);E.setAttribute("motion",new Cs(new Float32Array(256*4),4)),E.setAttribute("eyelid",new Cs(new Float32Array(256),1)),p=new xr(E,t,256),p.frustumCulled=!1,p.customDepthMaterial=i,p.castShadow=p.receiveShadow=!0,p.count=0,n.add(p),s.set(m,p)}p.used=a;let T=p.count++,C=(_.t||0)*.008+y;p.setMatrixAt(T,f),p.setColorAt(T,r.set(d)),p.geometry.attributes.eyelid.setX(T,1-.94*Math.pow(Math.max(0,Math.cos(C*.2+y+2)),256)),p.geometry.attributes.motion.setXYZW(T,_.air>.15?Math.sin(C*4):_.move?.71*Math.sin(_.phase):.025*Math.sin(C),1.23*(_.swing||0),_.corpse?0:.65*Math.sin(C),_.corpse?-1:_.flash?1:0)}function c(){for(let[u,h]of s)if(h.visible=h.count>0,h.visible)for(let f of[h.instanceMatrix,h.instanceColor,h.geometry.attributes.eyelid,h.geometry.attributes.motion])f.clearUpdateRanges(),f.addUpdateRange(0,h.count*f.itemSize),f.needsUpdate=!0;else a-h.used>32&&(n.remove(h),h.geometry.dispose(),h.dispose(),s.delete(u))}return{start:o,render:l,flush:c}}var Ae=1447467,es=3425638,ad=1577512,rt=16772559,Tt=16776175,Oe=16759090,vt=14956355,Jt=7421235,ui=12085560,ei=5109710,ts=10087423,an=3183709,dn=10136521,Di=16737940,V_=7749329,Dh=8487829,Uh=9327418,Be=[-1,1],Tr=Math.PI;function od(n,e){let{oval:t,arc:i,hoop:s,loft:r,pivot:a,block:o,finish:l}=sd(e);function c(w,g,v=.13,b=.064,P=Tt,D=0){a(7,0,w,0);for(let k of Be)t(Ae,k*v,w,g,b*1.18,b*1.45,b*.77,0,0,k*D),t(P,k*v,w+.002,g+b*.22,b,b*1.2,b*.76,0,0,k*D),t(Ae,k*v,w,g+b*.77,b*.52,b*.82,b*.45),e&&t(Tt,k*v-.014,w+b*.38,g+b*1.18,b*.23);a()}function u(w,g,v,b,P,D,k,$){i(w,[g,v,b,$],[(g+P)/2,(v+D)/2,(b+k)/2,$*.62],[P,D,k,.002])}function h(w,g,v=.3){for(let b=-2;b<=2;b++)u(Oe,b*v*.38,w,g,b*v*.47,w+.18+.045*Math.cos(b*Tr),g+.04,v*.26)}function f(w,g,v,b,P=!1){for(let D of Be){if(a(D*3,D*.19,w,g),P){for(let k=0;k<4;k++){let $=(.42+k*.135)*v;t(k===3?b:V_,D*$,w+(.02+k*.086)*v,g-.09,.18*v,.34*v,.044,0,0,-D*(.24+k*.17)),u(b,D*$,w+.14*v,g,D*($-.1),w-.32*v+k*.05,g-.08,.085*v)}i(b,[D*.17,w,g,.085],[D*.69*v,w+.55*v,g,.063],[D*1.08*v,w+.46*v,g,.004])}else for(let k=0;k<6;k++)t(k<2?ve:b,D*(.32+.073*k)*v,w+(.085*k-.1)*v,g-.04*k,.125*v,(.25+.027*k)*v,.09,0,0,-D*(1.4-k*.13));a()}}function d(w,g,v,b=.07,P=Ae){for(let D=-1;D<=1;D++)t(P,g+D*.064,b,v+.062,.046,.039,.13,0,D*.19)}function _(w,g,v,b,P,D=w){a(4,0,g,v),i(w,[0,g,v,.15],[.08,g-.13,v-b*.52,.104],[.32,g+.1,v-b,.065],[.39,g+P,v-b*.91,.02]),t(D,.39,g+P,v-b*.91,.085,.13,.085,0,0,-.4),a()}function y(){let w=2691918,g=7947199,v=12255043;f(.98,-.15,1.02,w,!0),a(4,0,.78,-.08),i(w,[0,.87,-.12,.31],[0,.54,-.22,.21],[.14,.29,-.22,.105],[.49,.32,-.32,.054],[.64,.67,-.35,.036],[.57,.82,-.28,.025]),u(v,.57,.79,-.28,.46,.89,-.23,.082),a(),r(w,[[.51,.01],[.62,.23,.22],[.83,.41,.34],[1.12,.51,.414],[1.31,.46,.37],[1.48,.28,.26],[1.53,.002]]);for(let b of Be){i(g,[b*.31,1.14,0,.16],[b*.61,1.29,-.045,.129],[b*.87,1.52,-.18,.002]),i(Di,[b*.43,1.155,.13,.072],[b*.64,1.32,.06,.056],[b*.8,1.45,-.05,.001]),i(w,[b*.26,1.34,-.01,.177],[b*.39,1.49,-.035,.14],[b*.42,1.59,-.04,.112]),i(ve,[b*.42,1.56,-.04,.121],[b*.43,1.65,-.033,.097],[b*.37,1.79,0,.067],[b*.24,1.91,.12,.001]),t(ve,b*.36,1.31,.177,.123,.17,.09,0,0,-.5*b);for(let P=0;P<3;P++)t(ei,b*(.29+P*.043),.99+P*.034,.325-P*.028,.021);u(rt,b*.145,.855,.34,b*.13,.705,.357,.041),a(b*2,b*.265,.73,0),t(w,b*.39,.66,.045,.11,.13,.124);for(let P=-1;P<2;P++)u(g,b*(.39+P*.064),.654,.114,b*(.39+P*.088),.519,.213,.047);a()}a(7,0,1.135,0),t(Ae,0,1.13,.33,.286,.282,.124),t(v,0,1.13,.37,.256,.244,.126),t(3791743,0,1.13,.432,.139,.19,.089),t(ad,0,1.13,.48,.041,.171,.055),t(Tt,-.058,1.216,.527,.046),t(Tt,.062,1.065,.52,.021),a(),i(Di,[-.22,.9,.307,.01],[-.07,.81,.35,.022],[.102,.812,.35,.016],[.222,.925,.32,.003]),t(ve,0,.647,.213,.12,.078,.075)}function m(w){let g=w===8,v=w===10,b=w===33,P=w===56,D=w===95,k=g||v,$=v?9459522:b?vt:P?16763672:Tt,F=k?.79:.57,H=P?.23:.19,z=v?1.59:g?1.33:b?1.21:P?.995:1.13,Q=k?.39:.25;if(t($,0,F,0,P?.49:.415,k?.35:.463,k?.58:.51,-.17),k&&i(v?3440265:Tt,[0,.73,.18,.26],[0,1.05,.225,.16],[0,z-.08,.29,.1],[0,z,Q,.142]),v)for(let re=0;re<9;re++)t(re%2?Jt:12026962,Math.sin(re*2.5)*.28,F+.19,-.19+re*.012,.11,.13,.37,-.35);if(!P)for(let re=-2;re<=2;re++)t(re%2?ve:b?an:Ae,re*.077,F+.16,-.43,.105,.12,b?.48:.29,b?-.57:.68,re*.18);if(t(k?Ae:$,0,z,Q,k?.18:.332,k?.164:.346,k?.211:.318),g?i(Ae,[0,1.34,.53,.09],[0,1.31,.76,.06],[0,1.19,1,.034],[0,1.03,1.1,.002]):P?(t(16742169,0,.94,.587,.276,.077,.271),t(14900247,0,.894,.57,.22,.073,.216)):i(v?Ae:Oe,[0,z,Q+(k?.1:.214),k?.064:.156],[0,z-.035,Q+(k?.27:.42),k?.051:.091],[0,z-(b?.28:.101),Q+(k?.37:.55),.003]),!k&&!P&&!b){for(let re=0;re<4;re++)t(vt,0,1.43,.41-re*.13,.099,.13+re*.022,.098,-.34);for(let re of Be)t(vt,re*.073,.905,.529,.081,.128,.064)}D&&(h(1.54,.22,.49),s(Oe,0,.7,0,.445,.053)),P&&s(ve,0,.376,0,.469,.075),c(z+.045,Q+(k?.15:.237),k?.09:.166,k?.042:.079,b?rt:Tt);for(let re of Be){P||(a(re,0,F-.1,0),i(k?Ae:Oe,[re*.127,F,0,.069],[re*.15,F*.46,-.065,.048],[re*.15,.083,.021,.038]),d(re,re*.15,.028,.06,k?Ae:Oe),a()),a(re*3,re*.3,F+.15,0),t(ve,re*.357,F,.025,.13,.275,.421,-.3);for(let N=0;N<3;N++)t(b?[Oe,an,ts][N]:$,re*.447,F+.129-.1*N,-.141,.055,.071,.241,-.34);a()}if(g&&t(vt,0,1.21,.256,.081,.108,.079),b)for(let re=0;re<3;re++)t([ve,Oe,an][re],0,1.482,.18-re*.089,.047,.168,.07,-.78)}function p(w){let g=w===39,v=w===47,b=w===45,P=w===69,D=w===46,k=g?7880747:v?7833003:b?16365629:P?11956291:3681608,$=b?.53:D?.77:.68,F=D?.18:.51;t(k,0,$,0,b?.22:D?.48:.4,b?.234:D?.54:.406,.61),(b||P)&&_(k,$,-.39,b?.97:.53,b?.3:-.35,Ae);for(let H of Be)for(let z of Be){let Q=H*(D&&z>0?.54:b?.156:.231),re=z*.342;a(H*z,Q,$,re),i(k,[Q,$,re,b?.11:D?.22:.16],[Q*1.06,$*.53,re-z*.1,b?.071:.137],[Q,.11,re+.013,b?.036:.117]),t(D||P?Ae:k,Q,.101,re+.046,b?.073:.151,.103,b?.119:.18),P||d(H,Q,re+.085,.07,g||D?Ae:rt),a()}if(v||g){t(k,0,.944,F,.411,.444,.37);for(let H of Be)if(a(H*4,H*.3,1,F),t(k,H*.399,1,.432,g?.18:.306,.339,.105,.11,.31*H,.3*H),t(g?Jt:13141394,H*.446,1,.508,g?.117:.181,.221,.064,.11,.31*H,.3*H),a(),i(rt,[H*.212,.79,.73,.082],[H*.3,.601,.94,.067],[H*.38,.65,1.11,.036],[H*.37,g?1.17:.859,1.16,.002]),g)for(let z=0;z<6;z++)u(z%2?Jt:ui,H*.368,.71,.44-z*.17,H*.42,.315-z%3*.06,.41-z*.17,.106);a(5,0,.97,.8),i(k,[0,.96,.743,.177],[0,.71,.846,.115],[0,.39,.921,.087],[.02,.282,1.08,.067],[.085,.413,1.17,.057]),t(Ae,.085,.413,1.17,.04,.021,.04),a(),c(1.022,.802,.209,.052,rt,-.26),t(ve,0,.999,-.165,.41,.124,.382);for(let H of Be)o(ve,H*.394,.722,-.11,.029,.24,.28);if(t(ve,0,1.221,.68,.261,.075,.108),g)for(let H=-2;H<=2;H++)t(ui,H*.09,1.26,.772,.07,.161,.067,.3)}else if(b){t(k,0,.707,.554,.255,.255,.254),t(rt,0,.614,.731,.157,.123,.131),t(Ae,0,.677,.86,.064,.038,.038),c(.759,.753,.109,.048,Oe);for(let H of Be){t(Ae,H*.163,.909,.5,.087,.084,.045),i(Ae,[H*.121,.74,.773,.024],[H*.147,.633,.73,.019],[H*.118,.567,.731,.007]);for(let z=0;z<15;z++){let Q=z*2.4;t(Ae,H*.193*Math.sin(Q),.53+.219*Math.cos(Q),-.39+z*.057,.039)}}s(ve,0,.603,.424,.238,.057,.89),o(ve,0,.746,-.08,.171,.035,.216)}else if(D){t(8151409,0,.692,.41,.357,.313,.158),t(k,0,1.22,F,.312,.35,.296),t(8937556,0,1.145,.432,.233,.171,.177),t(Ae,0,1.19,.58,.119,.067,.041),c(1.314,.423,.116,.051,Oe,.25);for(let H of Be)t(ve,H*.538,.985,.222,.277,.262,.259),t(Ae,H*.136,1.38,.453,.168,.052,.065,0,0,.25*H)}else{i(k,[0,$,.23,.236],[0,1.031,.429,.18],[0,1.164,.615,.157]),t(k,0,1.093,.697,.159,.177,.293,.58),c(1.188,.78,.106,.039);for(let H of Be)u(Jt,H*.086,1.235,.569,H*.115,1.48,.5,.062);o(ve,0,.971,-.137,.428,.119,.317),t(dn,0,1.37,-.102,.229,.319,.195),t(ve,0,1.73,-.08,.212,.232,.221),o(Ae,0,1.75,.106,.188,.045,.066),t(vt,0,1.972,-.198,.068,.131,.233,-.25)}}function T(w){let g=w===9,v=w===27,b=g?12613699:v?2386022:5280578;t(b,0,.696,0,.312,.525,.33,g?.24:.89),t(g?rt:Oe,0,.705,.184,.215,.394,.143,.44),a(4,0,.55,-.112),i(b,[0,.57,-.14,.229],[0,.363,-.6,.138],[0,g?.074:.45,-1.03,.068],[.204,g?.06:.82,-1.363,.004]),a();for(let P of Be)a(P,0,.59,0),t(b,P*.22,.458,0,.168,.322,.245,-.37),i(b,[P*.263,.4,.1,.103],[P*.246,.207,-.193,.081],[P*.211,.079,-.177,.062]),t(g?Jt:b,P*.218,.092,.049,.087,.083,.311),g||d(P,P*.21,.27,.089,rt),a(),a(2*P,P*.2,.89,.22),i(ve,[P*.225,.922,.229,.094],[P*.32,.703,.184,.074],[P*.254,.708,.49,.065]),t(Ae,P*.25,.685,.504,.069,.084,.092),a();i(b,[0,.933,.162,.202],[0,1.18,.266,.14],[0,1.267,.431,.167]),a(5,0,1.216,.345),t(b,0,1.301,.441,.244,.235,.236),t(b,0,1.245,.657,.193,.131,g?.203:.309),t(g?rt:15779172,0,1.138,.689,.163,.062,g?.142:.236);for(let P of Be)if(g)t(b,P*.129,1.672,.354,.073,.233,.082,-.32,0,-P*.27),t(Di,P*.13,1.679,.393,.042,.18,.057,-.32,0,-P*.27),t(Ae,0,1.278,.85,.081,.059,.036);else{for(let D=0;D<4;D++)u(rt,P*.159,1.201,.544+.083*D,P*.16,1.12,.552+.083*D,.026);u(v?rt:ve,P*.117,1.456,.372,P*.223,1.681,.018,.087),t(Ae,P*.077,1.288,.931,.026)}if(a(),c(1.36,.573,.158,.052,g?Tt:Oe,.23),v&&f(.891,-.25,1.03,ve,!0),!g)for(let P=0;P<8;P++)u(ve,0,1.32-P*.123,.279-P*.148,0,1.561-P*.134,.084-P*.15,.081);g&&(t(ve,0,.56,.322,.23,.192,.112),t(b,0,.755,.394,.122),c(.781,.494,.051,.022))}function C(w){if(w===35){t(ve,0,1,.01,.461,.62,.404,-.25);for(let g=0;g<8;g++){let v=Math.cos(g*Tr/4),b=Math.sin(g*Tr/4);a(g%2?-4:4,0,.62,0),i(g%2?3756171:ve,[0,.701,0,.181],[v*.451,.202,b*.391,.116],[v*.79,.136,b*.67,.083],[v*.88,.462,b*.8,.053],[v*.73,.62,b*.74,.003]);for(let P=0;P<3;P++)t(Di,v*(.52+P*.124),.191,b*(.45+P*.1)+.068,.044);a()}c(.994,.358,.171,.107,Oe,.25),t(Ae,0,.735,.406,.093,.112,.087)}else if(w===25||w===29)if(w===29){i(ve,[0,1.084,0,.427],[0,.76,-.02,.327],[.146,.408,-.134,.177],[.43,.267,-.221,.098],[.54,.496,-.21,.002]),t(ve,0,1.181,0,.46,.485,.407),t(Ae,0,1.171,.268,.353,.338,.186),t(ad,0,1.04,.447,.089,.11,.036);for(let v of Be)t(ei,v*.153,1.243,.431,.044,.115,.034,0,0,v*.22),a(v*2,v*.267,.863,0),i(ve,[v*.271,.891,.01,.121],[v*.519,.858,.137,.072],[v*.471,.93,.421,.013]),a()}else{t(an,0,.91,0,.289,.441,.26),t(rt,0,1.162,.174,.298,.253,.221);for(let v=0;v<9;v++){let b=v*.698;t(v%2?Di:ve,Math.sin(b)*.353,1.199+Math.cos(b)*.35,.075,.142,.237,.119,0,0,-b)}for(let v of Be)a(v*3,v*.16,.86,0),t(10344242,v*.46,.779,-.04,.147,.371,.06,0,0,-v*1.2),a();c(1.211,.341,.113,.064),i(an,[0,1.47,0,.048],[0,1.763,0,.041],[.21,1.978,0,.003])}else if(w===28||w===31){let g=w===31;for(let v of Be)a(v,v*.104,.55,0),i(rt,[v*.117,.595,0,.061],[v*.15,.292,.041,.047],[v*.16,.081,0,.039]),t(rt,v*.152,.072,.051,.088,.058,.149),a(),a(v*2,v*.27,.965,0),i(rt,[v*.243,.951,0,.059],[v*.385,.717,0,.052],[v*.39,.488,.102,.041]),t(rt,v*.385,.449,.114,.087),a(),g&&(t(ve,v*.28,1.015,0,.231,.19,.223),u(rt,v*.361,1.033,0,v*.585,1.476,0,.109));for(let v=0;v<4;v++)s(rt,0,.653+v*.09,0,.151+v*.021,.034);t(rt,0,.803,0,.049,.32,.054),t(ve,0,.521,0,.221,.1,.132),t(rt,0,1.287,0,.304,.299,.265),o(rt,0,1.106,.133,.201,.106,.133);for(let v of Be)t(Ae,v*.128,1.281,.204,.109,.111,.065),t(g?vt:ei,v*.121,1.275,.268,.032);for(let v=-2;v<3;v++)t(Ae,v*.066,1.071,.261,.008,.041,.013);g?h(1.492,.08):s(ve,0,1.431,0,.268,.055)}else{t(ve,0,.544,0,.27,.387,.24),t(an,0,1.112,.058,.428,.389,.356);for(let g of Be)u(an,g*.31,1.143,.058,g*.821,1.417,-.111,.174),a(g,0,.432,0),t(an,g*.149,.28,0,.11,.218,.119),d(g,g*.144,.066,.079,an),a(),a(g*2,g*.252,.746,0),t(an,g*.334,.574,0,.088,.298,.113,0,0,g*.29),t(Jt,g*.421,.304,.087,.139),a(),u(rt,g*.149,.821,.323,g*.165,.964,.391,.045);t(7254093,0,1.003,.372,.108,.131,.177),c(1.162,.345,.174,.082,Oe,.42),t(ve,0,1.419,0,.417,.151,.312);for(let g=0;g<3;g++)u(Ae,0,1.452,.209-g*.133,0,1.761-g*.034,.118-g*.188,.105)}}function E(w){if(w===41||w===51){t(ve,0,1,0,.356,.238,.328),t(Ae,0,.997,.255,.214,.177,.149),t(ei,0,.997,.362,.12);for(let v of Be)for(let b of w===51?Be:[0])o(dn,v*.34,1.022,.33*b,.278,.044,.06,0,-v*b*.63),s(Ae,.538*v,1.111,.429*b,w===51?.267:.314,.045),a(4,.538*v,1.111,.429*b),o(ve,.538*v,1.111,.429*b,.061,.026,.241,0,v*.63),a();w===51?o(Tt,0,.726,0,.203,.122,.151):(i(Ae,[0,1.13,0,.021],[0,1.46,0,.012]),t(vt,0,1.46,0,.069))}else if(w===57||w===92||w===58)if(w===58){o(Ae,0,.169,0,.336,.137,.759),o(dn,0,.315,0,.27,.037,.637),a(5,0,.43,-.48),o(ve,0,.648,0,.356,.189,.747,-.34),o(dn,0,.497,.07,.226,.086,.58,-.34),a();for(let v of Be)t(Oe,v*.315,.361,-.452,.084,.139,.143);c(.892,.667,.146,.063)}else{let v=w===92?.55:0;if(o(Ae,0,.154,0,.44,.113,.421),o(dn,0,.37+v/2,0,.437,.23+v/2,.409),o(ve,0,.731+v,0,.506,.292,.446),o(Ae,0,.708+v,.408,.366,.088,.081),a(5,0,.67,.44),o(Tt,0,.601+v,.591,.293,.017,.273,.275),a(),o(Ae,0,1.049+v,0,.446,.083,.419),t(ei,.314,.94+v,.391,.051),w===92){for(let b=0;b<3;b++)o(es,0,.289+b*.184,.401,.358,.065,.032);o(Tt,0,1.17+v,0,.473,.037,.39)}else for(let b=-1;b<2;b++)o(Tt,.194*b,1.284,-.129,.138,.31,.015,-.41,0,-b*.42)}else if(w===94){o(Oe,0,.604,0,.5,.422,.986),o(ve,0,1.055,-.078,.494,.229,.838),o(Ae,0,1.022,.721,.432,.149,.066);for(let v=-1;v<=1;v++)o(Ae,0,1.033,v*.4-.12,.507,.154,.151);for(let v of Be){t(Tt,v*.29,.658,.994,.099);for(let b of Be)t(Ae,v*.501,.277,b*.601,.123,.269,.269),t(dn,v*.589,.277,b*.601,.069,.132,.132)}o(Ae,0,.435,.961,.246,.081,.071)}else{let v=w===40;o(ve,0,.809,0,v?.325:.428,.331,.29),o(v?rt:es,0,1.307,0,.324,.224,.256),o(Ae,0,1.302,.221,.282,.131,.083);for(let b of Be)t(ei,b*.126,1.308,.299,.047,.071,.022),a(b,b*.171,.56,0),o(es,b*.176,.289,0,.138,.255,.131),o(ve,b*.184,.137,.039,.161,.121,.203),a(),a(2*b,b*.369,.991,0),t(dn,b*.399,.933,0,.134),v?(o(Ae,b*.408,.707,0,.082,.153,.098),o(ve,b*.413,.577,.062,.107,.086,.159)):(o(ve,b*.503,1.023,0,.211,.21,.27),o(es,b*.527,.647,.091,.179,.24,.218),o(Ae,b*.528,.424,.141,.207,.145,.249)),a();if(v)i(Ae,[0,1.452,0,.022],[.069,1.736,0,.014]),t(vt,.069,1.736,0,.067);else if(w===98){for(let b of Be)for(let P=0;P<3;P++)i(ei,[0,.714,-.214,.046],[b*.711,.8+P*.241,-.481,.039],[b*.8,1.097+P*.217,-.201,.019]);h(1.473,.097)}else o(Oe,0,.896,.298,.161,.109,.032)}}let B={0:[.32,1,2,"band","track","whistle"],1:[.245,1,1,"nurse","coat","bag"],2:[.32,1.04,3,"mortar","gown","scroll"],3:[.254,1,0,"beret","apron","palette"],4:[.236,.79,1,"puffs","short","nose"],5:[.246,.91,2,"part","blazer","sash"],6:[.221,.8,0,"phones","hood","tablet"],7:[.218,.91,3,"cap","short","pack"],11:[.367,1.02,2,"bush","vest","beard"],12:[.235,.89,0,"coif","mail","crest"],13:[.32,1.05,3,"plume","plate","guard"],14:[.205,.96,1,"bells","motley","balls"],15:[.241,1.02,2,"tiara","court","fan"],16:[.211,1,2,"laurel","short","sandals"],17:[.292,.96,1,"roman","mail","banner"],18:[.248,1,3,"veil","robe","sun"],19:[.38,1,5,"roman","plate","gear"],20:[.312,.92,0,"horn","fur","braid"],21:[.352,.85,2,"coif","fur","round"],22:[.265,1.05,4,"storm","robe","cloud"],23:[.415,.987,4,"ice","fur","icebeard"],26:[.22,1,"0","wizard","robe","stars"],30:[.238,1.09,6,"cowl","gown","skull"],32:[.246,.964,2,"wrap","stripe","rope"],34:[.322,1.02,1,"tricorn","coat","patch"],36:[.232,.935,3,"tuft","hide","basket"],38:[.303,.946,2,"antler","hide","rocks"],42:[.302,.97,3,"goggles","apron","cog"],48:[.222,.918,0,"helmet","track","parcel"],49:[.33,.99,2,"rescue","vest","buoy"],50:[.265,1.02,3,"scrub","coat","mask"],52:[.256,.734,1,"halo","short","angel"],53:[.306,1.03,5,"angel","plate","angel"],54:[.347,1.02,0,"storm","court","thunder"],55:[.44,.96,6,"eclipse","plate","planets"],59:[.292,1.14,3,"tower","gown","chain"],67:[.218,.909,2,"ninja","hood","scarf"],68:[.394,.94,1,"mohawk","hide","tattoo"],71:[.227,.77,2,"caldera","hood","lava"],72:[.24,1,0,"electric","coat","tesla"],75:[.214,1.08,4,"witch","court","crystal"],76:[.308,.827,2,"bald","robe","bubbles"],78:[.421,.952,7,"rock","plate","boulder"],79:[.208,.856,3,"tail","short","yo"],80:[.257,.788,0,"candy","hood","sweet"],81:[.26,.824,1,"filter","hood","gas"],82:[.226,.963,2,"visor","blazer","stop"],83:[.218,1.04,1,"mess","blazer","papers"],84:[.27,.96,3,"buns","apron","teddy"],85:[.312,.98,0,"phones","hood","laptop"],86:[.25,1.09,2,"bun","blazer","clock"],87:[.352,.91,1,"chef","apron","tray"],88:[.211,1.02,3,"bun","gown","books"],89:[.328,.992,2,"cap","vest","sign"],90:[.283,1.12,2,"mortar","court","chain"],91:[.229,1.072,0,"detective","coat","lens"],93:[.269,.98,3,"split","motley","masks"],96:[.236,1.01,1,"pages","court","orbit"],97:[.357,.989,2,"buns","apron","blocks"],99:[.317,1.108,0,"tower","blazer","case"]};function I([w,g,v,b,P,D]){let k=[16760980,15504740,11560001,7684405,7719913,14260564,5720442,8291727][v],$=[6761763,3743786,2103083,2299939,Tt,ui,Ae,es][v],F=g<.9,H=g*1.295,z=F?.314:.287,Q=w+.062,re=["coat","apron","court","short"].includes(P)?rt:["blazer","plate","gown","hood"].includes(P)?Ae:ve,N=["robe","gown","court"].includes(P),Ne=P==="plate"||P==="mail",We=Ne?dn:P==="hide"?ui:P==="fur"?Jt:ve;for(let q of Be)a(q,q*w*.48,.541*g,0),i(F?k:es,[q*w*.47,.593*g,0,w*.41],[q*w*.53,.351*g,.016,w*.322],[q*w*.56,.128,0,w*.262]),t(Ne?dn:Ae,q*w*.58,.119,.04,w*.41,.106,.161),t(We,q*w*.58,.063,.04,w*.42,.043,.167),N||t(P==="short"?ve:re,q*w*.48,.46*g,0,w*.47,.141*g,.123),D==="sandals"&&t(Oe,q*w*.76,.184,-.068,.047,.124,.051,-.74),a();let se=P==="court"?w*1.66:w*1.21;if(N){r(We,[[.048,.01],[.08,se,se*.79],[.198,se*.94,se*.76],[.65*g,w*.75,w*.67]]),s(Oe,0,.145,0,se*.845,.026);for(let q of Be)t(re,q*w*.53,.413*g,.128,.121,.358*g,.13,0,0,q*.31)}if(r(re,[[.472*g,.087],[.502*g,w*.9,.179],[.61*g,w*.85,.205],[.763*g,w,.223],[.933*g,w*1.04,.182],[1.017*g,w*.65,.127],[1.053*g,.094]]),P==="coat"||P==="gown"||P==="blazer"){for(let q of Be)t(ve,q*w*.513,.742*g,.167,w*.36,.326*g,.075,0,0,-q*.14);for(let q=0;q<3;q++)t(Oe,0,(.655+q*.103)*g,.228,.021)}else if(P==="apron")o(ve,0,.718*g,.213,w*.651,.268*g,.038),o(Ae,0,.632*g,.258,w*.44,.068,.022);else if(P==="stripe"||P==="track")for(let q=0;q<3;q++)o(Tt,0,(.699+q*.09)*g,.216,w*.75,.02,.025);else(P==="vest"||P==="hide"||P==="motley")&&t(P==="vest"?Oe:rt,0,.774*g,.199,w*.919,.059,.052,0,0,.64);if(Ne||P==="fur"||P==="court"||n>=90){for(let q of Be)t(P==="fur"?rt:We,q*w,.931*g,.005,w*.533,.156,.193,0,0,-q*.32),Ne&&o(Oe,q*w,1.002*g,.103,w*.46,.021,.087,0,0,-q*.32);t(ve,0,.775*g,-.226,w*1.22,.449*g,.101,.234)}t(We,0,.983*g,0,w*.859,.102,.206);for(let q of Be)a(q*2,q*Q,.933*g,0),i(We,[q*w*.831,.94*g,0,w*.41],[q*(Q+.048),.814*g,0,w*.336],[q*(Q+.063),.631*g,.091,w*.299]),t(Ne?dn:k,q*(Q+.059),.562*g,.141,.098,.121,.109),a();t(ve,0,.575*g,0,w*.945,.051,.214),e&&o(Oe,0,.575*g,.22,.048,.046,.013),r(k,[[H-z,.01],[H-z*.89,z*.474,z*.56,.051],[H-z*.62,z*.817,z*.804,.022],[H-z*.2,z,z*.96],[H+.069,z*.989,z*.96],[H+.183,z*.805,z*.782],[H+.25,z*.46,z*.46],[H+.28,.01]]);for(let q of Be)t(k,q*z*.965,H-.05,0,.062,.09,.055);if(t(k,0,H-.085,z*.937,.051,.044,.04),e&&i(Jt,[-.059,H-.138,z*.87,.006],[.014,H-.149,z*.884,.011],[.084,H-.125,z*.889,.004]),c(H-.012,z*.857,.118,F?.063:.052,v===6?ei:Tt,Ne?.235:0),!["bald","ninja","rock"].includes(b)){t($,0,H+.112,-.056,z*1.055,.202,z);for(let q of Be)t($,q*.218,H+.142,.114,.104,.119,.109,0,0,q*.42)}let K=H+.234;switch(["cloak","wizard","witch","veil","cowl","ninja","coif"].includes(b)&&(t(ve,0,H,-.112,.341,.386,.325),(b==="wizard"||b==="witch")&&(t(b==="witch"?ts:ve,0,K,0,.503,.073,.451,0,0,.087),i(ve,[0,K,0,.321],[0,K+.241,0,.213],[.131,K+.474,-.01,.103],[.312,K+.528,-.04,.004]),s(Oe,0,K+.106,0,.277,.027)),b==="ninja"&&(t(Ae,0,H-.168,.144,.281,.123,.16),o(vt,0,H+.124,.234,.289,.047,.061)),b==="cowl"&&t(Ae,0,H-.074,.246,.243,.181,.085)),b){case"part":case"mess":case"tuft":case"electric":case"candy":for(let q=-3;q<=3;q++)u(b==="candy"?Di:b==="electric"?dn:$,q*.067,K-.082,.095,q*.096+.073,K+.066+(q%2?.1:0),.126,.08);break;case"band":case"wrap":case"scrub":case"visor":case"cap":case"helmet":case"rescue":case"detective":case"bush":case"beret":if(t(b==="rescue"?Oe:b==="detective"?Jt:ve,0,K-.047,0,.334,b==="band"?.065:.165,.328,0,0,b==="beret"?.24:0),["bush","detective","rescue"].includes(b)&&t(b==="rescue"?Oe:Jt,0,K-.105,0,.447,.047,.432),["visor","cap","helmet"].includes(b)&&t(ve,0,K-.094,.245,.309,.031,.205),b==="wrap")for(let q of Be)t(vt,.287,K-.146,-.1,.066,.224,.045,0,0,.45*q);break;case"puffs":case"buns":case"bun":case"tail":for(let q of Be)t(b==="puffs"?q<0?vt:Oe:$,b==="bun"?0:q*.293,K+(b==="bun"?.106:0),b==="tail"?-.258:-.059,.153,b==="tail"?.276:.157,.154);break;case"mortar":case"tower":o(Ae,0,K+(b==="tower"?.179:.027),0,.291,b==="tower"?.249:.092,.276),o(ve,0,K+(b==="tower"?.415:.104),0,.388,.046,.387,0,.69),i(Oe,[.32,K+.128,.091,.017],[.39,K+.1,.087,.018],[.404,K-.13,.083,.034]);break;case"nurse":case"chef":if(o(Tt,0,K+.039,0,.249,.144,.195),b==="chef")for(let q=-2;q<=2;q++)t(Tt,q*.112,K+.218,0,.154,.155,.213);else o(vt,0,K+.054,.202,.074,.022,.02),o(vt,0,K+.054,.205,.022,.075,.021);break;case"tiara":case"laurel":case"halo":case"eclipse":case"angel":s(Oe,0,K+(b==="halo"?.186:0),0,.291,.034),b==="eclipse"?s(Oe,0,H,-.337,.559,.058,1.57):b!=="halo"&&h(K,.173);break;case"plume":case"roman":case"mohawk":b!=="mohawk"&&t(dn,0,K-.063,0,.327,.206,.313);for(let q=-2;q<3;q++)t(b==="mohawk"?ve:vt,0,K+.188,.143*q,.067,.217,.098,.33*q);b==="plume"&&i(ve,[0,K+.24,0,.129],[0,K+.32,-.331,.097],[0,K+.062,-.574,.031]);break;case"bells":case"horn":case"storm":case"ice":case"antler":case"rock":for(let q of Be)if(i(b==="bells"?ve:b==="ice"?ts:rt,[q*.185,K-.104,0,.119],[q*.398,K+.043,0,.088],[q*.482,K+(b==="bells"?-.176:.283),-.039,.003]),b==="bells"&&t(Oe,q*.488,K-.163,0,.071),b==="antler")for(let me=0;me<2;me++)u(rt,q*.414,K+me*.123,0,q*(.321+me*.316),K+.334,0,.044);break;case"phones":case"goggles":case"filter":for(let q of Be)t(ve,q*.301,H,0,.102,.166,.157);i(Ae,[-.334,H,0,.033],[-.214,K,.001,.033],[0,K+.098,0,.044],[.214,K,0,.033],[.334,H,0,.033]);break;case"tricorn":for(let q=0;q<3;q++)t(Ae,.209*Math.sin(q*2.094),K,.209*Math.cos(q*2.094),.363,.16,.083,0,q*2.094);t(rt,0,K,.296,.073);break;case"caldera":r(Jt,[[K-.139,.356],[K+.161,.16],[K+.18,.101]]),s(vt,0,K+.133,0,.153,.045);for(let q=-1;q<=1;q++)u(Oe,q*.063,K+.145,0,q*.147,K+.373,0,.051);break;case"pages":case"split":for(let q of Be)o(q<0?ve:Tt,q*.15,K+.059,0,.191,.131,.234,0,0,q*.37)}let oe=Q+.064,ie=.624*g;if(["books","clock","laptop","scroll","goggles","lens","papers","case","chain"].includes(D)||b==="goggles")for(let q of Be)s(Ae,q*.118,H-.014,.298,.102,.016,Tr/2);switch(D){case"whistle":case"clock":case"chain":case"sun":i(Oe,[-.163,.989*g,.146,.019],[0,.746*g,.276,.021],[.163,.989*g,.146,.019]),t(Oe,0,.733*g,.281,D==="whistle"?.047:.115,.107,.038),D==="clock"&&t(Tt,0,.732*g,.318,.079,.079,.021),D==="sun"&&s(Oe,0,H,-.3,.451,.034,Tr/2);break;case"sash":case"scarf":case"tattoo":case"braid":case"sandals":if(t(D==="tattoo"?Ae:vt,0,.825*g,.219,w*1.04,.05,.049,0,0,.714),D==="scarf"&&i(vt,[-.17,.955,-.129,.083],[-.379,.946,-.357,.066],[-.72,1.216,-.59,.01]),D==="braid")for(let q of Be)for(let me=0;me<4;me++)t(ui,q*.231,H-.16-me*.078,.208,.063);break;case"beard":case"icebeard":case"thunder":for(let q=-3;q<=3;q++)u(D==="beard"?Jt:Tt,q*.06,H-.139,.214,q*.073,H-.568+.065*Math.abs(q),.34,.094);D==="thunder"&&f(.977,-.32,.93,Oe);break;case"angel":f(.914,-.227,1.19,Tt);break;case"nose":t(vt,0,H-.069,.338,.083),t(Oe,0,.778*g,.251,.069);break;case"patch":t(Ae,.123,H,.279,.096,.083,.048),i(Ae,[-.22,H+.148,.197,.018],[.116,H,.288,.018],[.27,H-.103,.105,.018]);break;case"mask":case"gas":if(o(D==="gas"?an:ts,0,H-.135,.257,.169,.105,.047),D==="gas")for(let q of Be)t(Ae,q*.144,H-.157,.328,.073);break;case"rock":case"boulder":case"blocks":case"guard":case"round":case"gear":for(let q of Be)a(q*2,q*Q,.933*g,0),o(D==="blocks"?q===1?vt:Oe:Ne?dn:Dh,q*oe,ie,.141,.185,.211,.209),a();(D==="guard"||D==="round")&&(t(ve,-oe,ie+.112,.26,.289,.369,.092),s(Oe,-oe,ie+.112,.319,.246,.024,1.57));break;case"planets":case"stars":case"rocks":case"bubbles":case"orbit":case"cloud":case"crystal":case"balls":case"tesla":for(let q=0;q<5;q++){let me=q*1.257;a(4,0,1,0);let Ie=Math.sin(me)*.574,Ze=1+Math.sin(me*2)*.22,Je=Math.cos(me)*.495;D==="orbit"?o(rt,Ie,Ze,Je,.097,.137,.025,0,me):D==="crystal"||D==="stars"?u(D==="stars"?Oe:ts,Ie,Ze,Je,Ie,Ze+.32,Je,.091):t({planets:ui,rocks:Dh,balls:Di,cloud:dn}[D]||ts,Ie,Ze,Je,.09+q*.009),a()}if(D==="tesla")for(let q of Be){o(Ae,q*.32,1,-.214,.067,.371,.071);for(let me=0;me<4;me++)s(ei,q*.32,1.171+me*.061,-.214,.086,.017)}break;case"pack":case"basket":case"parcel":if(o(ui,0,.834*g,-.321,.331,.349,.167),o(Oe,0,.828*g,-.487,.056,.355,.021),D==="basket")for(let q=-1;q<=1;q++)t(an,q*.179,1.174,-.32,.111);D==="parcel"&&o(Jt,0,ie,.346,.296,.195,.194);break;case"tablet":case"laptop":case"papers":case"books":case"tray":if(o(D==="papers"?Tt:es,0,ie,.376,.329,.026,.206),D==="tray"){for(let q=-1;q<2;q++)t(Oe,q*.167,ie+.084,.397,.078);break}if(D==="books")for(let q=0;q<3;q++)o([vt,Oe,an][q],0,ie+.062+q*.083,.381,.245,.04,.154,0,q*.14);else o(Ae,0,ie+.186,.48,.268,.193,.034),o(D==="papers"?rt:ei,0,ie+.183,.51,.236,.161,.016);break;case"teddy":t(ui,0,ie,.363,.174,.197,.124),t(ui,0,ie+.181,.38,.164);for(let q of Be)t(Jt,q*.136,ie+.298,.387,.073);t(rt,0,ie+.174,.519,.071);break;default:{let q=D==="sweet"?Di:D==="case"?Jt:D==="bag"?Tt:D==="lava"?vt:Oe;if(a(2,oe,.94*g,0),D==="case"||D==="bag")o(q,oe,ie-.176,.106,.131,.163,.266),s(Ae,oe,ie,.106,.103,.023,0,1.57),D==="bag"&&(o(vt,oe,ie-.168,.371,.06,.019,.01),o(vt,oe,ie-.168,.372,.018,.062,.01));else if(["rope","cog","lens","buoy"].includes(D))s(D==="buoy"?vt:Oe,oe,ie+.127,.299,.198,D==="lens"?.025:.059,1.57);else if(D==="sign"||D==="stop"||D==="banner")o(Uh,oe,ie+.314,.214,.026,.431,.029),o(D==="stop"?vt:ve,oe,ie+.789,.221,.252,.174,.042);else if(D==="scroll")t(rt,oe,ie,.248,.077,.307,.083,.442);else if(D==="fan"||D==="palette"){t(rt,oe,ie+.077,.257,.206,.241,.044);for(let me=0;me<4;me++)t([vt,ve,Oe,an][me],oe+Math.cos(me*1.57)*.131,ie+.077+Math.sin(me*1.57)*.15,.302,.044)}else if(D==="yo")i(Tt,[oe,ie,.17,.009],[oe+.097,.164,.339,.009]),t(ve,oe+.097,.152,.334,.096);else if(t(q,oe,ie+.051,.259,.143),D==="skull"||D==="masks")for(let me of Be)t(Ae,oe+me*.062,ie+.079,.387,.039);a()}}}function L(w){if(w===60){for(let g=-2;g<=2;g++)o(g%2?ve:Jt,g*.181,.516,0,.091,.486,.119),u(Oe,g*.181,.943,0,g*.181,1.147,0,.099);o(ui,0,.454,.127,.556,.072,.036,0,0,.277)}else if(w===63){t(ve,0,.093,0,.53,.089,.557);for(let g=0;g<8;g++)t(13495376,.328*Math.sin(g),.148,.28*Math.cos(g),.156,.103,.154)}else if(w===64){o(ve,0,.392,0,.535,.393,.41),o(Ae,0,.345,.401,.227,.346,.047);for(let g of Be)o(Tt,g*.296,.997,0,.399,.071,.478,0,0,-g*.617);o(vt,0,1.353,0,.081,.181,.031),o(vt,0,1.373,0,.184,.071,.03)}else if(w===65||w===62){for(let g=0;g<3;g++)t(g===1?ve:es,0,.092+.137*g,0,.529-.061*g,.111,.529-.061*g);if(w===65){for(let g=0;g<3;g++)s(g===1?ei:ve,0,.92,0,.429,.034,Tr/2,g*1.047);t(ts,0,.92,0,.207)}else{for(let g of Be)o(ve,g*.321,.764,0,.051,.469,.062);t(Oe,0,.812,0,.184,.238,.184);for(let g=0;g<3;g++)o(Ae,0,1.224+g*.117,0,.593-g*.159,.069,.409-g*.103)}}else if(w===61){for(let g of Be)o(Jt,g*.326,.87,0,.097,.893,.109);r(Oe,[[.891,.287],[.95,.3],[1.067,.211],[1.38,.176],[1.456,.01]]),t(Ae,0,.902,0,.087),o(ve,0,1.543,0,.434,.105,.256),u(ve,0,1.604,0,0,2.157,0,.456)}else if(w===66){o(Jt,0,.359,0,.514,.312,.361),t(ve,0,.634,0,.524,.281,.37);for(let g of Be)o(Oe,g*.336,.491,0,.041,.384,.362);o(Oe,0,.537,.364,.082,.115,.044);for(let g=0;g<5;g++)t(Oe,.329,.032+g*.042,.466,.117,.034,.117)}else{o(w===73?an:ve,0,.379,0,.419,.212,.651);for(let g of Be)for(let v of Be)t(Ae,g*.409,.219,v*.419,.121,.221,.218),t(Oe,g*.509,.219,v*.419,.034,.11,.107);if(w===73)o(an,0,.24,.613,.536,.087,.244),o(Ae,0,.737,.24,.301,.168,.281),t(ve,0,.851,-.28,.243,.322,.202),t(rt,0,1.294,-.259,.235),t(Oe,0,1.427,-.225,.301,.125,.271),c(1.294,-.067,.105,.047);else if(w===74)for(let g=-1;g<=1;g++)i(Ae,[0,.41,0,.025],[g*.229,1.197,0,.021]),t([Di,ts,Oe][g+1],g*.29,1.161+Math.cos(g)*.3,0,.205,.262,.216);else{for(let g of Be)for(let v of Be)i(Uh,[g*.24,.441,v*.416,.061],[g*.24,1.134,0,.059]);a(5,0,1.11,0),i(Uh,[0,.601,.381,.067],[0,1.11,0,.069],[0,1.782,-.637,.044]),t(Dh,0,1.791,-.633,.166),o(Oe,0,.597,.354,.174,.112,.136),a()}}}if(n===77)y();else if([8,10,33,44,56,95].includes(n))m(n);else if([39,45,46,47,69].includes(n))p(n);else if([9,27,37].includes(n))T(n);else if([24,25,28,29,31,35].includes(n))C(n);else if([40,41,43,51,57,58,92,94,98].includes(n))E(n);else if(n>=60&&n<=66||[70,73,74].includes(n))L(n);else if(B[n])I(B[n]);else throw Error("Missing sculpt "+n);return l()}var Ls=document.querySelector("canvas"),qo=new To({canvas:Ls,alpha:!0,antialias:!0,powerPreference:"low-power"}),Ds=new Eo,pn=new gr(-17,17,11,-11,.1,180);Ds.add(new No(16775661,9012155,1.9));var zn=new Fo(16772040,2.2);zn.position.set(-16,35.2,16);Ds.add(zn);zn.castShadow=!0;Object.assign(zn.shadow.camera,{left:-36,right:36,bottom:-29,top:29,near:1,far:84});zn.shadow.camera.updateProjectionMatrix();zn.shadow.mapSize.set(1024,1024);zn.shadow.normalBias=.048;zn.shadow.bias=-45e-5;var wa=2791423,ss=16730208,it=2433861,rs=16773317,ke=16761912,lt=16776698,Go=[wa,ss],H_=new _r(.5,1,4,12).scale(1,.5,1),Oh=new ma(1,1),G_=new _r(.5,.6,2,8).scale(1,.62,1);{let n=Oh.attributes.position;for(let e=0;e<n.count;e++){let t=1+.13*Math.sin(e*12.9898)*Math.cos(e*4.1414);n.setXYZ(e,n.getX(e)*t,n.getY(e)*t,n.getZ(e)*t)}Oh.computeVertexNormals()}var yd=[new As,new yr(1,0),new yr(1,2),new pa(1,1,14),new vr(1,1,1,18),new ga(.8,.2,8,24).rotateX(Math.PI/2),H_,Oh,G_],ld=new xa({flatShading:!0}),W_=new xa({transparent:!0,opacity:.38,depthWrite:!1}),va=new jt,cd=new qe;function zh(n,e=ld,t=yd){let i=t.map(s=>{let r=new xr(s,e,n);return r.castShadow=r.receiveShadow=e===ld,r.count=0,r.frustumCulled=!1,Ds.add(r),r});return{collection:i,clear(){for(let s of i)s.count=0},flush(){for(let s of i)s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)},putM(s,r,a=0){let o=i[a];o.count>=n||(o.setMatrixAt(o.count,r),o.setColorAt(o.count++,cd.set(s)))},put(s,r,a,o,l,c,u,h=0,f=0,d=0,_=0){let y=i[h];y.count>=n||(va.position.set(r,a,o),va.scale.set(l,c,u),va.rotation.set(_,d,f),va.updateMatrix(),y.setMatrixAt(y.count,va.matrix),y.setColorAt(y.count++,cd.set(s)))}}}var Bh=rd(Ds,od),X_=new Map(nt.map((n,e)=>[n.name,e])),Md=1,di=zh(6400),Kt=zh(16e3),Rr=zh(600,W_),Rt,fi,Cn="home",ti=0,Wo=0,Qt=0,en=.73,kn=1,mn=[0,0];var q_=null,pi=1,Y_=[8767828,13086328,11919093,16039014,7359334,6662229,9620884,15052136,13674349,5273493,8896374,11511002,14584148,14269068,9553265,15135480,5588815,7323466,9225834,6262618,4168266,12105412],bd={15:["radial-gradient(ellipse at 60% 80%,#f4fbff 0%,#bfe3f5 40%,#7aa6d6)",15398655,2.3],16:["radial-gradient(ellipse at 60% 85%,#ff9a3c 0%,#a3324a 38%,#2b1630)",16751196,2.4],17:["linear-gradient(#6f7c96,#aab7c9 60%,#c7d1dc)",14673648,1.6],18:["radial-gradient(ellipse at 60% 80%,#ffe7b0 0%,#9fd3f0 45%,#5aa0d8)",16773328,2.3],19:["radial-gradient(ellipse at 50% 70%,#6b6f9a 0%,#3a3d63 45%,#1b1c35)",12043007,1.5],20:["radial-gradient(ellipse at 60% 80%,#f6ffb0 0%,#77c08a 40%,#2d6b56)",16774082,2.1],21:["radial-gradient(ellipse at 50% 60%,#3a3f74 0%,#15173a 50%,#07081a)",14542591,2.5]};function Nh(n,e,t,i){let s=di.put,r=i===16?3812143:7819331;if(i===16){s(r,n,.7*t,e,.14*t,1.4*t,.14*t,4);for(let c of[-1,1])s(r,n+c*.22*t,1.15*t,e,.07*t,.6*t,.07*t,4,-c*.7),s(16742959,n+c*.42*t,1.36*t,e,.06*t,.06*t,.06*t,2);return}if(i===20){for(let c=0;c<5;c++)s(c%2?9071173:7755834,n+c*.04*t,(.3+c*.42)*t,e,.15*t,.44*t,.15*t,4,-.08);for(let c=0;c<7;c++){let u=c/7*Math.PI*2;s(c%2?3116874:4630618,n+.2*t+Math.cos(u)*.45*t,2.15*t,e+Math.sin(u)*.45*t,.9*t,.06*t,.22*t,8,.45,-u)}s(7031338,n+.2*t,2.05*t,e,.12*t,.12*t,.12*t,2);return}let a=i===2||i===15,o=a?2977370:i===12?16756532:i===19?2775624:2589282,l=a?4164204:i===12?16761694:i===19?3633498:4957018;s(r,n,.45*t,e,.14*t,.9*t,.14*t,4),s(ni(r,.2,it),n,.05*t,e,.24*t,.1*t,.24*t,4),[[1.05,.78,1.05,o],[1.55,.64,.95,l],[2,.48,.85,o]].forEach(([c,u,h,f],d)=>{s(f,n,c*t,e,u*t,h*t,u*t,3,0,d*.4),a&&s(lt,n,(c+.2)*t,e,u*.55*t,h*.45*t,u*.55*t,3,0,d*.4)})}function hd(n,e,t,i,s=.24){di.put(i,n,s,e,t,t*1.15,t,7,.2,n*3.1+e),di.put(ni(i,.25,it),n+t*.55,.08,e+t*.3,t*.35,t*.3,t*.35,7,0,e)}function ud(n,e,t,i){let s=di.put;s(rs,n,t*.5,e,1.55,t,1.5),s(i,n,t+.38,e,1.38,1.2,1.38,3,0,.4),s(it,n,t*.34,e+.76,.44,t*.68,.04),s(ke,n+.5,t*.64,e+.76,.29,.38,.05)}function Z_(n,e){let t=di.put,{x:i,z:s,r,k:a}=n;if(a==="ice"){t(12577275,i,.012,s,r,.02,r,4),t(15268095,i-r*.2,.024,s-r*.15,r*.55,.01,r*.4,4);for(let o=0;o<7;o++){let l=o*.9+i;t(9422045,i+Math.cos(l)*r*.45,.03,s+Math.sin(l)*r*.45,r*.7,.006,.03,0,0,l)}}if(a==="lava"){t(2958896,i,.03,s,r*1.12,.06,r*1.12,4),t(16734751,i,.045,s,r,.06,r,4),t(16758858,i,.06,s,r*.6,.05,r*.6,4);for(let o=0;o<10;o++){let l=o/10*Math.PI*2;t(2958896,i+Math.cos(l)*r*1.05,.12,s+Math.sin(l)*r*1.05,.22,.2,.22,7,o)}for(let o=0;o<4;o++)t(3877675,i+Math.cos(o*1.9)*r*.5,.08,s+Math.sin(o*1.9)*r*.5,.25,.04,.18,8,0,o)}if(a==="mud"){t(7228466,i,.012,s,r,.02,r*.85,4);for(let o=0;o<5;o++)t(o%2?5913638:8675391,i+Math.cos(o*1.3)*r*.5,.028,s+Math.sin(o*1.3)*r*.45,r*.3,.012,r*.24,4);t(9287625,i+r*.2,.034,s-r*.2,r*.22,.005,r*.16,4)}if(a==="pit"){[[1,5918790],[.93,3813954],[.8,2235699],[.62,1380906],[.4,723224]].forEach(([o,l],c)=>t(l,i,.012+c*.004,s,r*o,.02,r*o,4));for(let o=0;o<22;o++){let l=o/22*Math.PI*2,c=i+Math.cos(l)*r,u=s+Math.sin(l)*r;t(o%2?9076076:7234391,c,.08,u,.3,.22,.3,7,o)}for(let o=0;o<9;o++){let l=Math.PI*(Math.sign(s)>0?1.15:.15)+o*.09,c=i+Math.cos(l)*(r+.4)*(Math.sign(s)>0,1),u=s+Math.sin(l)*(r+.4);Math.abs(u)>7.8||t(Sa,c,.35,u,.05,.7,.05,4)}}}var Ut=!1,ut=14,$t=7;function Us(n,e,t=0,i=0,s=!1,r=[],a=[]){Ut=s,ut=Bt(n,Ut),$t=Xt(Ut);let o=$t-7;kh=0,Ps=-1,Ds.children[0].intensity=1.9,qo.shadowMap.enabled=pi===1&&e!=="home";let l=bd[n];document.body.style.background=l&&e!=="home"?l[0]:"",zn.color.set(l&&e!=="home"?l[1]:16772040),zn.intensity=l&&e!=="home"?l[2]:2.2,Rt=n,fi=qr(n,Ut),Cn=e,Wo=t,ti=i,kn=1,en=e==="deploy"?.71:.74,Qt=e==="deploy"?.14:0,mn=[0,0],di.clear();let c=di.put,u=Y_[n]??[9555558,11516620,14001011,9015471,16768146,13799528,6665582,14983513,7777896,8871914,11647438,8489112][n-22];if(e==="home"){for(let h of[-1,1]){let f=h*2.02,d=h<0?4901631:16732265;for(let[_,y,m,p]of[[-.72,1.66,.22,d],[-.42,1.83,.48,1516356],[-.18,1.86,.1,d],[-.08,1.84,.13,3360374],[0,1.58,.04,5268881]])c(p,f,_,0,y,m,y,4);for(let _=0;_<24;_++){let y=_*Math.PI/12;c(_%3?9017534:d,f+1.7*Math.sin(y),.01,1.7*Math.cos(y),.16,.04,.063,0,0,y)}}di.flush();return}for(let h=0;h<=ut;h++)for(let f=0;f<=$t;f++){let d=h*2-ut,_=f*2-$t,y=fi.river&&d===0,m=Lt(n,d,_);c(y?n===4?16737079:n===6?8945349:3520732:u+(h+f)%2*197122,d,m-.36-(y?.26:0),_,2.005,.71,2.005),c(7754858,d,m-1.13,_,2,1.02+(h*13+f*11)%6*.14,2)}if(fi.river){for(let h of fi.lanes)if(!a.some(f=>f.z===h)){for(let f=-3;f<=3;f++)c(f%2?13010264:14855016,f*.44,.025,h,.4,.15,2.7);for(let f of[-1,1])for(let d of[-1,1])c(7623242,f*1.31,.28,h+d*1.35,.2,.6,.2)}}if(e!=="home"){for(let h of fi.blocks)if(!r.some(f=>f.x===h.x&&f.z===h.z)){if([23,24,25,30,32].includes(n)){c(15448708,h.x,.63,h.z,1.3,1.28,.45),c(4083817,h.x,1.49,h.z,1.56,.2,.56);for(let f of[-1,1])c(8905727,h.x+f*.32,.89,h.z+.24,.5,.66,.08);continue}if(n===0){for(let f of[-1,1])c(9458989,h.x+f*.46,.39,h.z,.14,.77,.17);c(16234343,h.x,.78,h.z,1.29,.14,.74),c(4351875,h.x,.96,h.z,.57,.23,.4);continue}if(n===7){for(let f=-1;f<=1;f++)c(16767378,h.x,.55,h.z+f*.53,.17,1.1,.41);c(9458989,h.x,.64,h.z,.25,.2,1.65);continue}if([1,10,11].includes(n))ud(h.x,h.z,1.6,14769489);else if(n===5)Nh(h.x,h.z,1.4,n);else if(n===20){c(12037524,h.x,.75,h.z,h.r*.8,1.5,h.r*.8,4),c(13616554,h.x,.05,h.z,h.r*1.1,.12,h.r*1.1,8),c(13616554,h.x+.1,1.6,h.z,h.r*.95,.2,h.r*.95,0,.18);for(let f=0;f<4;f++)c(4168266,h.x+Math.cos(f*1.6)*h.r*.82,.3+f*.32,h.z+Math.sin(f*1.6)*h.r*.82,.14,.22,.14,2)}else n===21?(c(14672878,h.x,0,h.z,h.r,h.r*.9,h.r,2),c(8378111,h.x,.4,h.z,h.r*1.01,.12,h.r*1.01,4),c(it,h.x,1.2,h.z,.04,.8,.04,4),c(16730208,h.x,1.62,h.z,.08,.08,.08,2)):n===19?(hd(h.x,h.z,h.r,6119283),c(13224406,h.x,1.5,h.z,.04,1.6,.04,4),c(ke,h.x,2.32,h.z,.08,.08,.08,2)):hd(h.x,h.z,h.r,n===3?11302982:n===15?12575474:n===16?2958896:7830917);n===16&&c(16738858,h.x,.5,h.z+h.r*.6,.05,.6,.04,0,.4)}for(let h of fi.zones||[])Z_(h,n);if(n<15||![16,21].includes(n))for(let h=0;h<70;h++){let f=h*9.73%(2*ut)-ut,d=h*5.17%(2*$t+1)-$t-.5;if([...fi.zones||[],...fi.blocks].some(y=>(f-y.x)**2+(d-y.z)**2<(y.r+.3)**2))continue;let _=Lt(n,f,d);c(ni(u,.22,it),f,_+.08,d,.07,.2,.07,3,.2,h),c(ni(u,.12,it),f+.09,_+.06,d+.03,.05,.14,.05,3,-.3,h),h%6===0&&c([16773544,16752578,lt][h%3],f-.05,_+.17,d,.05,.05,.05,2)}if(n===16||n===21)for(let h=0;h<24;h++){let f=h*9.73%26-13,d=h*5.17%14-7;n===21?c(9999784,f,.01,d,.35+h%3*.15,.08,.35+h%3*.15,5):c(2958896,f,.06,d,.12,.1,.12,7,h)}if(n===17)for(let h of[-1,1]){for(let f of[-1.2,1.2])c(lt,h*(ut+.4),1.6,f,.07,3.2,.07,4);c(lt,h*(ut+.4),1.2,0,.07,2.4,.07,4,Math.PI/2)}}for(let h of[-1,1]){for(let f=0;f<ut;f++){let d=2*f-ut+1,_=h*($t+1.4);if(h===-1&&[1,9,10,11,13].includes(n))ud(d,_,1.2+f%3*.54,f%2?ss:wa);else if(n===21)f%3===0?(c(14672878,d,0,_,.8,.75,.8,2),c(8378111,d,.35,_+.5,.25,.18,.08,2)):c(9999784,d,.1,_,.45,.35,.45,7,f);else if(n===17&&h>0&&f>1&&f<12)for(let y=0;y<3;y++)c(y%2?14278118:12633812,d,.2+y*.3,_+y*.35,1.9,.3,.4);else h<0||f<2||f>11?Nh(d,_,.58+f*17%7*.12,n):c(n===15?15135480:5016934,d,.15,_,.5,.38,.53,7,0,f)}for(let f of[1-$t,0,$t-1])c(it,h*(ut+1),1.3,f,.1,3,.11),c(h<0?wa:ss,h*(ut+1)+.62,2.39,f,1.2,.78,.08),c(ke,h*(ut+1),2.9,f,.14,.14,.14,1)}if(n>=22)for(let h of[-11,-5,5,11])if([23,24,25,27,30,32,33].includes(n)){let f=n===25?6:n===30?4:3;c(n===30?9737884:14269607,h,f/2,-10-o,5,f,3),c(5257301,h,f,-10-o,5.3,.3,3.2);for(let d=-2;d<=2;d++)for(let _=.7;_<f;_+=1.3)c(7130850,h+d*.89,_,-8.47-o,.63,.89,.09);if(n===30)for(let d=-2;d<=2;d++)c(8817047,h+d,f+.4,-9-o,.61,.65,.66)}else n===22?(c(ke,h,1,-8-o,1.45,.16,4,0,0,0,.46),c(ss,h,1.14,-9-o,.21,2.28,.22)):n===26&&Nh(h,-9-o,1.6,20);if(e==="deploy"){for(let h of[-1,1])for(let f=-$t;f<=$t;f++)for(let d=4;d<=ut;d++){let _=Cr(h*d,f);c(h<0?2188171:10043736,h*d,(_-.12)/2,f,.995,_+.24,.995),c(h<0?5881323:15761536,h*d,_+.07,f,.89,.025,.89)}for(let h=-$t;h<=$t;h++)c(lt,0,.18,h,.08,.08,.55)}di.flush()}var Xo=new mt,fd=new mt,dd=new mt,Sd=new En,Yo=new rn,wd=new X,Td=new X,is=new X,pd=[ke,rs,9563581,16750933,lt,9559549,14584575,9625762,15706187,16499821,6356978,ke,13500277,16764738,16360918,16763972,16497407,14212582,8257456,13220095,16769126],ya=14673646,Sa=9067068,Zo=8386303,Ir=12578815,Ta=10132134,Ma=rs,md=16757672,J_={22:3,23:6,24:2,25:1,26:7,27:8,28:9,29:5},$_=new Set([0,1,4,5,16,17,19,24,26,28]),j_=new Set([2,6,7,20,22,23]),K_=new Set([25,27,29]),Q_=new Set([0,1,4,17,28]),ev=new Set([3,6,7,22]);function tv(n,e,t,i,s,r,a){Xo.compose(wd.set(n,e,t),Sd.setFromEuler(Yo.set(s,i,r,"YXZ")),Td.set(a,a,a))}function le(n,e,t,i,s,r,a,o=0,l=0,c=0,u=0,h=Kt){fd.compose(wd.set(e,t,i),Sd.setFromEuler(Yo.set(l,c,u,"XYZ")),Td.set(s,r,a)),dd.multiplyMatrices(Xo,fd),h.putM(n,dd,o)}function Ho(n,e,t,i,s,r,a,o,l=0,c=6,u=0){is.set(0,-1,0).applyEuler(Yo.set(o,0,l,"XYZ"));let h=is.x,f=is.y,d=is.z,_=u+r/2;return le(n,e+h*_,t+f*_,i+d*_,s,r,a,c,o,0,l),[e+h*(u+r),t+f*(u+r),i+d*(u+r)]}var Ot=(n,e,t,i,s,r,a=r,o=0,l=0)=>Ho(n,e[0],e[1],e[2],r,s,a,t-Math.PI/2,i,o,l);function Ar(n,e,t,i,s,r){let a=t-Math.PI/2;is.set(0,-1,0).applyEuler(Yo.set(a,0,i,"XYZ"));let o=s/2,l=e[0]+is.x*o,c=e[1]+is.y*o,u=e[2]+is.z*o;le(n,l,c,u,r,s,r,3,a+Math.PI,0,-i)}var gd=(n,e,t,i=2)=>le(n,e[0],e[1],e[2],t,t,t,i);function Fh(n,e,t,i,s,r,a,o=!1){let l=n.r,c=a.t;if(l===0||l===1){Ot(it,e,t,i,.12,.07,.07,4),Ot(ke,e,t,i,.05,.3,.08,8,.1);let u=Ot(ya,e,t,i,.46,.1,.035,0,.12);Ar(ya,u,t,i,.12,.07),gd(ke,e,.06)}else if(l===2){let u=Ot(it,e,t,i,.42,.13,.13,4,-.06);le(r,u[0],u[1],u[2],.1,.1,.1,2),Ot(s,e,t,i,.18,.2,.22,8,.02),Ot(r,e,t,i,.04,.22,.24,0,.12)}else if([3,6,7,20,22,23].includes(l)){Ot(Sa,e,t+.2,i,1,.055,.055,4,-.32),Ot(ke,e,t+.2,i,.06,.09,.09,4,.58);let u=Ot(Sa,e,t+.2,i,.001,.01,.01,0,.7);if(l===22){Ar(Ir,u,t+.2,i,.34,.12);for(let h of[-1,1])le(Ir,u[0]+h*.08,u[1]-.02,u[2],.05,.18,.05,3,0,0,h*.6)}else l===23?(le(10479871,u[0],u[1]+.08,u[2],.18,.18,.18,2),le(ke,u[0],u[1]+.08,u[2],.17,.17,.17,5,.3+c*.003)):(gd(l===3?6946718:l===6?ke:l===7?13073919:Zo,[u[0],u[1]+.05,u[2]],.17),le(r,u[0],u[1]+.05,u[2],.16,.16,.16,5,c*.004))}else if(l===4){Ot(Sa,e,t,i,.78,.06,.06,4,-.1);let u=Ot(it,e,t,i,.001,.01,.01,0,.62);le(7172736,u[0],u[1],u[2],.44,.28,.28,8,t,0,Math.PI/2),le(r,u[0],u[1],u[2],.46,.08,.3,0,t)}else if(l===5||l===24){Ot(it,e,t,i,.1,.06,.06,4);let u=Ot(l===24?14137599:ya,e,t,i,.26,.07,.03,0,.08);Ar(l===24?14137599:ya,u,t,i,.1,.05)}else if(l===16){Ot(it,e,t,i,.16,.06,.06,4),Ot(ke,e,t,i,.03,.17,.12,4,.14);let u=Ot(16054527,e,t,i,.66,.06,.025,0,.16);Ar(16054527,u,t,i,.1,.045)}else if(l===19){Ot(Sa,e,t,i,.55,.05,.05,4,-.05);let u=Ot(it,e,t,i,.001,.01,.01,0,.42);le(ya,u[0],u[1],u[2],.05,.32,.24,8,t,0,i)}else if(l===25){if(a.swing>.05)return;for(let u of[-1,1])le(u<0?r:s,e[0]+u*.04,e[1]-.12,e[2],.13,.04,.13,4,0,0,Math.PI/2)}else if(l===26){let u=Ot(lt,e,t,i,.5,.04,.04,4,-.05);le(16736162,u[0],u[1],u[2],.26,.05,.26,4,Math.PI/2+t),le(lt,u[0],u[1],u[2]+.03,.17,.17,.17,5,Math.PI/2+t+c*.01)}else if(l===27){if(a.swing>.2)return;le(7061306,e[0],e[1]-.05,e[2],.22,.22,.22,2),le(it,e[0],e[1]+.08,e[2],.06,.06,.06,4),le(11992954,e[0],e[1]+.16,e[2],.05,.05,.05,1,c*.05)}else if(l===28)le(Ta,e[0],e[1],e[2],.32,.3,.32,7,c*2e-4);else if(l===29&&o){le(11039807,e[0],e[1]+.08,e[2]+.06,.3,.38,.03,8),le(lt,e[0],e[1]+.06,e[2]+.08,.24,.28,.02);for(let u=0;u<3;u++)le(8029864,e[0],e[1]+.13-u*.07,e[2]+.095,.16,.015,.01)}}function nv(n,e,t,i,s,r){let a=s.t;if(n===0)for(let o of[-1,0,1])le(ke,.21*o,e+.5,0,.135,.34,.135,3);if(n===1){le(i,0,e+.2,0,.42,.09,.38,4);for(let o=0;o<2;o++)le(i,.04*o,e+.18-o*.05,-.32-o*.12,.1,.08,.3,8,-.5-o*.3)}if(n===2)for(let o of[-1,1])le(lt,o*.3,e+.4,0,.13,.28,.13,3,0,0,-o*.6),le(lt,o*.42,e+.56,0,.08,.22,.08,3,0,0,-o*1.05);if(n===3&&(le(t,0,e+.25,0,.47,.05,.47,4),le(t,0,e+.58,-.02,.37,.69,.37,3,-.19),le(i,0,e+.31,0,.42,.08,.42,4),le(ke,0,e+.34,.2,.08,.08,.03,1)),n===4){le(it,0,e+.06,.05,.42,.07,.36,4);for(let o of[-1,1])le(4936035,o*.12,e+.06,.2,.15,.13,.08,4,Math.PI/2),le(Zo,o*.12,e+.06,.24,.11,.09,.03,4,Math.PI/2)}if(n===5&&(le(2502746,0,e+.25,-.02,.44,.16,.42,4),le(2502746,0,e+.17,.2,.36,.04,.22,8),le(ke,0,e+.29,.21,.1,.1,.03,2)),n===6&&le(ke,0,e+.5+Math.sin(a*.004)*.04,0,.3,.3,.3,5),n===7)for(let o=0;o<7;o++){let l=o/7*Math.PI*2;le([16736162,8250367,16769126][o%3],Math.cos(l)*.15,e+.32,Math.sin(l)*.15-.03,.1,.3,.1,3,Math.sin(l)*.6,0,-Math.cos(l)*.6)}if(n===8){le(6120560,0,e-.06,.16,.34,.24,.16,2),le(it,0,e-.12,.3,.1,.1,.12,4,Math.PI/2);for(let o of[-1,1])le(10479792,o*.11,e+.05,.24,.1,.1,.04,4,Math.PI/2)}n===9&&(le(Ta,0,e+.17,.05,.46,.2,.38,7,.2),le(Ta,-.12,e+.34,-.06,.18,.16,.16,7))}function iv(n,e,t,i,s=0){let r=n.r,a=i.seat?0:Math.sin(i.phase)*(i.move?.75:0),o=i.move&&!i.seat?Math.abs(Math.sin(i.phase))*.06:0,l=Math.sin(i.t*.004+n.id)*.012,c=(n.build===1?1.34:1.16)+o+l+s,u=i.swing,h=i.air>.15?Math.sin(i.t*.04)*.9:0,f=i.act&8,d=s+o,_=ni(e,.35,it);if(r===23)le(e,0,.42+d,0,.5,.84,.46,3),le(t,0,.12+d,0,.5,.05,.46,4);else for(let F of[-1,1]){let H=i.seat?-1.35:i.act&1?-.6+F*.4:F*a+h*F,z=i.seat?F*.35:0,Q=Ho(it,F*.145,.44+d,0,.17,.34,.2,H,z);le(e,Q[0],Q[1]+.03,Q[2]+.05,.22,.15,.32,2),le(_,Q[0],Q[1]-.02,Q[2]+.05,.23,.04,.33,8)}if(le(it,0,.5+d,0,.36,.2,.28,2),le(e,0,.7+d,0,.35,.46,.28,2),le(it,0,.52+d,0,.5,.1,.37,8),le(ke,0,.52+d,.18,.09,.07,.03,0),le(t,0,.94+d,0,.17,.17,.17,5),le(t,0,.82+d,.13,.26,.08,.06,8),Q_.has(r))for(let F of[-1,1])le(r===28?Ta:t,F*.3,.92+d,0,.22,.14,.24,r===28?7:2),le(ke,F*.3,.98+d,0,.06,.06,.06,1);if(ev.has(r)||r===23){let F=.15+(i.move?.25:0)+Math.sin(i.t*.005+n.id)*.06;le(_,0,.66+d,-.2-F*.15,.46,.64,.05,8,F)}if((r===3||r===23)&&(le(lt,0,.7+d,.15,.08,.24,.04),le(lt,0,.72+d,.15,.24,.08,.04)),r===29&&le(16742959,0,.72+d,.02,.08,.58,.32,0,0,0,.75),r===20){le(4936035,0,.78+d,-.2,.3,.36,.16,8),le(14060090,0,1.08+d,-.22,.07,.42,.07,4);let F=.16+.05*Math.sin(i.t*.05);le(Zo,0,1.32+d,-.22,F,F,F,1,i.t*.01);for(let H=0;H<3;H++)le(14060090,0,.95+H*.11+d,-.22,.2,.2,.2,5)}if(r===24){for(let F=0;F<4;F++)le(e,Math.sin(i.t*.006+F)*.06,.55+d+F*.06,-.2-F*.1,.06,.06,.12,6,.8);Ar(e,[0,.8+d,-.6],-.3,0,.14,.1)}let y=r!==21,m=$_.has(r),p=j_.has(r),T=K_.has(r),C=m?-.35-2.2*u*u:p?-1.45+.35*u:T?u>0?-2.6+1.7*(1-u):-.6:-.4,E=.86+d,B=f?-.2+Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===19&&u>0?-1.5:i.act&1?-2.6:y?C+(i.move&&!p?a*.3:0):-a,I=f?-.2-Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===4||r===28?C:r===1||r===29?-.9:r===19&&u>0?-1.5:i.act&1?-2.6:r===5||r===24?C*.7:a*.8-(p?.6:0)+h,L=r===19&&u>0?1.15:f?.9:.29,w=r===28?.2:.15,g=Ho(e,-.3,E,.02,w,.42,w+.04,B,-L),v=Ho(e,.3,E,.02,w,.42,w+.04,I,L);if(le(t,...g,.15,.15,.15,2),le(t,...v,.15,.15,.15,2),Fh(n,g,B,-L,e,t,i),(r===5||r===19||r===24||r===28)&&Fh(n,v,I,L,e,t,i),r===29&&Fh(n,v,I,L,e,t,i,!0),r===1&&(le(t,v[0]+.04,v[1]+.06,v[2]+.12,.46,.54,.1,8),le(e,v[0]+.04,v[1]+.06,v[2]+.17,.3,.32,.04,2),le(ke,v[0]+.04,v[1]+.06,v[2]+.2,.1,.1,.05,2)),r===17){let F=-1+.25*u;Ot(ke,g,F,-.1,.12,.2,.2,3,-.05);let H=Ot(n.f===18?14277081:ke,g,F,-.1,1.7,.08,.08,4,-.4);Ar(n.f===18?3645514:e,H,F,-.1,.42,.14)}if(r===21){let F=.08+.05*Math.abs(Math.sin(i.t*.07+n.id));le(3947080,0,c+.68,.05,.5,.5,.5,2),le(16742959,0,c+.96,.05,.22,.2,.22,3),le(ke,0,c+1.12,.05,F,F,F,1,i.t*.02)}le(Ma,0,c-.2,0,.12,.12,.12,4),le(Ma,0,c,.01,.36,.355,.33,2);for(let F of[-1,1])le(Ma,F*.18,c+.01,-.01,.07,.11,.06,2),le(md,F*.12,c-.09,.27,.07,.04,.03,2);if(le(ni(Ma,.15,md),0,c-.04,.33,.06,.06,.06,2),n.gear===1||n.boss)for(let F=0;F<4;F++)le(t,0,.83-F*.18,-.27-F*.06+Math.sin(i.t*.009-F)*.055,.55+F*.055,.23,.09);if(n.gear===2&&le(t,0,.63,-.33,.48,.58,.25,8),n.gear===3)for(let F of[-1,1])le(it,F*.38,c,0,.19,.29,.3,2);if(n.eyes)for(let F of[-1,1])(F===1||n.eyes!==3)&&le(it,F*.142,c+.035,.37,.12,.12,.025,n.eyes===2?0:5);if(n.hair)for(let F=-2;F<=2;F++)le(6043691,F*.112,c+.25,n.hair===3?.27:-.19,.16,.27,.17,n.hair===1?3:2);n.build===3&&le(Ma,0,c,-.14,.49,.44,.46,2),n.build===2&&le(e,0,.68,0,.76,.58,.48,8);let b=J_[r]??(n.f===16?n.look:n.f===18?4:n.f%4),P=b===6||b===9;P||le(e,0,c+.19,-.035,.406,.288,.36,2),r!==16&&!P&&b!==5&&b!==3&&le(t,0,c+.22,.19,.6,.08,.34,8);let D=(i.t*.001+n.id*.37)%4<.08?.03:1,k=i.hit>.3||f,$=u>.3||i.act&4;for(let F of[-1,1])le(lt,F*.142,c+.035,.27,.137,.15*D,.111,2),le(it,F*.13,c+.045,.33,k?.09:.055,k?.02:.071*D,.035,k?0:2,0,0,k?F*.6:0),k||le(lt,F*.12,c+.07,.345,.02,.02,.01,1),le(it,F*.14,c+.14,.3,.13,.028,.03,0,0,0,$?-F*.35:F*.1);if(le(it,0,c-.13,.29,k||u>.5?.12:.1,k||u>.5?.07:.03,.04,k||u>.5?2:0),r===29&&le(14277081,.03,c-.13,.36,.05,.05,.12,4,Math.PI/2),r===16){le(it,0,c-.07,.16,.38,.14,.12,8);for(let F=0;F<3;F++)le(t,Math.sin(i.t*.012+F)*.05,c+.2-F*.04,-.28-F*.2,.12,.07,.22,8)}if(nv(b,c,e,t,i,r),f)for(let F=0;F<3;F++){let H=i.t*.008+F*Math.PI*2/3;le(ke,Math.cos(H)*.32,c+.55,Math.sin(H)*.32,.1,.1,.1,1,H)}if(i.act&4)for(let F=0;F<2;F++){let H=(i.t*.002+F*.5+n.id*.3)%1;le(lt,(F-.5)*.25,c+.4+H*.6,-.05,.12*(1-H),.12*(1-H),.12*(1-H),2)}}function sv(n,e,t){let i=n.r,s=[1,2.3,1.55,.18,1.6,3,1.2,1.35][i-8];if(le(it,0,s*.45,0,.92,s*.9,.9,8),le(e,0,s*.51,0,.96,s*.57,.94),le(ke,0,s*.8,0,.98,.09,.96),le(ni(e,.3,it),0,.06,0,1.04,.12,1.02,8),s>1)for(let r of[-1,1])le(it,r*.25,s*.55,.48,.16,.22,.03),le(16770977,r*.25,s*.55,.49,.11,.16,.02);if(i===13||i===9||i===12){le(e,0,s+.17,0,.8,.89,.8,3);for(let r of[-1,1])for(let a of[-1,1])le(ke,r*.4,s*.92,a*.4,.14,.18,.14,0);le(ke,0,s+.7,0,.08,.08,.08,2)}else le(rs,0,s,0,.38,.24,.38,2);if(i===9&&le(ke,0,s*.72,0,.3,.3,.3,3,Math.PI),i===10&&(le(lt,0,.85,.5,.58,.15,.08),le(lt,0,.85,.5,.15,.58,.08),le(6946718,0,s+.4+Math.sin(t.t*.004)*.08,0,.2,.2,.2,2)),i===14&&le(10479871,0,s+.3,0,.25,.25,.25,5,t.t*.003),i===15)for(let r=0;r<3;r++)le(ke,0,.22+r*.09,.62,.22,.06,.22,4)}var rv=new qe,av=new qe;function ni(n,e,t=5985896){return rv.set(n).lerp(av.set(t),e).getHex()}function ns(n,e,t,i,s){let r=(s.size??1)*n.size,a=s.team,o=s.act??0,l=s.flash?lt:s.corpse?ni(Go[a],.45):Go[a],c=s.corpse?ni(pd[n.f]??ke,.45):pd[n.f]??ke;if(n.tint&&!s.flash&&(l=[l,16747298,9694531,12547327][n.tint]),n.squad&&(c=[c,ke,5238971,12478463][n.squad]),n.veteran>=3&&(c=ke),n.gait===1&&(t+=Math.abs(Math.sin(s.phase||0))*.22),n.gait===2&&(s.roll=Math.sin(s.phase||0)*.31),n.gait===3&&(t+=.28,s.move=!1),n.boss&&Cn==="play"&&!s.corpse){let h=Math.max(0,1-(s.t/100-n.born)/10);t+=h*h*4,s.yaw+=h*6.28}!s.flash&&o&16&&(l=ni(l,.55,Ir)),!s.flash&&o&4&&(l=ni(l,.3+.2*Math.sin((s.t??0)*.02),16722474)),tv(e,t,i,s.yaw??0,s.pitch??0,s.roll??0,r),(n.leader||n.boss||n.veteran>=3)&&le(ke,0,2,0,.34,.34,.34,1,0,(s.t||0)*.004),n.squad&&le(c,0,1.92,0,.26,.24,.26,1);let u=n.f===16?void 0:n.name==="Tiny helper"?4:X_.get(n.name);if(u!==void 0){if(!s.corpse&&[25,29,35,41,51,77].includes(u)){let h=(u===77?.16:.075)+.07*Math.sin((s.t||0)*.005+(n.id||0));Xo.elements[13]+=h*r}Bh.render(u,Md,Xo,l,s,n.id||0)}else{let h={phase:s.phase??0,move:!!s.move,swing:s.swing??0,hit:s.hit??0,air:s.air??0,act:o,t:s.t??0,seat:!1};n.r===13?sv(n,l,h):iv(n,l,c,h)}if(o&16)for(let h=0;h<4;h++){let f=h*1.57+n.id;le(Ir,Math.cos(f)*.32,.12,Math.sin(f)*.32,.12,.3,.12,3,0,0,Math.cos(f)*.3)}if(o&32&&le(8382719,0,.85,0,.85,1.05,.85,2,0,(s.t??0)*.001,0,Rr),s.show&&s.hp>0){let h=t+(n.r>=8&&n.r<16?3:n.r===17?2.7:2.18)*r;Kt.put(it,e,h,i,.92,.105,.12),Kt.put(l,e-.44*(1-s.hp),h+.038,i+.05,.88*s.hp,.08,.115)}}function ov(){let n=Ls.clientWidth,e=Ls.clientHeight;if(!n||!e)return;let t=pi*Math.min(1,1460/n);(Ls.width!==Math.floor(n*t)||Ls.height!==Math.floor(e*t))&&qo.setSize(Math.floor(n*t),Math.floor(e*t),!1);let i=(Cn==="home"?Math.max(9.8,6.9*n/e):Math.max(ut*2+5,(Cn==="deploy"?Math.max(20,($t*2+2)*Math.sin(en)+ut*2*Math.abs(Math.sin(Qt))*Math.sin(en)+4):$t*2+5)*n/e))/kn,s=i*e/n/2;pn.left=-i/2,pn.right=i/2,pn.top=s,pn.bottom=-s,pn.updateProjectionMatrix();let[r,a]=mn,o=48*Math.cos(en);if(pn.position.set(r+Math.sin(Qt)*o,48*Math.sin(en),a+Math.cos(Qt)*o),pn.lookAt(r,0,a),Bn>.01){let l=performance.now();pn.translateX(Math.sin(l*.091)*Bn*.35),pn.translateY(Math.cos(l*.077)*Bn*.35)}pn.updateMatrixWorld()}var xd=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},lv={4:1.1,6:.9,11:1.4,17:1.7,18:1.3,19:.85,21:1.9};function cv(n){if(n.fling)return n.fling;let e={},t=(i,s)=>n.frames[Math.min(n.frames.length-1,Math.floor(s/2))][i];for(let[i,s,r]of n.events){let a=t(r,i);if(!a)continue;if(s===-2){e[r]={dx:Math.cos(r*2.4),dz:Math.sin(r*2.4),power:1.3};continue}if(s<0){e[r]={drown:!0,pit:s===-1&&!fi.river};continue}let o=t(s,i)||[n.all[s].x,n.all[s].z],l=a[0]-o[0],c=a[1]-o[1],u=Math.hypot(l,c)||1,h=lv[n.all[s].r]??.6;u>6&&(h=Math.max(h,1.1)),e[r]={dx:l/u,dz:c/u,power:h}}return n.fling=e}var Bn=0,Er=null;function Cr(n,e){let t=2*Math.floor(n/2),i=2*Math.ceil(n/2),s=2*Math.floor((e-1)/2)+1,r=2*Math.ceil((e-1)/2)+1;return Math.max(Lt(Rt,t,s),Lt(Rt,i,s),Lt(Rt,t,r),Lt(Rt,i,r))}function _d(n,e,t,i){for(let[s,r,a,o]of n)ns({...s,id:o},r,Cr(r,a)+.11,a,{team:e,yaw:(e?-1:1)*.95,phase:0,t:t+o*97,swing:0,flash:i})}function hv(n,e){Bn=0;for(let[t,i,s,r,a,o,l,c=4]of n.bursts){let u=e-t,h=u/c;if(h<0||h>1)continue;let f=Kt.put;if(l===4)f(ke,r,1+7*(1-h),a,1,.9,1,2),f(16745271,r+.64,1+7*(1-h),a+.67,.65,.23,.6),Bn+=h>.8?.3:0;else if(l===5||l===11){let d=i+(r-i)*h,_=s+(a-s)*h,y=1.8+Math.hypot(r-i,a-s)*.38,m=1.6*(1-h)+.3+Math.sin(h*Math.PI)*y;l===11?f(5687551,d,m,_,.3,.3,.3,2):f(8089446,d,m,_,.34,.34,.34,1,e*.3,e*.2),f(4345944,d,.03+Lt(Rt,d,_),_,.2,.01,.2,4)}else if(l===6){if(Math.floor(e)%2&&h>.5)continue;let d=6,_=i,y=s,m=1.3;for(let p=1;p<=d;p++){let T=p/d,C=p===d?0:Math.sin(t*13.7+p*7.1+Math.floor(e))*.35,E=i+(r-i)*T+C,B=s+(a-s)*T-C*.5,I=1.3-.4*T+Math.cos(t+p*3.3)*.25,L=Math.hypot(E-_,B-y,I-m),w=Math.atan2(-(B-y),E-_),g=Math.asin((I-m)/(L||1));f(p%2?Zo:lt,(_+E)/2,(m+I)/2,(y+B)/2,L,.07,.07,0,g,w),_=E,y=B,m=I}f(lt,r,1,a,.4*(1-h),.4*(1-h),.4*(1-h),1,e)}else if(l===7||l===12){let d=l===12,_=Lt(Rt,r,a);Bn+=(1-h)*(d?.18:.45);let y=.4+1.5*Math.sqrt(h);if(!d&&h<.55){let m=y*(1-h)*.9;f(h<.25?16773544:16747052,r,_+.45+h*.6,a,m,m,m,2,e*.1)}if(!d)for(let m=0;m<4;m++){let p=m*1.57+t,T=.35*Math.sin(h*Math.PI);f(m%2?9406358:11775160,r+Math.cos(p)*y*.45,_+.5+h*1.8+m*.15,a+Math.sin(p)*y*.45,T,T,T,2,p)}f(d?8378111:6051168,r,_+.012,a,y*.7,.006,y*.7,4);for(let m=0;m<12;m++){let p=m*.5236+t,T=y*(.8+m%3*.2),C=Math.sin(h*Math.PI)*(d?1.6:1.2)*(1+m%2);f(d?m%2?lt:5687551:m%3?16738858:ke,r+Math.cos(p)*T,_+.2+C,a+Math.sin(p)*T,.16*(1-h*.6),.16*(1-h*.6),.16*(1-h*.6),1,e*.4+m)}}else if(l===8||l===9||l===10){let d=Lt(Rt,i,s),_=l===10?1.15:.4+(l===9?2.2:1.8)*h,y=l===10?10:16;l===9&&(Bn+=(1-h)*.35);for(let m=0;m<y;m++){let p=m/y*Math.PI*2+(l===10?-h*6:0);f(l===9?m%2?ke:lt:l===10?lt:15918793,i+Math.cos(p)*_,d+(l===10?.9:.12),s+Math.sin(p)*_,.15*(1-h),(l===10?.06:.15)*(1-h)+.01,.15*(1-h)+(l===10?.25:0),l===10?0:1,0,-p)}if(l===9)for(let m=0;m<6;m++){let p=m*1.047+t;f(ke,r+Math.cos(p)*.6*h,1.2+h*.4,a+Math.sin(p)*.6*h,.14,.5*(1-h),.14,3,0,-p,Math.PI/2)}}else if(l>=14)uv(l,t,i,s,r,a,h,u,e);else{let d=i+(r-i)*h,_=s+(a-s)*h;f(l===3?6946718:l===2?ke:Go[o],d,1.1+Math.sin(h*Math.PI)+Lt(Rt,d,_),_,.15,.15,.15,1)}}Bn=Math.min(.7,Bn)}function uv(n,e,t,i,s,r,a,o,l){let c=Kt.put,u=Rr.put,h=Lt(Rt,t,i),f=(d,_)=>d+(_-d)*a;if(n===14){let d=f(t,s),_=f(i,r),y=Math.atan2(-(r-i),s-t);c(Ir,d,1.1+h,_,.12,.42,.12,3,-Math.PI/2,y);for(let m=1;m<4;m++){let p=Math.max(0,a-m*.08);c(lt,f(t,s)-(s-t)*m*.08,1.1+h,f(i,r)-(r-i)*m*.08,.07*(1-m/4),.07*(1-m/4),.07*(1-m/4),1,l+m)}if(a>.85)for(let m=0;m<6;m++)c(Ir,s+Math.cos(m)*.4,.2,r+Math.sin(m)*.4,.08,.3,.08,3)}else if(n===15){for(let d=0;d<6;d++){let _=d/6;c(ke,t+(s-t)*_,1.2+Math.sin(_*Math.PI)*.6,i+(r-i)*_,.08,.08,.08,2)}u(8382719,s,.9,r,.4+a*.6,.4+a*.7,.4+a*.6,2)}else if(n===16){for(let d=0;d<10;d++){let _=d*.628+e,y=.2+a*.8;c(d%2?11563519:4922490,t+Math.cos(_)*y,.3+a*1.2+d%3*.2,i+Math.sin(_)*y,.2*(1-a),.2*(1-a),.2*(1-a),2)}u(11563519,t,.8,i,.6*(1-a)+.1,1.2*(1-a)+.1,.6*(1-a)+.1,4)}else if(n===17){let d=a<.5?a*2:2-a*2,_=t+(s-t)*d,y=i+(r-i)*d,m=Math.hypot(_-t,y-i),p=Math.atan2(-(y-i),_-t);m>.05&&c(lt,(t+_)/2,.95,(i+y)/2,m,.02,.02,0,0,p),c(16736162,_,.95,y,.16,.16,.06,4,0,p,Math.PI/2),c(ke,_,.95,y,.17,.17,.17,5,l,p)}else if(n===18)for(let d=0;d<12;d++){let _=d*.5236,y=.4+a*1.4;c([16736162,8250367,16769126][d%3],t+Math.cos(_)*y,1+Math.sin(a*Math.PI)*.8,i+Math.sin(_)*y,.12,.12,.12,0,l,_)}else if(n===19){let d=f(t,s),_=f(i,r);c(7061306,d,.9+Math.sin(a*Math.PI)*1.8,_,.2,.2,.2,2,l)}else if(n===24){if(o<5)return;let d=Math.min(1,(o-5)/6)*Math.min(1,(65-o)/10);for(let _=0;_<5;_++){let y=_*1.256+l*.03,m=.7+.25*Math.sin(l*.05+_);u(_%2?9296974:6270510,t+Math.cos(y)*m*.8,.35+_%3*.25,i+Math.sin(y)*m*.8,m*d,m*.7*d,m*d,2)}Math.floor(l)%3===0&&c(11992954,t+Math.sin(l)*.8,.3+l%10*.12,i+Math.cos(l)*.8,.06,.06,.06,1)}else if(n===20){Bn+=(1-a)*.5;for(let d=0;d<14;d++){let _=d/14*Math.PI*2,y=.5+a*2.6;c(Ta,t+Math.cos(_)*y,h+.1+Math.sin(a*Math.PI)*.9*(d%3/2+.3),i+Math.sin(_)*y,.2*(1-a*.5),.18*(1-a*.5),.2*(1-a*.5),7,l*.2+d)}c(6051168,t,h+.012,i,.8+a*2,.006,.8+a*2,4)}else if(n===21)for(let d=0;d<3;d++){let _=(a+d*.25)%1,y=.4+_*3.4;c(d%2?16742959:lt,t,1.25,i,y,1-_,y,5)}else if(n===22){let d=1.7-a*.9;c(ke,t,h+.04,i,d,.25,d,5),Math.floor(l)%2&&c(lt,t,h+.03,i,d*.6,.02,d*.6,4)}else if(n===23){Bn+=(1-a)*.6;let d=t,_=i,y=12;for(let m=1;m<=7;m++){let p=12-12*m/7,T=t+(m===7?0:Math.sin(e*3.1+m*2.3)*.5),C=i+(m===7?0:Math.cos(e*1.7+m*1.9)*.4),E=Math.hypot(T-d,p-y,C-_);ba.set(T-d,p-y,C-_).normalize(),c(a<.5?lt:14087935,(d+T)/2,(y+p)/2,(_+C)/2,.14*(1-a*.6),E,.14*(1-a*.6),0,Math.atan2(-ba.x,ba.y),0,Math.atan2(ba.z,ba.y)),d=T,y=p,_=C}c(3879744,t,h+.012,i,1.3,.006,1.3,4);for(let m=0;m<8;m++){let p=m*.785;c(ke,t+Math.cos(p)*a*1.6,h+.2+Math.sin(a*Math.PI),i+Math.sin(p)*a*1.6,.1,.1,.1,1)}}}var ba=new X;function fv(n){let e=Kt.put,t=Rt;if(t===15)for(let i=0;i<140;i++){let s=i*7.31%32-16+Math.sin(n*6e-4+i)*.6,r=i*3.77%18-9,a=9-(n*.0012+i*.37)%9;e(lt,s,a,r,.07,.07,.07,1,i)}if(t===17||t===19||Cn==="play"&&t<15&&n>13500&&n<23500&&pi===1)for(let i=0;i<170;i++){let s=i*7.31%32-16,r=i*3.77%18-9,a=10-(n*.012+i*.53)%10;e(11131135,s+a*.05,a,r,.025,.45,.025,0,.1)}if(t===16)for(let i=0;i<90;i++){let s=i*7.31%30-15,r=i*3.77%16-8,a=(n*.0015+i*.29)%6,o=1-a/6;e(i%3?16742959:ke,s+Math.sin(n*.002+i)*.3,a,r,.07*o,.07*o,.07*o,1,i)}if(t===20)for(let i=0;i<40;i++){let s=Math.max(0,Math.sin(n*.003+i*1.7));s<.2||e(15400811,i*7.31%28-14+Math.sin(n*7e-4+i)*.8,.6+i*1.3%2.4+Math.sin(n*.001+i)*.3,i*3.77%15-7.5,.06*s,.06*s,.06*s,2)}if(t===18)for(let i=0;i<30;i++){let s=(n*.006*(i%2?1:-1)+i*3.1)%34-17,r=i*5.3%18-9;e(lt,s,.5+i*.7%3,r,.9,.015,.015)}if(t===21)for(let i=0;i<30;i++){let s=.5+.5*Math.sin(n*.004+i);e(lt,i*7.31%36-18,7+i*1.7%4,-10-i*2.3%5,.06*s,.06*s,.06*s,1)}}var kh="",Ps=-1;function dv(n,e){let t=Kt.put,i=Rt-22;if(ti===5||ti===13){let s=ti===5?3:hl(ul(Rt,Ut),e);for(let r=0;r<72;r++){let a=s*Math.cos(r*Math.PI/36),o=s*Math.sin(r*Math.PI/36);t(ti===5?ke:16730946,a,Lt(Rt,a,o)+.1,o,.18,.15,.18,1)}}if(ti===10)for(let{x:s,z:r,side:a}of n.timeline.slice(Math.max(0,Math.floor(e-1)*2),Math.floor(e)*2))for(let o=-1;o<=1;o++)ns({...nt[28],id:o+2},s+o*.65,.1,r,{team:a>0?0:1,t:e*100,move:!0,phase:e,yaw:a>0?3:0,flash:!0});if(pi===1)for(let s=0;s<26;s++){let r=(s-13)*ut/14,a=.62+Math.abs(Math.sin(e*.36+s))*.27;t(s<13?wa:ss,r,a,-Xt(Ut)-1,.38,.56,.36,8),t(rs,r,a+.42,-Xt(Ut)-1,.24,.26,.24,2);for(let o of[-1,1])t(ke,r+o*.26,a+.32,-Xt(Ut)-1,.1,.45,.1,0,o*Math.sin(e+s))}if(!(i<0)){if(i===0){for(let r of[-1,1])t(ss,r,1.85,0,.13,3.7,.17);t(ke,0,3.6,0,2.2,.16,.17);let s=Math.sin(e*.15)*1.2;for(let r of[-.52,.52])t(it,r,3.6-1.55*Math.cos(s),1.55*Math.sin(s),.05,3.1,.05,0,0,0,-s);t(wa,0,3.6-3.1*Math.cos(s),3.1*Math.sin(s),1.3,.17,.6,0,0,0,-s)}if(i===1)for(let s=-10;s<=10;s++)for(let r of[-1,1])t(s%2?3426149:5531784,r,.15+Math.max(0,4-Math.abs(s*.5))*.13,s*.5+r*(e*.12%.5),1.85,.16,.49);if(i===2){let s=Math.min(1,Math.max(0,(e-120)/9));for(let r=-4;r<=4;r++)t(r%2?13463619:14850151,r,.52-s*.42,0,.99,.12,7,0,s*Math.sin(r));for(let r=-2;r<=2;r++)t(15045704,r*1.5,.94+Math.sin(s*3.14)*2,-3+s*7,.58,.7,.6,8,s*6)}if(i===4)for(let s=-ut;s<=ut;s++)t(5295342,s,.39,Xt(Ut)+1-e%80*(Ut?.49:.28),1.1,.8,1.2,8);if(i===5)for(let s of[-3,3])t(rs,s,1,-4,1.2,2,1.2,4),t(5715234,s,2,-4,1.12,.09,1.12,4),t(rs,s+1,1,-4,.78,.78,.15,5);if(i===6)for(let s of[-1,1])t(9462585,s,1.1,0,.4,4,.4,4,Math.min(1,e%65/9)*1.5*s);if(i===7||i===11)for(let s=0;s<(i===7?5:1);s++){let r=cl(e,Ut),a=(s-2)*.8;if(i===7)ns({...nt[10],id:s},a,.08,r,{team:s%2,move:!0,phase:e,t:e*100});else{t(ss,0,.49,r,2.1,.8,3,8),t(it,0,1,r,1.8,.6,1.8,8);for(let o of[-1,1])for(let l of[-1,1])t(it,o,.4,r+l,.41,.33,.41,4,1.57)}}if(i===8&&e<106)for(let s=-3;s<=3;s++)t(9855031,0,1.45+Math.max(0,e-100)*.65,s*.45,.35,3,.39);if(i===9)for(let s of[-1,1])t(2697539,s*(Ut?6.6:4),.07,s*(Ut?3.3:2),1.55,.09,1.55,4),t(2350810,s*(Ut?6.6:4),.17,s*(Ut?3.3:2),1.19,.1,1.19,4);if(i===10)for(let s=0;s<2*ut;s++)t(s%2?it:6712196,(s+e*.15)%(ut*2)-ut,.05,0,.97,.12,4)}}function pv(n,e,t,i){dv(n,e);let s=Kt.put,r=e*.28,a=n.wreck.filter(c=>c.tick<=e),o=n.broken.filter(c=>c.tick<=e),l=100*a.length+o.length;if(l!==kh){let c=[Qt,en,kn,mn];Us(Rt,"play",Wo,ti,Ut,a,o),[Qt,en,kn,mn]=c,kh=l}if(t.light!==Ps){Ps=t.light;let c=bd[Rt];document.body.style.background=[c?.[0]||"","linear-gradient(#5b3d86,#ff8c66,#ffda85)","radial-gradient(ellipse at bottom,#475d9b,#0a102b)"][Ps],zn.color.set([c?.[1]||16772040,16748890,10079231][Ps]),zn.intensity=[c?.[2]||2.2,2.5,1.25][Ps],Ds.children[0].intensity=[1.9,1.5,.92][Ps]}for(let c of[...a,...o])for(let u=0;u<13;u++){let h=Math.min(1,(e-c.tick)/9),f=u*.14*h;s(u%2?11167043:16764288,(c.x||0)+Math.cos(u*4)*f,.15+Math.sin(h*Math.PI)*(1+u%3),c.z+Math.sin(u*4)*f,.16,.12,.21,7,h*u)}for(let c of[-1,1])for(let u=0;u<9;u++)s(Go[+(c>0)],c*(ut+1+u*.19),2.35,Math.sin(r-u*.55)*.22,.21,1.22,.06),u===4&&s(ke,c*(ut+1+u*.19),2.35,Math.sin(r-u*.55)*.22+.05,.34,.34,.08,0,.78);if(pi===1){for(let c=0;c<46;c++){let u=c*7.87%(2*ut+1)-ut-.5,h=(c%2?1:-1)*(Xt(Ut)+.66);s(7640135,u,.16,h,.09,.33,.1,3,Math.sin(c+r*.45)*.4),fi.river&&s(11597306,Math.sin(c*42)*.96,-.22,(c*.97+e*.06)%(2*Xt(Ut)+2)-Xt(Ut)-1,.16,.025,.055),c<14&&Rt!==21&&Rt!==16&&s(6526808,u+Math.sin(r*.4+c)*.08,1.95,-8.5,.22,.41,.22,1,r*.4+c)}for(let[c,,,u,h,,f]of n.bursts)e>=c&&e-c<42&&[7,8,9,23].includes(f)&&s(6309176,u,Lt(Rt,u,h)+.027,h,.65,.019,.65,4);for(let c of[4,8,12])n.frames[Math.floor((e-c)/2)]?.forEach(([u,h,f,,,,d],_)=>{f&&_%2===0&&i[_]?.[0]!==u&&s(8942678,u,Lt(Rt,u,h)+.022,h,.087,.018,.17,0,0,d)})}for(let c of n.show){let u=e-c.tick;if(u<0||u>42||c.kind<0||c.kind===void 0)continue;let h=c.x,f=c.z,d=u/24;if(c.kind===0)for(let _=0;_<48;_++){let y=.25+_*.038,m=r*2+_*.93;s(_%3?12900579:7897513,h+y*Math.sin(m),_*.09,f+y*Math.cos(m),.34,.17,.33,1,m)}if(c.kind===1){h+=u*1.4-3,s(ke,h,.85,f,4,1.4,1.65,8);for(let _=-1;_<=1;_++)s(it,h+_,1.1,f,.77,.54,1.69);for(let _ of[-1,1])s(it,h+_,.39,f,.48,1.86,.48,4,0,0,1.57)}if(c.kind===2)for(let _=0;_<38;_++)s(_%2?ke:16730418,h+Math.sin(_)*d*4,6*d*(1-d)+_%3*.4,f+Math.cos(_)*d*4,.22,.22,.22,1,r);if(c.kind===3&&pi===1)for(let _=0;_<104;_++){let y=(_*5.73+u*.54)%30-15,m=_*4.57%15-7.5,p=.19+Math.abs(Math.sin(u+_))*.18;s(lt,y,p,m,.19,.18,.16,2),s(ss,y+.08,p+.17,m,.062,.068,.062,1),s(ke,y+.18,p+.04,m,.07,.05,.05,1)}if(c.kind===4)for(let _=-ut;_<=ut;_++)s(5491439,_,.38+.27*Math.sin(r+_),u*(Ut?1.29:.74)-Xt(Ut)-1,1.12,1.1,1.43,8);if(c.kind===5&&(s(9107965,h,4.5,f,1.3,.65,1.3,2),s(it,h,4,f,1.8,.3,1.8,2),Rr.put(10353842,h,2,f,1.6,4,1.6,3)),c.kind===8&&s(16758840,h,Lt(Rt,h,f)+.045,f,1.7,.025,1.7,4),(c.kind===6||c.kind===7)&&u<15)for(let _=0;_<24;_++)s(ke,h+d*9*Math.sin(_*6.283/24),1,f+d*9*Math.cos(_*6.283/24),.12,.12,.12,2)}}function Ed(n,e,t,i,s={}){if(Bh.start(),Md=pi<.5?0:pi<1?1:Cn==="play"&&t?.all.length>75?kn>1.75?1:0:Cn==="home"||kn>1.75?2:1,Kt.clear(),Rr.clear(),Bn=0,Cn==="home"){mn=[0,0],en=.29,Qt=.045*Math.sin(n*5e-4),mn[1]=-3.85;for(let r of[-1,1])ns({...nt[r<0?2:77],id:r},r*2.02,r<0?.04:.08+.12*Math.sin(n*.002),0,{team:r<0?0:1,yaw:-r*.53+.09*Math.sin(n*.001),phase:n*.002,swing:Math.max(0,Math.sin(n*.002+r))**4,size:r<0?1.55:2.05,t:n})}else if(Cn==="deploy"){for(let{army:r,team:a}of s.teams||[{army:e,team:Wo}]){let o=r.list.map(([l,c,u],h)=>[{...qt(r,l),squad:r.squads?.[h]},c*(a?1:-1),u,h+a*100]);(ti===2||ti===6||ti===12&&!a)&&o.push([ti===6?{...nt[2],leader:!0}:{r:13,f:15,size:1.5,id:0},(a?1:-1)*ut,0,900+a]),_d(o,a,n,!1)}if(s.box){let[[r,a],[o,l]]=s.box;for(let c=Math.min(r,o);c<=Math.max(r,o);c++)for(let u=Math.min(a,l);u<=Math.max(a,l);u++)Math.abs(c)<=ut&&Math.abs(u)<=$t&&Kt.put(ke,c,Cr(c,u)+.14,u,.93,.04,.93)}if(s.hover){let[r,a]=s.hover;if(Kt.put(ke,r,Cr(r,a)+.145,a,.94,.06,.94),s.ghost&&!s.taken&&_d([[s.ghost,r,a,999]],s.side??Wo,n,Math.floor(n/300)%2===0),s.reach)for(let o=0;o<36;o++){let l=o*Math.PI/18+n*4e-4;Kt.put(rs,r+s.reach*Math.cos(l),.35+Cr(r+s.reach*Math.cos(l),a+s.reach*Math.sin(l)),a+s.reach*Math.sin(l),.064,.064,.064,1)}}}else if(t){let r=i>=t.result.tick?t.frames.length-1:i/2,a=Math.min(t.frames.length-1,Math.floor(r)),o=t.frames[a],l=t.frames[a+1]||o,c=r-a,u=cv(t);if(q_=o,n=i*100,pv(t,i,s,o),o.forEach(([h,f,d,_,y,m,p,T,C],E)=>{let B=t.all[E],I=l[E]||o[E];h+=(I[0]-h)*c,f+=(I[1]-f)*c,T+=(I[7]-T)*c,p+=xd(p,I[6])*c;let L=B.throws?.find(z=>i>=z.tick-4&&i<z.tick+2);if(L&&o[L.k]){let[z,Q,,,,,re]=o[L.k],N=Math.min(1,(i-L.tick+4)/3,(L.tick+2-i)/2);h+=(z+Math.sin(re)*.7-h)*N,f+=(Q+Math.cos(re)*.7-f)*N,T+=N*1.15*t.all[L.k].size}let w=Lt(Rt,h,f),g=I[0]!==o[E][0]||I[1]!==o[E][1],v=Math.max(0,1-(i-y)/3),b=Math.max(0,1-(i-m)/(B.r===18?10:4)),P=B.speed*(C&2?2.4:1)*(C&16?.4:1)*(C&4?1.5:1);if(!d){let z=Math.max(0,i-(B.dead??i)),Q=u[E];if(B.r===21)return;if(B.r>=8&&B.r<16||Q?.drown){if(z>10)return;if(Q?.pit){if(z>16)return;let q=Math.sign(f)||1;ns(B,h,w-z*z*.05,f+q*z*.08,{team:B.i,yaw:p,pitch:z*.4,roll:z*.2,t:n,air:1,hit:1});return}ns(B,h,w+.08-z*.14,f,{team:B.i,yaw:p,pitch:Q?.drown?.4:0,size:1-z*.06,t:n,corpse:!0});return}let re=Math.min(1,z/12),N=1-(1-re)**2,Ne=Q?.power??.6,We=Q?.dx??-Math.sin(p),se=Q?.dz??-Math.cos(p),K=Ne>1.25?Math.PI*2:0,oe=Lt(Rt,h,f);oe>.1&&(f+=Math.sign(f-3||1)*oe*2*re,K+=6),h+=We*Ne*1.9*N,f+=se*Ne*1.9*N;let ie=Lt(Rt,h,f)+Math.sin(Math.min(1,z/10)*Math.PI)*Ne*1.5;Kt.put(4345944,h,Lt(Rt,h,f)+.025,f,.42*B.size,.018,.33*B.size,4),ns(B,h,ie+.08+.2*N*B.size,f,{team:B.i,yaw:Math.atan2(-We,-se),pitch:-(Math.PI/2+K)*N,roll:Math.sin(E*1.7)*.5*N,air:re<1?1:0,t:re<1?n:0,corpse:re>=1,hit:1});return}let D=B.cheers?.some(z=>i>=z&&i<z+9)||i>t.result.tick-6&&t.result.winner===B.i;!D&&d<B.max*.22&&B.speed&&(b=.65+.3*Math.sin(i+E),p+=.28*Math.sin(i*1.7)),D&&(b=.85+.15*Math.cos(i));let k=T>.02?T:0;if(Kt.put(4345944,h,w+.025,f,.33*B.size*(B.r===17||B.r===18?1.8:1)/(1+k*.4),.018,.29*B.size*(B.r===17||B.r===18?2.4:1)/(1+k*.4),4),g&&!k&&(C&2||C&4||B.speed>=2.5||B.r===17))for(let z=0;z<2;z++){let Q=(i*.12*P+E*.37+z*.5)%1,re=.35+Q*.9;Kt.put(B.f===18&&B.r===17?7327578:15392711,h-Math.sin(p)*re*B.size,w+.12+Q*.3,f-Math.cos(p)*re*B.size,.2*(1-Q)*B.size,.2*(1-Q)*B.size,.2*(1-Q)*B.size,1,Q*4)}let $=B.r===19&&b>0?(1-b)*Math.PI*2:0,F=!(C&1)&&k>.15,H=C&8?Math.sin(n*.012+E)*.18:0;ns(B,h,w+.08+k+(D?.41*Math.abs(Math.sin(i*.59)):0)+v*.12,f,{team:B.i,yaw:p+$+(D?.55*Math.sin(i):0),pitch:(C&1?.35:F?-Math.min(1.4,k*1.1):0)+(g?C&2?.32:.1:0)+([0,1,4,5,16,17].includes(B.r)?b*.22:-b*.1)-v*.22,roll:(D?.27*Math.sin(i):0)+(F?.7*Math.sin(i):0)+(g?.07*Math.sin(i*P*.62+E):0)+H,phase:g?i*P*.62+E:0,move:g,swing:b,hit:v,air:F?k:0,act:C,t:n,hp:d/B.max,show:s.bars,flash:i-y<1.5})}),hv(t,i),s.camera==="Cinema"){let h=s.shot,f=o[h?.id],d=h?Math.min(1,(14-Math.abs(i-h.tick))/6):0;d=d*d*(3-2*d);let _=Math.max(0,1-i/20);if(!h&&i>20){let m=o.map((p,T)=>p[2]>0?T:-1).filter(p=>p!==-1);m.length<=4&&m.length&&(f=o[m[0]],d=.45)}Qt=Math.sin(i*.013)*.36+_*.55,en=.75-d*.31-_*.36;let y=Math.min(1,Math.max(0,(o.length-35)/85));kn=1.06+d*(1.48-y*1.1)+_*.21,en+=y*.28,mn=[(1-.45*y)*d*(f?.[0]??h?.x??0),(1-.45*y)*d*((f?.[1]??h?.z??0)-(f?.[7]||0)*.8)]}if(s.camera==="Follow"||s.camera==="POV"){let h=o[s.follow]||o[0],f=(h[6]??0)+Math.PI;mn=[h[0],h[1]],kn=(Ut?1.64:1)*(s.camera==="POV"?4.2:2.6),en=s.camera==="POV"?.22:.62,Er=Er===null?f:Er+xd(Er,f)*.06,Qt=Er}else Er=null}Cn!=="home"&&fv(n),ov(),Kt.flush(),Rr.flush(),Bh.flush(),qo.render(Ds,pn)}function Vh(n){let e=Ls.getBoundingClientRect(),t=new Oo;t.setFromCamera(new Re((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),pn);let i=new X,s=new jn(new X(0,1,0),-.1);t.ray.intersectPlane(s,i);let r=[Math.round(i.x),Math.round(i.z)],a=0,o=r;for(let l=r[0]-3;l<=r[0]+3;l++)for(let c=r[1]-3;c<=r[1]+3;c++){let u=Cr(l,c);u<=a||(s.constant=-u-.1,t.ray.intersectPlane(s,i),Math.abs(i.x-l)<=.5&&Math.abs(i.z-c)<=.5&&(o=[l,c],a=u))}return o}function Ad(n){n==="reset"&&(Ea(),Qt=.14),n==="top"&&(Ea(),en=Math.PI/2-.001),(n==="left"||n==="right")&&(mn=[(n==="left"?-1:1)*(ut+4)/2,0],kn=1.09,en=.72,Qt=0)}function Hh(n,e,t=!1){if(t){let i=(pn.right-pn.left)/Ls.clientWidth;e/=Math.sin(en),mn[0]=Math.max(-ut,Math.min(ut,mn[0]-i*(n*Math.cos(Qt)+e*Math.sin(Qt)))),mn[1]=Math.max(-$t,Math.min($t,mn[1]-i*(e*Math.cos(Qt)-n*Math.sin(Qt))))}else Qt+=n*.009,en=Math.min(1.52,Math.max(Cn==="deploy"?.49:.16,en+e*.007))}function Cd(n){kn=Math.min(Ut?8:5,Math.max(.65,kn*n))}function Ea(){kn=1,Qt=0,en=Cn==="deploy"?.71:.74,mn=[0,0]}var vd={2:new yr(1,1),3:new pa(1,1,8),4:new vr(1,1,1,10),5:new ga(.8,.2,5,12).rotateX(Math.PI/2),6:new _r(.5,1,2,6).scale(1,.5,1),7:new ma(1,0)};function Pr(n,e=!1){pi=e?.48:n?.65:1,qo.shadowMap.enabled=pi===1&&Cn!=="home";for(let t of[di,Kt,Rr])for(let i in vd)t.collection[i].geometry=n?vd[i]:yd[i]}var _e=n=>document.getElementById(n),zr=_e("ui"),In=_e("modal"),si=_e("stage"),Mt=localStorage,Ye=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),ae=(n,e,t="",i=!1)=>"<button "+(i?"disabled":"")+' class="'+t+'" onclick="'+e+'">'+n+"</button>",Et=(n,e,t,i="")=>'<select aria-label="'+n+'" id="'+n+'" onchange="'+i+'">'+e.map((s,r)=>'<option value="'+r+'" '+(t===r?"selected":"")+">"+Ye(s)+"</option>").join("")+"</select>",gi,W,Se,He,yt,bt=!0,Rd,$o,as=0,Wh,Gt,ii,ri=!1,ls=[],Fr=[],Pn=0,Hn=0,jo=0,Rn=0,os=1,Dr=0,Ca=!1,Ra,Aa,ct=0,Ln=!1,Or=1,at={},Xh=0,Gh=0,Ni=Mt.lowSim==="true",on=!1,gt=0,gn=null,Lr={mode:0,map:0,budget:1800,manual:!0},mv=["\u2726","\u2B1F","\u25CE","\u271A","\u265B","\u27A4","\u2739","\u265F","\u25A6","\u265C","\u271A","\u2715","\u2302","\u265C","\u25C8","\u25C6","\u2934","\u265E","\u2604","\u273A","\u21AF","\u2738","\u2744","\u25CD","\u2727","\u229A","\u2668","\u2601","\u26F0","\u266A"],qh=!0,Id={16:"Leaps onto enemies 2.5\u20137 m away every 7.5 s and slams on landing.",17:"Charges targets 2.6\u20139 m away, trampling and launching them.",18:"Lobs slow area shells from 10 m. Moving targets can dodge.",19:"Spins to hit every enemy within reach.",20:"Zaps a target, then chains to two more nearby.",21:"Sprints in and explodes, launching everything nearby.",22:"Ice bolts slow the target to a crawl for 4.5 s.",23:"Bubbles up to three nearby allies with a 60-point shield.",24:"Teleports behind the frailest enemy, backstabs, then vanishes for a moment.",25:"Yo-yo yanks enemies towards your lines.",26:"Below half health, flies into a sugar rage: faster and harder hitting.",27:"Lobs stink bombs that leave a poison cloud for 6 s.",28:"Stomps the ground, knocking back and stunning everyone nearby.",29:"Blows the whistle to stun two or more nearby enemies."},gv={ice:"slippery ice",lava:"lava pools",mud:"slowing mud",pit:"bottomless drops"};function Jo(n){if(n>=22)return gu[n-22];let e=qr(n),t=[...new Set((e.zones||[]).map(i=>gv[i.k]))];return e.wind&&t.push("gusting wind"),e.storm&&t.push("lightning strikes"),e.moon&&t.push("low gravity"),t.length?"Hazards: "+t.join(", ")+".":""}var Jh=()=>W?.solo||qh,xv=["Single","Line of 5","Wedge","Square 3\xD73","Column of 4","Copied squad"],Dd=["One independent battle at a time. Mix factions freely.","First to three wins. Bank spare credits and invest in upgrades between rounds.","Defend your keep and destroy theirs. Both keeps start in the back row.","Win districts across a 24-territory campaign. Own 13 or lead after 24 rounds.",..._u],_v=["Keep the credits","+6.5% team power next round","+6% team health next round","Earn 300 credits next round"],xn=(n,e)=>xl(Mt.pdToken,n,e);function ft(n){if(In.open){_e("error").textContent=n;return}clearTimeout(Rd),_e("toast").textContent=n,Rd=setTimeout(()=>_e("toast").textContent="",3300)}window.onunhandledrejection=n=>{ft(n.reason?.message||"Connection lost. Try again."),on=!1};function St(n,e){_e("toast").textContent="",In.innerHTML=ae("\u2715","closeBox()","close")+"<small>Professional Destructions</small><h2>"+n+"</h2>"+e+"<p id=error class=err></p>",In.open||In.showModal()}function zt(){In.close()}function Ia(n){as++,clearTimeout(Wh),zt(),yt=n,si.style.cursor="",document.body.className=n,bt=!0,Gt=ii=null,zr.innerHTML="",Ln=!1}var Ud=()=>"<div class=brand><span class=crest>PD</span> Staffroom league</div>",vv=()=>gi?.id||"local",hs=n=>"war5."+vv()+"."+n,$h=()=>hs("draft."+W.code+"."+W.turn),Nd={name:"Deputy Duck",r:4,hp:205,dmg:22,speed:2,size:1.3,look:0},Ur=()=>({...Wn("school",{}),list:[],power:0,at:8,perk:0,custom:JSON.parse(Mt[hs("custom")]||"null")||Nd});function Pa(){!Ui&&location.hash.startsWith("#watch-")&&window.history.replaceState(null,"",location.pathname+location.search),Ia("home"),W=null,He=null,$o=null,Us(0,"home"),Pr(Ni||mi,mi),zr.innerHTML="<header>"+Ud()+"<div class=row>"+ae("Standings","ladder()","plain")+ae("How to play","guide()","plain")+ae(gi?Ye(gi.name):"Sign in","account()")+"</div></header><div class=splash><main><span class=kicker>1V1 &nbsp; / &nbsp; TACTICAL AUTO BATTLER</span><h1><span>Professional</span><em>Destructions</em></h1><p>Build your army in secret. Watch the clash unfold.</p><div class=launch>"+ae("Host a battle <span>\u2192</span>","configure(false)","primary")+ae("Join a room","joinBox()")+ae("Solo sandbox","configure(true)")+ae("My battles <small>Resume or replay \u2197</small>","rooms()","quiet")+"</div></main><div class=matchup><b>Principal</b><strong>VS</strong><b>Blink Imp</b></div></div><footer><div class=row>"+ae("School","school()")+ae("Report","archive()")+ae("Unit creator","creator()")+ae("Settings","preferences()")+'<a class=link href="./paintball.html">Play paintball \u2197</a></div><span class=muted>Silent play &nbsp; \xB7 &nbsp; No planning timer</span></footer>'}function yv(){St("Your first battle","<p>Try Chaos Mode for surprise events, or pick one modifier. Watch in Cinema for slow-motion close-ups. Use \u2039 and \u203A to step through the action, Studio to inspect or bookmark, and Highlights for the best moments.</p><div class=mode><b>1 &nbsp; Enter a room</b><p>Sign in with your paintball key or create a profile. Host a room and share its code privately. Either teacher can deploy first.</p><b>2 &nbsp; Build an army</b><p>Your half is highlighted by your team colour. Pick a faction, then click or drag to place a squad. Right-click removes pieces. Try Auto-fill for a starter army.</p><b>3 &nbsp; Lock in</b><p>Each submission is final. Wait for confirmation before closing. The second submission triggers the battle. Open My battles anytime to watch it.</p></div><p>Hold position lasts 20 seconds. Guard stays near its starting point for 14 seconds. Command powers trigger at your chosen time. If time expires, surviving combat health breaks ties. Buildings other than keeps and recruitment halls need active fighters to stay in play.</p>"+ae("Try the sandbox","configure(true)","primary"))}function Fd(){St("Settings","<p>Sound is always off. Laptop mode lowers the 3D resolution while keeping the menus sharp.</p>"+ae("Laptop mode \xB7 "+(Ni?"On":"Off"),"qualityToggle()",Ni?"active":"")+" <div class=form><label>Frame limit"+Et("fps",[24,40,60],[24,40,60].indexOf(su),"graphics()")+"</label><label>Potato mode"+Et("potato",["Off","On"],+mi,"graphics()")+"</label><label>Auto optimise"+Et("auto",["Off","On"],+ru,"graphics()")+"</label></div>"+ae("Fullscreen","document.documentElement.requestFullscreen()"))}function Mv(){Ni=!Ni,Mt.lowSim=Ni,Pr(Ni||mi,mi),bt=!0,Fd()}function Br(n){return gi?!1:($o=n,jh(),!0)}function jh(){if(gi)return St("Player profile","<p>Signed in as <strong>"+Ye(gi.name)+"</strong>. This private key restores your account on another laptop. Save it somewhere safe.</p><details><summary>Show recovery key</summary><code>"+Ye(Mt.pdToken)+"</code>"+ae("Copy key","copyKey()")+"</details><p></p>"+ae("Sign out","logout()")+" "+ae($o?"Continue \u2192":"Back to lobby","continueLogin()","primary"));St("Sign in or register",'<p>Already played paintball here? Use the same recovery key. Your original account still works.</p><form onsubmit="event.preventDefault();login(false)" class=row><input id=token autocomplete=off type=password placeholder="Recovery key" required>'+ae("Sign in","void 0","primary")+'</form><div class=mode><b>New player</b><p>Create a permanent profile and save your key.</p><form class=row onsubmit="event.preventDefault();login(true)"><input id=name maxlength=16 required placeholder="Nickname">'+ae("Create account","void 0")+"</form></div>")}async function bv(n){if(on)return;let e=_e("name").value.trim(),t=n?crypto.randomUUID():_e("token").value.trim();if(n&&!e)return ft("Enter a name.");on=!0;try{gi=await xl(t,n?"new":"getUser",{name:e}),Mt.pdToken=t}finally{on=!1}n?jh():Od()}function Od(){let n=$o;Pa(),n?.()}function Sv(){delete Mt.pdToken,delete Mt.pdRoom,gi=null,Pa()}async function wv(){await navigator.clipboard.writeText(Mt.pdToken),_e("error").textContent="Key copied."}async function Bd(){if(Br(Bd))return;St("48-hour standings","Loading\u2026");let n=await xn("board");if(!In.open)return;let e=n.find(t=>t.mine);St("48-hour standings","<p>Battle simulator wins over the last two days. Paintball has a separate table.</p>"+(e?"<div class=mode>Career &nbsp; "+e.totalwins+" W \xB7 "+e.losses+" L \xB7 "+e.career+" games</div>":"")+(n.filter(t=>t.games).map((t,i)=>'<div class="room mode"><b>'+(i+1)+" &nbsp; "+Ye(t.name)+(t.mine?" (you)":"")+"</b><em>"+t.wins+" wins / "+t.games+" games</em></div>").join("")||"No duels yet."))}async function kd(){if(Br(kd))return;St("My battles","Checking your rooms\u2026");let n=await xn("list");In.open&&St("My battles",n.map(e=>ae("<span>"+yi[e.mode]+" \xB7 "+Ye(e.rival||"Awaiting rival")+"<small>"+Ye(e.code)+" &nbsp; / &nbsp; Round "+e.turn+"</small></span><em>"+e.status+" \u2192</em>","openRoom('"+e.code+"')","room")).join("")||"<p>No rooms yet. Host a private battle or enter a friend\u2019s code.</p>")}function zd(){Br(zd)||St("Join a room",'<p>Enter your co-teacher\u2019s eight-character room code.</p><div class=row><input id=code maxlength=8 placeholder="Room code">'+ae("Join \u2192","openRoom(document.getElementById('code').value.trim().toUpperCase(),true)","primary")+"</div>")}async function Ko(n,e=!1,t){if(!/^[A-F0-9]{8}$/.test(n))return ft("Check the eight-character code.");let i=await xn(e?"join":"get",{code:n,turn:t});Gn(i)}function Kh(n){if(!n&&Br(()=>Kh(!1)))return;let e=Lr;!n&&!qh&&e.map>=ks&&(e.map=0),St(n?"Solo sandbox":"Host a battle","<div class=form><label>Mode"+Et("mode",yi,e.mode,"changeMode("+n+")")+"</label><label>Map"+Et("map",n||qh?Yn:Yn.slice(0,ks),e.map,"changeMode("+n+")")+"</label><label>Base budget"+Et("budget",[1e3,1800,3e3,5e3],[1e3,1800,3e3,5e3].indexOf(e.budget))+"</label><label>Command"+Et("manual",["Hands off","Scheduled powers"],+e.manual)+"</label><label>Modifier"+Et("rule",Yr,e.rule||0,"changeMode("+n+")")+"</label><label>Battle events"+Et("chaos",["Off","Chaos Mode"],+!!e.chaos,"changeMode("+n+")")+"</label></div><div class=mode><b>"+(e.rule===11?"Blue\u2019s first mobile unit becomes a giant. Red brings a full army.<br>":"")+(e.chaos?"A surprise event every 6.8 seconds.<br>":"")+yi[e.mode]+"</b><p>"+Dd[e.mode]+"</p>"+(Jo(e.map)?"<p><b>"+Yn[e.map]+"</b> \xB7 "+Jo(e.map)+"</p>":"")+"</div><p>"+(n?"Experiment against a computer opponent. Results stay on this device for this session.":"There\u2019s no deployment deadline. You\u2019ll get a code to share.")+"</p>"+ae(n?"Plan army \u2192":"Create room \u2192","createRoom("+n+")","primary full"))}function Vd(){Lr={mode:+_e("mode").value,map:+_e("map").value,budget:[1e3,1800,3e3,5e3][+_e("budget").value],rule:+_e("rule").value,chaos:!!+_e("chaos").value,manual:!!+_e("manual").value}}function Tv(n){Vd(),Kh(n)}async function Ev(n){if(!on){if(Vd(),n){let{mode:e,map:t,budget:i,manual:s}=Lr;Gn({solo:!0,run:crypto.randomUUID(),state:pl(e,t,i,s,Lr.rule,Lr.chaos),turn:1,latest:1,code:"SOLO",names:[gi?.name||"You","Coach Byte"],side:0,locked:[!1,!1],armies:[null,null]});return}on=!0;try{Gn(await xn("host",{settings:{...Lr,large:!0}}))}finally{on=!1}}}function Gn(n){if(Pr(Ni||mi,mi),W=n,Wt=[],Ns=null,cs=null,Nr=!1,r0=0,n.state.phase)return cy();if(n.result)return Qd();if(n.locked[n.side])return Rv();n.solo?(n.teams||=[Ur(),Ur()],gn=n.teams,gt=0,Se=gn[0]):(gn=null,gt=n.side,Se=JSON.parse(Mt[$h()]||"null")||Ur()),ls=[],Fr=[],Pn=0,Hn=0,ri=!1,jo=0,Rn=0,Ra=null,Ca=!1,os=1,Dr=0,Ia("deploy"),Us(n.state.map,"deploy",n.side,n.state.mode,n.state.large),n.state.mode===16&&(Pn=n.state.picks[gt][0],Hn=nt[Pn].f),Gd(),n.state.mode===16&&ft("Your picks \xB7 "+n.state.picks[gt].map(e=>nt[e].name).join(", ")+" \xB7 Open Find for your pool"),n.state.mode===4&&n.state.garrisons[n.state.target]&&ft("Defending garrison \xB7 "+n.state.garrisons[n.state.target].map(e=>nt[e].name).join(", ")),n.solo||Qo()}function Qo(){let n=as;clearTimeout(Wh),Wh=setTimeout(async()=>{if(n===as){try{let e=await xn("get",{code:W.code,turn:W.turn});if(n!==as)return;if(yt==="prep"&&e.state.revision!==W.state.revision||e.result||e.locked[e.side]&&yt==="deploy"){Gn(e);return}W=e,_e("rival")&&(_e("rival").textContent=el())}catch{n===as&&ft("Reconnecting to your room\u2026")}n===as&&Qo()}},yt==="prep"?4e3:yt==="wait"?6e3:13e3)}function el(){return(W.state.rule?Yr[W.state.rule]+" \xB7 ":"")+(W.state.chaos?"Chaos \xB7 ":"")+Av()}function Av(){if(W.solo)return gn?.[1].list.length?"Red \xB7 "+gn[1].list.length+" placed by you":"Red \xB7 Coach Byte auto-fills";let n=1-W.side;return W.names[n]?W.names[n]+(W.locked[n]?" \xB7 Locked":" \xB7 Planning"):"Waiting for rival"}function tl(){return W.viewer?"<b>Screening</b>":W.solo?"<b>Sandbox</b>":ae("Room <em>"+W.code+"</em> \u29C9","copyRoom()")}async function Cv(){await navigator.clipboard.writeText(W.code),ft("Room code copied")}function Rv(){Ia("wait"),Us(W.state.map,"deploy",W.side,W.state.mode,W.state.large),Se=W.armies[W.side],zr.innerHTML="<header>"+Ud()+ae("Lobby","home()")+"</header><div class=waitbox><small>Orders received</small><h2>Army locked in</h2>"+tl()+"<p id=rival>"+Ye(el())+"</p><p>You can close this tab. Come back to <strong>My battles</strong> for the replay when both sides are ready.</p>"+ae("Back to lobby","home()","primary")+"</div>",Qo()}var Vn="";function Hd(n){Vn=n==="pan"||n==="orbit"?Vn===n?"":n:"",!Vn&&!["orbit","pan"].includes(n)&&Ad(n==="side"?gt?"right":"left":n),si.style.cursor=Vn?"grab":"";let e=document.querySelector(".float .status:last-child");e&&(e.textContent=Vn?"Drag to "+Vn+" \xB7 Click again to place":"Drag to place \xB7 Right-click to remove"),ii=null,bt=!0,document.querySelectorAll(".views button").forEach((t,i)=>t.classList.toggle("active",["reset","top","side","orbit","pan"][i]===(Vn||n)&&(!["orbit","pan"].includes(n)||!!Vn)))}function Gd(){let n=document.querySelector(".views .active")?.textContent==="My side";Vn="",si.style.cursor="";let e=W.state,t=W.side;zr.innerHTML="<header><div class=row>"+ae("\u2190 Lobby","home()")+tl()+(W.solo?"<div class=teams role=group aria-label='Team to place'>"+ae("Blue \xB7 left","switchTeam(0)",gt?"":"on blue")+ae("Red \xB7 right","switchTeam(1)",gt?"on red":"")+"</div>":'<b class="'+(t?"red":"blue")+'">'+(t?"RED \xB7 RIGHT":"BLUE \xB7 LEFT")+"</b>")+"</div><div class=row><span id=rival class=muted>"+Ye(el())+"</span>"+ae("Find","catalogue()")+ae("Round "+W.turn+" \xB7 "+yi[e.mode],"worldMap()")+'</div></header><div class="strip between"><div class=row>'+Et("faction",Jh()?Xr:Xr.slice(0,17),Hn,"chooseFaction()")+Et("formation",xv,Rn,"formationChange()")+Et("order",Ua,jo,"orderChange()")+"</div><div class=row>"+ae("\u21B6 Undo","undoArmy()")+ae("Redo","redoArmy()")+ae("Erase","eraseMode()")+(W.solo?ae(gt?"Copy blue \u2192 red":"Copy red \u2192 blue","mirrorTeam()")+ae("Clear "+(gt?"red":"blue"),"clearArmy()"):"")+ae("Command","commandPanel()")+"</div></div><div class=float><span class=status>"+Yn[e.map]+" \xB7 "+(gt?"Deploy on red \u2192":"\u2190 Deploy on blue")+"</span>"+(Jo(e.map)?"<span class=status>"+Jo(e.map):"<span hidden>")+"</span><span class=status>Drag to place \xB7 Right-click to remove</span></div><div class=views><small>View</small>"+ae("3D","cameraPlan('reset')","active")+ae("Top","cameraPlan('top')")+ae("My side","cameraPlan('side')")+ae("Orbit","cameraPlan('orbit')")+ae("Pan","cameraPlan('pan')")+"<small>Scroll to zoom</small></div><div class=dock><nav id=nav></nav><div id=cards class=cards></div><div class=action><div><span class=total id=budget></span><small id=count></small></div><p id=detail></p><div class=row>"+ae("Auto-fill","autoFill()")+ae("Orders","ordersBox()")+ae(W.solo?"Start battle \u2192":"Lock in \u2192","confirmBattle()","primary")+"</div></div></div>",Hd(n?"side":"reset"),Oi()}function Iv(){let n=[["Staff",0],["Students",1],["Australia",2],["Medieval",3],["Fantasy",6],["Undead",7],["Animals",11],["Buildings",15],["Custom",16]];Jh()&&n.splice(0,0,["Legends",22],["Staffroom",21],["Mythic",19],["Playground",20],["Warband",17],["Science Fair",18]),_e("nav").innerHTML=n.map(([e,t])=>ae(e,"switchFac("+t+")",Hn===t?"tab on":"tab")).join("")+ae("Unit creator +","creator()")}function Oi(){_e("cards").classList.toggle("many",Hn===22||Hn===21),_e("faction").value=Hn,Iv();let n=Hn===16?[-1]:nt.map((e,t)=>e.f===Hn?t:-2).filter(e=>e!==-2);_e("cards").innerHTML=n.map(e=>{let t=qt(Se,e);return ae("<i class=glyph>"+mv[t.r]+"</i><span>"+Ye(t.name)+"<small>"+t.trait+"</small><b>\u25C6 "+t.cost+"</b></span>","chooseUnit("+e+")",Pn===e&&!ri?"active":"",!zs(W.state,gt,e))}).join("");for(let e of _e("cards").children)e.title=e.innerText+" \xB7 "+Wd(qt(Se,n[[..._e("cards").children].indexOf(e)]));Fi()}function Wd(n){return n.hp+" HP \xB7 "+n.dmg+" power \xB7 "+n.range+" reach \xB7 "+n.speed+" speed"}function Qh(n){Hn=n,Pn=n===16?-1:nt.findIndex(e=>e.f===n),ri=!1,Oi()}function Pv(){Qh(+_e("faction").value)}function Xd(n){Pn=n,ri=!1,Oi()}function Lv(){Rn=+_e("formation").value,Rn===5&&!Ra&&(Rn=0,_e("formation").value=0,ft("Copy a squad in Army tools first."))}function Dv(){jo=+_e("order").value}function Uv(){ri=!ri,Oi()}function Fi(){let n=W.state,e=Vi(n,gt)-fs(Se);_e("budget").textContent=n.rule===9?"\u25C6 Unlimited":"\u25C6 "+e+" left",Se.squads=Se.list.map(i=>Se.tags?.[i.slice(1,3)]||0),_e("count").textContent=Se.list.length+(n.rule===11&&!gt?" / 1 giant":n.rule===9?" / 96 pieces":" / 96 pieces \xB7 "+Vi(n,gt)+" budget");let t=qt(Se,Pn);_e("detail").textContent=ri?"Erase mode \xB7 select a unit to return":({"Substitute Teacher":"Occasionally runs the wrong way","Kindergarten Teacher":"Summons tiny helpers","IT Technician":"Reboots fallen Future units","Deputy Principal":"Sends one rival to detention","Canteen Lady":"Leaves slippery lunch spills",Librarian:"Delays nearby abilities","Union Rep":"Stops nearby teams for a meeting","PE Coach":"Sprints and celebrates KOs",Principal:"Rallies nearby staff","Class Clown":"Distracts nearby rivals"}[t.name]||Wd(t))+(Id[t.r]?" \xB7 "+Id[t.r]:""),_e("rival")&&(_e("rival").textContent=el()),W.solo||(Mt[$h()]=JSON.stringify(Se)),bt=!0}function xi(){ls.push(structuredClone(Se)),ls.length>60&&ls.shift(),Fr=[]}function nl(n){Se=n,gn&&(gn[gt]=n)}function qd(){ls.length&&(Fr.push(Se),nl(ls.pop()),Oi())}function Yd(){Fr.length&&(ls.push(Se),nl(Fr.pop()),Oi())}function Zd(n){!gn||gt===n||(gt=n,Se=gn[n],W.state.mode===16&&(Pn=W.state.picks[n][0],Hn=nt[Pn].f),ls=[],Fr=[],ri=!1,Gd())}function Nv(){if(W.state.rule===11&&!gt)return ft("Choose a single mobile giant for Blue.");let n=gn[1-gt];if(!n.list.length)return ft("Place the other team first.");xi(),Se.custom=n.custom,Se.list=[];for(let e of n.list)fs({...Se,list:[...Se.list,e]})<=Vi(W.state,gt)&&Se.list.push([...e]);Fi(),ft("Copied "+Se.list.length+" units")}function Yh(n,e,t,i,s,r){return W.state.rule===11&&!r&&(n.list.length||!qt(n,e).speed)||!zs(W.state,r,e)||W.state.mode===14&&n.list.length&&n.list[0][0]!==e||n.list.length>=(W.state.edition===13?96:80)||t<4||t>Bt(W.state.map,W.state.large)||Math.abs(i)>Xt(W.state.large)||(W.state.mode===2||W.state.mode===6||W.state.mode===12&&!r)&&t===Bt(W.state.map,W.state.large)&&!i||n.list.some(a=>a[1]===t&&a[2]===i)||fs(n)+qt(n,e).cost>Vi(W.state,r)?!1:(n.list.push([e,t,i,s]),!0)}function Pd(n,e,t){let i=gt;if(n*=i?1:-1,n<4||n>Bt(W.state.map,W.state.large)||Math.abs(e)>Xt(W.state.large))return;if(t||ri){Se.list=Se.list.filter(r=>r[1]!==n||r[2]!==e),Fi();return}let s=Rn===5?Ra:[[0,0]];Rn===1&&(s=[-2,-1,0,1,2].map(r=>[0,r])),Rn===2&&(s=[[0,0],[1,1],[1,-1],[2,2],[2,-2]]),Rn===3&&(s=Array.from({length:9},(r,a)=>[a%3-1,Math.floor(a/3)-1])),Rn===4&&(s=[[0,0],[1,0],[2,0],[3,0]]);for(let[r,a,o=Pn,l=jo]of s){for(let c=0;c<Dr;c++)[r,a]=[-a,r];Yh(Se,o,n+r*os,e+a*os,l,i),Ca&&Yh(Se,o,n+r*os,-e-a*os,l,i)}Fi()}function Jd(n,e){let t=Array.from({length:60},(s,r)=>r);if(Jh())for(let s=Mu;s<nt.length;s++)t.push(s);t=t.filter(s=>zs(W.state,e,s)),W.state.mode===14&&(t=[n.list[0]?.[0]??(e===gt?Pn:4)]);let i=(W.turn*11+e*19+W.state.map)%t.length;for(let s=0;s<160;s++){let r=t[(s*7+i)%t.length];Yh(n,r,W.state.large?6+s%9+9*Math.floor(s/135):5+s%5+Math.floor(s/75)*5,W.state.large?(s*11+Math.floor(s/27))%27-13:(s*7+Math.floor(s/15))%15-7,s%3?0:4,e)}}function Fv(){xi(),Jd(Se,gt),Fi()}function il(){St("Army tools","<div class=row>"+ae("Rotate "+Dr*90+"\xB0","turnGroup()")+ae("Mirror "+(Ca?"on":"off"),"mirrorGroup()")+ae("Spacing "+os,"gapGroup()")+"</div><p>Copy the current formation and click a new origin to stamp it. Only legal, affordable cells are filled.</p><div class=row>"+ae("Copy squad","copySquad()")+ae("Clear army","clearArmy()")+ae("Reset camera","resetView()")+"</div><div class=mode><small>Saved on this device</small><p class=row>"+Et("slot",["Slot 1","Slot 2","Slot 3"],0)+ae("Save army","saveArmy()")+ae("Load army","loadArmy()")+"</p></div><p>Press R to rotate. Scroll to zoom. Double-click a unit to inspect it. Ctrl+Z undoes the last stroke.</p>")}function Ov(){Dr=(Dr+1)%4,In.open?il():ft("Rotation "+Dr*90+"\xB0")}function Bv(){os=3-os,il()}function kv(){Ca=!Ca,il()}function zv(){if(!Se.list.length)return ft("Place units first.");let[,n,e]=Se.list[0];Ra=Se.list.map(([t,i,s,r])=>[i-n,s-e,t,r]),Rn=5,_e("formation").value=5,zt()}function Vv(){xi(),Se.list=[],Fi(),zt()}function Hv(){Ea(),bt=!0,zt()}function Gv(){Mt[hs("slot"+_e("slot").value)]=JSON.stringify(Se),zt(),ft("Army saved")}function Wv(){let n=Mt[hs("slot"+_e("slot").value)];if(!n)return ft("Empty slot");xi(),nl(JSON.parse(n)),W.state.manual||(Se.power=0),[1,3,4].includes(W.state.mode)||(Se.perk=0),Oi(),zt()}function Xv(){let n=W.state;St("Commander orders",(n.manual?"<div class=form><label>Power"+Et("power",fl,Se.power)+'</label><label>Trigger after (seconds)<input id=delay type=number min=1 max=40 value="'+Se.at+'"></label></div>':"<p>Hands-off match. Powers are disabled.</p>")+"<p>Schedule a single intervention before deployment. Both players can leave while the battle resolves.</p>"+([1,3,4].includes(n.mode)?"<label>Investment \xB7 200 credits"+Et("perk",dl,Se.perk)+"</label><p>"+_v.slice(1).join(" \xB7 ")+"</p>":"")+ae("Save orders","saveOrders()","primary"))}function qv(){xi(),Se.power=+(_e("power")?.value||0),Se.at=Math.max(1,Math.min(40,Math.round(+_e("delay")?.value||8))),Se.perk=+(_e("perk")?.value||0),Fi(),zt()}function eu(){let n=yt==="deploy"?Se.custom:JSON.parse(Mt[hs("custom")]||"null")||Nd;St("Unit creator",'<div class=form><label>Name<input id=unitName maxlength=20 value="'+Ye(n.name)+'"></label><label>Specialty'+Et("role",Bs.slice(0,8).map(t=>t[7]),n.r)+"</label><label>Appearance"+Et("look",bu,n.look)+"</label>"+[["hp",40,360,5],["dmg",8,48,1],["speed",1,4,.1],["size",.7,1.6,.1]].map(([t,i,s,r])=>"<label>"+{hp:"Health",dmg:"Power",speed:"Speed",size:"Size"}[t]+' <em id="'+t+'val"></em><input type=range id="'+t+'" value="'+n[t]+'" min='+i+" max="+s+" step="+r+"></label>").join("")+Object.entries(h0).map(([t,i])=>"<label>"+t+Et(t,i,n[t]||0)+"</label>").join("")+"</div><div class=between><strong id=quote class=total></strong>"+ae("Save recruit","saveRecruit()","primary")+'</div><div class="row wrap">'+ae("Training","trial()")+ae("Copy design","shareUnit()")+Et("closet",["Saved designs",...Wn("closet").map(t=>t.name)],0,"dress()")+'</div><div class=row><input id=blueprint placeholder="Paste design">'+ae("Import","importUnit()")+"</div><p>One custom design per army. Editing updates all copies.</p>");function e(){let t=sl();_e("quote").textContent="\u25C6 "+Vs(t).cost+" each";for(let i of["hp","dmg","speed","size"])_e(i+"val").textContent=t[i]}In.querySelector(".form").oninput=e,e()}function sl(){return{...Object.fromEntries(Object.keys(h0).map(n=>[n,+_e(n).value])),name:_e("unitName").value.trim()||"Recruit",look:+_e("look").value,r:+_e("role").value,hp:+_e("hp").value,dmg:+_e("dmg").value,speed:+_e("speed").value,size:+_e("size").value}}function Yv(){let n=sl();ol(n),zt(),ft("Recruit saved in Custom")}function $d(){if(!W.solo)try{ml(Se,W.state,W.side)}catch(n){return ft(n.message)}if(W.solo){let n=gn[1];n.list.length||(n=Ur(),Jd(n,1),W.state.manual&&(n.power=1));let e=0;try{W.armies=[gn[0],n].map((t,i)=>(e=i,ml(t,W.state,i)))}catch(t){return Zd(e),ft((e?"Red: ":"Blue: ")+t.message)}return Qd()}St("Lock in "+Se.list.length+" units?","<p>Your placement is final for this round. You can leave after confirmation and watch later from My battles.</p>"+ae("Lock in army","submitArmy()","primary"))}async function Zv(){if(on)return;on=!0;let n=as,e=$h();try{let t=await xn("submit",{code:W.code,turn:W.turn,army:Se});delete Mt[e],n===as&&Gn(t)}finally{on=!1}}async function Jv(){if(W.solo)return Gn({...W,state:W.next,teams:[11,16].includes(W.state.mode)?null:W.teams,turn:W.turn+1,latest:W.turn+1,result:null,next:null,armies:[null,null]});if(W.turn<W.latest)return Ko(W.code);if(!on){on=!0;try{Gn(await xn("next",{code:W.code,turn:W.turn}))}catch(n){let e=await xn("get",{code:W.code});if(e.turn===W.turn)throw n;Gn(e)}finally{on=!1}}}function tu(n){let e=[3,4].includes(n.mode)?[0,1].map(t=>n.lands.filter(i=>i===t).length):n.score;return"<p>"+([3,4].includes(n.mode)?"Districts":"Wins")+" &nbsp; "+e.join(" \u2013 ")+(n.champion!==void 0?n.champion<0?" \xB7 Championship drawn":" \xB7 Champion "+Ye(W.names[n.champion]):n.done?" \xB7 "+(e[0]===e[1]?"Series drawn":Ye(W.names[+(e[1]>e[0])])+" wins the series"):"")+"</p>"}function $v(){let n=W.next||W.state;St(yi[n.mode],tu(n)+"<p>"+Dd[n.mode]+"</p>"+(n.mode===4&&n.target>=0?"District "+(n.target+1)+" \xB7 "+(n.garrisons[n.target]||[]).map(e=>nt[e].name).join(", "):"")+(n.mode===4?a0(n,!1):n.mode===3?"<div class=world>"+n.lands.map((e,t)=>'<div class="side'+e+(t===n.target&&!n.done?" target":"")+'">'+(t+1)+"</div>").join("")+"</div>"+(n.done?"":"Contested district "+(n.target+1)+" \xB7 "+Yn[n.map]):"")+W.names.map((e,t)=>'<p class="'+(t?"red":"blue")+'">'+Ye(e||"Open seat")+([1,3,4].includes(n.mode)?" \xB7 Bank "+n.bank[t]+" \xB7 Power level "+n.tech[t]+" \xB7 Health level "+n.fort[t]:"")+"</p>").join("")+(!W.solo&&!W.viewer?'<div class="row wrap">'+Array.from({length:W.latest},(e,t)=>ae("R"+(t+1),"openRoom('"+W.code+"',false,"+(t+1)+")","",W.turn===t+1)).join("")+"</div>":"")+(W.result?ae("Results","results()"):""))}var jd=["Free","Cinema","Follow","POV"],Kd=[.25,.5,1,2,5,10];function Qd(){Ia("play"),He=wu(W.state,W.armies),W.result=He.result,W.next=Su(W.state,W.armies,He.result.winner,He.result),Cy(),Us(W.state.map,"play",W.side,W.state.mode,W.state.large),ct=0,Ln=!0,Xh=performance.now(),Or=1,Tu(He,W.names);let n=hs("marks."+W.code+"."+W.turn);at={camera:"Cinema",follow:0,bars:!1,light:0,key:n,marks:W.solo?[]:JSON.parse(Mt[n]||"[]")},zr.innerHTML="<header><div class=row>"+ae("\u2190 Lobby","home()")+tl()+"</div>"+ae(yi[W.state.mode]+" \xB7 Round "+W.turn,"worldMap()")+"<div class=row>"+(!W.solo&&!W.viewer?ae("Room chat","social()"):"")+ae("Studio","desk()")+ae("Highlights","cuts()")+'<button id=light onclick="light()">Day</button>'+ae("Results \u2192","results()","primary")+"</div></header><div id=legends></div><div id=callout></div><div class=score><span class=blue>"+Ye(W.names[0])+"</span><b id=alive></b><span class=red>"+Ye(W.names[1])+"</span></div><div class=feed id=feed></div><div class=toolbar><div class=row>"+ae("\u21BA","restart()")+ae("\u2039","step(-1)")+ae("\u203A","step(1)")+'<button id=toggle onclick="toggle()">Pause</button><b id=time></b><input aria-label="Replay time" type=range min=0 step=0.1 max='+He.result.tick+' id=seek oninput="seekTo(+this.value)">'+Et("speed",Kd.map(e=>e+"\xD7"),2,"setSpeed()")+Et("camera",jd,1,"setCamera()")+Et("follow",He.all.map((e,t)=>(e.i?"Red":"Blue")+" "+(t+1)+" \xB7 "+e.name),0,"followUnit()")+ae("Health","bars()")+ae("Reset","freeView()")+"</div></div>",W.viewer&&(al(),ct=Math.min(W.elapsed*10,He.result.tick),Ln=ct<He.result.tick),Ui&&Ui[1]===W.code&&+Ui[2]===W.turn&&(Vr(+Ui[3]),Ui=null)}function jv(){Or=Kd[+_e("speed").value]}function rl(){at.camera=jd[+_e("camera").value],Ea(),bt=!0}function al(){_e("camera").value=0,rl()}function Kv(){at.follow=+_e("follow").value,at.camera!=="POV"&&(_e("camera").value=2),rl()}function Qv(){at.bars=!at.bars,bt=!0}function Vr(n){at.queue=null,Ln=!1,ct=Math.max(0,Math.min(n,He.result.tick)),bt=!0}function e0(){ct>=He.result.tick&&(ct=0),Ln=!Ln,bt=!0}function t0(){at.queue=null,zt(),ct=0,Ln=!0,bt=!0}function nu(){Vr(He.result.tick);let n=He.result;St(n.winner<0?"Draw":W.names[n.winner]==="You"?"You win!":Ye(W.names[n.winner])+" wins!","<p>"+Ye(n.reason)+" \xB7 "+n.tick/10+" seconds \xB7 "+n.alive.join(" \u2013 ")+" remaining</p><div class=mode><small>Most valuable unit</small><h2>"+Ye(n.mvp)+"</h2>"+Ye(W.names[n.star])+" \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs</div>"+tu(W.next)+'<div class="row wrap">'+ae("Newspaper","headline()")+ae("Awards","awards()")+ae("Best moment","cuts(true)")+ae("Highlights","cuts()")+ae("Replay","restart()")+ae("Series","worldMap()")+ae("Lobby","home()")+(W.viewer||W.next.done?"":ae(W.turn<W.latest?"Latest round":"Next round \u2192","nextRound()","primary"))+"</div>")}function ey(){ly();let n=[0,0];He.frames[ct>=He.result.tick?He.frames.length-1:Math.min(He.frames.length-1,Math.floor(ct/2))].forEach((i,s)=>{i[2]>0&&n[He.all[s].i]++}),_e("alive").textContent=W.state.mode===5?"Hill "+(He.timeline[Math.max(0,Math.floor(ct)-1)]||[0,0]).map(i=>(i/10).toFixed(1)).join(" / "):n.join(" : ");let e=He.frames[Math.min(He.frames.length-1,Math.floor(ct/2))];_e("legends")&&(_e("legends").innerHTML=He.all.filter(i=>(i.boss||i.leader)&&e[i.id]?.[2]).slice(0,4).map(i=>'<div class="'+(i.i?"red":"blue")+'">'+Ye(i.name)+'<progress max="'+i.max+'" value="'+e[i.id][2]+'"></progress></div>').join("")),_e("seek").value=ct,_e("time").textContent=(ct/10).toFixed(1)+"s",_e("toggle").textContent=Ln?"Pause":"Play";let t=He.events.filter(i=>i[0]<=ct&&i[0]>ct-36).slice(-4).map(([,i,s])=>"<div>"+Ye(He.all[i]?.name||(i===-2?"Hazard":"Fall"))+" \u203A "+Ye(He.all[s].name)+"</div>").join("");at.feed!==t&&(_e("feed").innerHTML=t,at.feed=t)}function n0(n){requestAnimationFrame(n0);let e=Math.max(0,Math.min(n-Xh,250));if(Xh=n,!(document.hidden||In.open&&!bt)){if(yt==="play"&&Ln&&!In.open){if(ct+=e*Or/100*(at.camera==="Cinema"&&Or===1&&at.shot&&Math.abs(ct-at.shot.tick)<4?.38:1),at.queue&&ct>=at.stop){i0();return}ct>=He.result.tick&&nu(),bt=!0}yt==="play"&&Ln&&n-Gh<1e3/su||(yt==="play"&&Ln&&ru&&e>57&&++r0===12&&Pr(!0,!0),!(!bt&&(yt!=="home"||n-Gh<45))&&(Gh=n,bt=!1,yt==="play"&&ey(),Ed(n,Se,He,ct,yt==="deploy"?{hover:ii,box:Ns,reach:ri?0:qt(Se,Pn).range,ghost:ri?null:qt(Se,Pn),side:gt,taken:ii&&Se.list.some(t=>t[1]===ii[0]*(gt?1:-1)&&t[2]===ii[1]),teams:gn?gn.map((t,i)=>({army:t,team:i})):[{army:Se,team:W.side}]}:yt==="play"?at:{})))}}window.onresize=()=>bt=!0;si.oncontextmenu=n=>n.preventDefault();si.onpointerdown=n=>{if(["deploy","play"].includes(yt)&&(si.setPointerCapture(n.pointerId),Gt={x:n.clientX,y:n.clientY,right:n.button===2},yt==="deploy")){if(Vn||n.altKey||n.button===1){Gt.nav=n.shiftKey||Vn==="pan"?"pan":"orbit",ii=null;return}if(Nr||n.shiftKey){cs=Vh(n),Ns=[cs,cs];return}xi(),Aa=null,si.onpointermove(n)}};si.onpointermove=n=>{if(yt==="deploy"){if(Gt?.nav){Hh(n.clientX-Gt.x,n.clientY-Gt.y,Gt.nav==="pan"),Gt.x=n.clientX,Gt.y=n.clientY,bt=!0;return}if(Vn)return;let e=Vh(n);if(cs){Ns=[cs,e],bt=!0;return}if(ii=e[0]*(gt?1:-1)>=4&&Math.abs(e[0])<=Bt(W.state.map,W.state.large)&&Math.abs(e[1])<=Xt(W.state.large)?e:null,bt=!0,Gt&&ii&&String(e)!==Aa){if(Aa&&Rn===0){let[t,i]=Aa.split(",").map(Number),s=e[0]-t,r=e[1]-i,a=Math.max(Math.abs(s),Math.abs(r));for(let o=1;o<a;o++)Pd(Math.round(t+o*s/a),Math.round(i+o*r/a),Gt.right)}Aa=String(e),Pd(...e,Gt.right)}}else yt==="play"&&Gt&&(at.camera!=="Free"&&al(),Hh(n.clientX-Gt.x,n.clientY-Gt.y,n.shiftKey||Gt.right),Gt.x=n.clientX,Gt.y=n.clientY,bt=!0)};si.onlostpointercapture=()=>{if(Gt=null,!cs)return;let[[n,e],[t,i]]=Ns;cs=Ns=null,Nr=!1,bt=!0,Wt=Se.list.filter(([,s,r])=>(s*(gt?1:-1)-n)*(s*(gt?1:-1)-t)<=0&&(r-e)*(r-i)<=0),Wt.length?o0():ft("No units selected")};si.onpointerleave=()=>{ii=null,bt=!0};si.onwheel=n=>{(yt==="deploy"||yt==="play")&&(n.preventDefault(),ii=null,Cd(Math.exp(-n.deltaY*.001)),bt=!0)};window.onkeydown=n=>{In.open||/INPUT|SELECT/.test(n.target.tagName)||(yt==="deploy"&&n.ctrlKey&&n.key==="z"&&(n.preventDefault(),n.shiftKey?Yd():qd()),yt==="play"&&((n.key===","||n.key===".")&&s0(n.key===","?-1:1),n.code==="Space"&&(n.preventDefault(),e0()),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&Vr(ct+(n.key==="ArrowLeft"?-30:30))))};var Ui=/^#watch-([A-F0-9]{8})-(\d+)-(\d+)$/.exec(location.hash);function Ld(){let n=/^#screen-([a-f0-9-]{36})$/.exec(location.hash);if(n){let t=()=>xn("spectate",{invite:n[1]}).then(Gn);Br(t)||t();return}if(!Ui)return;let e=()=>Ko(Ui[1],!1,+Ui[2]);Br(e)||e()}function ty(n=!1){zt(),_e("camera").value=1,rl(),Or=1,_e("speed").value=2,at.queue=n?[He.best]:[...He.cuts],i0()}function i0(){let n=at.queue.shift();if(!n){nu();return}ct=Math.max(0,n.tick-14),at.stop=Math.min(He.result.tick,n.tick+13),Ln=!0,bt=!0}function ny(n){zt(),Vr(n)}function s0(n){Vr((n<0?Math.ceil(ct/2)-1:Math.floor(ct/2)+1)*2)}function iu(){Ln=!1,bt=!0;let n=He.all[at.follow],e=n.id,t=r=>ae((r/10).toFixed(1)+"s","jump("+r+")"),i=He.frames[Math.min(He.frames.length-1,Math.floor(ct/2))],s=He.hits.filter(([,r,a])=>r===e||a===e).map(([r,a,o,l])=>[r,(a===e?"+"+l+" to ":"\u2212"+l+" from ")+(He.all[a===e?o:a]?.name||"the arena")]);for(let[r,a,o]of He.events)(a===e||o===e)&&s.push([r,a===e?"KO \xB7 "+He.all[o].name:"Eliminated by "+(He.all[a]?.name||"the arena")]);St("Replay studio",'<div class="row wrap">'+ae("\u2605 Bookmark","markTime()")+(W.solo||W.viewer?"":ae("Copy timestamp link","shareTime()"))+ae("Highlights","cuts()")+ae("Best moment","cuts(true)")+"</div><p>"+at.marks.map(t).join(" ")+'</p><div class="mode">'+Et("inspect",He.all.map((r,a)=>(r.i?"Red ":"Blue ")+(a+1)+" \xB7 "+r.name),e,"inspectUnit()")+" "+ae("Follow","closeBox();followUnit()")+"<p>At "+(ct/10).toFixed(1)+"s \xB7 "+(i[e]?.[2]??"Off field")+" HP<br>"+Ye(n.title||n.name)+" \xB7 "+(["Independent","Flanker","Protector","Tactician"][n.mind]||"Independent")+" \xB7 "+(n.veteran||0)+" survival streak<br>Full battle \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs \xB7 "+(n.airMiles||0).toFixed(1)+" m airborne</p></div><div class=history>"+s.sort((r,a)=>r[0]-a[0]).map(([r,a])=>"<div>"+t(r)+" "+Ye(a)+"</div>").join("")+"</div>"+ae("Awards","awards()"))}function iy(){at.follow=+_e("inspect").value,_e("follow").value=at.follow,iu()}function sy(){at.marks=[...new Set([...at.marks,Math.round(ct)])].slice(-20),W.solo||(Mt[at.key]=JSON.stringify(at.marks)),iu()}async function ry(){await navigator.clipboard.writeText(location.origin+location.pathname+"#watch-"+W.code+"-"+W.turn+"-"+Math.round(ct)),ft("Link copied for your opponent. Sign in to open it.")}function ay(){St("Staff awards",He.awards.map(([n,e])=>'<div class="prize"><b>'+n+'</b><span class="'+(e.i?"red":"blue")+'">'+Ye(e.name)+" #"+(e.id+1)+"</span></div>").join("")+ae("Results","results()")+" "+ae("Highlights","cuts()","primary"))}function oy(){at.light=(at.light+1)%3,_e("light").textContent=["Day","Sunset","Night"][at.light],bt=!0}function ly(){let n=He.cuts.find(i=>Math.abs(ct-i.tick)<14);at.shot=n;let e=n&&ct>=n.tick?n:He.show.findLast(i=>ct>=i.tick&&ct-i.tick<15),t=ct<15?Yn[W.state.map]+" \xB7 "+Yr[He.rule]+(W.state.chaos?" \xB7 CHAOS":""):e?.label||"";at.line!==t&&(_e("callout").textContent=t,at.line=t)}var Nr=!1,cs=null,Ns=null,Wt=[],su=+Mt.rate||40,mi=Mt.potato==="1",ru=Mt.optimise!=="0",r0=0,Wn=(n,e=[])=>JSON.parse(Mt[hs(n)]||JSON.stringify(e)),kr=(n,e)=>Mt[hs(n)]=JSON.stringify(e);function a0(n,e){return"<div class=district>"+n.lands.map((t,i)=>ae(i+1+"<small>"+["Lab","Gym","Cafe"][i%3]+"</small>","act("+i+")","own"+t+(n.target===i?" chosen":""),!e||n.actor===t)).join("")+"</div>"}function cy(){let n=W.state,e=W.solo||W.side===n.actor;Ia("prep"),Us(n.map,"home");let t=n.phase==="attack"?"Choose a district":n.phase==="draft"?"Draft a recruit":"Staff auction",i=n.phase==="attack"?a0(n,e)+"<p>Captures earn 80 per lab, 55 per gym and 35 per cafe each round. Every ten minutes adds bank credits. Captured districts keep your first four standard fighters as permanent defenders. Lab, gym and cafe payouts stack.</p>"+ae("Day two championship","act(54)","primary",!e||Date.now()-n.started<864e5):n.phase==="draft"?"<div class=lots>"+n.pool.map(s=>ae(Ye(nt[s].name)+" \xB7 "+nt[s].cost,"act("+s+")","",!e)).join("")+"</div>":"<h2>"+nt[n.pool[n.lot]].name+"</h2><p>"+tricks[n.pool[n.lot]-90]+" \xB7 Lot "+(n.lot+1)+" of 4 \xB7 Current bid "+n.offer+"</p>"+ae("Bid "+(n.offer+50),"act(1)","primary",!e)+" "+ae("Pass","act(0)","",!e)+"<p>Bids buy exclusive recruitment rights. Deployment costs still apply. Unaffordable lots can be skipped.</p>";zr.innerHTML="<header>"+ae("Lobby","home()")+tl()+(W.solo?"":ae("Refresh","refreshPrep()"))+"</header><main class=board><small>"+yi[n.mode]+" / Round "+W.turn+"</small><h2>"+t+'</h2><p class="'+(n.actor?"red":"blue")+'">'+(n.actor?"Red":"Blue")+" to choose \xB7 "+(e?"Your turn":"Waiting for rival")+"</p>"+i+[0,1].map(s=>'<p class="'+(s?"red":"blue")+'">'+Ye(W.names[s]||"Open seat")+" \xB7 "+Vi(n,s)+" credits \xB7 "+n.picks[s].map(r=>nt[r].name).join(" / ")+"</p>").join("")+"</main>",W.solo||Qo()}function hy(){Ko(W.code)}async function uy(n){if(on||yt!=="prep")return;let e=W;on=!0;try{if(e.solo)e.state=yu(e.state,e.state.actor,n),Gn(e);else{let t=await xn("decide",{code:e.code,turn:e.turn,choice:n,revision:e.state.revision});W?.code===e.code&&yt==="prep"&&Gn(t)}}finally{on=!1}}function fy(){St("Recruitment",'<div class=row><input id=query placeholder="Find a unit or faction" oninput="filterUnits()">'+ae("\u2605 Favourites","filterUnits(true)")+"</div><p id=summary></p><div class=lots id=lots></div>"),au(),_e("query").focus()}function au(n=!1){let e=Wn("stars"),t=_e("query").value.toLowerCase(),i=Se.list.map(a=>qt(Se,a[0])),s=i.filter(a=>a.range>=3).length,r=i.filter(a=>a.r===3).length;_e("summary").textContent=i.length+" deployed \xB7 "+s+" ranged \xB7 "+r+" healers \xB7 "+(i.length?s?r?s>i.length*.7?"Add a front line":"Mixed formation":"No healing support":"Add range":"Try a balanced line"),_e("lots").innerHTML=nt.map((a,o)=>zs(W.state,gt,o)&&(!n||e.includes(o))&&(a.name+" "+Xr[a.f]+" "+a.trait).toLowerCase().includes(t)?"<div class=row>"+ae(e.includes(o)?"\u2605":"\u2606","starUnit("+o+")")+ae(a.name+" \xB7 "+a.cost+"<small>"+a.trait+" \xB7 "+a.speed+" speed \xB7 "+a.range+" reach</small>","recruit("+o+")")+"</div>":"").join("")}function dy(n){let e=Wn("stars");kr("stars",e.includes(n)?e.filter(t=>t!==n):[...e,n]),au()}function py(n){Hn=nt[n].f,zt(),Xd(n)}function my(){zt(),Nr=!Nr,Wt=[],Ns=null,bt=!0,ft(Nr?"Drag a box around your squad":"Placement active")}function o0(){if(Wt=Wt.filter(n=>Se.list.includes(n)),Wt.length||(Wt=Se.list.slice()),!Wt.length)return ft("Place a squad first");St("Squad \xB7 "+Wt.length,"<div class=form><label>Orders"+Et("orders2",Ua,Wt[0][3])+"</label><label>Marker"+Et("colour",["Team","Gold","Mint","Violet"],Se.tags?.[Wt[0].slice(1,3)]||0)+'</label></div><div class="row wrap">'+ae("Apply","editSquad(0)","primary")+ae("Rotate","editSquad(1)")+ae("Duplicate","editSquad(2)")+ae("Remove","editSquad(3)")+"</div>")}function gy(n){let e=Wt.map(a=>a.slice(1,3)),t=a=>Math.min(...e.map(o=>o[a])),i=a=>Math.max(...e.map(o=>o[a]));if(n===2){Ra=Wt.map(([a,o,l,c])=>[o-t(0),l-t(1),a,c]),Rn=5,_e("formation").value=5,zt(),ft("Click a free space to paste");return}let s=e.map(([a,o])=>[t(0)+i(1)-o,t(1)+a-t(0)]);if(n===1&&s.some(([a,o])=>a>Bt(W.state.map,W.state.large)||o>Xt(W.state.large)||W.state.mode===2&&a===Bt(W.state.map,W.state.large)&&!o||Se.list.some(l=>!Wt.includes(l)&&l[1]===a&&l[2]===o)))return ft("No room to rotate here");xi(),Se.tags??={};let r=e.map(a=>Se.tags[a]||0);e.forEach(a=>delete Se.tags[a]),Wt.forEach((a,o)=>{n===1&&([a[1],a[2]]=s[o]),n||(a[3]=+_e("orders2").value),n!==3&&(Se.tags[a.slice(1,3)]=n?r[o]:+_e("colour").value)}),n===3&&(Se.list=Se.list.filter(a=>!Wt.includes(a))),Wt=[],zt(),Fi()}function l0(){let n=Wn("presets");St("Formation library",'<div class=row><input id=preset placeholder="Name your formation" maxlength=40>'+ae("Save","keepArmy()","primary")+"</div><p>Presets stay in this browser. Online formations can also be recalled from earlier rounds.</p>"+(!W.solo&&W.turn>1?ae("Recall previous defence","recall()"):"")+"<div class=lots>"+n.map(([e,t],i)=>ae(Ye(e)+" \xB7 "+t.list.length,"restore("+i+")")).join("")+"</div>")}function xy(){let n=_e("preset").value.trim();if(!n)return ft("Choose a name");kr("presets",[[n,Se],...Wn("presets").filter(e=>e[0]!==n)]),l0()}function _y(n){xi(),nl(Wn("presets")[n][1]),W.state.manual||(Se.power=0),[1,3,4].includes(W.state.mode)||(Se.perk=0),Oi(),zt()}async function vy(){let n=await xn("get",{code:W.code,turn:W.turn-1}),e=n.armies[gt];if(!e)return ft("No previous army");xi(),Se.list=e.list,Se.custom=e.custom||Se.custom,Se.tags=Object.fromEntries(e.list.map((t,i)=>[t.slice(1,3),e.squads?.[i]||0])),Oi(),zt()}function yy(){St("Command centre","<div class=lots>"+ae("Select squad","selectBox()")+ae("Edit entire army","subsetAll()")+ae("Formation library","library()")+ae("School identity","school()")+ae("Full screen","document.documentElement.requestFullscreen();closeBox()")+ae("Focus view","focusMode()")+ae("Careers","careers()")+ae("Formation tools","toolsBox()")+"</div><p>Drag to draw troops. Shift-drag selects a rectangle. Use two fingers to zoom, or right-click to erase.</p>")}function My(){document.body.classList.toggle("focus"),zt(),bt=!0}function by(){Wt=[],o0()}function Sy(){let n=yt==="deploy"?Se:Wn("school",{});St("Your school",'<div class=form><label>School name<input maxlength=24 id=schoolName value="'+Ye(n.school||"")+'"></label><label>Crest'+Et("crest",Zh,Math.max(0,Zh.indexOf(n.logo)))+'</label></div><label>Match message<input id=quip maxlength=90 value="'+Ye(n.taunt||"")+'"></label><p>Your opponent sees this after both armies lock in.</p>'+ae("Save school","setSchool()","primary"))}var Zh=["\u{1F989}","\u{1F413}","\u{1F409}","\u{1F3EB}","\u{1F34E}","\u{1F428}","\u26A1","\u{1F986}"];function wy(){let n={school:_e("schoolName").value.trim(),logo:Zh[+_e("crest").value],taunt:_e("quip").value};kr("school",n),yt==="deploy"&&(Object.assign(Se,n),Fi()),zt()}function Ty(){let n=W.next||W.state;if(!n.careers)return ft("Start a new series for careers");St("Hall of fame",[0,1].map(e=>{let t=Object.values(n.careers[e]).sort((i,s)=>s.kos-i.kos);return'<h3 class="'+(e?"red":"blue")+'">'+Ye(W.names[e]||"Open seat")+"</h3>"+t.slice(0,12).map(i=>"<p>"+Ye(i.name)+" \xB7 "+i.kos+" KOs \xB7 "+i.played+" matches \xB7 "+(i.alive>=3?"Legend":i.alive?"Veteran":"Rookie")+(i.rival?" \xB7 Rival "+Ye(i.rival):"")+"</p>").join("")+"<small>Memorial wall</small><p>"+t.filter(i=>i.deaths).slice(0,10).map(i=>Ye(i.name)+" \xD7"+i.deaths).join(", ")+"</p>"}).join(""))}function Ey(){let n=He.result,e=W.armies.map((t,i)=>Ye((t.logo||"")+" "+(t.school||W.names[i])));St("The Staffroom Times","<div class=paper><small>Sport / Round "+W.turn+" \xB7 "+Yn[W.state.map]+"</small><h2>"+(n.winner<0?"Staff meeting ends in stalemate":e[n.winner]+" claims victory")+"</h2><p>"+Ye(n.mvp)+" earned employee of the match with "+n.damage+" damage. "+n.fallen+" absences have been referred to administration.</p>"+e.map((t,i)=>"<p><b>"+t+"</b> \xB7 "+fs(W.armies[i])+" credits \xB7 "+(i===n.winner?"A+":n.winner<0?"B":"Requires improvement")+"<br>"+Ye(W.armies[i].taunt||"No comment.")+"</p>").join("")+"</div>"+tu(W.next)+ae("Careers","careers()")+" "+ae("Results","results()"))}function Ay(){let n=Wn("records"),e=new Date().toLocaleDateString(),t=n.filter(s=>s.day===e),i=t.filter(s=>s.win).length;St("School report","<small>"+Ye(e)+"</small><h2>"+i+" wins from "+t.length+" matches</h2><p>Daily challenge \xB7 Win with at least one "+Xr[new Date().getDate()%15]+" unit. "+(t.some(s=>s.challenge)?"\u2713 Complete":"In progress")+"</p><div class=mode>Achievements \xB7 "+[n.length&&"First bell",n.some(s=>s.win)&&"First win",n.some(s=>s.sweep)&&"Clean sweep",n.length>=10&&"Perfect attendance"].filter(Boolean).join(" \xB7 ")+"</div><p>Head to head on this browser</p>"+[...new Set(n.map(s=>s.rival))].map(s=>"<p>"+Ye(s)+" \xB7 "+n.filter(r=>r.rival===s&&r.win).length+" W / "+n.filter(r=>r.rival===s&&!r.win&&!r.draw).length+" L</p>").join("")+n.slice(0,40).map(s=>"<div class=prize>"+Ye(s.day+" \xB7 "+s.rival)+"<b>"+(s.win?"W":s.draw?"D":"L")+" \xB7 "+Ye(s.map)+"</b></div>").join(""))}function Cy(){if(W.viewer)return;let n=Wn("records"),e=(W.solo?W.run:W.code)+"-"+W.turn;if(n.some(a=>a.id===e))return;let t=W.side,i=W.armies[t],s=He.result.winner===t,r=new Date;kr("records",[{id:e,win:s,draw:He.result.winner<0,day:r.toLocaleDateString(),challenge:s&&i.list.some(a=>qt(i,a[0]).f===r.getDate()%15),sweep:s&&He.result.alive[t]>=i.list.length,rival:W.names[1-t],map:Yn[W.state.map]},...n])}function c0(){St("Match room","<p>"+[0,1].map(n=>Ye(W.names[n])+" \xB7 "+Ye(W.reactions?.[n]||"No reaction")).join("<br>")+'</p><div class="row wrap">'+["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"].map((n,e)=>ae(n,"react("+e+")")).join("")+ae("Refresh","react(-1)")+"</div><p>Start a synchronised replay. Anyone signed in with your invite can view both armies and match messages for 15 minutes.</p>"+ae("Start screening and copy link","screening()","primary"))}async function Ry(n){let e=await xn(n<0?"get":"react",{code:W.code,turn:W.turn,reaction:["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"][n]});W.reactions=e.reactions,c0()}async function Iy(){let n=await xn("screen",{code:W.code,turn:W.turn});await navigator.clipboard.writeText(location.origin+location.pathname+"#screen-"+n.invite),al(),_e("speed").value=2,Or=1,t0(),ft("Invite copied \xB7 15 minutes")}var h0={tint:["Team","Sunset","Lime","Purple"],hair:["Plain","Spikes","Bun","Fringe"],eyes:["Plain","Glasses","Visor","Monocle"],gear:["Basic","Cape","Backpack","Headphones"],build:["Regular","Tall","Stocky","Big head"],gait:["Walk","Skip","Waddle","Glide"],mind:["Adaptive","Flanker","Protector","Tactician"],gift:["None","Shield","Sprint","Heal"],bonus:["None","Slow","Stun","Launch"]};async function Py(){await navigator.clipboard.writeText(JSON.stringify(sl())),ft("Design copied. Paste it into Import on another laptop.")}function Ly(){try{let n=Vs(JSON.parse(_e("blueprint").value));ol(n),eu()}catch{ft("Paste a valid design")}}function ol(n){kr("custom",n),kr("closet",[n,...Wn("closet").filter(e=>e.name!==n.name)]),yt==="deploy"&&(xi(),Se.custom=n,Qh(16))}function Dy(){let n=Wn("closet")[+_e("closet").value-1];n&&(ol(n),eu())}function Uy(){let n=sl();if(Vs(n),ol(n),yt==="deploy"){ft("Saved. Use Training in the lobby creator to keep this formation.");return}let e=Ur(),t=Ur();e.list=[[-1,5,0,0]],t.list=[[4,5,0,0],[1,7,2,0]],Gn({solo:!0,run:crypto.randomUUID(),state:pl(0,7,5e3),turn:1,latest:1,code:"SOLO",names:["Training","Practice"],side:0,teams:[e,t],locked:[!1,!1],armies:[null,null]}),$d()}function Ny(){Mt.rate=su=+_e("fps").value==0?24:+_e("fps").value==1?40:60,Mt.potato=+_e("potato").value,mi=Mt.potato==="1",Mt.optimise=+_e("auto").value,ru=Mt.optimise!=="0",Pr(Ni||mi,mi),bt=!0}Object.assign(window,{cameraPlan:Hd,act:uy,refreshPrep:hy,catalogue:fy,filterUnits:au,starUnit:dy,recruit:py,commandPanel:yy,selectBox:my,subsetAll:by,editSquad:gy,library:l0,restore:_y,keepArmy:xy,recall:vy,focusMode:My,school:Sy,setSchool:wy,careers:Ty,archive:Ay,headline:Ey,social:c0,react:Ry,screening:Iy,shareUnit:Py,importUnit:Ly,dress:Dy,trial:Uy,graphics:Ny,desk:iu,inspectUnit:iy,markTime:sy,shareTime:ry,step:s0,light:oy,cuts:ty,jump:ny,awards:ay,closeBox:zt,home:Pa,account:jh,ladder:Bd,guide:yv,joinBox:zd,rooms:kd,creator:eu,preferences:Fd,qualityToggle:Mv,configure:Kh,createRoom:Ev,changeMode:Tv,openRoom:Ko,copyRoom:Cv,login:bv,continueLogin:Od,copyKey:wv,logout:Sv,chooseFaction:Pv,formationChange:Lv,orderChange:Dv,undoArmy:qd,redoArmy:Yd,eraseMode:Uv,toolsBox:il,switchFac:Qh,switchTeam:Zd,mirrorTeam:Nv,chooseUnit:Xd,autoFill:Fv,ordersBox:Xv,confirmBattle:$d,turnGroup:Ov,mirrorGroup:kv,gapGroup:Bv,copySquad:zv,clearArmy:Vv,resetView:Hv,saveArmy:Gv,loadArmy:Wv,saveOrders:qv,saveRecruit:Yv,worldMap:$v,submitArmy:Zv,nextRound:Jv,results:nu,restart:t0,toggle:e0,seekTo:Vr,setSpeed:jv,setCamera:rl,followUnit:Kv,bars:Qv,freeView:al});Pa();requestAnimationFrame(n0);Mt.pdToken?xn("getUser").then(n=>{gi=n,yt==="home"&&!In.open&&(Pa(),Ld())}):Ld();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
