(()=>{var Tt=n=>n>=22?18:14,i0=["School Playground","Shopping Centre","School Hall","Rooftop Rumble","Beach Excursion","Giant Staffroom","School Camp","Australian Outback","Medieval Castle","Trampoline Park","Airport","School Car Park"],au=["Swings knock passing units aside","Escalators pull units up the central aisles","The stage collapses after 12 seconds","Mind the gaps between roofs","Waves pull teams toward the sea","Coffee spills erupt around the tables","Tree falls scatter nearby squads","Emus stampede through the centre","The castle gate gives way after 10 seconds","Bounce pads launch units","Conveyors move units sideways","Traffic sweeps along the central lane"],s0=["Regional Director","Inspector","Infinite Photocopier","Relief Teacher","School Bus","Megachicken","Curriculum Coordinator","Giant Kindergarten Teacher","IT Overlord","Education Minister"],ou=["Calls principals","Silences abilities","Copies allies","Changes role","Ploughs through crowds","Hatches chicks","Scrambles rivals","Throws squads","Hijacks bots","Cuts next budget"],r0=["School Wars","King of the Hill","Protect the Principal","Mystery Army","Evolution","Boss Rush","Battle Royale","Auction","Defend the School","Sudden Death","Clone Wars","Underdog","Draft"],lu=["Claim 54 districts. Take turns choosing a target. Save your formation for defence. A final showdown on day two decides the championship.","Hold the centre for 15 seconds or lead on time.","Keep your gold-crowned Principal alive.","Your roster is drawn at lock-in. Placement and orders stay yours.","Survivors earn health and power. Reuse their unit type and slot.","Boss waves join both sides every 12 seconds. Survive longer than your rival.","Two roaming computer patrols attack both schools.","Bid on four elite recruits. Only the winner can deploy each lot. Basic staff stay available.","Blue defends the school for 45 seconds. Red must knock down the keep.","The safe zone shrinks every second.","Choose one unit type and fill your ranks.","Each consecutive defeat grants an extra 350 credits.","Alternate picks from a shared pool. Deploy only your three chosen types."];function cu(n){return n.revision=0,n.picks=[[],[]],n.bids=[0,0],n.actor=(n.round-1)%2,n.phase="",n.mode===4&&(n.round===1&&(n.lands=Array.from({length:54},(e,t)=>t%9===0?0:t%9===8?1:-1),n.build=[[],[]],n.garrisons={},n.started=Date.now(),n.last=n.started),n.phase="attack",n.target=-1),(n.mode===16||n.mode===11)&&(n.phase=n.mode===16?"draft":"bid",n.pool=Array.from({length:10},(e,t)=>n.mode===16?(n.round*13+t*7)%60:90+(n.round+t)%10),n.offer=0,n.lot=0),n}function hu(n,e,t,i=Date.now()){let s=structuredClone(n);if(!s.phase||e!==s.actor||!Number.isInteger(t))throw Error("Wait for the other school.");if(s.phase==="attack"){if(t===54){if(i-s.started<864e5)throw Error("Championship opens after 24 hours.");s.final=!0,s.map=30}else{if(t<0||t>=54||s.lands[t]===e)throw Error("Choose a neutral or rival district.");s.target=t,s.map=(t+22)%zn.length}for(let r of[0,1])s.bank[r]=Math.min(2400,s.bank[r]+Math.max(0,Math.floor((i-s.last)/6e5))*(25+s.build[r].length*5));s.last=i,s.phase=""}else if(s.phase==="draft"){if(!s.pool.includes(t))throw Error("Pick from the pool.");s.pool.splice(s.pool.indexOf(t),1),s.picks[e].push(t),s.pool.length===4&&(s.phase="")}else if(t===0)s.offer&&(s.picks[1-e].push(s.pool[s.lot]),s.bids[1-e]+=s.offer),s.offer=0,++s.lot===4&&(s.phase="");else if(t===1&&s.bids[e]+s.offer+50<=s.budget-200)s.offer+=50;else throw Error("Pass or keep 200 for deployment.");return s.actor=1-e,s.revision++,s}function Us(n,e,t){return n.edition!==13&&t>=90?!1:n.mode===16||n.mode===11&&t>=90?n.picks[e].includes(t):!0}var kr=["School staff","Students","Australia","Medieval","Ancient","Nordic","Fantasy","Undead","Pirates","Prehistoric","Future","Animals","Modern","Divine","Secret","Buildings","Custom","Warband","Science Fair","Mythic","Playground","Staffroom","Legends"],Ls=[[82,15,1.05,2.4,9,.85,70,"Front line"],[172,19,1.25,1.53,12,1.06,145,"Guard"],[58,18,5.5,1.82,15,.9,130,"Long range"],[76,12,4.6,1.8,13,.95,160,"Heals allies"],[315,40,1.7,1.35,17,1.48,315,"Heavy push"],[80,23,1.1,3.65,9,.88,125,"Rush"],[85,24,4.7,1.6,20,1,215,"Area burst"],[160,15,3.1,1.42,14,1.1,250,"Summons allies"],[245,0,0,0,20,1,65,"Blocks movement"],[165,18,6,0,15,1,190,"Watch tower"],[120,13,4,0,16,1,145,"Healing shrine"],[60,55,1,0,1,1,60,"One-use trap"],[220,0,0,0,60,1,245,"Recruitment hall"],[550,16,5,0,16,1.5,0,"Keep"],[185,0,0,0,20,1,110,"Protective field"],[95,0,0,0,20,1,95,"Income next round"],[74,21,1.1,2.7,10,.86,150,"Leaps to back line"],[160,26,1.35,2.25,14,1.28,235,"Charges & tramples"],[120,30,10,.75,30,1.38,230,"Siege lob"],[130,14,1.25,2.5,8,1.05,180,"Whirlwind"],[76,18,5,1.6,15,.98,175,"Chain zap"],[62,72,.9,3.1,1,.92,120,"Explodes"],[78,17,5,1.6,14,.95,155,"Freezes"],[110,8,4.5,1.6,15,1,160,"Shields allies"],[80,24,1,2.2,9,.8,140,"Teleports"],[84,17,4.2,1.8,13,.92,150,"Pulls enemies"],[95,16,1.1,2.4,10,.9,140,"Rages when hurt"],[72,10,4.4,1.7,26,.95,165,"Poison cloud"],[380,34,1.5,1.1,18,1.6,340,"Ground stomp"],[120,15,3.6,1.9,14,1,150,"Whistle stun"]],a0=[["PE Coach","School Nurse","Principal","Art Teacher"],["Class Clown","Prefect","Tablet Kid","Exchange Student"],["Bin Chicken","Kangaroo","Emu","Outback Giant"],["Squire","Royal Guard","Court Jester","Queen"],["Runner","Legionnaire","Oracle","Colossus"],["Raider","Shield Bearer","Storm Caller","Frost Giant"],["Goblin","Forest Sprite","Wizard","Dragon"],["Skeleton","Spectre","Necromancer","Bone Giant"],["Deckhand","Parrot","Captain","Sea Monster"],["Gatherer","Raptor","Stone Caller","Mammoth"],["Mini Bot","Hover Drone","Mechanic","Mech"],["Chicken","Cheetah","Gorilla","Elephant"],["Courier","Rescuer","Medic","Sky Drone"],["Cherub","Guardian","Thunder God","Titan"],["Rubber Duck","Printer Jam","Giant Stapler","The Superintendent"],["Barricade","Bell Tower","Shrine","Glue Trap","Staff Tent","Force Field","Treasury"]],o0=[[5,3,4,6],[0,1,2,5],[0,5,2,4],[0,1,2,7],[5,1,3,4],[0,1,6,4],[0,3,6,4],[0,5,7,4],[0,5,2,6],[0,5,6,4],[0,2,3,4],[0,5,1,4],[5,1,3,2],[3,1,6,4],[0,6,4,7],[8,9,10,11,12,14,15]];function Br(n,e,t,i,s,r,a,o=0){let[,,,,c,,l,h]=Ls[t];return{name:n,f:e,r:t,hp:i,dmg:s,speed:r,size:a,cd:c,cost:l,trait:h,range:Ls[t][2],look:o}}var nt=[...a0.flatMap((n,e)=>n.map((t,i)=>{let s=o0[e][i],[r,a,,o,,,]=Ls[s],c=Ls[s][5],l=Br(t,e,s,r+e%3*5,a+(s<8?e%3:0),o,c,i);return l.cost+=5*(e%3),l})),...[["Ninja",17,16,74,21,2.7,.86,140],["Berserker",17,19,130,14,2.5,1.05,195],["Jousting Knight",17,17,190,28,2.25,1.3,205],["Trebuchet",17,18,150,40,.7,1.42,200],["Volcano Kid",18,21,55,58,3,.92,150],["Tesla Teacher",18,20,76,17,1.6,.98,185],["Ride-on Mower",18,17,185,26,2.5,1.25,180],["Balloon Launcher",18,18,120,32,.85,1.3,170],["Frost Witch",19,22,85,21,1.6,.95,140],["Bubble Monk",19,23,110,8,1.6,1,160],["Blink Imp",19,24,85,24,2.2,.8,145],["Stone Giant",19,28,380,34,1.1,1.6,310],["Yo-yo Kid",20,25,84,17,1.8,.92,150],["Sugar Rush Kid",20,26,95,16,2.4,.9,140],["Stink Bomber",20,27,72,10,1.7,.95,155],["Hall Monitor",20,29,120,15,1.9,1,150],...["Substitute Teacher","Kindergarten Teacher","IT Technician","Deputy Principal","Canteen Lady","Librarian","Union Rep"].map((n,e)=>[n,21,[0,7,2,1,2,4,1][e],e===0?85:140,16,2,.98,[65,245,180,185,155,190,175][e]])].map(([n,e,t,i,s,r,a,o],c)=>{let l=Br(n,e,t,i,s,r,a,c%4);return l.cost=o,l})];nt.push(...s0.map((n,e)=>({...Br(n,22,[4,2,1,4,17,7,2,28,20,4][e],510+e*12,39,1.55,1.85,e%4),boss:e+1,cost:750+25*e,trait:ou[e]})));var uu=67,ru=Br("Keep",15,13,550,16,0,1.5),Aa=["Advance","Hold","Left flank","Right flank","Weakest","Largest","Guard","Retreat","Delay 5s"],nl=["None","Healing rain","Speed surge","Reinforcements","Duck drop"],zn=["Green Commons","Old Town","Glacier Gap","Sun Temple","Lava Run","Pine Hollow","Sky Islands","Grand Arena","Port Royale","Neon Plaza","Westside High","The Arcade","Red Centre","Staffroom","Twin Castles","Frozen Lake","Lava Crater","Muddy Oval","Cliffside Bridge","Thunder Plains","Jungle Ruins","Moon Base",...i0],Ds=15,l0=[{zones:[[0,0,4.3,"ice"],[-7,-4.5,1.6,"ice"],[7,4.5,1.6,"ice"]],blocks:[[-2.6,-5.8,.7],[2.6,5.8,.7]]},{zones:[[0,-4.3,1.7,"lava"],[0,4.3,1.7,"lava"],[-5.5,.6,1.15,"lava"],[5.5,-.6,1.15,"lava"]],blocks:[[0,0,.9]]},{zones:[[-2.5,-3,1.9,"mud"],[2.5,3,1.9,"mud"],[0,0,1.5,"mud"],[-7,4,1.4,"mud"],[7,-4,1.4,"mud"]],blocks:[]},{zones:[[0,-5.3,2.3,"pit"],[0,5.3,2.3,"pit"]],blocks:[],wind:!0},{zones:[],blocks:[[-2,-4,.8],[2,4,.8],[0,0,.6]],storm:!0},{zones:[[-3,4.6,1.5,"mud"],[3,-4.6,1.5,"mud"]],blocks:[[-1.8,-1.6,.6],[1.8,1.6,.6],[-1.8,3,.6],[1.8,-3,.6],[0,-6,.75],[0,6,.75]]},{zones:[],blocks:[[-2.5,-2.2,.9],[2.5,2.2,.9]],moon:!0}],fi=["Skirmish","League","Siege","Conquest",...r0],il=["No upgrade","Research","Fortify","Supply"],fu=["Crown","Headband","Horns","Wizard hat"];function Ns(n){if(!n||!Number.isInteger(n.r)||n.r<0||n.r>7||![0,1,2,3].includes(n.look))throw Error("Choose a valid custom role.");for(let[t,i,s]of[["hp",40,360],["dmg",8,48],["speed",1,4],["size",.7,1.6]])if(!Number.isFinite(n[t])||n[t]<i||n[t]>s)throw Error("Invalid recruit stats");let e=Br(String(n.name||"Recruit").slice(0,20),16,n.r,n.hp,n.dmg,n.speed,n.size,n.look);e.cost=Math.ceil((40+n.hp*.49+n.dmg*3+n.speed*15+n.size*15+[0,26,60,80,50,15,95,140][n.r])/5)*5;for(let t of["tint","hair","gear","build","gait","mind","gift","bonus","eyes"])e[t]=Number.isInteger(n[t])&&n[t]>=0&&n[t]<=3?n[t]:0;return e.cost+=(e.gift?80:0)+(e.bonus?65:0)+(e.mind?25:0),e}function zr(n){if(n>=22){let s=n-22,r=[],a=[];for(let o of[-1,1]){for(let c of[-4,4])r.push({x:o*(s===8?1:2.7),z:c,r:s===8?1.28:.74});[3,7,9,5].includes(s)&&a.push({x:o*4,z:o*2,r:1.42,k:s===3?"pit":s===9?"ice":"mud"})}return{blocks:r,zones:a,river:s===8,lanes:[0],wind:s===3}}if(n>=Ds){let s=l0[n-Ds];return{river:!1,lanes:[-5,0,5],blocks:s.blocks.map(([r,a,o])=>({x:r,z:a,r:o})),zones:s.zones.map(([r,a,o,c])=>({x:r,z:a,r:o,k:c})),storm:!!s.storm,wind:!!s.wind,moon:!!s.moon}}let e=[],t=[2,4,6,8,14].includes(n),i=n===14?[0]:n===6?[-5,5]:[-5,0,5];for(let s of[-1,1])if(!t)for(let r=0;r<(n===7?1:3);r++)e.push({x:s*(1.6+(n+r)%3*.42),z:s*([-5,-1,4][r]+n%3-1),r:n===1||n===10?1.02:.72});return{river:t,lanes:i,blocks:e,zones:[]}}function kt(n,e,t){return n===23||n===24?Math.abs(e)<4&&Math.abs(t)<4?.54:0:[0,3,5,12,20].includes(n)?Math.max(0,1.25-Math.abs(Math.abs(e)-6)*.28-Math.abs(t-3)*.17):0}var Vr=["Standard","Low gravity","Everyone is enormous","Tiny armies","10\xD7 knockback","Explosive eliminations","Double speed","Random mutations","Zombie infection","Unlimited budget","Mystery modifier","One giant vs army","Reinforcement waves"],c0=["Tornado","Runaway bus","Volcano","Chicken invasion","Flash flood","UFO abduction","Lunch bell","Departmental inspection"];function sl(n=0,e=0,t=1800,i=!0,s=0,r=!1){if(!Number.isInteger(s)||!Vr[s])throw Error("Invalid modifier");if(!fi[n]||!zn[e]||![1e3,1800,3e3,5e3].includes(t))throw Error("Invalid rules");return cu({mode:n,careers:[{},{}],cuts:[0,0],streak:[0,0],map:e,budget:t,manual:!!i,rule:s,chaos:!!r,edition:13,surprise:n===7||r||s===10||s===7?crypto.getRandomValues(new Uint32Array(1))[0]:0,round:1,score:[0,0],bank:[0,0],tech:[0,0],fort:[0,0],lands:Array.from({length:24},(a,o)=>o%6===0?0:o%6===5?1:-1),target:8,done:!1})}var Ni=(n,e)=>n.rule===9?1e6:n.budget+n.bank[e]-(n.bids?.[e]||0)-(n.cuts?.[e]||0)+(n.mode===4?n.lands.filter(t=>t===e).length*35:0)+(n.mode===3?n.lands.filter(t=>t===e).length*45:0),Gt=(n,e)=>e===-1?Ns(n.custom):nt[e],os=n=>n.list.reduce((e,[t])=>e+Gt(n,t).cost,0)+(n.perk?200:0);function rl(n,e,t){if(!n||!Array.isArray(n.list)||!n.list.length||n.list.length>(e.edition===13?96:80)||!Number.isInteger(n.power)||!Number.isInteger(n.perk)||!nl[n.power]||!il[n.perk]||!Number.isInteger(n.at)||n.at<1||n.at>40)throw Error("Choose 1\u201396 units and valid orders.");if(e.rule===11&&!t&&(!Array.isArray(n.list[0])||n.list.length!==1||!Gt(n,n.list[0]?.[0])?.speed))throw Error("Deploy one mobile giant on Blue.");if(!e.manual&&n.power||n.perk&&![1,3,4].includes(e.mode))throw Error("That upgrade is disabled.");if(e.phase)throw Error("Complete the pre-battle choices first.");if(e.mode===14&&new Set(n.list.map(s=>s[0])).size!==1)throw Error("Choose only one unit type.");let i=new Set;for(let s of n.list){if(!Array.isArray(s)||s.length!==4||!s.every(Number.isInteger))throw Error("Invalid formation.");let[r,a,o,c]=s,l=a*100+o;if(!Us(e,t,r)||!Gt(n,r)||!Aa[c]||a<4||a>Tt(e.map)||o<-7||o>7||i.has(l)||(e.mode===2||e.mode===6||e.mode===12&&!t)&&a===Tt(e.map)&&!o)throw Error("Check placement and remove overlaps.");i.add(l)}if(os(n)>Ni(e,t))throw Error("Over budget.");return{school:String(n.school||"").slice(0,24),logo:String(n.logo||"").slice(0,4),taunt:String(n.taunt||"").slice(0,90),squads:n.list.map((s,r)=>[0,1,2,3].includes(n.squads?.[r])?n.squads[r]:0),list:n.list,custom:n.list.some(s=>s[0]===-1)?Ns(n.custom):null,power:n.power,at:n.at,perk:n.perk}}function du(n,e,t,i={}){let s=JSON.parse(JSON.stringify(n));if(s.round++,t>=0&&s.score[t]++,[1,3,4].includes(n.mode))for(let r of[0,1]){let a=e[r],o=Ni(n,r)-os(a);s.bank[r]=Math.min(850,Math.floor(o*.25)+a.list.filter(c=>Gt(a,c[0]).r===15).length*125+(a.perk===3?300:0)+(t===r?75:125)),a.perk===1&&(s.tech[r]=Math.min(5,s.tech[r]+1)),a.perk===2&&(s.fort[r]=Math.min(5,s.fort[r]+1))}if(n.mode===1&&(s.done=Math.max(...s.score)>=3),n.mode===3){t>=0&&(s.lands[n.target]=t),s.done=[0,1].some(o=>s.lands.filter(c=>c===o).length>=13)||s.round>24;let r=s.lands.map((o,c)=>({t:o,i:c})).filter(o=>o.t===-1),a=r.length?r:s.lands.map((o,c)=>({t:o,i:c})).filter(o=>o.t!==(t<0?n.round%2:t));s.target=a[n.round*7%a.length].i,s.map=s.target%Ds}if(n.edition===13){for(let r of[0,1])s.cuts[r]=e[1-r].list.some(a=>a[0]===99)?150:0,s.streak[r]=t===1-r?n.streak[r]+1:0,n.mode===15&&(s.bank[r]=Math.min(1750,s.streak[r]*350)),n.mode===4&&(t===r&&n.target>=0&&(s.garrisons[n.target]=e[r].list.filter(a=>a[0]>=0&&a[0]<60).slice(0,4).map(a=>a[0]),s.lands[n.target]=r,s.build[1-r]=s.build[1-r].filter(a=>a!==n.target),s.build[r].push(n.target)),s.bank[r]+=s.build[r].reduce((a,o)=>a+[80,55,35][o%3],0),s.done=!!n.final||s.lands.filter(a=>a===r).length>=48||!!s.done);for(let r of i.roster||[]){let a=s.careers[r.i][r.key]??={name:r.name,kos:0,played:0,alive:0,deaths:0};a.played++,a.kos+=r.kills,a.alive=r.hp?a.alive+1:0,r.hp||a.deaths++,r.rival&&(a.rival=r.rival)}n.final&&(s.champion=t),s.done||cu(s)}return s}var Ps=(n,e)=>Math.max(-e,Math.min(e,n)),Ui=n=>Math.round(n*1e3)/1e3;function pu(n,e,t=!0){let i=(n.surprise||0)+9931+n.round*397+n.map*31,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,{river:r,lanes:a,blocks:o,zones:c,storm:l,wind:h,moon:u}=zr(n.map),d=[],f=[],g=[],y=[],m=[],p=[],E=[],R=[0,0],S=F=>F?1:-1,N=n.rule===10?[1,2,3,4,5,6,7,8,11,12][Math.floor(s()*10)]:n.rule||0,I=[],L=[],w=[],x=[],_=[],b=n.edition===13,P=[0,0],D=[],O=n.edition>=8,J=(F,Q,Z=2,U=-1)=>{t&&I.push({tick:T,label:F,id:Q.id,x:Q.x,z:Q.z,rank:Z,kind:U})},B=0,T=0,k=-1,ne="Time limit",ie=0;function me(F,Q,Z,U,A=0){let ee=Math.round(Q.hp*(1+n.fort[F]*.06));if(Q.speed){let v=N===2?1.65:N===3?.55:N===7?.55+s()*1.25:1;Q={...Q,size:Q.size*v,speed:Q.speed*(N===6?2:N===7?.6+s()*1.4:1),dmg:N===7?Math.round(Q.dmg*v):Q.dmg},N===11&&!F&&!T&&(ee*=12,Q.size*=2.6,Q.dmg*=5,Q.range+=2)}g.push({...Q,i:F,id:g.length,x:Z,z:U,start:Z,order:A,hp:ee,max:ee,next:T+Math.floor(s()*6),vx:0,vz:0,damage:0,kills:0,born:T,dir:F?-1:1,face:F?-1.571:1.571,y:0,vy:0,skill:0,rush:0,jump:null})}for(let F=0;F<2;F++){if(n.mode===4&&n.lands[n.target]===F)for(let[Z,U]of(n.garrisons[n.target]||[]).entries())me(F,nt[U],S(F)*13,-6+Z*4,6);n.mode===6&&me(F,{...nt[2],leader:!0,hp:410,speed:.55},S(F)*Tt(n.map),0,1),n.mode===12&&!F&&me(F,{...ru,hp:850},-Tt(n.map),0),n.mode===2&&me(F,ru,S(F)*Tt(n.map),0);let Q={};for(let[Z,[U,A,ee,v]]of e[F].list.entries()){if(!b){me(F,Gt(e[F],U),S(F)*A,ee,v);continue}n.mode===7&&(U=Math.floor(s()*60));let M=Gt(e[F],U),z=Q[U]=(Q[U]||0)+1,te=U+"."+z,oe=n.careers[F][te],se=oe?.alive||0,Ce=["Darren","Jules","Bev","Kiran","Val","Lee","Kim","Sam","Jess","Gus","Mel","Jo","Ash","Rory","Kit","Ali"][(U*11+z*5+F*3+n.map%2+32)%16],Me=1+Math.min(5,se)*(n.mode===8?.16:n.mode===4?.045:0),we=M.mind||(z+U+F)%4;me(F,{...M,key:te,title:oe?.name||Ce+" the "+M.name,veteran:se,mind:we,squad:e[F].squads?.[Z]||0,hp:Math.round(M.hp*Me),dmg:Math.round(M.dmg*Me)},S(F)*A,ee,v),M.boss&&J(M.name+" enters the arena",g.at(-1),6)}}let xe=(F,Q)=>(F.x-Q.x)**2+(F.z-Q.z)**2;function Le(F,Q,Z,U=4){t&&p.push([T,F.x,F.z,Q.x,Q.z,F.i,Z,U])}function ae(F,Q){if(n.mode===9&&T%120===1&&g.length<220)for(let Z of[0,1]){let U=nt[90+(n.round+Math.floor(T/120)+Z)%10];me(Z,U,S(Z)*8,0),J("Boss wave \xB7 "+U.name,g.at(-1),7)}if(n.mode===10)for(let Z of[-1,1]){let U={x:Math.sin(T*.04)*6*Z,z:Z*(6-T%120*.1)};if(t&&D.push({...U,side:Z,tick:T}),T%8===0)for(let A of pe(Q,U,6))he(A,24),A.vz-=Z*.4}n.map===30&&T===100&&J("Gates open",{x:0,z:0},6),n.map===24&&T===120&&J("Stage collapse",{x:0,z:0},7);for(let Z of Q){if(!Z.hp)continue;if(n.mode===13&&T%5===0&&Math.hypot(Z.x,Z.z)>Math.max(1,17-T*.04)&&he(Z,14),Z.speed){if(Z.mind&&T%4===0&&E.some(([M,z,te])=>M-T<7&&xe(Z,{x:z,z:te})<3)&&(Z.vz+=Z.z>0?-.45:.45),(Z.leader||Z.boss||Z.veteran>=3)&&T%65===0)for(let M of pe(F[Z.i],Z,9))M.rush=T+9;let v=Math.abs(Z.x)<2;n.map===22&&v&&Math.abs(Z.z-3*Math.sin(T*.15))<.7&&(Z.vx+=.33*Math.sign(Z.x||1)),n.map===23&&v&&(Z.vz+=.07*Math.sign(Z.x||1)),n.map===24&&T===120&&Math.abs(Z.x)<4&&(Z.vy=.65,he(Z,32)),n.map===26&&T%80<14&&(Z.vz+=.105),n.map===27&&T%60===0&&Math.abs(Z.x)<4&&(he(Z,19),Z.vy=.48,Le(Z,Z,7)),n.map===28&&T%65===0&&v&&(Z.stun=T+13,he(Z,13)),(n.map===29||n.map===33)&&Math.abs(Z.z-(T%80*.2-8))<.4&&v&&(Z.vx+=.6,Z.vy=.38,he(Z,10)),n.map===30&&v&&T<100&&(Z.x=S(Z.i)*2),n.map===31&&!Z.y&&T%20===0&&(Z.vy=.69,Z.vx+=Z.dir*.48),n.map===32&&Math.abs(Z.z)<2&&(Z.vx+=.1*Math.sign(Z.z||1))}if(Z.gift&&T%56===1&&(Z.gift===1&&(Z.shield=35),Z.gift===2&&(Z.rush=T+18),Z.gift===3))for(let v of pe(F[Z.i],Z,6))v.hp=Math.min(v.max,v.hp+15);if(Z.bonus&&T%74===4)for(let v of pe(F[1-Z.i],Z,10))Z.bonus===1&&(v.slow=T+20),Z.bonus===2&&(v.stun=T+6),Z.bonus===3&&(v.vy=.45);if(!Z.boss||Z.quiet>T||Z.stun>T||T%65!==16)continue;let U=F[1-Z.i].filter(v=>v.hp&&v.speed).sort((v,M)=>xe(Z,v)-xe(Z,M));if(!U[0])continue;let ee=v=>{g.length<222&&me(Z.i,v,Z.x,Z.z)};switch(J(Z.name+" \xB7 "+ou[Z.boss-1],Z,5),Le(Z,Z,8),Z.boss){case 1:ee(nt[2]);break;case 2:for(let v of U.slice(0,8))v.skill=v.quiet=T+32;break;case 3:{let v=pe(F[Z.i],Z,36).find(M=>!M.boss&&M.speed);v&&ee({...v,key:null,hp:v.max,threat:null,target:null,dead:null});break}case 4:{let v=nt[Math.floor(s()*60)];Z.r=v.r,Z.range=v.range,Z.dmg=v.dmg*2,Z.speed=v.speed,Z.f=v.f;break}case 5:Z.rush=T+34,Z.vx=-S(Z.i)*2;break;case 6:for(let v=0;v<4;v++)ee(nt[44]);break;case 7:for(let v=0;v+1<Math.min(10,U.length);v+=2){let M=U[v],z=U[v+1];[M.x,z.x]=[z.x,M.x],[M.z,z.z]=[z.z,M.z]}break;case 8:for(let v of pe(U,Z,9))$(v,Z,22,2.4);break;case 9:{let v=U.find(M=>M.f===10);v&&g.length<222&&(ee(nt.find(M=>M.name===v.name)||nt[40]),he(v,v.hp));break}}}}function $(F,Q,Z,U=0,A=Q){if(F.hp<=0)return;(u||N===1)&&(U*=1.5),N===4&&(U*=10),O&&Q.size>=1.45&&Q.speed&&F.speed&&xe(Q,F)<7&&T>=(Q.toss||0)&&(Q.toss=T+50,U+=2.3,t&&(F.throws??=[]).push({tick:T,k:Q.id}),J(Q.name+" throws "+F.name,F,6));let ee=Math.max(1,Math.round(Z*(1+n.tech[Q.i]*.065)*(F.guard?.65:1)*(F.r===1?.84:1)));if(F.shield>0){let M=Math.min(F.shield,ee);if(F.shield-=M,ee-=M,!ee){F.hit=T;return}}t&&L.push([T,Q.id,F.id,Math.min(ee,F.hp)]),b&&F.i!==Q.i&&(F.threat=Q.id),Q.damage+=Math.min(ee,F.hp),F.hp=Math.max(0,F.hp-ee),F.hit=T;let v=Math.sqrt(xe(F,A))||1;if(F.speed&&(F.vx+=U*(F.x-A.x)/v/F.size,F.vz+=U*(F.z-A.z)/v/F.size,U>.3&&(F.vy=Math.min(N===1||N===4?.95:u?.8:.55,Math.max(F.vy,U*.3/F.size)))),!F.hp){if(b&&(F.leader||F.boss||F.name==="Principal"))for(let M of g)M.i===F.i&&M.hp&&M.speed&&xe(M,F)<15&&(M.vx+=S(M.i)*.6,M.stun=T+6);Q.kills++,F.dead=T,m.push([T,Q.id,F.id]),ie++}}let pe=(F,Q,Z)=>F.filter(U=>U.hp>0&&xe(U,Q)<Z);function he(F,Q,Z=-2){F.hp<=0||(t&&L.push([T,Z,F.id,Math.min(F.hp,Q)]),F.hp=Math.max(0,F.hp-Q),F.hit=T,F.hp||(F.dead=T,m.push([T,Z,F.id]),ie++))}let G=F=>c.find(Q=>xe(F,Q)<Q.r*Q.r),Ae=F=>{let Q=G(F);return Q?.k==="mud"?.5:Q?.k==="ice"?1.15:1};function qe(F,Q,Z,U){if(F.r===17)if(F.rush>T){F.rush=0,Le(F,Q,9,6);for(let A of pe(Z,Q,1.8))A!==Q&&$(A,F,Math.round(F.dmg*.8),1.3);$(Q,F,F.dmg*2+Math.floor(s()*6),2.3)}else $(Q,F,F.dmg+Math.floor(s()*4),.35);else if(F.r===18){let A=T+6+Math.round(Math.sqrt(xe(F,Q))*.9);E.push([A,Q.x,Q.z,F]),Le(F,Q,5,A-T)}else if(F.r===19){Le(F,F,10);for(let A of pe(Z,F,(U+.35)**2))$(A,F,F.dmg+Math.floor(s()*3),.4)}else if(F.r===20){let A=[Q],ee=Q,v=F.dmg;Le(F,Q,6,3),$(Q,F,v,.12);for(let M=0;M<2;M++){let z=null,te=10.3;for(let oe of Z)oe.hp>0&&!A.includes(oe)&&xe(ee,oe)<te&&(te=xe(ee,oe),z=oe);if(!z)break;v=Math.round(v*.7),Le(ee,z,6,3),$(z,F,v,.12,ee),A.push(z),ee=z}}else if(F.r===21){Le(F,F,7,7);for(let A of pe(Z,F,6.5))$(A,F,F.dmg,1.7);F.hp=0,F.dead=T}else if(F.r===22)Le(F,Q,14,4),$(Q,F,F.dmg+Math.floor(s()*3),.1),Q.slow=T+45;else if(F.r===25){if(Le(F,Q,17,5),$(Q,F,F.dmg+Math.floor(s()*3),0),Q.speed&&Q.hp>0){let A=Math.sqrt(xe(F,Q))||1;Q.vx+=(F.x-Q.x)/A*.75/Q.size,Q.vz+=(F.z-Q.z)/A*.75/Q.size}}else F.r===26?($(Q,F,Math.round((F.dmg+Math.floor(s()*4))*(F.rage?1.6:1)),.2),F.rage&&(F.next=T+(F.cd>>1))):F.r===27?(d.push([T+60,Q.x,Q.z,F]),Le(F,Q,19,5),Le(Q,Q,24,65)):F.r===28?$(Q,F,F.dmg+Math.floor(s()*5),.6):$(Q,F,F.dmg+Math.floor(s()*4),.16)}let ht=F=>Math.round(F*100)/100;function $e(){t&&y.push(g.map(F=>[F.x,F.z,F.hp,F.dir,F.hit??-10,F.strike??-10,ht(F.face),ht(F.y),(F.jump?1:F.rush>T?2:0)|(F.rage?4:0)|(F.stun>T?8:0)|(F.slow>T?16:0)|(F.shield>0?32:0)]))}for($e(),T=1;T<=600;T++){let F=[[],[]];for(let U of g)U.hp>0&&F[U.i].push(U);if(N===12&&T%85===0&&T<360)for(let U of[0,1])for(let A=-2;A<=2&&g.length<(b?222:194);A++)me(U,nt[(T+A+7)%60],S(U)*13,A*2),A||J("Reinforcements arrive",g.at(-1),4);if(n.chaos&&T%68===28){let U=(Math.floor(s()*8)+n.round)%8,A=g.filter(ee=>ee.hp&&ee.speed);if(A.length){let ee=A[Math.floor(s()*A.length)];if(J(c0[U],ee,8,U),U===3)for(let v=0;v<20&&g.length<(b?222:194);v++)me(v%2,nt[44],S(v%2)*7,v%10-5);for(let v of A){let M=xe(ee,v)<16;U===0&&M&&(v.vx+=(ee.z-v.z)*.36+.3,v.vz+=(v.x-ee.x)*.36,v.vy=.78,v.stun=T+9),U===1&&Math.abs(v.z-ee.z)<1.6&&(v.vx+=2,v.vy=.65,he(v,25)),U===2&&M&&(Le(v,v,8,8),he(v,38)),U===4&&(v.vz+=1,v.slow=T+26),U===5&&v===ee&&(v.vy=1,v.hide=T+28,v.stun=T+28),U===6&&[1,20].includes(v.f)&&(v.vx=S(v.i)*2,v.rush=T+24,v.order=0),U===7&&[0,21].includes(v.f)&&(v.stun=T+22)}}}if(l){if(T%50===40){let U=F[0].concat(F[1]);if(U.length){let A=U[Math.floor(s()*U.length)];f.push([T+12,A.x,A.z]),Le(A,A,22,12)}}for(let U=f.length;U--;){let[A,ee,v]=f[U];if(A!==T)continue;f.splice(U,1);let M={x:ee,z:v,i:0};Le(M,M,23,6);for(let z of g)if(z.hp>0&&xe(z,M)<3){let te=Math.sqrt(xe(z,M))||1;z.speed&&(z.vx+=(z.x-ee)/te*.6,z.vz+=(z.z-v)/te*.6,z.vy=.45),he(z,35)}}}for(let U of[0,1]){let A=e[U];if(A.at*10===T){if(A.power===1)for(let v of F[U])v.hp=Math.min(v.max,v.hp+43),Le(v,v,3);if(A.power===2&&(R[U]=T+70),A.power===3)for(let v of[-2,0,2])me(U,nt[4],S(U)*13,v);if(A.power===4&&F[1-U].length&&F[U].length){let v=F[1-U][Math.floor(s()*F[1-U].length)],M=F[U][0];Le(M,v,4);for(let z of F[1-U])xe(v,z)<12&&$(z,M,68,1.05)}}for(let v=E.length;v--;){let[M,z,te,oe]=E[v];if(M!==T||oe.i!==U)continue;E.splice(v,1);let se={x:z,z:te,i:U};Le(se,se,7,6);for(let Ce of pe(F[1-U],se,4))$(Ce,oe,oe.dmg,.95,se)}for(let v=d.length;v--;){let[M,z,te,oe]=d[v];if(oe.i===U){if(T>=M)d.splice(v,1);else if(T%5===0)for(let se of pe(F[1-U],{x:z,z:te},2.6))$(se,oe,4,0,{x:z,z:te})}}let ee=F[U].filter(v=>v.r===14);for(let v of F[U])v.guard=ee.some(M=>xe(v,M)<12&&M!==v)}let Q=F.flat();b&&ae(F,Q);for(let U=0;U<Q.length;U++){let A=Q[T%2?U:Q.length-U-1];if(!A.hp)continue;if((A.r===7||A.r===12)&&T%66===0&&T<=330&&g.length<(b?222:194)&&me(A.i,nt[A.r===7?28:4],A.x,A.z+.4),A.jump){let[ue,ge,fe,Ve,Xe,mt]=A.jump,H=(T-ue)/ge;if(H>=1){A.x=Ui(Xe),A.z=Ui(mt),A.jump=null,A.y=A.vy=0,A.next=T+3,Le(A,A,8,5);for(let Te of pe(F[1-A.i],A,2.6))$(Te,A,Math.round(A.dmg*1.5),.55)}else A.x=Ui(fe+(Xe-fe)*H),A.z=Ui(Ve+(mt-Ve)*H),A.y=6.4*H*(1-H);continue}if(A.stun>T)continue;if(O&&A.f!==16&&T%72===18&&!(A.quiet>T)){let ue=F[1-A.i].filter(fe=>fe.hp&&fe.speed).sort((fe,Ve)=>xe(A,fe)-xe(A,Ve)),ge=ue[0];if(ge)switch(A.name){case"Principal":A.strike=T;for(let fe of pe(F[A.i],A,30))fe.rush=T+16;J("Principal \xB7 Motivational speech",A);break;case"PE Coach":A.rush=T+18;break;case"Class Clown":for(let fe of pe(ue,A,14))fe.stun=T+9;J("Class Clown \xB7 Look over here!",A);break;case"Substitute Teacher":s()<.45&&(A.vx=S(A.i)*1.6,J("Wrong classroom!",A));break;case"Kindergarten Teacher":for(let fe=-1;fe<=1&&g.length<(b?222:194);fe++)me(A.i,{...nt[4],name:"Tiny helper",size:.52,hp:28,dmg:7},A.x,A.z+fe*.5);break;case"IT Technician":{let fe=g.find(Ve=>!Ve.hp&&Ve.i===A.i&&Ve.f===10&&!Ve.reboot);fe&&g.length<(b?222:194)&&(fe.reboot=!0,me(A.i,nt.find(Ve=>Ve.name===fe.name),A.x,A.z),J("IT \xB7 Reboot complete",A,4))}break;case"Deputy Principal":ge.stun=T+19,ge.hide=T+19,J(ge.name+" sent to detention",ge,4);break;case"Canteen Lady":_.push({x:ge.x,z:ge.z,tick:T}),J("Slippery lunch!",ge,3,8);break;case"Librarian":for(let fe of ue.slice(0,4))fe.skill=T+36,fe.quiet=T+36;J("Quiet in the library",A);break;case"Union Rep":for(let fe of pe(F[0].concat(F[1]),A,25))fe.stun=T+12;J("Stop work meeting",A);break}}if(A.r===26&&!A.rage&&A.hp<A.max*.5&&(A.rage=!0,Le(A,A,18,8)),!A.dmg)continue;let ee=null,v=1/0,M=F[1-A.i];if(A.r===3||A.r===10)for(let ue of F[A.i])ue.hp>0&&ue.hp<ue.max&&xe(A,ue)<A.range**2&&ue.hp/ue.max<v&&(ee=ue,v=ue.hp/ue.max);if(!ee&&A.r!==10)for(let ue of M){if(!ue.hp||ue.hide>T)continue;let ge=xe(A,ue),fe=ge*(A.order===4?.3+ue.hp/160:A.order===5?1/ue.size**2:1);b&&(ue.id===A.threat&&(fe*=.56),A.mind===1&&ue.range>3&&(fe*=.55),A.mind===2&&g[ue.target]?.hp&&g[ue.target].range>3&&(fe*=.35),A.mind===3&&F[A.i][0]?.target===ue.id&&(fe*=.65)),fe<v&&(v=fe,ee=ue)}if(!ee)continue;b&&(A.target=ee.id);let te=A.order===1&&T<200||A.order===8&&T<50;if(A.r===16&&T>=A.skill&&!te){let ue=null,ge=6.25;for(let fe of M){let Ve=fe.hp>0?xe(A,fe):0;Ve>ge&&Ve<49&&(ge=Ve,ue=fe)}if(ue){let fe=Math.sqrt(ge),Ve=Ps(ue.x-(ue.x-A.x)/fe*.7,Tt(n.map)+.6),Xe=Ps(ue.z-(ue.z-A.z)/fe*.7,7.6);A.jump=[T,9,A.x,A.z,Ve,Xe],A.skill=T+75,A.face=Math.atan2(Ve-A.x,Xe-A.z),A.dir=Ve>A.x?1:-1;continue}}if(A.r===24&&T>=A.skill&&!te){let ue=ee;for(let fe of M)fe.hp>0&&xe(A,fe)<81&&fe.hp<ue.hp&&(ue=fe);ee=ue;let ge=Math.sqrt(xe(A,ee));ge>2.2&&ge<9&&(A.hide=T+12,Le(A,A,16,5),A.x=Ui(Ps(ee.x+(ee.x-A.x)/ge*.8,Tt(n.map)+.6)),A.z=Ui(Ps(ee.z+(ee.z-A.z)/ge*.8,7.6)),A.face=Math.atan2(ee.x-A.x,ee.z-A.z),A.skill=T+60,A.next=T+A.cd,A.strike=T,Le(A,A,16,5),$(ee,A,Math.round(A.dmg*1.6),.5))}if(A.r===23&&T>=A.skill){let ue=F[A.i].filter(ge=>ge.hp>0&&ge!==A&&!(ge.shield>0)&&xe(A,ge)<20&&ge.dmg).sort((ge,fe)=>ge.hp/ge.max-fe.hp/fe.max||ge.id-fe.id).slice(0,3);for(let ge of ue)ge.shield=60,Le(A,ge,15,5);ue.length&&(A.skill=T+60)}if(A.r===28&&T>=A.skill){let ue=pe(M,A,7);if(ue.length){A.skill=T+50,A.strike=T,Le(A,A,20,7);for(let ge of ue)$(ge,A,Math.round(A.dmg*.8),1.4),ge.stun=T+10}}if(A.r===29&&T>=A.skill){let ue=pe(M,A,13);if(ue.length>=2){A.skill=T+70,Le(A,A,21,8);for(let ge of ue)ge.stun=T+22}}if(A.r===17&&T>=A.skill&&!te){let ue=Math.sqrt(xe(A,ee));ue>2.6&&ue<9&&(A.rush=T+30,A.skill=T+95)}let oe=Math.sqrt(xe(A,ee)),se=A.range+.18*ee.size+Math.max(0,kt(n.map,A.x,A.z)-kt(n.map,ee.x,ee.z))*.6;if(oe<=se&&T>=A.next)if(A.next=T+A.cd,A.strike=T,A.i===ee.i)ee.hp=Math.min(ee.max,ee.hp+A.dmg*2),Le(A,ee,3);else if(A.r>=16)qe(A,ee,M,se);else if(Le(A,ee,A.r===6?2:1),A.r===11||A.r===6){for(let ue of M)xe(ue,ee)<(A.r===11?5:3)&&$(ue,A,A.dmg,.44);A.r===11&&(A.hp=0,A.dead=T)}else $(ee,A,A.dmg+Math.floor(s()*4),A.r===4?1.05:.16);if(!A.speed)continue;let Ce=ee.x,Me=ee.z;if((A.order===2||A.order===3)&&A.x*S(A.i)>1.3&&T<110&&(Ce=0,Me=A.order===2?-6:6),b){if(A.mind===1&&Math.abs(A.x)>4&&A.order===0&&(Me=A.id%2?4:-4),A.mind===2&&A.range>3&&A.hp<A.max*.45&&o.length){let ue=o[A.id%o.length];ue.gone||(Ce=ue.x+S(A.i),Me=ue.z)}A.mind===3&&A.hp<A.max*.24&&T<140&&(Ce=S(A.i)*10),n.mode===5&&Math.hypot(A.x,A.z)>2&&(Ce=0,Me=0),A.order===6&&T<90&&(Ce=S(A.i)*4,Me=Math.max(-7,Math.min(7,A.id%15-7)))}if(A.order===7&&A.hp<A.max*.3&&T<170&&(Ce=S(A.i)*13),r&&Math.abs(A.x)>1.1&&A.x*Ce<=0){let ue=a.reduce((ge,fe)=>Math.abs(fe-A.z)<Math.abs(ge-A.z)?fe:ge);Me=ue,Math.abs(A.z-ue)>1&&(Ce=S(A.x>0?1:0)*1.35)}else r&&Math.abs(A.x)<=1.1&&(Me=a.reduce((ue,ge)=>Math.abs(ge-A.z)<Math.abs(ue-A.z)?ge:ue));let we=Ce-A.x,tt=Me-A.z,_e=Math.sqrt(we*we+tt*tt)||1,Ue=A.order===1&&T<200||A.order===8&&T<50||A.order===6&&Math.abs(A.x-A.start)>3&&T<140;if((oe>se||n.mode===5&&Math.hypot(A.x,A.z)>2.6)&&!Ue){let ue=A.speed*.1*(R[A.i]>T?1.55:1)*(A.rush>T?2.6:1)*(A.slow>T?.4:1)*(A.rage?1.5:1)*(c.length?Ae(A):1);A.x+=we/_e*ue,A.z+=tt/_e*ue}Math.abs(we)>.08&&(A.dir=we>0?1:-1),t&&(we||tt)&&(A.face=Math.atan2(we,tt))}for(let U of Q){if(!U.hp||!U.speed||U.jump)continue;(U.vy||U.y)&&(U.y=Math.max(0,U.y+U.vy),U.vy=U.y?U.vy-(N===1?.035:.07):0),h&&U.speed&&(U.vz+=T%240<120?.012:-.012);let A=Math.abs(U.vx)+Math.abs(U.vz);O&&(T%4===0&&!(U.trip>T)&&!U.y&&g.some(v=>v.i===U.i&&v.dead&&T-v.dead<32&&xe(U,v)<.4)&&(U.trip=T+50,U.stun=T+6,U.vy=.25,U.vx=U.dir*.47,J(U.name+" trips over a teammate",U,3)),_.some(v=>T-v.tick<42&&xe(v,U)<3)&&(U.vx+=.21*U.dir,U.vz+=.11),U.y===0&&A>.16&&kt(n.map,U.x,U.z)>.2&&(U.vx+=Math.sign(Math.abs(U.x)-6)*Math.sign(U.x)*.13,U.vz+=Math.sign(U.z-3)*.1),A>.55&&(U.flight=Math.max(U.flight||0,A),U.stun=Math.max(U.stun||0,T+4)),Math.abs(U.x+U.vx)>Tt(n.map)+.6&&(U.vx*=-.75),Math.abs(U.z+U.vz)>7.6&&(U.vz*=-.75)),U.x+=U.vx,U.z+=U.vz;let ee=u?.72:c.length&&G(U)?.k==="ice"?.86:.55;U.vx*=ee,U.vz*=ee;for(let v of Q){if(U===v||!v.hp||Math.abs(U.x-v.x)>1.7||Math.abs(U.z-v.z)>1.7)continue;let M=(U.size+v.size)*.32,z=xe(U,v);if(z>=M*M)continue;let te=Math.sqrt(z)||.01,oe=(M-te)*(v.speed?.36:.88);O&&A>.65&&v.speed&&!(v.chain>T)&&(v.vx+=U.vx*.85,v.vz+=U.vz*.85,v.vy=.38,v.chain=T+8,he(v,7)),U.x+=oe*(U.x-v.x)/te,U.z+=oe*((U.z-v.z)/te||.09)}for(let v of o)if(!v.gone&&xe(U,v)<(v.r+.28)**2){O&&A>.38&&(U.vx*=-1.4,U.vz*=-1.4,U.vy=.32);let M=U.x-v.x,z=U.z-v.z+(U.z>=v.z?.18:-.18),te=Math.sqrt(M*M+z*z)||1;U.x=v.x+M/te*(v.r+.29),U.z=v.z+z/te*(v.r+.29)}for(let v of c)if(!(xe(U,v)>=v.r*v.r)&&(v.k==="lava"&&T%5===0&&he(U,5),v.k==="pit"))if(A>.26)he(U,U.hp,-1);else{let M=U.x-v.x,z=U.z-v.z,te=Math.sqrt(M*M+z*z)||1;U.x=v.x+M/te*(v.r+.02),U.z=v.z+z/te*(v.r+.02)}U.hp&&(r&&Math.abs(U.x)<1&&!a.some(v=>Math.abs(U.z-v)<1.35)&&(A>.33?(U.hp=0,U.dead=T,m.push([T,-1,U.id]),ie++):U.x=Math.sign(U.x||1)*1.02),U.x=Ui(Ps(U.x,Tt(n.map)+.6)),U.z=Ui(Ps(U.z,7.6)))}for(;B<m.length;){let[U,A,ee]=m[B++],v=g[ee];if(N===5){Le(v,v,8,6);for(let M of pe(g,v,5))M.vy=.5,M.vx+=(M.x-v.x)*.5,M.vz+=(M.z-v.z)*.5,he(M,32)}if(N===8&&A>=0&&v.speed&&g.length<(b?222:194)&&(me(g[A].i,nt[28],v.x,v.z),J("Infection spreads",v)),O){for(let M of o)!M.gone&&xe(M,v)<5&&(M.gone=!0,w.push({tick:T,x:M.x,z:M.z}),J("Property damage!",M,4));for(let M of[...a])r&&a.length>1&&Math.abs(v.x)<2&&Math.abs(M-v.z)<1.7&&(a.splice(a.indexOf(M),1),x.push({tick:T,z:M}),J("Bridge down!",{x:0,z:M},6))}}let Z=F.map(U=>U.reduce((A,ee)=>A+(ee.hp>0&&(n.mode===2?ee.r===13:ee.dmg||ee.r===12)?ee.hp:0),0));if(O)for(let U of g)U.born===T&&U.hp&&n.mode!==2&&U.dmg&&(Z[U.i]+=U.hp);if(n.mode===5){let U=F.map(A=>A.filter(ee=>ee.hp&&ee.speed&&xe(ee,{x:0,z:0})<9).length);U[0]!==U[1]&&P[+(U[1]>U[0])]++,t&&D.push([...P]),(Math.max(...P)>=150||T===600||(!Z[0]||!Z[1])&&P[0]!==P[1])&&(Z=[...P],T<600&&(Z[+(P[0]>P[1])]=0))}if(n.mode===6&&(Z=F.map(U=>U.find(A=>A.leader)?.hp||0)),n.mode===12&&(Z[0]=g[0].hp,T===450&&Z[0]&&(Z[1]=0)),T%2===0&&$e(),!Z[0]||!Z[1]||T===600){k=Z[0]===Z[1]?-1:Z[0]>Z[1]?0:1,(!Z[0]||!Z[1])&&(ne=n.mode===2?"Keep fell":"Last squad standing"),n.mode===5&&(ne="Hill control \xB7 "+P.map(U=>U/10+"s").join(" \u2013 ")),n.mode===6&&(ne="Principal protection"),n.mode===12&&(ne=Z[0]?"School defended":"School fell"),T%2&&$e();break}}let St=g.reduce((F,Q)=>F.damage>=Q.damage?F:Q);return{result:{...b?{roster:g.filter(F=>F.key).map(F=>({key:F.key,i:F.i,name:F.title,hp:F.hp,kills:F.kills,rival:g[F.threat]?.title||""}))}:{},winner:k,reason:ne,tick:T,fallen:ie,mvp:St.name,star:St.i,damage:St.damage,kills:St.kills,alive:[0,1].map(F=>g.filter(Q=>Q.i===F&&Q.hp>0).length)},all:g,frames:y,timeline:D,events:m,bursts:p,show:I,hits:L,broken:x,wreck:w,rule:N}}function mu(n,e=["Blue","Red"]){let{all:t,events:i,frames:s,show:r}=n,a=y=>(y.dead||n.result.tick)-y.born,o=i[0]?.[2],c,l=-1/0;for(let[y,m,p]of i){let E=t[m],R=t[p],S=E&&i.filter(([I,L])=>L===m&&I<=y&&I>y-12).length;E&&(E.cheers??=[],E.cheers.push(y),R.cost-E.cost>l&&(l=R.cost-E.cost,c=E));let N=E?S>1?S+"\xD7 KO \xB7 "+e[E.i]+"\u2019s "+E.name:E.name+" retires "+R.name:m===-1?R.name+" takes an unscheduled swim":R.name+" vs nature \xB7 nature wins";r.push({tick:y,id:p,label:N,rank:S>1?5+S:2})}let h=0,u,d=[!1,!1];s.forEach((y,m)=>{let p=[[],[]];y.forEach(([E,R,S,,,,,N],I)=>{let L=t[I];if(S&&p[L.i].push(I),N>.15){let w=s[m-1]?.[I]||y[I];L.airMiles=(L.airMiles||0)+Math.hypot(E-w[0],R-w[1]),N>h&&(h=N,u={tick:m*2,id:I,label:"Cleared for takeoff \xB7 "+L.name,rank:7})}});for(let E of[0,1])if(!d[E]&&p[E].length===1&&p[1-E].length>=2){d[E]=!0;let R=p[E][0];r.push({tick:m*2,id:R,label:"Against the odds \xB7 "+t[R].name+" vs "+p[1-E].length,rank:7})}}),u&&r.push(u);for(let[y,,,m,p,,E]of n.bursts)[7,8,9,23].includes(E)&&r.push({tick:y,x:m,z:p,label:{7:"Unscheduled fire drill",8:"Mind the landing",9:"Clear the corridor!",23:"Lightning interrupts PD"}[E],rank:4});r.sort((y,m)=>y.tick-m.tick||y.rank-m.rank),r.length||r.push({tick:Math.floor(n.result.tick/2),label:"The showdown",rank:1,id:0});let f=[];for(let y of[...r].sort((m,p)=>p.rank-m.rank))f.length<5&&!f.some(m=>Math.abs(m.tick-y.tick)<25)&&f.push(y);n.best=f[0],n.cuts=f.sort((y,m)=>y.tick-m.tick);let g=y=>t.reduce((m,p)=>y(p)>y(m)?p:m);n.awards=[["Employee of the Month",g(y=>y.kills)],["Frequent Flyer",u&&g(y=>y.airMiles||0)],["Paid to Do Nothing",g(y=>-y.damage)],["Workplace Incident",t[n.best.id]||t[o]],["Above My Pay Grade",l>0&&c],["Early Retirement",t[o]],["Outstanding Attendance",g(a)],["Budget Mismanagement",g(y=>y.cost/(1+y.damage))],["Needs More PD",g(y=>-y.kills*1e4-y.damage+1/(a(y)+1))]].filter(([,y])=>y)}var al="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3eG1naWluZHpsd3Rnb3h0eGR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3ODMxMTgsImV4cCI6MjA5NDM1OTExOH0.Vr9dGi-m0uFA4aUiWwqLmUYoSZ7wIUkBD9epBUqmmhk";var h0="https://awxmgiindzlwtgoxtxdt.supabase.co";async function ol(n,e,t={}){let i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n)),s=Array.from(new Uint8Array(i),c=>c.toString(16).padStart(2,"0")).join(""),r=["getUser","new"].includes(e),a=await fetch(h0+(r?"/rest/v1/rpc/pd_play":"/functions/v1/pd-battles"),{method:"POST",headers:{apikey:al,authorization:"Bearer "+al,"content-type":"application/json"},body:JSON.stringify(r?{keyhash:s,op:e==="new"?"new":"get",arg:t}:{keyhash:s,op:e,...t})}),o=await a.json();if(!a.ok||o.error)throw Error(o.error||o.message||"Network error");return r?o.me:o}var u0=0,gu=1,f0=2;var Ef=1,d0=2,_i=3,Xi=0,rn=1,En=2,Gi=0,er=1,xu=2,_u=3,vu=4,p0=5,ms=100,m0=101,g0=102,x0=103,_0=104,v0=200,y0=201,M0=202,b0=203,zl=204,Vl=205,S0=206,w0=207,T0=208,E0=209,A0=210,C0=211,R0=212,I0=213,P0=214,Hl=0,Gl=1,Wl=2,sr=3,Xl=4,ql=5,Yl=6,Zl=7,Po=0,L0=1,D0=2,Wi=0,U0=1,N0=2,F0=3,O0=4,B0=5,k0=6,z0=7;var Af=300,rr=301,ar=302,Jl=303,$l=304,Lo=306,jl=1e3,_s=1001,Kl=1002,pn=1003,V0=1004;var Ca=1005;var ei=1006,ll=1007;var vs=1008;var Mi=1009,Cf=1010,Rf=1011,ta=1012,lh=1013,ys=1014,ti=1015,fa=1016,ch=1017,hh=1018,or=1020,If=35902,Pf=1021,Lf=1022,Xn=1023,Df=1024,Uf=1025,tr=1026,lr=1027,uh=1028,fh=1029,Nf=1030,dh=1031;var ph=1033,Ka=33776,Qa=33777,eo=33778,to=33779,Ql=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,_c=37820,vc=37821,no=36492,yc=36494,Mc=36495,Ff=36283,bc=36284,Sc=36285,wc=36286;var io=2300,Tc=2301,cl=2302,yu=2400,Mu=2401,bu=2402;var H0=3200,mh=3201;var gh=0,G0=1,Hi="",Tn="srgb",gr="srgb-linear",Do="linear",_t="srgb";var Fs=7680;var Su=519,W0=512,X0=513,q0=514,Of=515,Y0=516,Z0=517,J0=518,$0=519,wu=35044;var Tu="300 es",vi=2e3,so=2001,qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,$r=Math.PI/180,na=180/Math.PI;function xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function xh(n,e){return(n%e+e)%e}function j0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function K0(n,e,t){return n!==e?(t-n)/(e-n):0}function jr(n,e,t){return(1-t)*n+t*e}function Q0(n,e,t,i){return jr(n,e,1-Math.exp(-t*i))}function ep(n,e=1){return e-Math.abs(xh(n,e*2)-e)}function tp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function np(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ip(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sp(n,e){return n+Math.random()*(e-n)}function rp(n){return n*(.5-Math.random())}function ap(n){n!==void 0&&(Eu=n);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function op(n){return n*$r}function lp(n){return n*na}function cp(n){return(n&n-1)===0&&n!==0}function hp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function up(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bf={DEG2RAD:$r,RAD2DEG:na,generateUUID:xr,clamp:Xt,euclideanModulo:xh,mapLinear:j0,inverseLerp:K0,lerp:jr,damp:Q0,pingpong:ep,smoothstep:tp,smootherstep:np,randInt:ip,randFloat:sp,randFloatSpread:rp,seededRandom:ap,degToRad:op,radToDeg:lp,isPowerOfTwo:cp,ceilPowerOfTwo:hp,floorPowerOfTwo:up,setQuaternionFromProperEuler:fp,normalize:tn,denormalize:js},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],E=s[1],R=s[4],S=s[7],N=s[2],I=s[5],L=s[8];return r[0]=a*y+o*E+c*N,r[3]=a*m+o*R+c*I,r[6]=a*p+o*S+c*L,r[1]=l*y+h*E+u*N,r[4]=l*m+h*R+u*I,r[7]=l*p+h*S+u*L,r[2]=d*y+f*E+g*N,r[5]=d*m+f*R+g*I,r[8]=d*p+f*S+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*l-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*c-l*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Qe;function kf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){let n=ro("canvas");return n.style.display="block",n}var Au={};function Zr(n){n in Au||(Au[n]=!0,console.warn(n))}function pp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function mp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=yi(n.r),n.g=yi(n.g),n.b=yi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=nr(n.r),n.g=nr(n.g),n.b=nr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Hi?Do:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cu=[.64,.33,.3,.6,.15,.06],Ru=[.2126,.7152,.0722],Iu=[.3127,.329],Pu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[gr]:{primaries:Cu,whitePoint:Iu,transfer:Do,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:Ru,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:Cu,whitePoint:Iu,transfer:_t,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:Ru,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});var Os,Ec=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Os===void 0&&(Os=ro("canvas")),Os.width=e.width,Os.height=e.height;let i=Os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yi(t[i]/255)*255):t[i]=yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xp=0,ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,gn=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_s,s=_s,r=ei,a=vs,o=Xn,c=Mi,l=n.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=xr(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jl:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jl:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Af;gn.DEFAULT_ANISOTROPY=1;var Nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,S=(f+1)/2,N=(p+1)/2,I=(h+d)/4,L=(u+y)/4,w=(g+m)/4;return R>S&&R>N?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=I/i,r=L/i):S>N?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=I/s,r=w/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=L/r,s=w/r),this.set(i,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-y)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ac=class extends qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ao(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Ac{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oo=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*y,E=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let N=Math.sqrt(R),I=Math.atan2(N,p*E);m=Math.sin(m*I)/N,o=Math.sin(o*I)/N}let S=o*E;if(c=c*m+d*S,l=l*m+f*S,h=h*m+g*S,u=u*m+y*S,m===1-o){let N=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=N,l*=N,h*=N,u*=N}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new V,Du=new xn,Si=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ra.copy(i.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Ia.subVectors(this.max,Hr),Bs.subVectors(e.a,Hr),ks.subVectors(e.b,Hr),zs.subVectors(e.c,Hr),Fi.subVectors(ks,Bs),Oi.subVectors(zs,ks),ls.subVectors(Bs,zs);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ls.z,ls.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ls.z,0,-ls.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ls.y,ls.x,0];return!dl(t,Bs,ks,zs,Ia)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Bs,ks,zs,Ia))?!1:(Pa.crossVectors(Fi,Oi),t=[Pa.x,Pa.y,Pa.z],dl(t,Bs,ks,zs,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new V,new V,new V,new V,new V,new V,new V,new V],Vn=new V,Ra=new Si,Bs=new V,ks=new V,zs=new V,Fi=new V,Oi=new V,ls=new V,Hr=new V,Ia=new V,Pa=new V,cs=new V;function dl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cs.fromArray(n,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var vp=new Si,Gr=new V,pl=new V,Ms=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(pl)),this.expandByPoint(Gr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new V,ml=new V,La=new V,Bi=new V,gl=new V,Da=new V,xl=new V,lo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ml.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(La),o=Bi.dot(this.direction),c=-Bi.dot(La),l=Bi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(La,d),f}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){gl.subVectors(t,e),Da.subVectors(i,e),xl.crossVectors(gl,Da);let a=this.direction.dot(xl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);let c=o*this.direction.dot(Da.crossVectors(Bi,Da));if(c<0)return null;let l=o*this.direction.dot(gl.cross(Bi));if(l<0||c+l>a)return null;let h=-o*Bi.dot(xl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,y,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,y=l*u;t[0]=d+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,y=l*u;t[0]=d-y*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,Mp)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ki.crossVectors(i,hn),ki.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ki.crossVectors(i,hn)),ki.normalize(),Ua.crossVectors(hn,ki),s[0]=ki.x,s[4]=Ua.x,s[8]=hn.x,s[1]=ki.y,s[5]=Ua.y,s[9]=hn.y,s[2]=ki.z,s[6]=Ua.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],E=i[3],R=i[7],S=i[11],N=i[15],I=s[0],L=s[4],w=s[8],x=s[12],_=s[1],b=s[5],P=s[9],D=s[13],O=s[2],J=s[6],B=s[10],T=s[14],k=s[3],ne=s[7],ie=s[11],me=s[15];return r[0]=a*I+o*_+c*O+l*k,r[4]=a*L+o*b+c*J+l*ne,r[8]=a*w+o*P+c*B+l*ie,r[12]=a*x+o*D+c*T+l*me,r[1]=h*I+u*_+d*O+f*k,r[5]=h*L+u*b+d*J+f*ne,r[9]=h*w+u*P+d*B+f*ie,r[13]=h*x+u*D+d*T+f*me,r[2]=g*I+y*_+m*O+p*k,r[6]=g*L+y*b+m*J+p*ne,r[10]=g*w+y*P+m*B+p*ie,r[14]=g*x+y*D+m*T+p*me,r[3]=E*I+R*_+S*O+N*k,r[7]=E*L+R*b+S*J+N*ne,r[11]=E*w+R*P+S*B+N*ie,r[15]=E*x+R*D+S*T+N*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+y*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],E=u*m*l-y*d*l+y*c*f-o*m*f-u*c*p+o*d*p,R=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,S=h*y*l-g*u*l+g*o*f-a*y*f-h*o*p+a*u*p,N=g*u*c-h*y*c-g*o*d+a*y*d+h*o*m-a*u*m,I=t*E+i*R+s*S+r*N;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=E*L,e[1]=(y*d*r-u*m*r-y*s*f+i*m*f+u*s*p-i*d*p)*L,e[2]=(o*m*r-y*c*r+y*s*l-i*m*l-o*s*p+i*c*p)*L,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*L,e[4]=R*L,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*L,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*L,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*L,e[8]=S*L,e[9]=(g*u*r-h*y*r-g*i*f+t*y*f+h*i*p-t*u*p)*L,e[10]=(a*y*r-g*o*r+g*i*l-t*y*l-a*i*p+t*o*p)*L,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*L,e[12]=N*L,e[13]=(h*y*s-g*u*s+g*i*d-t*y*d-h*i*m+t*u*m)*L,e[14]=(g*o*s-a*y*s-g*i*c+t*y*c+a*i*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,y=a*h,m=a*u,p=o*u,E=c*l,R=c*h,S=c*u,N=i.x,I=i.y,L=i.z;return s[0]=(1-(y+p))*N,s[1]=(f+S)*N,s[2]=(g-R)*N,s[3]=0,s[4]=(f-S)*I,s[5]=(1-(d+p))*I,s[6]=(m+E)*I,s[7]=0,s[8]=(g+R)*L,s[9]=(m-E)*L,s[10]=(1-(d+y))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);let l=1/r,h=1/a,u=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=vi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(o===vi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===so)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=vi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*l,f=(i+s)*h,g,y;if(o===vi)g=(a+r)*u,y=-2*u;else if(o===so)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Vs=new V,Hn=new pt,yp=new V(0,0,0),Mp=new V(1,1,1),ki=new V,Ua=new V,hn=new V,Uu=new pt,Nu=new xn,Kt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bp=0,Fu=new V,Hs=new xn,mi=new pt,Na=new V,Wr=new V,Sp=new V,wp=new xn,Ou=new V(1,0,0),Bu=new V(0,1,0),ku=new V(0,0,1),zu={type:"added"},Tp={type:"removed"},Gs={type:"childadded",child:null},_l={type:"childremoved",child:null},Yt=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Kt,i=new xn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(ku,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Na.copy(e):Na.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Wr,Na,this.up):mi.lookAt(Na,Wr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(mi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new V(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new V,gi=new V,vl=new V,xi=new V,Ws=new V,Xs=new V,Vu=new V,yl=new V,Ml=new V,bl=new V,Sl=new Nt,wl=new Nt,Tl=new Nt,gs=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),gi.subVectors(i,t),vl.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(gi),c=Gn.dot(vl),l=gi.dot(gi),h=gi.dot(vl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,i),Tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),gi.subVectors(e,t),Gn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Gn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,i),Xs.subVectors(r,i),yl.subVectors(e,i);let c=Ws.dot(yl),l=Xs.dot(yl);if(c<=0&&l<=0)return t.copy(i);Ml.subVectors(e,s);let h=Ws.dot(Ml),u=Xs.dot(Ml);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Ws,a);bl.subVectors(e,r);let f=Ws.dot(bl),g=Xs.dot(bl);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Xs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Vu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Vu,o);let p=1/(m+y+d);return a=y*p,o=d*p,t.copy(i).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function El(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=xh(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let i=zf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return at.fromWorkingColorSpace(jt.copy(this),e),Math.round(Xt(jt.r*255,0,255))*65536+Math.round(Xt(jt.g*255,0,255))*256+Math.round(Xt(jt.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(jt.copy(this),t);let i=jt.r,s=jt.g,r=jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Tn){at.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,s=jt.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Fa);let i=jr(zi.h,Fa.h,t),s=jr(zi.s,Fa.s,t),r=jr(zi.l,Fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ze;Ze.NAMES=zf;var Ep=0,Yi=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=xr(),this.name="",this.blending=er,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Vl,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Vl&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},co=class extends Yi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new V,Oa=new Ne,mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wu,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wu&&(e.usage=this.usage),e}};var ho=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var uo=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Dt=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ap=0,wn=new pt,Al=new Yt,qs=new V,un=new Si,Xr=new Si,Wt=new V,_n=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(un.min,Xr.min),un.expandByPoint(Wt),Wt.addVectors(un.max,Xr.max),un.expandByPoint(Wt)):(un.expandByPoint(Xr.min),un.expandByPoint(Xr.max))}un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Wt.fromBufferAttribute(o,l),c&&(qs.fromBufferAttribute(e,l),Wt.add(qs)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let w=0;w<i.count;w++)o[w]=new V,c[w]=new V;let l=new V,h=new V,u=new V,d=new Ne,f=new Ne,g=new Ne,y=new V,m=new V;function p(w,x,_){l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),o[w].add(y),o[x].add(y),o[_].add(y),c[w].add(m),c[x].add(m),c[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let w=0,x=E.length;w<x;++w){let _=E[w],b=_.start,P=_.count;for(let D=b,O=b+P;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let R=new V,S=new V,N=new V,I=new V;function L(w){N.fromBufferAttribute(s,w),I.copy(N);let x=o[w];R.copy(x),R.sub(N.multiplyScalar(N.dot(x))).normalize(),S.crossVectors(I,x);let b=S.dot(c[w])<0?-1:1;a.setXYZW(w,R.x,R.y,R.z,b)}for(let w=0,x=E.length;w<x;++w){let _=E[w],b=_.start,P=_.count;for(let D=b,O=b+P;D<O;D+=3)L(e.getX(D+0)),L(e.getX(D+1)),L(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new mn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=new pt,hs=new lo,Ba=new Ms,Gu=new V,ka=new V,za=new V,Va=new V,Cl=new V,Ha=new V,Wu=new V,Ga=new V,dn=class extends Yt{constructor(e=new _n,t=new co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Cl.fromBufferAttribute(u,e),a?Ha.addScaledVector(Cl,h):Ha.addScaledVector(Cl.sub(t),h))}t.add(Ha)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Ba.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ba,Gu)===null||hs.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),R=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,N=R;S<N;S+=3){let I=o.getX(S),L=o.getX(S+1),w=o.getX(S+2);s=Wa(this,p,e,i,l,h,u,I,L,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=o.getX(m),R=o.getX(m+1),S=o.getX(m+2);s=Wa(this,a,e,i,l,h,u,E,R,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),R=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,N=R;S<N;S+=3){let I=S,L=S+1,w=S+2;s=Wa(this,p,e,i,l,h,u,I,L,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=m,R=m+1,S=m+2;s=Wa(this,a,e,i,l,h,u,E,R,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Cp(n,e,t,i,s,r,a,o){let c;if(e.side===rn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Xi,o),c===null)return null;Ga.copy(o),Ga.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ga);return l<t.near||l>t.far?null:{distance:l,point:Ga.clone(),object:n}}function Wa(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ka),n.getVertexPosition(c,za),n.getVertexPosition(l,Va);let h=Cp(n,e,t,i,ka,za,Va,Wu);if(h){let u=new V;gs.getBarycoord(Wu,ka,za,Va,u),s&&(h.uv=gs.getInterpolatedAttribute(s,o,c,l,u,new Ne)),r&&(h.uv1=gs.getInterpolatedAttribute(r,o,c,l,u,new Ne)),a&&(h.normal=gs.getInterpolatedAttribute(a,o,c,l,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new V,materialIndex:0};gs.getNormal(ka,za,Va,d.normal),h.face=d,h.barycoord=u}return h}var bs=class n extends _n{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(y,m,p,E,R,S,N,I,L,w,x){let _=S/L,b=N/w,P=S/2,D=N/2,O=I/2,J=L+1,B=w+1,T=0,k=0,ne=new V;for(let ie=0;ie<B;ie++){let me=ie*b-D;for(let xe=0;xe<J;xe++){let Le=xe*_-P;ne[y]=Le*E,ne[m]=me*R,ne[p]=O,l.push(ne.x,ne.y,ne.z),ne[y]=0,ne[m]=0,ne[p]=I>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(xe/L),u.push(1-ie/w),T+=1}}for(let ie=0;ie<w;ie++)for(let me=0;me<L;me++){let xe=d+me+J*ie,Le=d+me+J*(ie+1),ae=d+(me+1)+J*(ie+1),$=d+(me+1)+J*ie;c.push(xe,Le,$),c.push(Le,ae,$),k+=6}o.addGroup(f,k,x),f+=k,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=cr(n[t]);for(let s in i)e[s]=i[s]}return e}function Rp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ip={clone:cr,merge:nn},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Yi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=Rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fo=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new V,Xu=new Ne,qu=new Ne,fn=class extends fo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,qu),t.subVectors(qu,Xu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,Rc=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new fn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new fn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new fn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let c=new fn(Ys,Zs,e,t);c.layers=this.layers,this.add(c);let l=new fn(Ys,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},po=class extends gn{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:rr,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ic=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new po(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Gi});r.uniforms.tEquirect.value=t;let a=new dn(s,r),o=t.minFilter;return t.minFilter===vs&&(t.minFilter=ei),new Rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Rl=new V,Dp=new V,Up=new Qe,Wn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rl.subVectors(i,t).cross(Dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Up.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Ms,Xa=new V,sa=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],E=s[13],R=s[14],S=s[15];if(i[0].setComponents(c-r,d-l,m-f,S-p).normalize(),i[1].setComponents(c+r,d+l,m+f,S+p).normalize(),i[2].setComponents(c+a,d+h,m+g,S+E).normalize(),i[3].setComponents(c-a,d-h,m-g,S-E).normalize(),i[4].setComponents(c-o,d-u,m-y,S-R).normalize(),t===vi)i[5].setComponents(c+o,d+u,m+y,S+R).normalize();else if(t===so)i[5].setComponents(o,u,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Np(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var mo=class n extends _n{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let E=p*d-a;for(let R=0;R<l;R++){let S=R*u-r;g.push(S,-E,0),y.push(0,0,1),m.push(R/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){let R=E+l*p,S=E+l*(p+1),N=E+1+l*(p+1),I=E+1+l*p;f.push(R,S,I),f.push(S,N,I)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(y,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Um=`struct PhysicalMaterial {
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
}`,Nm=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:zp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:_m,fog_vertex:vm,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:Om,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:$m,morphtarget_pars_vertex:jm,morphtarget_vertex:Km,normal_fragment_begin:Qm,normal_fragment_maps:eg,normal_pars_fragment:tg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:_g,shadowmap_vertex:vg,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:bg,skinning_vertex:Sg,skinnormal_vertex:wg,specularmap_fragment:Tg,specularmap_pars_fragment:Eg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Cg,transmission_fragment:Rg,transmission_pars_fragment:Ig,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ug,background_vert:Ng,background_frag:Fg,backgroundCube_vert:Og,backgroundCube_frag:Bg,cube_vert:kg,cube_frag:zg,depth_vert:Vg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Zg,meshbasic_vert:Jg,meshbasic_frag:$g,meshlambert_vert:jg,meshlambert_frag:Kg,meshmatcap_vert:Qg,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},Se={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Qn={basic:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:nn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:nn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:nn([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:nn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:nn([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:nn([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:nn([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:nn([Se.lights,Se.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Qn.physical={uniforms:nn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var qa={r:0,b:0,g:0},fs=new Kt,m1=new pt;function g1(n,e,t,i,s,r,a){let o=new Ze(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(E){let R=E.isScene===!0?E.background:null;return R&&R.isTexture&&(R=(E.backgroundBlurriness>0?t:e).get(R)),R}function y(E){let R=!1,S=g(E);S===null?p(o,c):S&&S.isColor&&(p(S,1),R=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,R){let S=g(R);S&&(S.isCubeTexture||S.mapping===Lo)?(h===void 0&&(h=new dn(new bs(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:cr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fs.copy(R.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(fs)),h.material.toneMapped=at.getTransfer(S.colorSpace)!==_t,(u!==S||d!==S.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new dn(new mo(2,2),new ni({name:"BackgroundMaterial",uniforms:cr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=at.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,R){E.getRGB(qa,Vf(n)),i.buffers.color.setClear(qa.r,qa.g,qa.b,R,a)}return{getClearColor:function(){return o},setClearColor:function(E,R=1){o.set(E),c=R,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(o,c)},render:y,addToRenderList:m}}function x1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(_,b,P,D,O){let J=!1,B=u(D,P,b);r!==B&&(r=B,l(r.object)),J=f(_,D,P,O),J&&g(_,D,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(_,b,P,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,b,P){let D=P.wireframe===!0,O=i[_.id];O===void 0&&(O={},i[_.id]=O);let J=O[b.id];J===void 0&&(J={},O[b.id]=J);let B=J[D];return B===void 0&&(B=d(c()),J[D]=B),B}function d(_){let b=[],P=[],D=[];for(let O=0;O<t;O++)b[O]=0,P[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:D,object:_,attributes:{},index:null}}function f(_,b,P,D){let O=r.attributes,J=b.attributes,B=0,T=P.getAttributes();for(let k in T)if(T[k].location>=0){let ie=O[k],me=J[k];if(me===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(me=_.instanceColor)),ie===void 0||ie.attribute!==me||me&&ie.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(_,b,P,D){let O={},J=b.attributes,B=0,T=P.getAttributes();for(let k in T)if(T[k].location>=0){let ie=J[k];ie===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));let me={};me.attribute=ie,ie&&ie.data&&(me.data=ie.data),O[k]=me,B++}r.attributes=O,r.attributesNum=B,r.index=D}function y(){let _=r.newAttributes;for(let b=0,P=_.length;b<P;b++)_[b]=0}function m(_){p(_,0)}function p(_,b){let P=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;P[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),O[_]!==b&&(n.vertexAttribDivisor(_,b),O[_]=b)}function E(){let _=r.newAttributes,b=r.enabledAttributes;for(let P=0,D=b.length;P<D;P++)b[P]!==_[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function R(_,b,P,D,O,J,B){B===!0?n.vertexAttribIPointer(_,b,P,O,J):n.vertexAttribPointer(_,b,P,D,O,J)}function S(_,b,P,D){y();let O=D.attributes,J=P.getAttributes(),B=b.defaultAttributeValues;for(let T in J){let k=J[T];if(k.location>=0){let ne=O[T];if(ne===void 0&&(T==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),T==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ne!==void 0){let ie=ne.normalized,me=ne.itemSize,xe=e.get(ne);if(xe===void 0)continue;let Le=xe.buffer,ae=xe.type,$=xe.bytesPerElement,pe=ae===n.INT||ae===n.UNSIGNED_INT||ne.gpuType===lh;if(ne.isInterleavedBufferAttribute){let he=ne.data,G=he.stride,Ae=ne.offset;if(he.isInstancedInterleavedBuffer){for(let qe=0;qe<k.locationSize;qe++)p(k.location+qe,he.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let qe=0;qe<k.locationSize;qe++)m(k.location+qe);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let qe=0;qe<k.locationSize;qe++)R(k.location+qe,me/k.locationSize,ae,ie,G*$,(Ae+me/k.locationSize*qe)*$,pe)}else{if(ne.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)p(k.location+he,ne.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let he=0;he<k.locationSize;he++)m(k.location+he);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let he=0;he<k.locationSize;he++)R(k.location+he,me/k.locationSize,ae,ie,me*$,me/k.locationSize*he*$,pe)}}else if(B!==void 0){let ie=B[T];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(k.location,ie);break;case 3:n.vertexAttrib3fv(k.location,ie);break;case 4:n.vertexAttrib4fv(k.location,ie);break;default:n.vertexAttrib1fv(k.location,ie)}}}}E()}function N(){w();for(let _ in i){let b=i[_];for(let P in b){let D=b[P];for(let O in D)h(D[O].object),delete D[O];delete b[P]}delete i[_]}}function I(_){if(i[_.id]===void 0)return;let b=i[_.id];for(let P in b){let D=b[P];for(let O in D)h(D[O].object),delete D[O];delete b[P]}delete i[_.id]}function L(_){for(let b in i){let P=i[b];if(P[_.id]===void 0)continue;let D=P[_.id];for(let O in D)h(D[O].object),delete D[O];delete P[_.id]}}function w(){x(),a=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:x,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function _1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function v1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Xn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let w=L===fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Mi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ti&&!w)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:S,vertexTextures:N,maxSamples:I}}function y1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wn,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:i,R=E*4,S=p.clippingState||null;c.value=S,S=h(g,d,R,f);for(let N=0;N!==R;++N)S[N]=t[N];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,S=f;R!==y;++R,S+=4)a.copy(u[R]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function M1(n){let e=new WeakMap;function t(a,o){return o===Jl?a.mapping=rr:o===$l&&(a.mapping=ar),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Jl||o===$l)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ic(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var hr=class extends fo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ks=4,Yu=[.125,.215,.35,.446,.526,.582],xs=20,Il=new hr,Zu=new Ze,Pl=null,Ll=0,Dl=0,Ul=!1,ps=(1+Math.sqrt(5))/2,Js=1/ps,Ju=[new V(-ps,Js,0),new V(ps,Js,0),new V(-Js,0,ps),new V(Js,0,ps),new V(0,ps,-Js),new V(0,ps,Js),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pl,Ll,Dl),this._renderer.xr.enabled=Ul,e.scissorTest=!1,Ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:fa,format:Xn,colorSpace:gr,depthBuffer:!1},s=$u(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=S1(r,e,t)}return s}_compileMaterial(e){let t=new dn(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,i,s){let o=new fn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Zu),h.toneMapping=Wi,h.autoClear=!1;let f=new co({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new dn(new bs,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(Zu),y=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):E===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let R=this._cubeSize;Ya(s,E*R,p>2?R:0,R,R),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===rr||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new dn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ya(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Il)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ju[(s-r-1)%Ju.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dn(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let p=[],E=0;for(let L=0;L<xs;++L){let w=L/y,x=Math.exp(-w*w/2);p.push(x),L===0?E+=x:L<m&&(E+=2*x)}for(let L=0;L<p.length;L++)p[L]=p[L]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:R}=this;d.dTheta.value=g,d.mipInt.value=R-i;let S=this._sizeLods[s],N=3*S*(s>R-Ks?s-R+Ks:0),I=4*(this._cubeSize-S);Ya(t,N,I,3*S,2*S),c.setRenderTarget(t),c.render(u,Il)}};function b1(n){let e=[],t=[],i=[],s=n,r=n-Ks+1+Yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Ks?c=Yu[a-n+Ks-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,m=2,p=1,E=new Float32Array(y*g*f),R=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let I=0;I<f;I++){let L=I%3*2/3-1,w=I>2?0:-1,x=[L,w,0,L+2/3,w,0,L+2/3,w+1,0,L,w,0,L+2/3,w+1,0,L,w+1,0];E.set(x,y*g*I),R.set(d,m*g*I);let _=[I,I,I,I,I,I];S.set(_,p*g*I)}let N=new _n;N.setAttribute("position",new mn(E,y)),N.setAttribute("uv",new mn(R,m)),N.setAttribute("faceIndex",new mn(S,p)),e.push(N),s>Ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $u(n,e,t){let i=new bi(n,e,t);return i.texture.mapping=Lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ya(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function S1(n,e,t){let i=new Float32Array(xs),s=new V(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ju(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ku(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function w1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Jl||c===$l,h=c===rr||c===ar;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new go(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new go(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function T1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function E1(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let E=f.array;y=f.version;for(let R=0,S=E.length;R<S;R+=3){let N=E[R+0],I=E[R+1],L=E[R+2];d.push(N,I,I,L,L,N)}}else if(g!==void 0){let E=g.array;y=g.version;for(let R=0,S=E.length/3-1;R<S;R+=3){let N=R+0,I=R+1,L=R+2;d.push(N,I,I,L,L,N)}}else return;let m=new(kf(d)?uo:ho)(d,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function A1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,y,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*y[E];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function C1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function R1(n,e,t){let i=new WeakMap,s=new Nt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let x=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],R=0;f===!0&&(R=1),g===!0&&(R=2),y===!0&&(R=3);let S=o.attributes.position.count*R,N=1;S>e.maxTextureSize&&(N=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let I=new Float32Array(S*N*4*u),L=new oo(I,S,N,u);L.type=ti,L.needsUpdate=!0;let w=R*4;for(let _=0;_<u;_++){let b=m[_],P=p[_],D=E[_],O=S*N*4*_;for(let J=0;J<b.count;J++){let B=J*w;f===!0&&(s.fromBufferAttribute(b,J),I[O+B+0]=s.x,I[O+B+1]=s.y,I[O+B+2]=s.z,I[O+B+3]=0),g===!0&&(s.fromBufferAttribute(P,J),I[O+B+4]=s.x,I[O+B+5]=s.y,I[O+B+6]=s.z,I[O+B+7]=0),y===!0&&(s.fromBufferAttribute(D,J),I[O+B+8]=s.x,I[O+B+9]=s.y,I[O+B+10]=s.z,I[O+B+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new Ne(S,N)},i.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function I1(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var xo=class extends gn{constructor(e,t,i,s,r,a,o,c,l,h=tr){if(h!==tr&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===tr&&(i=ys),i===void 0&&h===lr&&(i=or),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gf=new gn,Qu=new xo(1,1),Wf=new oo,Xf=new Cc,qf=new po,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function _r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uo(n,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function P1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function N1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;rf.set(i),n.uniformMatrix2fv(this.addr,!1,rf),Vt(t,i)}}function F1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;sf.set(i),n.uniformMatrix3fv(this.addr,!1,sf),Vt(t,i)}}function O1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),Vt(t,i)}}function B1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function H1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function q1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qu.compareFunction=Of,r=Qu):r=Gf,t.setTexture2D(e||r,s)}function Y1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xf,s)}function Z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qf,s)}function J1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wf,s)}function $1(n){switch(n){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return U1;case 35674:return N1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return k1;case 35668:case 35672:return z1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return G1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}function j1(n,e){n.uniform1fv(this.addr,e)}function K1(n,e){let t=_r(e,this.size,2);n.uniform2fv(this.addr,t)}function Q1(n,e){let t=_r(e,this.size,3);n.uniform3fv(this.addr,t)}function ex(n,e){let t=_r(e,this.size,4);n.uniform4fv(this.addr,t)}function tx(n,e){let t=_r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nx(n,e){let t=_r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ix(n,e){let t=_r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sx(n,e){n.uniform1iv(this.addr,e)}function rx(n,e){n.uniform2iv(this.addr,e)}function ax(n,e){n.uniform3iv(this.addr,e)}function ox(n,e){n.uniform4iv(this.addr,e)}function lx(n,e){n.uniform1uiv(this.addr,e)}function cx(n,e){n.uniform2uiv(this.addr,e)}function hx(n,e){n.uniform3uiv(this.addr,e)}function ux(n,e){n.uniform4uiv(this.addr,e)}function fx(n,e,t){let i=this.cache,s=e.length,r=Uo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Gf,r[a])}function dx(n,e,t){let i=this.cache,s=e.length,r=Uo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xf,r[a])}function px(n,e,t){let i=this.cache,s=e.length,r=Uo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||qf,r[a])}function mx(n,e,t){let i=this.cache,s=e.length,r=Uo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wf,r[a])}function gx(n){switch(n){case 5126:return j1;case 35664:return K1;case 35665:return Q1;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var Pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},Lc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}},Dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Nl=/(\w+)(\])?(\[|\.)?/g;function af(n,e){n.seq.push(e),n.map[e.id]=e}function xx(n,e,t){let i=n.name,s=i.length;for(Nl.lastIndex=0;;){let r=Nl.exec(i),a=Nl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){af(t,l===void 0?new Pc(o,n,e):new Lc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Dc(o),af(t,u)),t=u}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);xx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function of(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _x=37297,vx=0;function yx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var lf=new Qe;function Mx(n){at._getMatrix(lf,at.workingColorSpace,n);let e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Do:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+yx(n.getShaderSource(e),a)}else return s}function bx(n,e){let t=Mx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sx(n,e){let t;switch(e){case U0:t="Linear";break;case N0:t="Reinhard";break;case F0:t="Cineon";break;case O0:t="ACESFilmic";break;case k0:t="AgX";break;case z0:t="Neutral";break;case B0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new V;function wx(){at.getLuminanceCoefficients(Za);let n=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function Ex(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ax(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Jr(n){return n!==""}function hf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(n){return n.replace(Cx,Ix)}var Rx=new Map;function Ix(n,e){let t=et[e];if(t===void 0){let i=Rx.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(n){return n.replace(Px,Lx)}function Lx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Dx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===d0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function Ux(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case ar:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function Fx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Po:e="ENVMAP_BLENDING_MULTIPLY";break;case L0:e="ENVMAP_BLENDING_MIX";break;case D0:e="ENVMAP_BLENDING_ADD";break}return e}function Ox(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Bx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Dx(t),l=Ux(t),h=Nx(t),u=Fx(t),d=Ox(t),f=Tx(t),g=Ex(r),y=s.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?et.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,bx("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),a=Uc(a),a=hf(a,t),a=uf(a,t),o=Uc(o),o=hf(o,t),o=uf(o,t),a=ff(a),o=ff(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=E+m+a,S=E+p+o,N=of(s,s.VERTEX_SHADER,R),I=of(s,s.FRAGMENT_SHADER,S);s.attachShader(y,N),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(b){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(y).trim(),D=s.getShaderInfoLog(N).trim(),O=s.getShaderInfoLog(I).trim(),J=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,N,I);else{let T=cf(s,N,"vertex"),k=cf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+T+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||O==="")&&(B=!1);B&&(b.diagnostics={runnable:J,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(N),s.deleteShader(I),w=new ir(s,y),x=Ax(s,y)}let w;this.getUniforms=function(){return w===void 0&&L(this),w};let x;this.getAttributes=function(){return x===void 0&&L(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,_x)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=I,this}var kx=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fc(e),t.set(e,i)),i}},Fc=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function zx(n,e,t,i,s,r,a){let o=new ia,c=new Nc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,b,P,D){let O=P.fog,J=D.geometry,B=x.isMeshStandardMaterial?P.environment:null,T=(x.isMeshStandardMaterial?t:e).get(x.envMap||B),k=T&&T.mapping===Lo?T.image.height:null,ne=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let ie=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,me=ie!==void 0?ie.length:0,xe=0;J.morphAttributes.position!==void 0&&(xe=1),J.morphAttributes.normal!==void 0&&(xe=2),J.morphAttributes.color!==void 0&&(xe=3);let Le,ae,$,pe;if(ne){let gt=Qn[ne];Le=gt.vertexShader,ae=gt.fragmentShader}else Le=x.vertexShader,ae=x.fragmentShader,c.update(x),$=c.getVertexShaderID(x),pe=c.getFragmentShaderID(x);let he=n.getRenderTarget(),G=n.state.buffers.depth.getReversed(),Ae=D.isInstancedMesh===!0,qe=D.isBatchedMesh===!0,ht=!!x.map,$e=!!x.matcap,St=!!T,Y=!!x.aoMap,F=!!x.lightMap,Q=!!x.bumpMap,Z=!!x.normalMap,U=!!x.displacementMap,A=!!x.emissiveMap,ee=!!x.metalnessMap,v=!!x.roughnessMap,M=x.anisotropy>0,z=x.clearcoat>0,te=x.dispersion>0,oe=x.iridescence>0,se=x.sheen>0,Ce=x.transmission>0,Me=M&&!!x.anisotropyMap,we=z&&!!x.clearcoatMap,tt=z&&!!x.clearcoatNormalMap,_e=z&&!!x.clearcoatRoughnessMap,Ue=oe&&!!x.iridescenceMap,ue=oe&&!!x.iridescenceThicknessMap,ge=se&&!!x.sheenColorMap,fe=se&&!!x.sheenRoughnessMap,Ve=!!x.specularMap,Xe=!!x.specularColorMap,mt=!!x.specularIntensityMap,H=Ce&&!!x.transmissionMap,Te=Ce&&!!x.thicknessMap,re=!!x.gradientMap,de=!!x.alphaMap,Pe=x.alphaTest>0,Re=!!x.alphaHash,je=!!x.extensions,Ut=Wi;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ut=n.toneMapping);let Jt={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:ae,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:qe,batchingColor:qe&&D._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&D.instanceColor!==null,instancingMorph:Ae&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:gr,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:$e,envMap:St,envMapMode:St&&T.mapping,envMapCubeUVHeight:k,aoMap:Y,lightMap:F,bumpMap:Q,normalMap:Z,displacementMap:d&&U,emissiveMap:A,normalMapObjectSpace:Z&&x.normalMapType===G0,normalMapTangentSpace:Z&&x.normalMapType===gh,metalnessMap:ee,roughnessMap:v,anisotropy:M,anisotropyMap:Me,clearcoat:z,clearcoatMap:we,clearcoatNormalMap:tt,clearcoatRoughnessMap:_e,dispersion:te,iridescence:oe,iridescenceMap:Ue,iridescenceThicknessMap:ue,sheen:se,sheenColorMap:ge,sheenRoughnessMap:fe,specularMap:Ve,specularColorMap:Xe,specularIntensityMap:mt,transmission:Ce,transmissionMap:H,thicknessMap:Te,gradientMap:re,opaque:x.transparent===!1&&x.blending===er&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Pe,alphaHash:Re,combine:x.combine,mapUv:ht&&y(x.map.channel),aoMapUv:Y&&y(x.aoMap.channel),lightMapUv:F&&y(x.lightMap.channel),bumpMapUv:Q&&y(x.bumpMap.channel),normalMapUv:Z&&y(x.normalMap.channel),displacementMapUv:U&&y(x.displacementMap.channel),emissiveMapUv:A&&y(x.emissiveMap.channel),metalnessMapUv:ee&&y(x.metalnessMap.channel),roughnessMapUv:v&&y(x.roughnessMap.channel),anisotropyMapUv:Me&&y(x.anisotropyMap.channel),clearcoatMapUv:we&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:tt&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:fe&&y(x.sheenRoughnessMap.channel),specularMapUv:Ve&&y(x.specularMap.channel),specularColorMapUv:Xe&&y(x.specularColorMap.channel),specularIntensityMapUv:mt&&y(x.specularIntensityMap.channel),transmissionMapUv:H&&y(x.transmissionMap.channel),thicknessMapUv:Te&&y(x.thicknessMap.channel),alphaMapUv:de&&y(x.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Z||M),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!J.attributes.uv&&(ht||de),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:G,skinning:D.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:xe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ut,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:A&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function p(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let b in x.defines)_.push(b),_.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(E(_,x),R(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function E(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function R(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function S(x){let _=g[x.type],b;if(_){let P=Qn[_];b=Ip.clone(P.uniforms)}else b=x.uniforms;return b}function N(x,_){let b;for(let P=0,D=h.length;P<D;P++){let O=h[P];if(O.cacheKey===_){b=O,++b.usedTimes;break}}return b===void 0&&(b=new Bx(n,_,x,r),h.push(b)),b}function I(x){if(--x.usedTimes===0){let _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function L(x){c.remove(x)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:N,releaseProgram:I,releaseShaderCache:L,programs:h,dispose:w}}function Vx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,y,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function o(u,d,f,g,y,m){let p=a(u,d,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,y,m){let p=a(u,d,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Hx),i.length>1&&i.sort(d||pf),s.length>1&&s.sort(d||pf)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Gx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new mf,n.set(i,[a])):s>=r.length?(a=new mf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ze};break;case"SpotLight":t={position:new V,direction:new V,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Xx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qx=0;function Yx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zx(n){let e=new Wx,t=Xx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new pt,a=new pt;function o(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,E=0,R=0,S=0,N=0,I=0,L=0;l.sort(Yx);for(let x=0,_=l.length;x<_;x++){let b=l[x],P=b.color,D=b.intensity,O=b.distance,J=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=P.r*D,u+=P.g*D,d+=P.b*D;else if(b.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(b.sh.coefficients[B],D);L++}else if(b.isDirectionalLight){let B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let T=b.shadow,k=t.get(b);k.shadowIntensity=T.intensity,k.shadowBias=T.bias,k.shadowNormalBias=T.normalBias,k.shadowRadius=T.radius,k.shadowMapSize=T.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=b.shadow.matrix,E++}i.directional[f]=B,f++}else if(b.isSpotLight){let B=e.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(P).multiplyScalar(D),B.distance=O,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,i.spot[y]=B;let T=b.shadow;if(b.map&&(i.spotLightMap[N]=b.map,N++,T.updateMatrices(b),b.castShadow&&I++),i.spotLightMatrix[y]=T.matrix,b.castShadow){let k=t.get(b);k.shadowIntensity=T.intensity,k.shadowBias=T.bias,k.shadowNormalBias=T.normalBias,k.shadowRadius=T.radius,k.shadowMapSize=T.mapSize,i.spotShadow[y]=k,i.spotShadowMap[y]=J,S++}y++}else if(b.isRectAreaLight){let B=e.get(b);B.color.copy(P).multiplyScalar(D),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=B,m++}else if(b.isPointLight){let B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){let T=b.shadow,k=t.get(b);k.shadowIntensity=T.intensity,k.shadowBias=T.bias,k.shadowNormalBias=T.normalBias,k.shadowRadius=T.radius,k.shadowMapSize=T.mapSize,k.shadowCameraNear=T.camera.near,k.shadowCameraFar=T.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=b.shadow.matrix,R++}i.point[g]=B,g++}else if(b.isHemisphereLight){let B=e.get(b);B.skyColor.copy(b.color).multiplyScalar(D),B.groundColor.copy(b.groundColor).multiplyScalar(D),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==E||w.numPointShadows!==R||w.numSpotShadows!==S||w.numSpotMaps!==N||w.numLightProbes!==L)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=S+N-I,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,w.directionalLength=f,w.pointLength=g,w.spotLength=y,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=E,w.numPointShadows=R,w.numSpotShadows=S,w.numSpotMaps=N,w.numLightProbes=L,i.version=qx++)}function c(l,h){let u=0,d=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let R=l[p];if(R.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(R.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(R.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(R.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(R.width*.5,0,0),S.halfHeight.set(0,R.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(R.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(m),d++}else if(R.isHemisphereLight){let S=i.hemi[y];S.direction.setFromMatrixPosition(R.matrixWorld),S.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:i}}function gf(n){let e=new Zx(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Jx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gf(n),e.set(s,[o])):r>=a.length?(o=new gf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ra=class extends Yi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends Yi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jx=`uniform sampler2D shadow_pass;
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
}`;function Kx(n,e,t){let i=new sa,s=new Ne,r=new Ne,a=new Nt,o=new ra({depthPacking:mh}),c=new Oc,l={},h=t.maxTextureSize,u={[Xi]:rn,[rn]:Xi,[En]:En},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:$x,fragmentShader:jx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new dn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ef;let p=this.type;this.render=function(I,L,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let x=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Gi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==_i&&this.type===_i,O=p===_i&&this.type!==_i;for(let J=0,B=I.length;J<B;J++){let T=I[J],k=T.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ne=k.getFrameExtents();if(s.multiply(ne),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,k.mapSize.y=r.y)),k.map===null||D===!0||O===!0){let me=this.type!==_i?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new bi(s.x,s.y,me),k.map.texture.name=T.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ie=k.getViewportCount();for(let me=0;me<ie;me++){let xe=k.getViewport(me);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),P.viewport(a),k.updateMatrices(T,me),i=k.getFrustum(),S(L,w,k.camera,T,this.type)}k.isPointLightShadow!==!0&&this.type===_i&&E(k,w),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,_,b)};function E(I,L){let w=e.update(y);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new bi(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,w,d,y,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,w,f,y,null)}function R(I,L,w,x){let _=null,b=w.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(b!==void 0)_=b;else if(_=w.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let P=_.uuid,D=L.uuid,O=l[P];O===void 0&&(O={},l[P]=O);let J=O[D];J===void 0&&(J=_.clone(),O[D]=J,L.addEventListener("dispose",N)),_=J}if(_.visible=L.visible,_.wireframe=L.wireframe,x===_i?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:u[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=n.properties.get(_);P.light=w}return _}function S(I,L,w,x,_){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===_i)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld);let D=e.update(I),O=I.material;if(Array.isArray(O)){let J=D.groups;for(let B=0,T=J.length;B<T;B++){let k=J[B],ne=O[k.materialIndex];if(ne&&ne.visible){let ie=R(I,ne,x,_);I.onBeforeShadow(n,I,L,w,D,ie,k),n.renderBufferDirect(w,null,D,ie,I,k),I.onAfterShadow(n,I,L,w,D,ie,k)}}}else if(O.visible){let J=R(I,O,x,_);I.onBeforeShadow(n,I,L,w,D,J,null),n.renderBufferDirect(w,null,D,J,I,null),I.onAfterShadow(n,I,L,w,D,J,null)}}let P=I.children;for(let D=0,O=P.length;D<O;D++)S(P[D],L,w,x,_)}function N(I){I.target.removeEventListener("dispose",N);for(let w in l){let x=l[w],_=I.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var Qx={[Hl]:Gl,[Wl]:Yl,[Xl]:Zl,[sr]:ql,[Gl]:Hl,[Yl]:Wl,[Zl]:Xl,[ql]:sr};function e_(n,e){function t(){let H=!1,Te=new Nt,re=null,de=new Nt(0,0,0,0);return{setMask:function(Pe){re!==Pe&&!H&&(n.colorMask(Pe,Pe,Pe,Pe),re=Pe)},setLocked:function(Pe){H=Pe},setClear:function(Pe,Re,je,Ut,Jt){Jt===!0&&(Pe*=Ut,Re*=Ut,je*=Ut),Te.set(Pe,Re,je,Ut),de.equals(Te)===!1&&(n.clearColor(Pe,Re,je,Ut),de.copy(Te))},reset:function(){H=!1,re=null,de.set(-1,0,0,0)}}}function i(){let H=!1,Te=!1,re=null,de=null,Pe=null;return{setReversed:function(Re){if(Te!==Re){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let Ut=Pe;Pe=null,this.setClear(Ut)}Te=Re},getReversed:function(){return Te},setTest:function(Re){Re?he(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(Re){re!==Re&&!H&&(n.depthMask(Re),re=Re)},setFunc:function(Re){if(Te&&(Re=Qx[Re]),de!==Re){switch(Re){case Hl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Re}},setLocked:function(Re){H=Re},setClear:function(Re){Pe!==Re&&(Te&&(Re=1-Re),n.clearDepth(Re),Pe=Re)},reset:function(){H=!1,re=null,de=null,Pe=null,Te=!1}}}function s(){let H=!1,Te=null,re=null,de=null,Pe=null,Re=null,je=null,Ut=null,Jt=null;return{setTest:function(gt){H||(gt?he(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(gt){Te!==gt&&!H&&(n.stencilMask(gt),Te=gt)},setFunc:function(gt,Bn,hi){(re!==gt||de!==Bn||Pe!==hi)&&(n.stencilFunc(gt,Bn,hi),re=gt,de=Bn,Pe=hi)},setOp:function(gt,Bn,hi){(Re!==gt||je!==Bn||Ut!==hi)&&(n.stencilOp(gt,Bn,hi),Re=gt,je=Bn,Ut=hi)},setLocked:function(gt){H=gt},setClear:function(gt){Jt!==gt&&(n.clearStencil(gt),Jt=gt)},reset:function(){H=!1,Te=null,re=null,de=null,Pe=null,Re=null,je=null,Ut=null,Jt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,E=null,R=null,S=null,N=null,I=null,L=new Ze(0,0,0),w=0,x=!1,_=null,b=null,P=null,D=null,O=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,T=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=T>=1):k.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=T>=2);let ne=null,ie={},me=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),Le=new Nt().fromArray(me),ae=new Nt().fromArray(xe);function $(H,Te,re,de){let Pe=new Uint8Array(4),Re=n.createTexture();n.bindTexture(H,Re),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<re;je++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(Te+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Re}let pe={};pe[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(sr),Q(!1),Z(gu),he(n.CULL_FACE),Y(Gi);function he(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function G(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Ae(H,Te){return u[H]!==Te?(n.bindFramebuffer(H,Te),u[H]=Te,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Te),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function qe(H,Te){let re=f,de=!1;if(H){re=d.get(Te),re===void 0&&(re=[],d.set(Te,re));let Pe=H.textures;if(re.length!==Pe.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,je=Pe.length;Re<je;Re++)re[Re]=n.COLOR_ATTACHMENT0+Re;re.length=Pe.length,de=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,de=!0);de&&n.drawBuffers(re)}function ht(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let $e={[ms]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};$e[x0]=n.MIN,$e[_0]=n.MAX;let St={[v0]:n.ZERO,[y0]:n.ONE,[M0]:n.SRC_COLOR,[zl]:n.SRC_ALPHA,[A0]:n.SRC_ALPHA_SATURATE,[T0]:n.DST_COLOR,[S0]:n.DST_ALPHA,[b0]:n.ONE_MINUS_SRC_COLOR,[Vl]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[w0]:n.ONE_MINUS_DST_ALPHA,[C0]:n.CONSTANT_COLOR,[R0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[P0]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(H,Te,re,de,Pe,Re,je,Ut,Jt,gt){if(H===Gi){y===!0&&(G(n.BLEND),y=!1);return}if(y===!1&&(he(n.BLEND),y=!0),H!==p0){if(H!==m||gt!==x){if((p!==ms||S!==ms)&&(n.blendEquation(n.FUNC_ADD),p=ms,S=ms),gt)switch(H){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFunc(n.ONE,n.ONE);break;case _u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case _u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,R=null,N=null,I=null,L.set(0,0,0),w=0,m=H,x=gt}return}Pe=Pe||Te,Re=Re||re,je=je||de,(Te!==p||Pe!==S)&&(n.blendEquationSeparate($e[Te],$e[Pe]),p=Te,S=Pe),(re!==E||de!==R||Re!==N||je!==I)&&(n.blendFuncSeparate(St[re],St[de],St[Re],St[je]),E=re,R=de,N=Re,I=je),(Ut.equals(L)===!1||Jt!==w)&&(n.blendColor(Ut.r,Ut.g,Ut.b,Jt),L.copy(Ut),w=Jt),m=H,x=!1}function F(H,Te){H.side===En?G(n.CULL_FACE):he(n.CULL_FACE);let re=H.side===rn;Te&&(re=!re),Q(re),H.blending===er&&H.transparent===!1?Y(Gi):Y(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let de=H.stencilWrite;o.setTest(de),de&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),A(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(H){_!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),_=H)}function Z(H){H!==u0?(he(n.CULL_FACE),H!==b&&(H===gu?n.cullFace(n.BACK):H===f0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),b=H}function U(H){H!==P&&(B&&n.lineWidth(H),P=H)}function A(H,Te,re){H?(he(n.POLYGON_OFFSET_FILL),(D!==Te||O!==re)&&(n.polygonOffset(Te,re),D=Te,O=re)):G(n.POLYGON_OFFSET_FILL)}function ee(H){H?he(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function v(H){H===void 0&&(H=n.TEXTURE0+J-1),ne!==H&&(n.activeTexture(H),ne=H)}function M(H,Te,re){re===void 0&&(ne===null?re=n.TEXTURE0+J-1:re=ne);let de=ie[re];de===void 0&&(de={type:void 0,texture:void 0},ie[re]=de),(de.type!==H||de.texture!==Te)&&(ne!==re&&(n.activeTexture(re),ne=re),n.bindTexture(H,Te||pe[H]),de.type=H,de.texture=Te)}function z(){let H=ie[ne];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function te(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(H){Le.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Le.copy(H))}function fe(H){ae.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ae.copy(H))}function Ve(H,Te){let re=l.get(Te);re===void 0&&(re=new WeakMap,l.set(Te,re));let de=re.get(H);de===void 0&&(de=n.getUniformBlockIndex(Te,H.name),re.set(H,de))}function Xe(H,Te){let de=l.get(Te).get(H);c.get(Te)!==de&&(n.uniformBlockBinding(Te,de,H.__bindingPointIndex),c.set(Te,de))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ne=null,ie={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,E=null,R=null,S=null,N=null,I=null,L=new Ze(0,0,0),w=0,x=!1,_=null,b=null,P=null,D=null,O=null,Le.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:G,bindFramebuffer:Ae,drawBuffers:qe,useProgram:ht,setBlending:Y,setMaterial:F,setFlipSided:Q,setCullFace:Z,setLineWidth:U,setPolygonOffset:A,setScissorTest:ee,activeTexture:v,bindTexture:M,unbindTexture:z,compressedTexImage2D:te,compressedTexImage3D:oe,texImage2D:Ue,texImage3D:ue,updateUBOMapping:Ve,uniformBlockBinding:Xe,texStorage2D:tt,texStorage3D:_e,texSubImage2D:se,texSubImage3D:Ce,compressedTexSubImage2D:Me,compressedTexSubImage3D:we,scissor:ge,viewport:fe,reset:mt}}function xf(n,e,t,i){let s=t_(i);switch(t){case Pf:return n*e;case Df:return n*e;case Uf:return n*e*2;case uh:return n*e/s.components*s.byteLength;case fh:return n*e/s.components*s.byteLength;case Nf:return n*e*2/s.components*s.byteLength;case dh:return n*e*2/s.components*s.byteLength;case Lf:return n*e*3/s.components*s.byteLength;case Xn:return n*e*4/s.components*s.byteLength;case ph:return n*e*4/s.components*s.byteLength;case Ka:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(n,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(n,8)*Math.max(e,8)/2;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case no:case yc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ff:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sc:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t_(n){switch(n){case Mi:case Cf:return{byteLength:1,components:1};case ta:case Rf:case fa:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case ys:case lh:case ti:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function n_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,M){return f?new OffscreenCanvas(v,M):ro("canvas")}function y(v,M,z){let te=1,oe=ee(v);if((oe.width>z||oe.height>z)&&(te=z/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let se=Math.floor(te*oe.width),Ce=Math.floor(te*oe.height);u===void 0&&(u=g(se,Ce));let Me=M?g(se,Ce):u;return Me.width=se,Me.height=Ce,Me.getContext("2d").drawImage(v,0,0,se,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+se+"x"+Ce+")."),Me}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),v;return v}function m(v){return v.generateMipmaps}function p(v){n.generateMipmap(v)}function E(v){return v.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?n.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(v,M,z,te,oe=!1){if(v!==null){if(n[v]!==void 0)return n[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let se=M;if(M===n.RED&&(z===n.FLOAT&&(se=n.R32F),z===n.HALF_FLOAT&&(se=n.R16F),z===n.UNSIGNED_BYTE&&(se=n.R8)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(se=n.R8UI),z===n.UNSIGNED_SHORT&&(se=n.R16UI),z===n.UNSIGNED_INT&&(se=n.R32UI),z===n.BYTE&&(se=n.R8I),z===n.SHORT&&(se=n.R16I),z===n.INT&&(se=n.R32I)),M===n.RG&&(z===n.FLOAT&&(se=n.RG32F),z===n.HALF_FLOAT&&(se=n.RG16F),z===n.UNSIGNED_BYTE&&(se=n.RG8)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(se=n.RG8UI),z===n.UNSIGNED_SHORT&&(se=n.RG16UI),z===n.UNSIGNED_INT&&(se=n.RG32UI),z===n.BYTE&&(se=n.RG8I),z===n.SHORT&&(se=n.RG16I),z===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(se=n.RGB8UI),z===n.UNSIGNED_SHORT&&(se=n.RGB16UI),z===n.UNSIGNED_INT&&(se=n.RGB32UI),z===n.BYTE&&(se=n.RGB8I),z===n.SHORT&&(se=n.RGB16I),z===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),z===n.UNSIGNED_INT&&(se=n.RGBA32UI),z===n.BYTE&&(se=n.RGBA8I),z===n.SHORT&&(se=n.RGBA16I),z===n.INT&&(se=n.RGBA32I)),M===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),M===n.RGBA){let Ce=oe?Do:at.getTransfer(te);z===n.FLOAT&&(se=n.RGBA32F),z===n.HALF_FLOAT&&(se=n.RGBA16F),z===n.UNSIGNED_BYTE&&(se=Ce===_t?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function S(v,M){let z;return v?M===null||M===ys||M===or?z=n.DEPTH24_STENCIL8:M===ti?z=n.DEPTH32F_STENCIL8:M===ta&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ys||M===or?z=n.DEPTH_COMPONENT24:M===ti?z=n.DEPTH_COMPONENT32F:M===ta&&(z=n.DEPTH_COMPONENT16),z}function N(v,M){return m(v)===!0||v.isFramebufferTexture&&v.minFilter!==pn&&v.minFilter!==ei?Math.log2(Math.max(M.width,M.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?M.mipmaps.length:1}function I(v){let M=v.target;M.removeEventListener("dispose",I),w(M),M.isVideoTexture&&h.delete(M)}function L(v){let M=v.target;M.removeEventListener("dispose",L),_(M)}function w(v){let M=i.get(v);if(M.__webglInit===void 0)return;let z=v.source,te=d.get(z);if(te){let oe=te[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&x(v),Object.keys(te).length===0&&d.delete(z)}i.remove(v)}function x(v){let M=i.get(v);n.deleteTexture(M.__webglTexture);let z=v.source,te=d.get(z);delete te[M.__cacheKey],a.memory.textures--}function _(v){let M=i.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),i.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let oe=0;oe<M.__webglFramebuffer[te].length;oe++)n.deleteFramebuffer(M.__webglFramebuffer[te][oe]);else n.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)n.deleteFramebuffer(M.__webglFramebuffer[te]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=v.textures;for(let te=0,oe=z.length;te<oe;te++){let se=i.get(z[te]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(z[te])}i.remove(v)}let b=0;function P(){b=0}function D(){let v=b;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),b+=1,v}function O(v){let M=[];return M.push(v.wrapS),M.push(v.wrapT),M.push(v.wrapR||0),M.push(v.magFilter),M.push(v.minFilter),M.push(v.anisotropy),M.push(v.internalFormat),M.push(v.format),M.push(v.type),M.push(v.generateMipmaps),M.push(v.premultiplyAlpha),M.push(v.flipY),M.push(v.unpackAlignment),M.push(v.colorSpace),M.join()}function J(v,M){let z=i.get(v);if(v.isVideoTexture&&U(v),v.isRenderTargetTexture===!1&&v.version>0&&z.__version!==v.version){let te=v.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(z,v,M);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function B(v,M){let z=i.get(v);if(v.version>0&&z.__version!==v.version){ae(z,v,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function T(v,M){let z=i.get(v);if(v.version>0&&z.__version!==v.version){ae(z,v,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function k(v,M){let z=i.get(v);if(v.version>0&&z.__version!==v.version){$(z,v,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}let ne={[jl]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},ie={[pn]:n.NEAREST,[V0]:n.NEAREST_MIPMAP_NEAREST,[Ca]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},me={[W0]:n.NEVER,[$0]:n.ALWAYS,[X0]:n.LESS,[Of]:n.LEQUAL,[q0]:n.EQUAL,[J0]:n.GEQUAL,[Y0]:n.GREATER,[Z0]:n.NOTEQUAL};function xe(v,M){if(M.type===ti&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ei||M.magFilter===ll||M.magFilter===Ca||M.magFilter===vs||M.minFilter===ei||M.minFilter===ll||M.minFilter===Ca||M.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(v,n.TEXTURE_WRAP_S,ne[M.wrapS]),n.texParameteri(v,n.TEXTURE_WRAP_T,ne[M.wrapT]),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,ne[M.wrapR]),n.texParameteri(v,n.TEXTURE_MAG_FILTER,ie[M.magFilter]),n.texParameteri(v,n.TEXTURE_MIN_FILTER,ie[M.minFilter]),M.compareFunction&&(n.texParameteri(v,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(v,n.TEXTURE_COMPARE_FUNC,me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==Ca&&M.minFilter!==vs||M.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(v,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Le(v,M){let z=!1;v.__webglInit===void 0&&(v.__webglInit=!0,M.addEventListener("dispose",I));let te=M.source,oe=d.get(te);oe===void 0&&(oe={},d.set(te,oe));let se=O(M);if(se!==v.__cacheKey){oe[se]===void 0&&(oe[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),oe[se].usedTimes++;let Ce=oe[v.__cacheKey];Ce!==void 0&&(oe[v.__cacheKey].usedTimes--,Ce.usedTimes===0&&x(M)),v.__cacheKey=se,v.__webglTexture=oe[se].texture}return z}function ae(v,M,z){let te=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=n.TEXTURE_3D);let oe=Le(v,M),se=M.source;t.bindTexture(te,v.__webglTexture,n.TEXTURE0+z);let Ce=i.get(se);if(se.version!==Ce.__version||oe===!0){t.activeTexture(n.TEXTURE0+z);let Me=at.getPrimaries(at.workingColorSpace),we=M.colorSpace===Hi?null:at.getPrimaries(M.colorSpace),tt=M.colorSpace===Hi||Me===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let _e=y(M.image,!1,s.maxTextureSize);_e=A(M,_e);let Ue=r.convert(M.format,M.colorSpace),ue=r.convert(M.type),ge=R(M.internalFormat,Ue,ue,M.colorSpace,M.isVideoTexture);xe(te,M);let fe,Ve=M.mipmaps,Xe=M.isVideoTexture!==!0,mt=Ce.__version===void 0||oe===!0,H=se.dataReady,Te=N(M,_e);if(M.isDepthTexture)ge=S(M.format===lr,M.type),mt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,ge,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,ge,_e.width,_e.height,0,Ue,ue,null));else if(M.isDataTexture)if(Ve.length>0){Xe&&mt&&t.texStorage2D(n.TEXTURE_2D,Te,ge,Ve[0].width,Ve[0].height);for(let re=0,de=Ve.length;re<de;re++)fe=Ve[re],Xe?H&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,fe.width,fe.height,Ue,ue,fe.data):t.texImage2D(n.TEXTURE_2D,re,ge,fe.width,fe.height,0,Ue,ue,fe.data);M.generateMipmaps=!1}else Xe?(mt&&t.texStorage2D(n.TEXTURE_2D,Te,ge,_e.width,_e.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Ue,ue,_e.data)):t.texImage2D(n.TEXTURE_2D,0,ge,_e.width,_e.height,0,Ue,ue,_e.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Xe&&mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ge,Ve[0].width,Ve[0].height,_e.depth);for(let re=0,de=Ve.length;re<de;re++)if(fe=Ve[re],M.format!==Xn)if(Ue!==null)if(Xe){if(H)if(M.layerUpdates.size>0){let Pe=xf(fe.width,fe.height,M.format,M.type);for(let Re of M.layerUpdates){let je=fe.data.subarray(Re*Pe/fe.data.BYTES_PER_ELEMENT,(Re+1)*Pe/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Re,fe.width,fe.height,1,Ue,je)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,fe.width,fe.height,_e.depth,Ue,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,ge,fe.width,fe.height,_e.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,fe.width,fe.height,_e.depth,Ue,ue,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,ge,fe.width,fe.height,_e.depth,0,Ue,ue,fe.data)}else{Xe&&mt&&t.texStorage2D(n.TEXTURE_2D,Te,ge,Ve[0].width,Ve[0].height);for(let re=0,de=Ve.length;re<de;re++)fe=Ve[re],M.format!==Xn?Ue!==null?Xe?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,fe.width,fe.height,Ue,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,re,ge,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?H&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,fe.width,fe.height,Ue,ue,fe.data):t.texImage2D(n.TEXTURE_2D,re,ge,fe.width,fe.height,0,Ue,ue,fe.data)}else if(M.isDataArrayTexture)if(Xe){if(mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ge,_e.width,_e.height,_e.depth),H)if(M.layerUpdates.size>0){let re=xf(_e.width,_e.height,M.format,M.type);for(let de of M.layerUpdates){let Pe=_e.data.subarray(de*re/_e.data.BYTES_PER_ELEMENT,(de+1)*re/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,_e.width,_e.height,1,Ue,ue,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ue,ue,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,_e.width,_e.height,_e.depth,0,Ue,ue,_e.data);else if(M.isData3DTexture)Xe?(mt&&t.texStorage3D(n.TEXTURE_3D,Te,ge,_e.width,_e.height,_e.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ue,ue,_e.data)):t.texImage3D(n.TEXTURE_3D,0,ge,_e.width,_e.height,_e.depth,0,Ue,ue,_e.data);else if(M.isFramebufferTexture){if(mt)if(Xe)t.texStorage2D(n.TEXTURE_2D,Te,ge,_e.width,_e.height);else{let re=_e.width,de=_e.height;for(let Pe=0;Pe<Te;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,ge,re,de,0,Ue,ue,null),re>>=1,de>>=1}}else if(Ve.length>0){if(Xe&&mt){let re=ee(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Te,ge,re.width,re.height)}for(let re=0,de=Ve.length;re<de;re++)fe=Ve[re],Xe?H&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Ue,ue,fe):t.texImage2D(n.TEXTURE_2D,re,ge,Ue,ue,fe);M.generateMipmaps=!1}else if(Xe){if(mt){let re=ee(_e);t.texStorage2D(n.TEXTURE_2D,Te,ge,re.width,re.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,ue,_e)}else t.texImage2D(n.TEXTURE_2D,0,ge,Ue,ue,_e);m(M)&&p(te),Ce.__version=se.version,M.onUpdate&&M.onUpdate(M)}v.__version=M.version}function $(v,M,z){if(M.image.length!==6)return;let te=Le(v,M),oe=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+z);let se=i.get(oe);if(oe.version!==se.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let Ce=at.getPrimaries(at.workingColorSpace),Me=M.colorSpace===Hi?null:at.getPrimaries(M.colorSpace),we=M.colorSpace===Hi||Ce===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let tt=M.isCompressedTexture||M.image[0].isCompressedTexture,_e=M.image[0]&&M.image[0].isDataTexture,Ue=[];for(let de=0;de<6;de++)!tt&&!_e?Ue[de]=y(M.image[de],!0,s.maxCubemapSize):Ue[de]=_e?M.image[de].image:M.image[de],Ue[de]=A(M,Ue[de]);let ue=Ue[0],ge=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),Ve=R(M.internalFormat,ge,fe,M.colorSpace),Xe=M.isVideoTexture!==!0,mt=se.__version===void 0||te===!0,H=oe.dataReady,Te=N(M,ue);xe(n.TEXTURE_CUBE_MAP,M);let re;if(tt){Xe&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ve,ue.width,ue.height);for(let de=0;de<6;de++){re=Ue[de].mipmaps;for(let Pe=0;Pe<re.length;Pe++){let Re=re[Pe];M.format!==Xn?ge!==null?Xe?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,Re.width,Re.height,ge,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,Re.width,Re.height,ge,fe,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,Ve,Re.width,Re.height,0,ge,fe,Re.data)}}}else{if(re=M.mipmaps,Xe&&mt){re.length>0&&Te++;let de=ee(Ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ve,de.width,de.height)}for(let de=0;de<6;de++)if(_e){Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ue[de].width,Ue[de].height,ge,fe,Ue[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ve,Ue[de].width,Ue[de].height,0,ge,fe,Ue[de].data);for(let Pe=0;Pe<re.length;Pe++){let je=re[Pe].image[de].image;Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,je.width,je.height,ge,fe,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,Ve,je.width,je.height,0,ge,fe,je.data)}}else{Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ge,fe,Ue[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ve,ge,fe,Ue[de]);for(let Pe=0;Pe<re.length;Pe++){let Re=re[Pe];Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,ge,fe,Re.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,Ve,ge,fe,Re.image[de])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),se.__version=oe.version,M.onUpdate&&M.onUpdate(M)}v.__version=M.version}function pe(v,M,z,te,oe,se){let Ce=r.convert(z.format,z.colorSpace),Me=r.convert(z.type),we=R(z.internalFormat,Ce,Me,z.colorSpace),tt=i.get(M),_e=i.get(z);if(_e.__renderTarget=M,!tt.__hasExternalTextures){let Ue=Math.max(1,M.width>>se),ue=Math.max(1,M.height>>se);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,se,we,Ue,ue,M.depth,0,Ce,Me,null):t.texImage2D(oe,se,we,Ue,ue,0,Ce,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,v),Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,oe,_e.__webglTexture,0,Q(M)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,oe,_e.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(v,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,v),M.depthBuffer){let te=M.depthTexture,oe=te&&te.isDepthTexture?te.type:null,se=S(M.stencilBuffer,oe),Ce=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=Q(M);Z(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,se,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,v)}else{let te=M.textures;for(let oe=0;oe<te.length;oe++){let se=te[oe],Ce=r.convert(se.format,se.colorSpace),Me=r.convert(se.type),we=R(se.internalFormat,Ce,Me,se.colorSpace),tt=Q(M);z&&Z(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,we,M.width,M.height):Z(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,we,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,we,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function G(v,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,v),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(M.depthTexture);te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let oe=te.__webglTexture,se=Q(M);if(M.depthTexture.format===tr)Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(M.depthTexture.format===lr)Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ae(v){let M=i.get(v),z=v.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==v.depthTexture){let te=v.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=te}if(v.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");G(M.__webglFramebuffer,v)}else if(z){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=n.createRenderbuffer(),he(M.__webglDepthbuffer[te],v,!1);else{let oe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,se)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),he(M.__webglDepthbuffer,v,!1);else{let te=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(v,M,z){let te=i.get(v);M!==void 0&&pe(te.__webglFramebuffer,v,v.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ae(v)}function ht(v){let M=v.texture,z=i.get(v),te=i.get(M);v.addEventListener("dispose",L);let oe=v.textures,se=v.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=M.version,a.memory.textures++),se){z.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[Me]=[];for(let we=0;we<M.mipmaps.length;we++)z.__webglFramebuffer[Me][we]=n.createFramebuffer()}else z.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Me=0;Me<M.mipmaps.length;Me++)z.__webglFramebuffer[Me]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let Me=0,we=oe.length;Me<we;Me++){let tt=i.get(oe[Me]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(v.samples>0&&Z(v)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Me=0;Me<oe.length;Me++){let we=oe[Me];z.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Me]);let tt=r.convert(we.format,we.colorSpace),_e=r.convert(we.type),Ue=R(we.internalFormat,tt,_e,we.colorSpace,v.isXRRenderTarget===!0),ue=Q(v);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Ue,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,z.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),v.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),he(z.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),xe(n.TEXTURE_CUBE_MAP,M);for(let Me=0;Me<6;Me++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)pe(z.__webglFramebuffer[Me][we],v,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,we);else pe(z.__webglFramebuffer[Me],v,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Me=0,we=oe.length;Me<we;Me++){let tt=oe[Me],_e=i.get(tt);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),xe(n.TEXTURE_2D,tt),pe(z.__webglFramebuffer,v,tt,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),m(tt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Me=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,te.__webglTexture),xe(Me,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)pe(z.__webglFramebuffer[we],v,M,n.COLOR_ATTACHMENT0,Me,we);else pe(z.__webglFramebuffer,v,M,n.COLOR_ATTACHMENT0,Me,0);m(M)&&p(Me),t.unbindTexture()}v.depthBuffer&&Ae(v)}function $e(v){let M=v.textures;for(let z=0,te=M.length;z<te;z++){let oe=M[z];if(m(oe)){let se=E(v),Ce=i.get(oe).__webglTexture;t.bindTexture(se,Ce),p(se),t.unbindTexture()}}}let St=[],Y=[];function F(v){if(v.samples>0){if(Z(v)===!1){let M=v.textures,z=v.width,te=v.height,oe=n.COLOR_BUFFER_BIT,se=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(v),Me=M.length>1;if(Me)for(let we=0;we<M.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<M.length;we++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let tt=i.get(M[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,z,te,0,0,z,te,oe,n.NEAREST),c===!0&&(St.length=0,Y.length=0,St.push(n.COLOR_ATTACHMENT0+we),v.depthBuffer&&v.resolveDepthBuffer===!1&&(St.push(se),Y.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let we=0;we<M.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let tt=i.get(M[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){let M=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Q(v){return Math.min(s.maxSamples,v.samples)}function Z(v){let M=i.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(v){let M=a.render.frame;h.get(v)!==M&&(h.set(v,M),v.update())}function A(v,M){let z=v.colorSpace,te=v.format,oe=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||z!==gr&&z!==Hi&&(at.getTransfer(z)===_t?(te!==Xn||oe!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function ee(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=J,this.setTexture2DArray=B,this.setTexture3D=T,this.setTextureCube=k,this.rebindTextures=qe,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Z}function i_(n,e){function t(i,s=Hi){let r,a=at.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return n.BYTE;if(i===Rf)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===fa)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===Xn)return n.RGBA;if(i===Df)return n.LUMINANCE;if(i===Uf)return n.LUMINANCE_ALPHA;if(i===tr)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===Nf)return n.RG;if(i===dh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===Ka||i===Qa||i===eo||i===to)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===no||i===yc||i===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===no)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ff||i===bc||i===Sc||i===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===no)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Bc=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qs=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new gn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ni({vertexShader:r_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dn(new mo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,y=new kc,m=t.getContextAttributes(),p=null,E=null,R=[],S=[],N=new Ne,I=null,L=new fn;L.viewport=new Nt;let w=new fn;w.viewport=new Nt;let x=[L,w],_=new Bc,b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let $=R[ae];return $===void 0&&($=new Kr,R[ae]=$),$.getTargetRaySpace()},this.getControllerGrip=function(ae){let $=R[ae];return $===void 0&&($=new Kr,R[ae]=$),$.getGripSpace()},this.getHand=function(ae){let $=R[ae];return $===void 0&&($=new Kr,R[ae]=$),$.getHandSpace()};function D(ae){let $=S.indexOf(ae.inputSource);if($===-1)return;let pe=R[$];pe!==void 0&&(pe.update(ae.inputSource,ae.frame,l||a),pe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let ae=0;ae<R.length;ae++){let $=S[ae];$!==null&&(S[ae]=null,R[ae].disconnect($))}b=null,P=null,y.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new bi(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let $=null,pe=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=m.stencil?lr:tr,pe=m.stencil?or:ys);let G={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(G),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new bi(d.textureWidth,d.textureHeight,{format:Xn,type:Mi,depthTexture:new xo(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(ae){for(let $=0;$<ae.removed.length;$++){let pe=ae.removed[$],he=S.indexOf(pe);he>=0&&(S[he]=null,R[he].disconnect(pe))}for(let $=0;$<ae.added.length;$++){let pe=ae.added[$],he=S.indexOf(pe);if(he===-1){for(let Ae=0;Ae<R.length;Ae++)if(Ae>=S.length){S.push(pe),he=Ae;break}else if(S[Ae]===null){S[Ae]=pe,he=Ae;break}if(he===-1)break}let G=R[he];G&&G.connect(pe)}}let B=new V,T=new V;function k(ae,$,pe){B.setFromMatrixPosition($.matrixWorld),T.setFromMatrixPosition(pe.matrixWorld);let he=B.distanceTo(T),G=$.projectionMatrix.elements,Ae=pe.projectionMatrix.elements,qe=G[14]/(G[10]-1),ht=G[14]/(G[10]+1),$e=(G[9]+1)/G[5],St=(G[9]-1)/G[5],Y=(G[8]-1)/G[0],F=(Ae[8]+1)/Ae[0],Q=qe*Y,Z=qe*F,U=he/(-Y+F),A=U*-Y;if($.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(A),ae.translateZ(U),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),G[10]===-1)ae.projectionMatrix.copy($.projectionMatrix),ae.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let ee=qe+U,v=ht+U,M=Q-A,z=Z+(he-A),te=$e*ht/v*ee,oe=St*ht/v*ee;ae.projectionMatrix.makePerspective(M,z,te,oe,ee,v),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function ne(ae,$){$===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices($.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let $=ae.near,pe=ae.far;y.texture!==null&&(y.depthNear>0&&($=y.depthNear),y.depthFar>0&&(pe=y.depthFar)),_.near=w.near=L.near=$,_.far=w.far=L.far=pe,(b!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,P=_.far),L.layers.mask=ae.layers.mask|2,w.layers.mask=ae.layers.mask|4,_.layers.mask=L.layers.mask|w.layers.mask;let he=ae.parent,G=_.cameras;ne(_,he);for(let Ae=0;Ae<G.length;Ae++)ne(G[Ae],he);G.length===2?k(_,L,w):_.projectionMatrix.copy(L.projectionMatrix),ie(ae,_,he)};function ie(ae,$,pe){pe===null?ae.matrix.copy($.matrixWorld):(ae.matrix.copy(pe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply($.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy($.projectionMatrix),ae.projectionMatrixInverse.copy($.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=na*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ae){c=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let me=null;function xe(ae,$){if(h=$.getViewerPose(l||a),g=$,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let he=!1;pe.length!==_.cameras.length&&(_.cameras.length=0,he=!0);for(let Ae=0;Ae<pe.length;Ae++){let qe=pe[Ae],ht=null;if(f!==null)ht=f.getViewport(qe);else{let St=u.getViewSubImage(d,qe);ht=St.viewport,Ae===0&&(e.setRenderTargetTextures(E,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(E))}let $e=x[Ae];$e===void 0&&($e=new fn,$e.layers.enable(Ae),$e.viewport=new Nt,x[Ae]=$e),$e.matrix.fromArray(qe.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(qe.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ht.x,ht.y,ht.width,ht.height),Ae===0&&(_.matrix.copy($e.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),he===!0&&_.cameras.push($e)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")){let Ae=u.getDepthInformation(pe[0]);Ae&&Ae.isValid&&Ae.texture&&y.init(e,Ae,s.renderState)}}for(let pe=0;pe<R.length;pe++){let he=S[pe],G=R[pe];he!==null&&G!==void 0&&G.update(he,$,l||a)}me&&me(ae,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let Le=new Hf;Le.setAnimationLoop(xe),this.setAnimationLoop=function(ae){me=ae},this.dispose=function(){}}},ds=new Kt,o_=new pt;function l_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,R,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,E,R):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),R=E.envMap,S=E.envMapRotation;R&&(m.envMap.value=R,ds.copy(S),ds.x*=-1,ds.y*=-1,ds.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),m.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(ds)),m.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=R*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,R){let S=R.program;i.uniformBlockBinding(E,S)}function l(E,R){let S=s[E.id];S===void 0&&(g(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",m));let N=R.program;i.updateUBOMapping(E,N);let I=e.render.frame;r[E.id]!==I&&(d(E),r[E.id]=I)}function h(E){let R=u();E.__bindingPointIndex=R;let S=n.createBuffer(),N=E.__size,I=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,N,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,S),S}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let R=s[E.id],S=E.uniforms,N=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let I=0,L=S.length;I<L;I++){let w=Array.isArray(S[I])?S[I]:[S[I]];for(let x=0,_=w.length;x<_;x++){let b=w[x];if(f(b,I,x,N)===!0){let P=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],O=0;for(let J=0;J<D.length;J++){let B=D[J],T=y(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,P+O,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,O),O+=T.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,R,S,N){let I=E.value,L=R+"_"+S;if(N[L]===void 0)return typeof I=="number"||typeof I=="boolean"?N[L]=I:N[L]=I.clone(),!0;{let w=N[L];if(typeof I=="number"||typeof I=="boolean"){if(w!==I)return N[L]=I,!0}else if(w.equals(I)===!1)return w.copy(I),!0}return!1}function g(E){let R=E.uniforms,S=0,N=16;for(let L=0,w=R.length;L<w;L++){let x=Array.isArray(R[L])?R[L]:[R[L]];for(let _=0,b=x.length;_<b;_++){let P=x[_],D=Array.isArray(P.value)?P.value:[P.value];for(let O=0,J=D.length;O<J;O++){let B=D[O],T=y(B),k=S%N,ne=k%T.boundary,ie=k+ne;S+=ne,ie!==0&&N-ie<T.storage&&(S+=N-ie),P.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=T.storage}}}let I=S%N;return I>0&&(S+=N-I),E.__size=S,E.__cache={},this}function y(E){let R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=48,R.storage=48):E.isMatrix4?(R.boundary=64,R.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),R}function m(E){let R=E.target;R.removeEventListener("dispose",m);let S=a.indexOf(R.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var _o=class{constructor(e={}){let{canvas:t=dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,E=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=Wi,this.toneMappingExposure=1;let S=this,N=!1,I=0,L=0,w=null,x=-1,_=null,b=new Nt,P=new Nt,D=null,O=new Ze(0),J=0,B=t.width,T=t.height,k=1,ne=null,ie=null,me=new Nt(0,0,B,T),xe=new Nt(0,0,B,T),Le=!1,ae=new sa,$=!1,pe=!1,he=new pt,G=new pt,Ae=new V,qe=new Nt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function St(){return w===null?k:1}let Y=i;function F(C,X){return t.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Re,!1),Y===null){let X="webgl2";if(Y=F(X,C),Y===null)throw F(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,Z,U,A,ee,v,M,z,te,oe,se,Ce,Me,we,tt,_e,Ue,ue,ge,fe,Ve,Xe,mt,H;function Te(){Q=new T1(Y),Q.init(),Xe=new i_(Y,Q),Z=new v1(Y,Q,e,Xe),U=new e_(Y,Q),Z.reverseDepthBuffer&&d&&U.buffers.depth.setReversed(!0),A=new C1(Y),ee=new Vx,v=new n_(Y,Q,U,ee,Z,Xe,A),M=new M1(S),z=new w1(S),te=new Np(Y),mt=new x1(Y,te),oe=new E1(Y,te,A,mt),se=new I1(Y,oe,te,A),ge=new R1(Y,Z,v),_e=new y1(ee),Ce=new zx(S,M,z,Q,Z,mt,_e),Me=new l_(S,ee),we=new Gx,tt=new Jx(Q),ue=new g1(S,M,z,U,se,f,c),Ue=new Kx(S,se,Z),H=new c_(Y,A,Z,U),fe=new _1(Y,Q,A),Ve=new A1(Y,Q,A),A.programs=Ce.programs,S.capabilities=Z,S.extensions=Q,S.properties=ee,S.renderLists=we,S.shadowMap=Ue,S.state=U,S.info=A}Te();let re=new zc(S,Y);this.xr=re,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(B,T,!1))},this.getSize=function(C){return C.set(B,T)},this.setSize=function(C,X,j=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,T=X,t.width=Math.floor(C*k),t.height=Math.floor(X*k),j===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(B*k,T*k).floor()},this.setDrawingBufferSize=function(C,X,j){B=C,T=X,k=j,t.width=Math.floor(C*j),t.height=Math.floor(X*j),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(me)},this.setViewport=function(C,X,j,K){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,X,j,K),U.viewport(b.copy(me).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(xe)},this.setScissor=function(C,X,j,K){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,X,j,K),U.scissor(P.copy(xe).multiplyScalar(k).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){U.setScissorTest(Le=C)},this.setOpaqueSort=function(C){ne=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor.apply(ue,arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha.apply(ue,arguments)},this.clear=function(C=!0,X=!0,j=!0){let K=0;if(C){let q=!1;if(w!==null){let ve=w.texture.format;q=ve===ph||ve===dh||ve===fh}if(q){let ve=w.texture.type,Ie=ve===Mi||ve===ys||ve===ta||ve===or||ve===ch||ve===hh,Fe=ue.getClearColor(),Oe=ue.getClearAlpha(),Ye=Fe.r,Ke=Fe.g,Be=Fe.b;Ie?(g[0]=Ye,g[1]=Ke,g[2]=Be,g[3]=Oe,Y.clearBufferuiv(Y.COLOR,0,g)):(y[0]=Ye,y[1]=Ke,y[2]=Be,y[3]=Oe,Y.clearBufferiv(Y.COLOR,0,y))}else K|=Y.COLOR_BUFFER_BIT}X&&(K|=Y.DEPTH_BUFFER_BIT),j&&(K|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),we.dispose(),tt.dispose(),ee.dispose(),M.dispose(),z.dispose(),se.dispose(),mt.dispose(),H.dispose(),Ce.dispose(),re.dispose(),re.removeEventListener("sessionstart",jh),re.removeEventListener("sessionend",Kh),as.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let C=A.autoReset,X=Ue.enabled,j=Ue.autoUpdate,K=Ue.needsUpdate,q=Ue.type;Te(),A.autoReset=C,Ue.enabled=X,Ue.autoUpdate=j,Ue.needsUpdate=K,Ue.type=q}function Re(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function je(C){let X=C.target;X.removeEventListener("dispose",je),Ut(X)}function Ut(C){Jt(C),ee.remove(C)}function Jt(C){let X=ee.get(C).programs;X!==void 0&&(X.forEach(function(j){Ce.releaseProgram(j)}),C.isShaderMaterial&&Ce.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,j,K,q,ve){X===null&&(X=ht);let Ie=q.isMesh&&q.matrixWorld.determinant()<0,Fe=e0(C,X,j,K,q);U.setMaterial(K,Ie);let Oe=j.index,Ye=1;if(K.wireframe===!0){if(Oe=oe.getWireframeAttribute(j),Oe===void 0)return;Ye=2}let Ke=j.drawRange,Be=j.attributes.position,ct=Ke.start*Ye,wt=(Ke.start+Ke.count)*Ye;ve!==null&&(ct=Math.max(ct,ve.start*Ye),wt=Math.min(wt,(ve.start+ve.count)*Ye)),Oe!==null?(ct=Math.max(ct,0),wt=Math.min(wt,Oe.count)):Be!=null&&(ct=Math.max(ct,0),wt=Math.min(wt,Be.count));let Rt=wt-ct;if(Rt<0||Rt===1/0)return;mt.setup(q,K,Fe,j,Oe);let sn,ft=fe;if(Oe!==null&&(sn=te.get(Oe),ft=Ve,ft.setIndex(sn)),q.isMesh)K.wireframe===!0?(U.setLineWidth(K.wireframeLinewidth*St()),ft.setMode(Y.LINES)):ft.setMode(Y.TRIANGLES);else if(q.isLine){let ke=K.linewidth;ke===void 0&&(ke=1),U.setLineWidth(ke*St()),q.isLineSegments?ft.setMode(Y.LINES):q.isLineLoop?ft.setMode(Y.LINE_LOOP):ft.setMode(Y.LINE_STRIP)}else q.isPoints?ft.setMode(Y.POINTS):q.isSprite&&ft.setMode(Y.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ft.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ke=q._multiDrawStarts,ui=q._multiDrawCounts,dt=q._multiDrawCount,kn=Oe?te.get(Oe).bytesPerElement:1,Is=ee.get(K).currentProgram.getUniforms();for(let cn=0;cn<dt;cn++)Is.setValue(Y,"_gl_DrawID",cn),ft.render(ke[cn]/kn,ui[cn])}else if(q.isInstancedMesh)ft.renderInstances(ct,Rt,q.count);else if(j.isInstancedBufferGeometry){let ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ui=Math.min(j.instanceCount,ke);ft.renderInstances(ct,Rt,ui)}else ft.render(ct,Rt)};function gt(C,X,j){C.transparent===!0&&C.side===En&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,Ea(C,X,j),C.side=Xi,C.needsUpdate=!0,Ea(C,X,j),C.side=En):Ea(C,X,j)}this.compile=function(C,X,j=null){j===null&&(j=C),p=tt.get(j),p.init(X),R.push(p),j.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),C!==j&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let K=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let Fe=ve[Ie];gt(Fe,j,q),K.add(Fe)}else gt(ve,j,q),K.add(ve)}),R.pop(),p=null,K},this.compileAsync=function(C,X,j=null){let K=this.compile(C,X,j);return new Promise(q=>{function ve(){if(K.forEach(function(Ie){ee.get(Ie).currentProgram.isReady()&&K.delete(Ie)}),K.size===0){q(C);return}setTimeout(ve,10)}Q.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Bn=null;function hi(C){Bn&&Bn(C)}function jh(){as.stop()}function Kh(){as.start()}let as=new Hf;as.setAnimationLoop(hi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(C){Bn=C,re.setAnimationLoop(C),C===null?as.stop():as.start()},re.addEventListener("sessionstart",jh),re.addEventListener("sessionend",Kh),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(X),X=re.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,X,w),p=tt.get(C,R.length),p.init(X),R.push(p),G.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ae.setFromProjectionMatrix(G),pe=this.localClippingEnabled,$=_e.init(this.clippingPlanes,pe),m=we.get(C,E.length),m.init(),E.push(m),re.enabled===!0&&re.isPresenting===!0){let ve=S.xr.getDepthSensingMesh();ve!==null&&tl(ve,X,-1/0,S.sortObjects)}tl(C,X,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ne,ie),$e=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,$e&&ue.addToRenderList(m,C),this.info.render.frame++,$===!0&&_e.beginShadows();let j=p.state.shadowsArray;Ue.render(j,C,X),$===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let ve=X.cameras;if(q.length>0)for(let Ie=0,Fe=ve.length;Ie<Fe;Ie++){let Oe=ve[Ie];eu(K,q,C,Oe)}$e&&ue.render(C);for(let Ie=0,Fe=ve.length;Ie<Fe;Ie++){let Oe=ve[Ie];Qh(m,C,Oe,Oe.viewport)}}else q.length>0&&eu(K,q,C,X),$e&&ue.render(C),Qh(m,C,X);w!==null&&(v.updateMultisampleRenderTarget(w),v.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(S,C,X),mt.resetDefaultState(),x=-1,_=null,R.pop(),R.length>0?(p=R[R.length-1],$===!0&&_e.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function tl(C,X,j,K){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ae.intersectsSprite(C)){K&&qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(G);let Ie=se.update(C),Fe=C.material;Fe.visible&&m.push(C,Ie,Fe,j,qe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ae.intersectsObject(C))){let Ie=se.update(C),Fe=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),qe.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),qe.copy(Ie.boundingSphere.center)),qe.applyMatrix4(C.matrixWorld).applyMatrix4(G)),Array.isArray(Fe)){let Oe=Ie.groups;for(let Ye=0,Ke=Oe.length;Ye<Ke;Ye++){let Be=Oe[Ye],ct=Fe[Be.materialIndex];ct&&ct.visible&&m.push(C,Ie,ct,j,qe.z,Be)}}else Fe.visible&&m.push(C,Ie,Fe,j,qe.z,null)}}let ve=C.children;for(let Ie=0,Fe=ve.length;Ie<Fe;Ie++)tl(ve[Ie],X,j,K)}function Qh(C,X,j,K){let q=C.opaque,ve=C.transmissive,Ie=C.transparent;p.setupLightsView(j),$===!0&&_e.setGlobalState(S.clippingPlanes,j),K&&U.viewport(b.copy(K)),q.length>0&&Ta(q,X,j),ve.length>0&&Ta(ve,X,j),Ie.length>0&&Ta(Ie,X,j),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function eu(C,X,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new bi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?fa:Mi,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ve=p.state.transmissionRenderTarget[K.id],Ie=K.viewport||b;ve.setSize(Ie.z,Ie.w);let Fe=S.getRenderTarget();S.setRenderTarget(ve),S.getClearColor(O),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),$e&&ue.render(j);let Oe=S.toneMapping;S.toneMapping=Wi;let Ye=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),$===!0&&_e.setGlobalState(S.clippingPlanes,K),Ta(C,j,K),v.updateMultisampleRenderTarget(ve),v.updateRenderTargetMipmap(ve),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Be=0,ct=X.length;Be<ct;Be++){let wt=X[Be],Rt=wt.object,sn=wt.geometry,ft=wt.material,ke=wt.group;if(ft.side===En&&Rt.layers.test(K.layers)){let ui=ft.side;ft.side=rn,ft.needsUpdate=!0,tu(Rt,j,K,sn,ft,ke),ft.side=ui,ft.needsUpdate=!0,Ke=!0}}Ke===!0&&(v.updateMultisampleRenderTarget(ve),v.updateRenderTargetMipmap(ve))}S.setRenderTarget(Fe),S.setClearColor(O,J),Ye!==void 0&&(K.viewport=Ye),S.toneMapping=Oe}function Ta(C,X,j){let K=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ve=C.length;q<ve;q++){let Ie=C[q],Fe=Ie.object,Oe=Ie.geometry,Ye=K===null?Ie.material:K,Ke=Ie.group;Fe.layers.test(j.layers)&&tu(Fe,X,j,Oe,Ye,Ke)}}function tu(C,X,j,K,q,ve){C.onBeforeRender(S,X,j,K,q,ve),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(S,X,j,K,C,ve),q.transparent===!0&&q.side===En&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,S.renderBufferDirect(j,X,K,q,C,ve),q.side=Xi,q.needsUpdate=!0,S.renderBufferDirect(j,X,K,q,C,ve),q.side=En):S.renderBufferDirect(j,X,K,q,C,ve),C.onAfterRender(S,X,j,K,q,ve)}function Ea(C,X,j){X.isScene!==!0&&(X=ht);let K=ee.get(C),q=p.state.lights,ve=p.state.shadowsArray,Ie=q.state.version,Fe=Ce.getParameters(C,q.state,ve,X,j),Oe=Ce.getProgramCacheKey(Fe),Ye=K.programs;K.environment=C.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(C.isMeshStandardMaterial?z:M).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",je),Ye=new Map,K.programs=Ye);let Ke=Ye.get(Oe);if(Ke!==void 0){if(K.currentProgram===Ke&&K.lightsStateVersion===Ie)return iu(C,Fe),Ke}else Fe.uniforms=Ce.getUniforms(C),C.onBeforeCompile(Fe,S),Ke=Ce.acquireProgram(Fe,Oe),Ye.set(Oe,Ke),K.uniforms=Fe.uniforms;let Be=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=_e.uniform),iu(C,Fe),K.needsLights=n0(C),K.lightsStateVersion=Ie,K.needsLights&&(Be.ambientLightColor.value=q.state.ambient,Be.lightProbe.value=q.state.probe,Be.directionalLights.value=q.state.directional,Be.directionalLightShadows.value=q.state.directionalShadow,Be.spotLights.value=q.state.spot,Be.spotLightShadows.value=q.state.spotShadow,Be.rectAreaLights.value=q.state.rectArea,Be.ltc_1.value=q.state.rectAreaLTC1,Be.ltc_2.value=q.state.rectAreaLTC2,Be.pointLights.value=q.state.point,Be.pointLightShadows.value=q.state.pointShadow,Be.hemisphereLights.value=q.state.hemi,Be.directionalShadowMap.value=q.state.directionalShadowMap,Be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Be.spotShadowMap.value=q.state.spotShadowMap,Be.spotLightMatrix.value=q.state.spotLightMatrix,Be.spotLightMap.value=q.state.spotLightMap,Be.pointShadowMap.value=q.state.pointShadowMap,Be.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Ke,K.uniformsList=null,Ke}function nu(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=ir.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function iu(C,X){let j=ee.get(C);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function e0(C,X,j,K,q){X.isScene!==!0&&(X=ht),v.resetTextureUnits();let ve=X.fog,Ie=K.isMeshStandardMaterial?X.environment:null,Fe=w===null?S.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:gr,Oe=(K.isMeshStandardMaterial?z:M).get(K.envMap||Ie),Ye=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ke=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,wt=!!j.morphAttributes.color,Rt=Wi;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Rt=S.toneMapping);let sn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ft=sn!==void 0?sn.length:0,ke=ee.get(K),ui=p.state.lights;if($===!0&&(pe===!0||C!==_)){let Sn=C===_&&K.id===x;_e.setState(K,C,Sn)}let dt=!1;K.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==ui.state.version||ke.outputColorSpace!==Fe||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==Oe||K.fog===!0&&ke.fog!==ve||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==_e.numPlanes||ke.numIntersection!==_e.numIntersection)||ke.vertexAlphas!==Ye||ke.vertexTangents!==Ke||ke.morphTargets!==Be||ke.morphNormals!==ct||ke.morphColors!==wt||ke.toneMapping!==Rt||ke.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,ke.__version=K.version);let kn=ke.currentProgram;dt===!0&&(kn=Ea(K,X,q));let Is=!1,cn=!1,Fr=!1,It=kn.getUniforms(),Kn=ke.uniforms;if(U.useProgram(kn.program)&&(Is=!0,cn=!0,Fr=!0),K.id!==x&&(x=K.id,cn=!0),Is||_!==C){U.buffers.depth.getReversed()?(he.copy(C.projectionMatrix),mp(he),gp(he),It.setValue(Y,"projectionMatrix",he)):It.setValue(Y,"projectionMatrix",C.projectionMatrix),It.setValue(Y,"viewMatrix",C.matrixWorldInverse);let Li=It.map.cameraPosition;Li!==void 0&&Li.setValue(Y,Ae.setFromMatrixPosition(C.matrixWorld)),Z.logarithmicDepthBuffer&&It.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&It.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,cn=!0,Fr=!0)}if(q.isSkinnedMesh){It.setOptional(Y,q,"bindMatrix"),It.setOptional(Y,q,"bindMatrixInverse");let Sn=q.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),It.setValue(Y,"boneTexture",Sn.boneTexture,v))}q.isBatchedMesh&&(It.setOptional(Y,q,"batchingTexture"),It.setValue(Y,"batchingTexture",q._matricesTexture,v),It.setOptional(Y,q,"batchingIdTexture"),It.setValue(Y,"batchingIdTexture",q._indirectTexture,v),It.setOptional(Y,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(Y,"batchingColorTexture",q._colorsTexture,v));let Or=j.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0)&&ge.update(q,j,kn),(cn||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,It.setValue(Y,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Kn.envMap.value=Oe,Kn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(Kn.envMapIntensity.value=X.environmentIntensity),cn&&(It.setValue(Y,"toneMappingExposure",S.toneMappingExposure),ke.needsLights&&t0(Kn,Fr),ve&&K.fog===!0&&Me.refreshFogUniforms(Kn,ve),Me.refreshMaterialUniforms(Kn,K,k,T,p.state.transmissionRenderTarget[C.id]),ir.upload(Y,nu(ke),Kn,v)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ir.upload(Y,nu(ke),Kn,v),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&It.setValue(Y,"center",q.center),It.setValue(Y,"modelViewMatrix",q.modelViewMatrix),It.setValue(Y,"normalMatrix",q.normalMatrix),It.setValue(Y,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Sn=K.uniformsGroups;for(let Li=0,Di=Sn.length;Li<Di;Li++){let su=Sn[Li];H.update(su,kn),H.bind(su,kn)}}return kn}function t0(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function n0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,X,j){ee.get(C.texture).__webglTexture=X,ee.get(C.depthTexture).__webglTexture=j;let K=ee.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){let j=ee.get(C);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,j=0){w=C,I=X,L=j;let K=!0,q=null,ve=!1,Ie=!1;if(C){let Oe=ee.get(C);if(Oe.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(Y.FRAMEBUFFER,null),K=!1;else if(Oe.__webglFramebuffer===void 0)v.setupRenderTarget(C);else if(Oe.__hasExternalTextures)v.rebindTextures(C,ee.get(C.texture).__webglTexture,ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(Oe.__boundDepthTexture!==Be){if(Be!==null&&ee.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ie=!0);let Ke=ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?q=Ke[X][j]:q=Ke[X],ve=!0):C.samples>0&&v.useMultisampledRTT(C)===!1?q=ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[j]:q=Ke,b.copy(C.viewport),P.copy(C.scissor),D=C.scissorTest}else b.copy(me).multiplyScalar(k).floor(),P.copy(xe).multiplyScalar(k).floor(),D=Le;if(U.bindFramebuffer(Y.FRAMEBUFFER,q)&&K&&U.drawBuffers(C,q),U.viewport(b),U.scissor(P),U.setScissorTest(D),ve){let Oe=ee.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,Oe.__webglTexture,j)}else if(Ie){let Oe=ee.get(C.texture),Ye=X||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Oe.__webglTexture,j||0,Ye)}x=-1},this.readRenderTargetPixels=function(C,X,j,K,q,ve,Ie){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){U.bindFramebuffer(Y.FRAMEBUFFER,Fe);try{let Oe=C.texture,Ye=Oe.format,Ke=Oe.type;if(!Z.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-K&&j>=0&&j<=C.height-q&&Y.readPixels(X,j,K,q,Xe.convert(Ye),Xe.convert(Ke),ve)}finally{let Oe=w!==null?ee.get(w).__webglFramebuffer:null;U.bindFramebuffer(Y.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,X,j,K,q,ve,Ie){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){let Oe=C.texture,Ye=Oe.format,Ke=Oe.type;if(!Z.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-K&&j>=0&&j<=C.height-q){U.bindFramebuffer(Y.FRAMEBUFFER,Fe);let Be=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Be),Y.bufferData(Y.PIXEL_PACK_BUFFER,ve.byteLength,Y.STREAM_READ),Y.readPixels(X,j,K,q,Xe.convert(Ye),Xe.convert(Ke),0);let ct=w!==null?ee.get(w).__webglFramebuffer:null;U.bindFramebuffer(Y.FRAMEBUFFER,ct);let wt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await pp(Y,wt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Be),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ve),Y.deleteBuffer(Be),Y.deleteSync(wt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,j=0){C.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);let K=Math.pow(2,-j),q=Math.floor(C.image.width*K),ve=Math.floor(C.image.height*K),Ie=X!==null?X.x:0,Fe=X!==null?X.y:0;v.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,j,0,0,Ie,Fe,q,ve),U.unbindTexture()},this.copyTextureToTexture=function(C,X,j=null,K=null,q=0){C.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],X=arguments[2],q=arguments[3]||0,j=null);let ve,Ie,Fe,Oe,Ye,Ke,Be,ct,wt,Rt=C.isCompressedTexture?C.mipmaps[q]:C.image;j!==null?(ve=j.max.x-j.min.x,Ie=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,Ye=j.min.y,Ke=j.isBox3?j.min.z:0):(ve=Rt.width,Ie=Rt.height,Fe=Rt.depth||1,Oe=0,Ye=0,Ke=0),K!==null?(Be=K.x,ct=K.y,wt=K.z):(Be=0,ct=0,wt=0);let sn=Xe.convert(X.format),ft=Xe.convert(X.type),ke;X.isData3DTexture?(v.setTexture3D(X,0),ke=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(v.setTexture2DArray(X,0),ke=Y.TEXTURE_2D_ARRAY):(v.setTexture2D(X,0),ke=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);let ui=Y.getParameter(Y.UNPACK_ROW_LENGTH),dt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),kn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Is=Y.getParameter(Y.UNPACK_SKIP_ROWS),cn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Rt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Rt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Oe),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Ye),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ke);let Fr=C.isDataArrayTexture||C.isData3DTexture,It=X.isDataArrayTexture||X.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Kn=ee.get(C),Or=ee.get(X),Sn=ee.get(Kn.__renderTarget),Li=ee.get(Or.__renderTarget);U.bindFramebuffer(Y.READ_FRAMEBUFFER,Sn.__webglFramebuffer),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Di=0;Di<Fe;Di++)Fr&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ee.get(C).__webglTexture,q,Ke+Di),C.isDepthTexture?(It&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ee.get(X).__webglTexture,q,wt+Di),Y.blitFramebuffer(Oe,Ye,ve,Ie,Be,ct,ve,Ie,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):It?Y.copyTexSubImage3D(ke,q,Be,ct,wt+Di,Oe,Ye,ve,Ie):Y.copyTexSubImage2D(ke,q,Be,ct,wt+Di,Oe,Ye,ve,Ie);U.bindFramebuffer(Y.READ_FRAMEBUFFER,null),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else It?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(ke,q,Be,ct,wt,ve,Ie,Fe,sn,ft,Rt.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(ke,q,Be,ct,wt,ve,Ie,Fe,sn,Rt.data):Y.texSubImage3D(ke,q,Be,ct,wt,ve,Ie,Fe,sn,ft,Rt):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,q,Be,ct,ve,Ie,sn,ft,Rt.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,q,Be,ct,Rt.width,Rt.height,sn,Rt.data):Y.texSubImage2D(Y.TEXTURE_2D,q,Be,ct,ve,Ie,sn,ft,Rt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ui),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,dt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,kn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Is),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,cn),q===0&&X.generateMipmaps&&Y.generateMipmap(ke),U.unbindTexture()},this.copyTextureToTexture3D=function(C,X,j=null,K=null,q=0){return C.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,C=arguments[2],X=arguments[3],q=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,j,K,q)},this.initRenderTarget=function(C){ee.get(C).__webglFramebuffer===void 0&&v.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?v.setTextureCube(C,0):C.isData3DTexture?v.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?v.setTexture2DArray(C,0):v.setTexture2D(C,0),U.unbindTexture()},this.resetState=function(){I=0,L=0,w=null,U.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var vo=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vc=class extends gn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=pn,h=pn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new pt,_f=new pt,Ja=[],vf=new Si,h_=new pt,qr=new dn,Yr=new Ms,ur=class extends dn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),vf.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Yr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),_f.multiplyMatrices(i,$s),qr.matrixWorld=_f,qr.raycast(e,Ja);for(let a=0,o=Ja.length;a<o;a++){let c=Ja[a];c.instanceId=r,c.object=this,t.push(c)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vc(new Float32Array(s*this.count),s,this.count,uh,ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ne:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new V,s=[],r=[],a=[],o=new V,c=new pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends An{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hc=class extends aa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var $a=new V,Fl=new vh,Ol=new vh,Bl=new vh,oa=class extends An{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:($a.subVectors(s[0],s[1]).add(s[0]),l=$a);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($a.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$a),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Fl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,y,m),Ol.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,y,m),Bl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ol.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Bl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Fl.calc(c),Ol.calc(c),Bl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function u_(n,e){let t=1-n;return t*t*e}function f_(n,e){return 2*(1-n)*n*e}function d_(n,e){return n*n*e}function Qr(n,e,t,i){return u_(n,e)+f_(n,t)+d_(n,i)}function p_(n,e){let t=1-n;return t*t*t*e}function m_(n,e){let t=1-n;return 3*t*t*n*e}function g_(n,e){return 3*(1-n)*n*n*e}function x_(n,e){return n*n*n*e}function ea(n,e,t,i,s){return p_(n,e)+m_(n,t)+g_(n,i)+x_(n,s)}var yo=class extends An{constructor(e=new Ne,t=new Ne,i=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gc=class extends An{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends An{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends An{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends An{constructor(e=new Ne,t=new Ne,i=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends An{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(yf(o,c.x,l.x,h.x,u.x),yf(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Mf=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:oa,CubicBezierCurve:yo,CubicBezierCurve3:Gc,EllipseCurve:aa,LineCurve:Mo,LineCurve3:Wc,QuadraticBezierCurve:bo,QuadraticBezierCurve3:Xc,SplineCurve:So}),qc=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Mf[s.type]().fromJSON(s))}return this}},Yc=class extends qc{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Mo(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new bo(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new yo(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s),new Ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new So(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new aa(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zc=class n extends _n{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new V,d=new Ne,f=new V,g=new V,y=new V,m=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(g)}for(let E=0;E<=t;E++){let R=i+E*h*s,S=Math.sin(R),N=Math.cos(R);for(let I=0;I<=e.length-1;I++){u.x=e[I].x*S,u.y=e[I].y,u.z=e[I].x*N,a.push(u.x,u.y,u.z),d.x=E/t,d.y=I/(e.length-1),o.push(d.x,d.y);let L=c[3*I+0]*S,w=c[3*I+1],x=c[3*I+0]*N;l.push(L,w,x)}}for(let E=0;E<t;E++)for(let R=0;R<e.length-1;R++){let S=R+E*e.length,N=S,I=S+e.length,L=S+e.length+1,w=S+1;r.push(N,I,w),r.push(L,w,I)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(o,2)),this.setAttribute("normal",new Dt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},fr=class n extends Zc{constructor(e=1,t=1,i=4,s=8){let r=new Yc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var dr=class n extends _n{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=i/2,p=0;E(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function E(){let S=new V,N=new V,I=0,L=(t-e)/i;for(let w=0;w<=r;w++){let x=[],_=w/r,b=_*(t-e)+e;for(let P=0;P<=s;P++){let D=P/s,O=D*c+o,J=Math.sin(O),B=Math.cos(O);N.x=b*J,N.y=-_*i+m,N.z=b*B,u.push(N.x,N.y,N.z),S.set(J,L,B).normalize(),d.push(S.x,S.y,S.z),f.push(D,1-_),x.push(g++)}y.push(x)}for(let w=0;w<s;w++)for(let x=0;x<r;x++){let _=y[x][w],b=y[x+1][w],P=y[x+1][w+1],D=y[x][w+1];(e>0||x!==0)&&(h.push(_,b,D),I+=3),(t>0||x!==r-1)&&(h.push(b,P,D),I+=3)}l.addGroup(p,I,0),p+=I}function R(S){let N=g,I=new Ne,L=new V,w=0,x=S===!0?e:t,_=S===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let b=g;for(let P=0;P<=s;P++){let O=P/s*c+o,J=Math.cos(O),B=Math.sin(O);L.x=x*B,L.y=m*_,L.z=x*J,u.push(L.x,L.y,L.z),d.push(0,_,0),I.x=J*.5+.5,I.y=B*.5*_+.5,f.push(I.x,I.y),g++}for(let P=0;P<s;P++){let D=N+P,O=b+P;S===!0?h.push(O,O+1,D):h.push(O+1,O,D),w+=3}l.addGroup(p,w,S===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},la=class n extends dr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wo=class n extends _n{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let R=new V,S=new V,N=new V;for(let I=0;I<t.length;I+=3)f(t[I+0],R),f(t[I+1],S),f(t[I+2],N),c(R,S,N,E)}function c(E,R,S,N){let I=N+1,L=[];for(let w=0;w<=I;w++){L[w]=[];let x=E.clone().lerp(S,w/I),_=R.clone().lerp(S,w/I),b=I-w;for(let P=0;P<=b;P++)P===0&&w===I?L[w][P]=x:L[w][P]=x.clone().lerp(_,P/b)}for(let w=0;w<I;w++)for(let x=0;x<2*(I-w)-1;x++){let _=Math.floor(x/2);x%2===0?(d(L[w][_+1]),d(L[w+1][_]),d(L[w][_])):(d(L[w][_+1]),d(L[w+1][_+1]),d(L[w+1][_]))}}function l(E){let R=new V;for(let S=0;S<r.length;S+=3)R.x=r[S+0],R.y=r[S+1],R.z=r[S+2],R.normalize().multiplyScalar(E),r[S+0]=R.x,r[S+1]=R.y,r[S+2]=R.z}function h(){let E=new V;for(let R=0;R<r.length;R+=3){E.x=r[R+0],E.y=r[R+1],E.z=r[R+2];let S=m(E)/2/Math.PI+.5,N=p(E)/Math.PI+.5;a.push(S,1-N)}g(),u()}function u(){for(let E=0;E<a.length;E+=6){let R=a[E+0],S=a[E+2],N=a[E+4],I=Math.max(R,S,N),L=Math.min(R,S,N);I>.9&&L<.1&&(R<.2&&(a[E+0]+=1),S<.2&&(a[E+2]+=1),N<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,R){let S=E*3;R.x=e[S+0],R.y=e[S+1],R.z=e[S+2]}function g(){let E=new V,R=new V,S=new V,N=new V,I=new Ne,L=new Ne,w=new Ne;for(let x=0,_=0;x<r.length;x+=9,_+=6){E.set(r[x+0],r[x+1],r[x+2]),R.set(r[x+3],r[x+4],r[x+5]),S.set(r[x+6],r[x+7],r[x+8]),I.set(a[_+0],a[_+1]),L.set(a[_+2],a[_+3]),w.set(a[_+4],a[_+5]),N.copy(E).add(R).add(S).divideScalar(3);let b=m(N);y(I,_+0,E,b),y(L,_+2,R,b),y(w,_+4,S,b)}}function y(E,R,S,N){N<0&&E.x===1&&(a[R]=E.x-1),S.x===0&&S.z===0&&(a[R]=N/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ca=class n extends wo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var pr=class n extends wo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ha=class n extends _n{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new V,u=new V,d=new V;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,E=(s+1)*f+g;a.push(y,m,E),a.push(m,p,E)}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var To=class extends Yi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ua=class extends Yi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ja(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function __(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var mr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends mr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,o=2*t-i;break;case bu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mu:a=e,c=2*i-t;break;case bu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,E=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,R=(-1-f)*m+(1.5+f)*y+.5*g,S=f*m-f*y;for(let N=0;N!==o;++N)r[N]=p*a[h+N]+E*a[l+N]+R*a[c+N]+S*a[u+N];return r}},$c=class extends mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},jc=class extends mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&__(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Tc;var ws=class extends qn{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=io;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends qn{};Kc.prototype.ValueTypeName="color";var Qc=class extends qn{};Qc.prototype.ValueTypeName="number";var eh=class extends mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)xn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Eo=class extends qn{InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends qn{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=io;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends qn{};th.prototype.ValueTypeName="vector";var nh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},v_=new nh,ih=class{constructor(e){this.manager=e!==void 0?e:v_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ih.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Co=class extends Ao{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new pt,bf=new V,Sf=new V,sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var rh=class extends sh{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yh="\\[\\]\\.:\\/",y_=new RegExp("["+yh+"]","g"),Mh="[^"+yh+"]",M_="[^"+yh.replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",Mh),S_=/(WCOD+)?/.source.replace("WCOD",M_),w_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),E_=new RegExp("^"+b_+S_+w_+T_+"$"),A_=["material","materials","bones","map"],ah=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y_,"")}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);A_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=ah;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var wf=new pt,Io=class{constructor(e,t,i=0,s=1/0){this.ray=new lo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(e,t=!0,i=[]){return oh(e,this,i,t),i.sort(Tf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,i,t);return i.sort(Tf),i}};function Tf(n,e){return n.distance-e.distance}function oh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)oh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var be=-1,bh=Math.PI*2,wi=V;function Zf(n=1){let e=[],t=[],i=[],s=[],r=[],a=new Ze,o=[0,0,0,0],c,l,h=n===2?20:n?10:6;function u(I){l=+(I===be),c=a.set(l?16777215:I)}function d(I,L=1){e.push(I.x,I.y,I.z),i.push(c.r*L,c.g*L,c.b*L),r.push(l),s.push(...o)}function f(I=0,L=0,w=0,x=0){o=[L,w,x,I]}function g(I,L,w,x,_=!1){u(I);let b=e.length/3;for(let P=0;P<=L;P++)for(let D=0;D<w;D++)if(x(P/L,D*bh/w,P),P<L){let O=b+P*w+D,J=b+P*w+(D+1)%w;_?t.push(O,J,O+w,J,J+w,O+w):t.push(O,O+w,J,J,O+w,J+w)}}let y=(I,L)=>Math.sign(I)*Math.abs(I)**L;function m(I,L,w,x,_,b=_,P=_,D=0,O=0,J=0,B=1,T=0){let k=new xn().setFromEuler(new Kt(D,O,J)),ne=new wi,ie=new wi(L,w,x),me=Math.max(5,Math.round(h*(Math.max(_,b,P)<.115?.68:1)));B<.8&&(me=Math.ceil(me/4)*4),g(I,Math.max(4,Math.ceil(me*.62)),me,(xe,Le)=>{let ae=(xe-.5)*3.14,$=y(Math.cos(ae),B),pe=y(Math.sin(ae),B);ne.set(_*$*y(Math.cos(Le),B)*(1+T*pe),b*pe,P*$*y(Math.sin(Le),B)).applyQuaternion(k).add(ie),d(ne,.76+.24*xe)})}function p(I,L,w,x,_,b,P,D=0,O=0,J=0){m(I,L,w,x,_,b,P,D,O,J,.34)}function E(I,L,w=0,x=0){let _=new wi;g(I,L.length-1,h,(b,P,D)=>{let[O,J,B=J,T=0]=L[D];d(_.set(w+Math.cos(P)*J,O,x+Math.sin(P)*B+T),.7+.3*b)})}function R(I,...L){let w=new oa(L.map(T=>new wi(...T.slice(0,3)))),x=L.length-1,_=Math.max(4,Math.round(h*.58)),b,P=new wi,D=new wi,O,J,B=new wi;g(I,x*(n===2?4:n?2:1),_,(T,k)=>{if(!k){O=w.getPoint(T),b=w.getTangent(T),T===0&&P.set(0,1,0),Math.abs(P.dot(b))>.998&&P.set(1,0,0),P.addScaledVector(b,-b.dot(P)).normalize(),D.crossVectors(b,P);let ne=Math.min(x-1,Math.floor(T*x));J=Bf.lerp(L[ne][3],L[ne+1][3],T*x-ne)}d(B.copy(O).addScaledVector(P,Math.cos(k)*J).addScaledVector(D,Math.sin(k)*J),.88+.12*Math.cos(k))},!0)}function S(I,L,w,x,_,b,P=0,D=0){let O=new xn().setFromEuler(new Kt(P,D,0)),J=new wi,B=new wi(L,w,x);g(I,n===2?28:14,n?8:4,(T,k)=>{let ne=_+b*Math.cos(k);d(J.set(ne*Math.cos(T*bh),Math.sin(k)*b,ne*Math.sin(T*bh)).applyQuaternion(O).add(B))},!0)}function N(){let I=new _n;for(let[L,w,x]of[["position",e,3],["color",i,3],["badge",r,1],["hinge",s,4]])I.setAttribute(L,new Dt(w,x));return I.setIndex(t),I.computeVertexNormals(),I.computeBoundingBox(),I}return{pivot:f,oval:m,block:p,arc:R,hoop:S,loft:E,finish:N,detail:n}}function C_(n){n.vertexShader=`attribute vec4 hinge; attribute vec4 motion; attribute float eyelid; attribute float badge;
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
 void main() {`)}function Jf(n,e){let t=new To({vertexColors:!0,shininess:24,specular:3223616,side:En}),i=new ra({depthPacking:mh,side:En});t.onBeforeCompile=i.onBeforeCompile=C_;let s=new Map,r=new Ze,a=0;function o(){a++;for(let h of s.values())h.count=0}function c(h,u,d,f,g,y){let m=h*3+u,p=s.get(m);if(!p){let S=e(h,u);S.setAttribute("motion",new Ss(new Float32Array(256*4),4)),S.setAttribute("eyelid",new Ss(new Float32Array(256),1)),p=new ur(S,t,256),p.frustumCulled=!1,p.customDepthMaterial=i,p.castShadow=p.receiveShadow=!0,p.count=0,n.add(p),s.set(m,p)}p.used=a;let E=p.count++,R=(g.t||0)*.008+y;p.setMatrixAt(E,d),p.setColorAt(E,r.set(f)),p.geometry.attributes.eyelid.setX(E,1-.94*Math.pow(Math.max(0,Math.cos(R*.2+y+2)),256)),p.geometry.attributes.motion.setXYZW(E,g.air>.15?Math.sin(R*4):g.move?.71*Math.sin(g.phase):.025*Math.sin(R),1.23*(g.swing||0),g.corpse?0:.65*Math.sin(R),g.corpse?-1:g.flash?1:0)}function l(){for(let[h,u]of s)if(u.visible=u.count>0,u.visible)for(let d of[u.instanceMatrix,u.instanceColor,u.geometry.attributes.eyelid,u.geometry.attributes.motion])d.clearUpdateRanges(),d.addUpdateRange(0,u.count*d.itemSize),d.needsUpdate=!0;else a-u.used>32&&(n.remove(u),u.geometry.dispose(),u.dispose(),s.delete(h))}return{start:o,render:c,flush:l}}var De=1447467,Zi=3425638,$f=1577512,st=16772559,Et=16776175,ze=16759090,vt=14956355,qt=7421235,ii=12085560,Yn=5109710,Ji=10087423,Qt=3183709,an=10136521,Ti=16737940,R_=7749329,Sh=8487829,wh=9327418,He=[-1,1],vr=Math.PI;function jf(n,e){let{oval:t,arc:i,hoop:s,loft:r,pivot:a,block:o,finish:c}=Zf(e);function l(w,x,_=.13,b=.064,P=Et,D=0){a(7,0,w,0);for(let O of He)t(De,O*_,w,x,b*1.18,b*1.45,b*.77,0,0,O*D),t(P,O*_,w+.002,x+b*.22,b,b*1.2,b*.76,0,0,O*D),t(De,O*_,w,x+b*.77,b*.52,b*.82,b*.45),e&&t(Et,O*_-.014,w+b*.38,x+b*1.18,b*.23);a()}function h(w,x,_,b,P,D,O,J){i(w,[x,_,b,J],[(x+P)/2,(_+D)/2,(b+O)/2,J*.62],[P,D,O,.002])}function u(w,x,_=.3){for(let b=-2;b<=2;b++)h(ze,b*_*.38,w,x,b*_*.47,w+.18+.045*Math.cos(b*vr),x+.04,_*.26)}function d(w,x,_,b,P=!1){for(let D of He){if(a(D*3,D*.19,w,x),P){for(let O=0;O<4;O++){let J=(.42+O*.135)*_;t(O===3?b:R_,D*J,w+(.02+O*.086)*_,x-.09,.18*_,.34*_,.044,0,0,-D*(.24+O*.17)),h(b,D*J,w+.14*_,x,D*(J-.1),w-.32*_+O*.05,x-.08,.085*_)}i(b,[D*.17,w,x,.085],[D*.69*_,w+.55*_,x,.063],[D*1.08*_,w+.46*_,x,.004])}else for(let O=0;O<6;O++)t(O<2?be:b,D*(.32+.073*O)*_,w+(.085*O-.1)*_,x-.04*O,.125*_,(.25+.027*O)*_,.09,0,0,-D*(1.4-O*.13));a()}}function f(w,x,_,b=.07,P=De){for(let D=-1;D<=1;D++)t(P,x+D*.064,b,_+.062,.046,.039,.13,0,D*.19)}function g(w,x,_,b,P,D=w){a(4,0,x,_),i(w,[0,x,_,.15],[.08,x-.13,_-b*.52,.104],[.32,x+.1,_-b,.065],[.39,x+P,_-b*.91,.02]),t(D,.39,x+P,_-b*.91,.085,.13,.085,0,0,-.4),a()}function y(){let w=2691918,x=7947199,_=12255043;d(.98,-.15,1.02,w,!0),a(4,0,.78,-.08),i(w,[0,.87,-.12,.31],[0,.54,-.22,.21],[.14,.29,-.22,.105],[.49,.32,-.32,.054],[.64,.67,-.35,.036],[.57,.82,-.28,.025]),h(_,.57,.79,-.28,.46,.89,-.23,.082),a(),r(w,[[.51,.01],[.62,.23,.22],[.83,.41,.34],[1.12,.51,.414],[1.31,.46,.37],[1.48,.28,.26],[1.53,.002]]);for(let b of He){i(x,[b*.31,1.14,0,.16],[b*.61,1.29,-.045,.129],[b*.87,1.52,-.18,.002]),i(Ti,[b*.43,1.155,.13,.072],[b*.64,1.32,.06,.056],[b*.8,1.45,-.05,.001]),i(w,[b*.26,1.34,-.01,.177],[b*.39,1.49,-.035,.14],[b*.42,1.59,-.04,.112]),i(be,[b*.42,1.56,-.04,.121],[b*.43,1.65,-.033,.097],[b*.37,1.79,0,.067],[b*.24,1.91,.12,.001]),t(be,b*.36,1.31,.177,.123,.17,.09,0,0,-.5*b);for(let P=0;P<3;P++)t(Yn,b*(.29+P*.043),.99+P*.034,.325-P*.028,.021);h(st,b*.145,.855,.34,b*.13,.705,.357,.041),a(b*2,b*.265,.73,0),t(w,b*.39,.66,.045,.11,.13,.124);for(let P=-1;P<2;P++)h(x,b*(.39+P*.064),.654,.114,b*(.39+P*.088),.519,.213,.047);a()}a(7,0,1.135,0),t(De,0,1.13,.33,.286,.282,.124),t(_,0,1.13,.37,.256,.244,.126),t(3791743,0,1.13,.432,.139,.19,.089),t($f,0,1.13,.48,.041,.171,.055),t(Et,-.058,1.216,.527,.046),t(Et,.062,1.065,.52,.021),a(),i(Ti,[-.22,.9,.307,.01],[-.07,.81,.35,.022],[.102,.812,.35,.016],[.222,.925,.32,.003]),t(be,0,.647,.213,.12,.078,.075)}function m(w){let x=w===8,_=w===10,b=w===33,P=w===56,D=w===95,O=x||_,J=_?9459522:b?vt:P?16763672:Et,B=O?.79:.57,T=P?.23:.19,k=_?1.59:x?1.33:b?1.21:P?.995:1.13,ne=O?.39:.25;if(t(J,0,B,0,P?.49:.415,O?.35:.463,O?.58:.51,-.17),O&&i(_?3440265:Et,[0,.73,.18,.26],[0,1.05,.225,.16],[0,k-.08,.29,.1],[0,k,ne,.142]),_)for(let ie=0;ie<9;ie++)t(ie%2?qt:12026962,Math.sin(ie*2.5)*.28,B+.19,-.19+ie*.012,.11,.13,.37,-.35);if(!P)for(let ie=-2;ie<=2;ie++)t(ie%2?be:b?Qt:De,ie*.077,B+.16,-.43,.105,.12,b?.48:.29,b?-.57:.68,ie*.18);if(t(O?De:J,0,k,ne,O?.18:.332,O?.164:.346,O?.211:.318),x?i(De,[0,1.34,.53,.09],[0,1.31,.76,.06],[0,1.19,1,.034],[0,1.03,1.1,.002]):P?(t(16742169,0,.94,.587,.276,.077,.271),t(14900247,0,.894,.57,.22,.073,.216)):i(_?De:ze,[0,k,ne+(O?.1:.214),O?.064:.156],[0,k-.035,ne+(O?.27:.42),O?.051:.091],[0,k-(b?.28:.101),ne+(O?.37:.55),.003]),!O&&!P&&!b){for(let ie=0;ie<4;ie++)t(vt,0,1.43,.41-ie*.13,.099,.13+ie*.022,.098,-.34);for(let ie of He)t(vt,ie*.073,.905,.529,.081,.128,.064)}D&&(u(1.54,.22,.49),s(ze,0,.7,0,.445,.053)),P&&s(be,0,.376,0,.469,.075),l(k+.045,ne+(O?.15:.237),O?.09:.166,O?.042:.079,b?st:Et);for(let ie of He){P||(a(ie,0,B-.1,0),i(O?De:ze,[ie*.127,B,0,.069],[ie*.15,B*.46,-.065,.048],[ie*.15,.083,.021,.038]),f(ie,ie*.15,.028,.06,O?De:ze),a()),a(ie*3,ie*.3,B+.15,0),t(be,ie*.357,B,.025,.13,.275,.421,-.3);for(let me=0;me<3;me++)t(b?[ze,Qt,Ji][me]:J,ie*.447,B+.129-.1*me,-.141,.055,.071,.241,-.34);a()}if(x&&t(vt,0,1.21,.256,.081,.108,.079),b)for(let ie=0;ie<3;ie++)t([be,ze,Qt][ie],0,1.482,.18-ie*.089,.047,.168,.07,-.78)}function p(w){let x=w===39,_=w===47,b=w===45,P=w===69,D=w===46,O=x?7880747:_?7833003:b?16365629:P?11956291:3681608,J=b?.53:D?.77:.68,B=D?.18:.51;t(O,0,J,0,b?.22:D?.48:.4,b?.234:D?.54:.406,.61),(b||P)&&g(O,J,-.39,b?.97:.53,b?.3:-.35,De);for(let T of He)for(let k of He){let ne=T*(D&&k>0?.54:b?.156:.231),ie=k*.342;a(T*k,ne,J,ie),i(O,[ne,J,ie,b?.11:D?.22:.16],[ne*1.06,J*.53,ie-k*.1,b?.071:.137],[ne,.11,ie+.013,b?.036:.117]),t(D||P?De:O,ne,.101,ie+.046,b?.073:.151,.103,b?.119:.18),P||f(T,ne,ie+.085,.07,x||D?De:st),a()}if(_||x){t(O,0,.944,B,.411,.444,.37);for(let T of He)if(a(T*4,T*.3,1,B),t(O,T*.399,1,.432,x?.18:.306,.339,.105,.11,.31*T,.3*T),t(x?qt:13141394,T*.446,1,.508,x?.117:.181,.221,.064,.11,.31*T,.3*T),a(),i(st,[T*.212,.79,.73,.082],[T*.3,.601,.94,.067],[T*.38,.65,1.11,.036],[T*.37,x?1.17:.859,1.16,.002]),x)for(let k=0;k<6;k++)h(k%2?qt:ii,T*.368,.71,.44-k*.17,T*.42,.315-k%3*.06,.41-k*.17,.106);a(5,0,.97,.8),i(O,[0,.96,.743,.177],[0,.71,.846,.115],[0,.39,.921,.087],[.02,.282,1.08,.067],[.085,.413,1.17,.057]),t(De,.085,.413,1.17,.04,.021,.04),a(),l(1.022,.802,.209,.052,st,-.26),t(be,0,.999,-.165,.41,.124,.382);for(let T of He)o(be,T*.394,.722,-.11,.029,.24,.28);if(t(be,0,1.221,.68,.261,.075,.108),x)for(let T=-2;T<=2;T++)t(ii,T*.09,1.26,.772,.07,.161,.067,.3)}else if(b){t(O,0,.707,.554,.255,.255,.254),t(st,0,.614,.731,.157,.123,.131),t(De,0,.677,.86,.064,.038,.038),l(.759,.753,.109,.048,ze);for(let T of He){t(De,T*.163,.909,.5,.087,.084,.045),i(De,[T*.121,.74,.773,.024],[T*.147,.633,.73,.019],[T*.118,.567,.731,.007]);for(let k=0;k<15;k++){let ne=k*2.4;t(De,T*.193*Math.sin(ne),.53+.219*Math.cos(ne),-.39+k*.057,.039)}}s(be,0,.603,.424,.238,.057,.89),o(be,0,.746,-.08,.171,.035,.216)}else if(D){t(8151409,0,.692,.41,.357,.313,.158),t(O,0,1.22,B,.312,.35,.296),t(8937556,0,1.145,.432,.233,.171,.177),t(De,0,1.19,.58,.119,.067,.041),l(1.314,.423,.116,.051,ze,.25);for(let T of He)t(be,T*.538,.985,.222,.277,.262,.259),t(De,T*.136,1.38,.453,.168,.052,.065,0,0,.25*T)}else{i(O,[0,J,.23,.236],[0,1.031,.429,.18],[0,1.164,.615,.157]),t(O,0,1.093,.697,.159,.177,.293,.58),l(1.188,.78,.106,.039);for(let T of He)h(qt,T*.086,1.235,.569,T*.115,1.48,.5,.062);o(be,0,.971,-.137,.428,.119,.317),t(an,0,1.37,-.102,.229,.319,.195),t(be,0,1.73,-.08,.212,.232,.221),o(De,0,1.75,.106,.188,.045,.066),t(vt,0,1.972,-.198,.068,.131,.233,-.25)}}function E(w){let x=w===9,_=w===27,b=x?12613699:_?2386022:5280578;t(b,0,.696,0,.312,.525,.33,x?.24:.89),t(x?st:ze,0,.705,.184,.215,.394,.143,.44),a(4,0,.55,-.112),i(b,[0,.57,-.14,.229],[0,.363,-.6,.138],[0,x?.074:.45,-1.03,.068],[.204,x?.06:.82,-1.363,.004]),a();for(let P of He)a(P,0,.59,0),t(b,P*.22,.458,0,.168,.322,.245,-.37),i(b,[P*.263,.4,.1,.103],[P*.246,.207,-.193,.081],[P*.211,.079,-.177,.062]),t(x?qt:b,P*.218,.092,.049,.087,.083,.311),x||f(P,P*.21,.27,.089,st),a(),a(2*P,P*.2,.89,.22),i(be,[P*.225,.922,.229,.094],[P*.32,.703,.184,.074],[P*.254,.708,.49,.065]),t(De,P*.25,.685,.504,.069,.084,.092),a();i(b,[0,.933,.162,.202],[0,1.18,.266,.14],[0,1.267,.431,.167]),a(5,0,1.216,.345),t(b,0,1.301,.441,.244,.235,.236),t(b,0,1.245,.657,.193,.131,x?.203:.309),t(x?st:15779172,0,1.138,.689,.163,.062,x?.142:.236);for(let P of He)if(x)t(b,P*.129,1.672,.354,.073,.233,.082,-.32,0,-P*.27),t(Ti,P*.13,1.679,.393,.042,.18,.057,-.32,0,-P*.27),t(De,0,1.278,.85,.081,.059,.036);else{for(let D=0;D<4;D++)h(st,P*.159,1.201,.544+.083*D,P*.16,1.12,.552+.083*D,.026);h(_?st:be,P*.117,1.456,.372,P*.223,1.681,.018,.087),t(De,P*.077,1.288,.931,.026)}if(a(),l(1.36,.573,.158,.052,x?Et:ze,.23),_&&d(.891,-.25,1.03,be,!0),!x)for(let P=0;P<8;P++)h(be,0,1.32-P*.123,.279-P*.148,0,1.561-P*.134,.084-P*.15,.081);x&&(t(be,0,.56,.322,.23,.192,.112),t(b,0,.755,.394,.122),l(.781,.494,.051,.022))}function R(w){if(w===35){t(be,0,1,.01,.461,.62,.404,-.25);for(let x=0;x<8;x++){let _=Math.cos(x*vr/4),b=Math.sin(x*vr/4);a(x%2?-4:4,0,.62,0),i(x%2?3756171:be,[0,.701,0,.181],[_*.451,.202,b*.391,.116],[_*.79,.136,b*.67,.083],[_*.88,.462,b*.8,.053],[_*.73,.62,b*.74,.003]);for(let P=0;P<3;P++)t(Ti,_*(.52+P*.124),.191,b*(.45+P*.1)+.068,.044);a()}l(.994,.358,.171,.107,ze,.25),t(De,0,.735,.406,.093,.112,.087)}else if(w===25||w===29)if(w===29){i(be,[0,1.084,0,.427],[0,.76,-.02,.327],[.146,.408,-.134,.177],[.43,.267,-.221,.098],[.54,.496,-.21,.002]),t(be,0,1.181,0,.46,.485,.407),t(De,0,1.171,.268,.353,.338,.186),t($f,0,1.04,.447,.089,.11,.036);for(let _ of He)t(Yn,_*.153,1.243,.431,.044,.115,.034,0,0,_*.22),a(_*2,_*.267,.863,0),i(be,[_*.271,.891,.01,.121],[_*.519,.858,.137,.072],[_*.471,.93,.421,.013]),a()}else{t(Qt,0,.91,0,.289,.441,.26),t(st,0,1.162,.174,.298,.253,.221);for(let _=0;_<9;_++){let b=_*.698;t(_%2?Ti:be,Math.sin(b)*.353,1.199+Math.cos(b)*.35,.075,.142,.237,.119,0,0,-b)}for(let _ of He)a(_*3,_*.16,.86,0),t(10344242,_*.46,.779,-.04,.147,.371,.06,0,0,-_*1.2),a();l(1.211,.341,.113,.064),i(Qt,[0,1.47,0,.048],[0,1.763,0,.041],[.21,1.978,0,.003])}else if(w===28||w===31){let x=w===31;for(let _ of He)a(_,_*.104,.55,0),i(st,[_*.117,.595,0,.061],[_*.15,.292,.041,.047],[_*.16,.081,0,.039]),t(st,_*.152,.072,.051,.088,.058,.149),a(),a(_*2,_*.27,.965,0),i(st,[_*.243,.951,0,.059],[_*.385,.717,0,.052],[_*.39,.488,.102,.041]),t(st,_*.385,.449,.114,.087),a(),x&&(t(be,_*.28,1.015,0,.231,.19,.223),h(st,_*.361,1.033,0,_*.585,1.476,0,.109));for(let _=0;_<4;_++)s(st,0,.653+_*.09,0,.151+_*.021,.034);t(st,0,.803,0,.049,.32,.054),t(be,0,.521,0,.221,.1,.132),t(st,0,1.287,0,.304,.299,.265),o(st,0,1.106,.133,.201,.106,.133);for(let _ of He)t(De,_*.128,1.281,.204,.109,.111,.065),t(x?vt:Yn,_*.121,1.275,.268,.032);for(let _=-2;_<3;_++)t(De,_*.066,1.071,.261,.008,.041,.013);x?u(1.492,.08):s(be,0,1.431,0,.268,.055)}else{t(be,0,.544,0,.27,.387,.24),t(Qt,0,1.112,.058,.428,.389,.356);for(let x of He)h(Qt,x*.31,1.143,.058,x*.821,1.417,-.111,.174),a(x,0,.432,0),t(Qt,x*.149,.28,0,.11,.218,.119),f(x,x*.144,.066,.079,Qt),a(),a(x*2,x*.252,.746,0),t(Qt,x*.334,.574,0,.088,.298,.113,0,0,x*.29),t(qt,x*.421,.304,.087,.139),a(),h(st,x*.149,.821,.323,x*.165,.964,.391,.045);t(7254093,0,1.003,.372,.108,.131,.177),l(1.162,.345,.174,.082,ze,.42),t(be,0,1.419,0,.417,.151,.312);for(let x=0;x<3;x++)h(De,0,1.452,.209-x*.133,0,1.761-x*.034,.118-x*.188,.105)}}function S(w){if(w===41||w===51){t(be,0,1,0,.356,.238,.328),t(De,0,.997,.255,.214,.177,.149),t(Yn,0,.997,.362,.12);for(let _ of He)for(let b of w===51?He:[0])o(an,_*.34,1.022,.33*b,.278,.044,.06,0,-_*b*.63),s(De,.538*_,1.111,.429*b,w===51?.267:.314,.045),a(4,.538*_,1.111,.429*b),o(be,.538*_,1.111,.429*b,.061,.026,.241,0,_*.63),a();w===51?o(Et,0,.726,0,.203,.122,.151):(i(De,[0,1.13,0,.021],[0,1.46,0,.012]),t(vt,0,1.46,0,.069))}else if(w===57||w===92||w===58)if(w===58){o(De,0,.169,0,.336,.137,.759),o(an,0,.315,0,.27,.037,.637),a(5,0,.43,-.48),o(be,0,.648,0,.356,.189,.747,-.34),o(an,0,.497,.07,.226,.086,.58,-.34),a();for(let _ of He)t(ze,_*.315,.361,-.452,.084,.139,.143);l(.892,.667,.146,.063)}else{let _=w===92?.55:0;if(o(De,0,.154,0,.44,.113,.421),o(an,0,.37+_/2,0,.437,.23+_/2,.409),o(be,0,.731+_,0,.506,.292,.446),o(De,0,.708+_,.408,.366,.088,.081),a(5,0,.67,.44),o(Et,0,.601+_,.591,.293,.017,.273,.275),a(),o(De,0,1.049+_,0,.446,.083,.419),t(Yn,.314,.94+_,.391,.051),w===92){for(let b=0;b<3;b++)o(Zi,0,.289+b*.184,.401,.358,.065,.032);o(Et,0,1.17+_,0,.473,.037,.39)}else for(let b=-1;b<2;b++)o(Et,.194*b,1.284,-.129,.138,.31,.015,-.41,0,-b*.42)}else if(w===94){o(ze,0,.604,0,.5,.422,.986),o(be,0,1.055,-.078,.494,.229,.838),o(De,0,1.022,.721,.432,.149,.066);for(let _=-1;_<=1;_++)o(De,0,1.033,_*.4-.12,.507,.154,.151);for(let _ of He){t(Et,_*.29,.658,.994,.099);for(let b of He)t(De,_*.501,.277,b*.601,.123,.269,.269),t(an,_*.589,.277,b*.601,.069,.132,.132)}o(De,0,.435,.961,.246,.081,.071)}else{let _=w===40;o(be,0,.809,0,_?.325:.428,.331,.29),o(_?st:Zi,0,1.307,0,.324,.224,.256),o(De,0,1.302,.221,.282,.131,.083);for(let b of He)t(Yn,b*.126,1.308,.299,.047,.071,.022),a(b,b*.171,.56,0),o(Zi,b*.176,.289,0,.138,.255,.131),o(be,b*.184,.137,.039,.161,.121,.203),a(),a(2*b,b*.369,.991,0),t(an,b*.399,.933,0,.134),_?(o(De,b*.408,.707,0,.082,.153,.098),o(be,b*.413,.577,.062,.107,.086,.159)):(o(be,b*.503,1.023,0,.211,.21,.27),o(Zi,b*.527,.647,.091,.179,.24,.218),o(De,b*.528,.424,.141,.207,.145,.249)),a();if(_)i(De,[0,1.452,0,.022],[.069,1.736,0,.014]),t(vt,.069,1.736,0,.067);else if(w===98){for(let b of He)for(let P=0;P<3;P++)i(Yn,[0,.714,-.214,.046],[b*.711,.8+P*.241,-.481,.039],[b*.8,1.097+P*.217,-.201,.019]);u(1.473,.097)}else o(ze,0,.896,.298,.161,.109,.032)}}let N={0:[.32,1,2,"band","track","whistle"],1:[.245,1,1,"nurse","coat","bag"],2:[.32,1.04,3,"mortar","gown","scroll"],3:[.254,1,0,"beret","apron","palette"],4:[.236,.79,1,"puffs","short","nose"],5:[.246,.91,2,"part","blazer","sash"],6:[.221,.8,0,"phones","hood","tablet"],7:[.218,.91,3,"cap","short","pack"],11:[.367,1.02,2,"bush","vest","beard"],12:[.235,.89,0,"coif","mail","crest"],13:[.32,1.05,3,"plume","plate","guard"],14:[.205,.96,1,"bells","motley","balls"],15:[.241,1.02,2,"tiara","court","fan"],16:[.211,1,2,"laurel","short","sandals"],17:[.292,.96,1,"roman","mail","banner"],18:[.248,1,3,"veil","robe","sun"],19:[.38,1,5,"roman","plate","gear"],20:[.312,.92,0,"horn","fur","braid"],21:[.352,.85,2,"coif","fur","round"],22:[.265,1.05,4,"storm","robe","cloud"],23:[.415,.987,4,"ice","fur","icebeard"],26:[.22,1,"0","wizard","robe","stars"],30:[.238,1.09,6,"cowl","gown","skull"],32:[.246,.964,2,"wrap","stripe","rope"],34:[.322,1.02,1,"tricorn","coat","patch"],36:[.232,.935,3,"tuft","hide","basket"],38:[.303,.946,2,"antler","hide","rocks"],42:[.302,.97,3,"goggles","apron","cog"],48:[.222,.918,0,"helmet","track","parcel"],49:[.33,.99,2,"rescue","vest","buoy"],50:[.265,1.02,3,"scrub","coat","mask"],52:[.256,.734,1,"halo","short","angel"],53:[.306,1.03,5,"angel","plate","angel"],54:[.347,1.02,0,"storm","court","thunder"],55:[.44,.96,6,"eclipse","plate","planets"],59:[.292,1.14,3,"tower","gown","chain"],67:[.218,.909,2,"ninja","hood","scarf"],68:[.394,.94,1,"mohawk","hide","tattoo"],71:[.227,.77,2,"caldera","hood","lava"],72:[.24,1,0,"electric","coat","tesla"],75:[.214,1.08,4,"witch","court","crystal"],76:[.308,.827,2,"bald","robe","bubbles"],78:[.421,.952,7,"rock","plate","boulder"],79:[.208,.856,3,"tail","short","yo"],80:[.257,.788,0,"candy","hood","sweet"],81:[.26,.824,1,"filter","hood","gas"],82:[.226,.963,2,"visor","blazer","stop"],83:[.218,1.04,1,"mess","blazer","papers"],84:[.27,.96,3,"buns","apron","teddy"],85:[.312,.98,0,"phones","hood","laptop"],86:[.25,1.09,2,"bun","blazer","clock"],87:[.352,.91,1,"chef","apron","tray"],88:[.211,1.02,3,"bun","gown","books"],89:[.328,.992,2,"cap","vest","sign"],90:[.283,1.12,2,"mortar","court","chain"],91:[.229,1.072,0,"detective","coat","lens"],93:[.269,.98,3,"split","motley","masks"],96:[.236,1.01,1,"pages","court","orbit"],97:[.357,.989,2,"buns","apron","blocks"],99:[.317,1.108,0,"tower","blazer","case"]};function I([w,x,_,b,P,D]){let O=[16760980,15504740,11560001,7684405,7719913,14260564,5720442,8291727][_],J=[6761763,3743786,2103083,2299939,Et,ii,De,Zi][_],B=x<.9,T=x*1.295,k=B?.314:.287,ne=w+.062,ie=["coat","apron","court","short"].includes(P)?st:["blazer","plate","gown","hood"].includes(P)?De:be,me=["robe","gown","court"].includes(P),xe=P==="plate"||P==="mail",Le=xe?an:P==="hide"?ii:P==="fur"?qt:be;for(let G of He)a(G,G*w*.48,.541*x,0),i(B?O:Zi,[G*w*.47,.593*x,0,w*.41],[G*w*.53,.351*x,.016,w*.322],[G*w*.56,.128,0,w*.262]),t(xe?an:De,G*w*.58,.119,.04,w*.41,.106,.161),t(Le,G*w*.58,.063,.04,w*.42,.043,.167),me||t(P==="short"?be:ie,G*w*.48,.46*x,0,w*.47,.141*x,.123),D==="sandals"&&t(ze,G*w*.76,.184,-.068,.047,.124,.051,-.74),a();let ae=P==="court"?w*1.66:w*1.21;if(me){r(Le,[[.048,.01],[.08,ae,ae*.79],[.198,ae*.94,ae*.76],[.65*x,w*.75,w*.67]]),s(ze,0,.145,0,ae*.845,.026);for(let G of He)t(ie,G*w*.53,.413*x,.128,.121,.358*x,.13,0,0,G*.31)}if(r(ie,[[.472*x,.087],[.502*x,w*.9,.179],[.61*x,w*.85,.205],[.763*x,w,.223],[.933*x,w*1.04,.182],[1.017*x,w*.65,.127],[1.053*x,.094]]),P==="coat"||P==="gown"||P==="blazer"){for(let G of He)t(be,G*w*.513,.742*x,.167,w*.36,.326*x,.075,0,0,-G*.14);for(let G=0;G<3;G++)t(ze,0,(.655+G*.103)*x,.228,.021)}else if(P==="apron")o(be,0,.718*x,.213,w*.651,.268*x,.038),o(De,0,.632*x,.258,w*.44,.068,.022);else if(P==="stripe"||P==="track")for(let G=0;G<3;G++)o(Et,0,(.699+G*.09)*x,.216,w*.75,.02,.025);else(P==="vest"||P==="hide"||P==="motley")&&t(P==="vest"?ze:st,0,.774*x,.199,w*.919,.059,.052,0,0,.64);if(xe||P==="fur"||P==="court"||n>=90){for(let G of He)t(P==="fur"?st:Le,G*w,.931*x,.005,w*.533,.156,.193,0,0,-G*.32),xe&&o(ze,G*w,1.002*x,.103,w*.46,.021,.087,0,0,-G*.32);t(be,0,.775*x,-.226,w*1.22,.449*x,.101,.234)}t(Le,0,.983*x,0,w*.859,.102,.206);for(let G of He)a(G*2,G*ne,.933*x,0),i(Le,[G*w*.831,.94*x,0,w*.41],[G*(ne+.048),.814*x,0,w*.336],[G*(ne+.063),.631*x,.091,w*.299]),t(xe?an:O,G*(ne+.059),.562*x,.141,.098,.121,.109),a();t(be,0,.575*x,0,w*.945,.051,.214),e&&o(ze,0,.575*x,.22,.048,.046,.013),r(O,[[T-k,.01],[T-k*.89,k*.474,k*.56,.051],[T-k*.62,k*.817,k*.804,.022],[T-k*.2,k,k*.96],[T+.069,k*.989,k*.96],[T+.183,k*.805,k*.782],[T+.25,k*.46,k*.46],[T+.28,.01]]);for(let G of He)t(O,G*k*.965,T-.05,0,.062,.09,.055);if(t(O,0,T-.085,k*.937,.051,.044,.04),e&&i(qt,[-.059,T-.138,k*.87,.006],[.014,T-.149,k*.884,.011],[.084,T-.125,k*.889,.004]),l(T-.012,k*.857,.118,B?.063:.052,_===6?Yn:Et,xe?.235:0),!["bald","ninja","rock"].includes(b)){t(J,0,T+.112,-.056,k*1.055,.202,k);for(let G of He)t(J,G*.218,T+.142,.114,.104,.119,.109,0,0,G*.42)}let $=T+.234;switch(["cloak","wizard","witch","veil","cowl","ninja","coif"].includes(b)&&(t(be,0,T,-.112,.341,.386,.325),(b==="wizard"||b==="witch")&&(t(b==="witch"?Ji:be,0,$,0,.503,.073,.451,0,0,.087),i(be,[0,$,0,.321],[0,$+.241,0,.213],[.131,$+.474,-.01,.103],[.312,$+.528,-.04,.004]),s(ze,0,$+.106,0,.277,.027)),b==="ninja"&&(t(De,0,T-.168,.144,.281,.123,.16),o(vt,0,T+.124,.234,.289,.047,.061)),b==="cowl"&&t(De,0,T-.074,.246,.243,.181,.085)),b){case"part":case"mess":case"tuft":case"electric":case"candy":for(let G=-3;G<=3;G++)h(b==="candy"?Ti:b==="electric"?an:J,G*.067,$-.082,.095,G*.096+.073,$+.066+(G%2?.1:0),.126,.08);break;case"band":case"wrap":case"scrub":case"visor":case"cap":case"helmet":case"rescue":case"detective":case"bush":case"beret":if(t(b==="rescue"?ze:b==="detective"?qt:be,0,$-.047,0,.334,b==="band"?.065:.165,.328,0,0,b==="beret"?.24:0),["bush","detective","rescue"].includes(b)&&t(b==="rescue"?ze:qt,0,$-.105,0,.447,.047,.432),["visor","cap","helmet"].includes(b)&&t(be,0,$-.094,.245,.309,.031,.205),b==="wrap")for(let G of He)t(vt,.287,$-.146,-.1,.066,.224,.045,0,0,.45*G);break;case"puffs":case"buns":case"bun":case"tail":for(let G of He)t(b==="puffs"?G<0?vt:ze:J,b==="bun"?0:G*.293,$+(b==="bun"?.106:0),b==="tail"?-.258:-.059,.153,b==="tail"?.276:.157,.154);break;case"mortar":case"tower":o(De,0,$+(b==="tower"?.179:.027),0,.291,b==="tower"?.249:.092,.276),o(be,0,$+(b==="tower"?.415:.104),0,.388,.046,.387,0,.69),i(ze,[.32,$+.128,.091,.017],[.39,$+.1,.087,.018],[.404,$-.13,.083,.034]);break;case"nurse":case"chef":if(o(Et,0,$+.039,0,.249,.144,.195),b==="chef")for(let G=-2;G<=2;G++)t(Et,G*.112,$+.218,0,.154,.155,.213);else o(vt,0,$+.054,.202,.074,.022,.02),o(vt,0,$+.054,.205,.022,.075,.021);break;case"tiara":case"laurel":case"halo":case"eclipse":case"angel":s(ze,0,$+(b==="halo"?.186:0),0,.291,.034),b==="eclipse"?s(ze,0,T,-.337,.559,.058,1.57):b!=="halo"&&u($,.173);break;case"plume":case"roman":case"mohawk":b!=="mohawk"&&t(an,0,$-.063,0,.327,.206,.313);for(let G=-2;G<3;G++)t(b==="mohawk"?be:vt,0,$+.188,.143*G,.067,.217,.098,.33*G);b==="plume"&&i(be,[0,$+.24,0,.129],[0,$+.32,-.331,.097],[0,$+.062,-.574,.031]);break;case"bells":case"horn":case"storm":case"ice":case"antler":case"rock":for(let G of He)if(i(b==="bells"?be:b==="ice"?Ji:st,[G*.185,$-.104,0,.119],[G*.398,$+.043,0,.088],[G*.482,$+(b==="bells"?-.176:.283),-.039,.003]),b==="bells"&&t(ze,G*.488,$-.163,0,.071),b==="antler")for(let Ae=0;Ae<2;Ae++)h(st,G*.414,$+Ae*.123,0,G*(.321+Ae*.316),$+.334,0,.044);break;case"phones":case"goggles":case"filter":for(let G of He)t(be,G*.301,T,0,.102,.166,.157);i(De,[-.334,T,0,.033],[-.214,$,.001,.033],[0,$+.098,0,.044],[.214,$,0,.033],[.334,T,0,.033]);break;case"tricorn":for(let G=0;G<3;G++)t(De,.209*Math.sin(G*2.094),$,.209*Math.cos(G*2.094),.363,.16,.083,0,G*2.094);t(st,0,$,.296,.073);break;case"caldera":r(qt,[[$-.139,.356],[$+.161,.16],[$+.18,.101]]),s(vt,0,$+.133,0,.153,.045);for(let G=-1;G<=1;G++)h(ze,G*.063,$+.145,0,G*.147,$+.373,0,.051);break;case"pages":case"split":for(let G of He)o(G<0?be:Et,G*.15,$+.059,0,.191,.131,.234,0,0,G*.37)}let pe=ne+.064,he=.624*x;if(["books","clock","laptop","scroll","goggles","lens","papers","case","chain"].includes(D)||b==="goggles")for(let G of He)s(De,G*.118,T-.014,.298,.102,.016,vr/2);switch(D){case"whistle":case"clock":case"chain":case"sun":i(ze,[-.163,.989*x,.146,.019],[0,.746*x,.276,.021],[.163,.989*x,.146,.019]),t(ze,0,.733*x,.281,D==="whistle"?.047:.115,.107,.038),D==="clock"&&t(Et,0,.732*x,.318,.079,.079,.021),D==="sun"&&s(ze,0,T,-.3,.451,.034,vr/2);break;case"sash":case"scarf":case"tattoo":case"braid":case"sandals":if(t(D==="tattoo"?De:vt,0,.825*x,.219,w*1.04,.05,.049,0,0,.714),D==="scarf"&&i(vt,[-.17,.955,-.129,.083],[-.379,.946,-.357,.066],[-.72,1.216,-.59,.01]),D==="braid")for(let G of He)for(let Ae=0;Ae<4;Ae++)t(ii,G*.231,T-.16-Ae*.078,.208,.063);break;case"beard":case"icebeard":case"thunder":for(let G=-3;G<=3;G++)h(D==="beard"?qt:Et,G*.06,T-.139,.214,G*.073,T-.568+.065*Math.abs(G),.34,.094);D==="thunder"&&d(.977,-.32,.93,ze);break;case"angel":d(.914,-.227,1.19,Et);break;case"nose":t(vt,0,T-.069,.338,.083),t(ze,0,.778*x,.251,.069);break;case"patch":t(De,.123,T,.279,.096,.083,.048),i(De,[-.22,T+.148,.197,.018],[.116,T,.288,.018],[.27,T-.103,.105,.018]);break;case"mask":case"gas":if(o(D==="gas"?Qt:Ji,0,T-.135,.257,.169,.105,.047),D==="gas")for(let G of He)t(De,G*.144,T-.157,.328,.073);break;case"rock":case"boulder":case"blocks":case"guard":case"round":case"gear":for(let G of He)a(G*2,G*ne,.933*x,0),o(D==="blocks"?G===1?vt:ze:xe?an:Sh,G*pe,he,.141,.185,.211,.209),a();(D==="guard"||D==="round")&&(t(be,-pe,he+.112,.26,.289,.369,.092),s(ze,-pe,he+.112,.319,.246,.024,1.57));break;case"planets":case"stars":case"rocks":case"bubbles":case"orbit":case"cloud":case"crystal":case"balls":case"tesla":for(let G=0;G<5;G++){let Ae=G*1.257;a(4,0,1,0);let qe=Math.sin(Ae)*.574,ht=1+Math.sin(Ae*2)*.22,$e=Math.cos(Ae)*.495;D==="orbit"?o(st,qe,ht,$e,.097,.137,.025,0,Ae):D==="crystal"||D==="stars"?h(D==="stars"?ze:Ji,qe,ht,$e,qe,ht+.32,$e,.091):t({planets:ii,rocks:Sh,balls:Ti,cloud:an}[D]||Ji,qe,ht,$e,.09+G*.009),a()}if(D==="tesla")for(let G of He){o(De,G*.32,1,-.214,.067,.371,.071);for(let Ae=0;Ae<4;Ae++)s(Yn,G*.32,1.171+Ae*.061,-.214,.086,.017)}break;case"pack":case"basket":case"parcel":if(o(ii,0,.834*x,-.321,.331,.349,.167),o(ze,0,.828*x,-.487,.056,.355,.021),D==="basket")for(let G=-1;G<=1;G++)t(Qt,G*.179,1.174,-.32,.111);D==="parcel"&&o(qt,0,he,.346,.296,.195,.194);break;case"tablet":case"laptop":case"papers":case"books":case"tray":if(o(D==="papers"?Et:Zi,0,he,.376,.329,.026,.206),D==="tray"){for(let G=-1;G<2;G++)t(ze,G*.167,he+.084,.397,.078);break}if(D==="books")for(let G=0;G<3;G++)o([vt,ze,Qt][G],0,he+.062+G*.083,.381,.245,.04,.154,0,G*.14);else o(De,0,he+.186,.48,.268,.193,.034),o(D==="papers"?st:Yn,0,he+.183,.51,.236,.161,.016);break;case"teddy":t(ii,0,he,.363,.174,.197,.124),t(ii,0,he+.181,.38,.164);for(let G of He)t(qt,G*.136,he+.298,.387,.073);t(st,0,he+.174,.519,.071);break;default:{let G=D==="sweet"?Ti:D==="case"?qt:D==="bag"?Et:D==="lava"?vt:ze;if(a(2,pe,.94*x,0),D==="case"||D==="bag")o(G,pe,he-.176,.106,.131,.163,.266),s(De,pe,he,.106,.103,.023,0,1.57),D==="bag"&&(o(vt,pe,he-.168,.371,.06,.019,.01),o(vt,pe,he-.168,.372,.018,.062,.01));else if(["rope","cog","lens","buoy"].includes(D))s(D==="buoy"?vt:ze,pe,he+.127,.299,.198,D==="lens"?.025:.059,1.57);else if(D==="sign"||D==="stop"||D==="banner")o(wh,pe,he+.314,.214,.026,.431,.029),o(D==="stop"?vt:be,pe,he+.789,.221,.252,.174,.042);else if(D==="scroll")t(st,pe,he,.248,.077,.307,.083,.442);else if(D==="fan"||D==="palette"){t(st,pe,he+.077,.257,.206,.241,.044);for(let Ae=0;Ae<4;Ae++)t([vt,be,ze,Qt][Ae],pe+Math.cos(Ae*1.57)*.131,he+.077+Math.sin(Ae*1.57)*.15,.302,.044)}else if(D==="yo")i(Et,[pe,he,.17,.009],[pe+.097,.164,.339,.009]),t(be,pe+.097,.152,.334,.096);else if(t(G,pe,he+.051,.259,.143),D==="skull"||D==="masks")for(let Ae of He)t(De,pe+Ae*.062,he+.079,.387,.039);a()}}}function L(w){if(w===60){for(let x=-2;x<=2;x++)o(x%2?be:qt,x*.181,.516,0,.091,.486,.119),h(ze,x*.181,.943,0,x*.181,1.147,0,.099);o(ii,0,.454,.127,.556,.072,.036,0,0,.277)}else if(w===63){t(be,0,.093,0,.53,.089,.557);for(let x=0;x<8;x++)t(13495376,.328*Math.sin(x),.148,.28*Math.cos(x),.156,.103,.154)}else if(w===64){o(be,0,.392,0,.535,.393,.41),o(De,0,.345,.401,.227,.346,.047);for(let x of He)o(Et,x*.296,.997,0,.399,.071,.478,0,0,-x*.617);o(vt,0,1.353,0,.081,.181,.031),o(vt,0,1.373,0,.184,.071,.03)}else if(w===65||w===62){for(let x=0;x<3;x++)t(x===1?be:Zi,0,.092+.137*x,0,.529-.061*x,.111,.529-.061*x);if(w===65){for(let x=0;x<3;x++)s(x===1?Yn:be,0,.92,0,.429,.034,vr/2,x*1.047);t(Ji,0,.92,0,.207)}else{for(let x of He)o(be,x*.321,.764,0,.051,.469,.062);t(ze,0,.812,0,.184,.238,.184);for(let x=0;x<3;x++)o(De,0,1.224+x*.117,0,.593-x*.159,.069,.409-x*.103)}}else if(w===61){for(let x of He)o(qt,x*.326,.87,0,.097,.893,.109);r(ze,[[.891,.287],[.95,.3],[1.067,.211],[1.38,.176],[1.456,.01]]),t(De,0,.902,0,.087),o(be,0,1.543,0,.434,.105,.256),h(be,0,1.604,0,0,2.157,0,.456)}else if(w===66){o(qt,0,.359,0,.514,.312,.361),t(be,0,.634,0,.524,.281,.37);for(let x of He)o(ze,x*.336,.491,0,.041,.384,.362);o(ze,0,.537,.364,.082,.115,.044);for(let x=0;x<5;x++)t(ze,.329,.032+x*.042,.466,.117,.034,.117)}else{o(w===73?Qt:be,0,.379,0,.419,.212,.651);for(let x of He)for(let _ of He)t(De,x*.409,.219,_*.419,.121,.221,.218),t(ze,x*.509,.219,_*.419,.034,.11,.107);if(w===73)o(Qt,0,.24,.613,.536,.087,.244),o(De,0,.737,.24,.301,.168,.281),t(be,0,.851,-.28,.243,.322,.202),t(st,0,1.294,-.259,.235),t(ze,0,1.427,-.225,.301,.125,.271),l(1.294,-.067,.105,.047);else if(w===74)for(let x=-1;x<=1;x++)i(De,[0,.41,0,.025],[x*.229,1.197,0,.021]),t([Ti,Ji,ze][x+1],x*.29,1.161+Math.cos(x)*.3,0,.205,.262,.216);else{for(let x of He)for(let _ of He)i(wh,[x*.24,.441,_*.416,.061],[x*.24,1.134,0,.059]);a(5,0,1.11,0),i(wh,[0,.601,.381,.067],[0,1.11,0,.069],[0,1.782,-.637,.044]),t(Sh,0,1.791,-.633,.166),o(ze,0,.597,.354,.174,.112,.136),a()}}}if(n===77)y();else if([8,10,33,44,56,95].includes(n))m(n);else if([39,45,46,47,69].includes(n))p(n);else if([9,27,37].includes(n))E(n);else if([24,25,28,29,31,35].includes(n))R(n);else if([40,41,43,51,57,58,92,94,98].includes(n))S(n);else if(n>=60&&n<=66||[70,73,74].includes(n))L(n);else if(N[n])I(N[n]);else throw Error("Missing sculpt "+n);return c()}var Mr=document.querySelector("canvas"),ko=new _o({canvas:Mr,alpha:!0,antialias:!0,powerPreference:"low-power"}),As=new vo,Cn=new hr(-17,17,11,-11,.1,180);As.add(new Co(16775661,9012155,1.9));var Dn=new Ro(16772040,2.2);Dn.position.set(-10,22,10);As.add(Dn);Dn.castShadow=!0;Object.assign(Dn.shadow.camera,{left:-19,right:19,bottom:-17,top:17,near:1,far:58});Dn.shadow.camera.updateProjectionMatrix();Dn.shadow.mapSize.set(1024,1024);Dn.shadow.normalBias=.048;Dn.shadow.bias=-45e-5;var _a=2791423,ji=16730208,it=2433861,Ki=16773317,Ge=16761912,ot=16776698,Fo=[_a,ji],I_=new fr(.5,1,4,12).scale(1,.5,1),Ah=new ca(1,1),P_=new fr(.5,.6,2,8).scale(1,.62,1);{let n=Ah.attributes.position;for(let e=0;e<n.count;e++){let t=1+.13*Math.sin(e*12.9898)*Math.cos(e*4.1414);n.setXYZ(e,n.getX(e)*t,n.getY(e)*t,n.getZ(e)*t)}Ah.computeVertexNormals()}var hd=[new bs,new pr(1,0),new pr(1,2),new la(1,1,14),new dr(1,1,1,18),new ha(.8,.2,8,24).rotateX(Math.PI/2),I_,Ah,P_],Kf=new ua({flatShading:!0}),L_=new ua({transparent:!0,opacity:.38,depthWrite:!1}),da=new Yt,Qf=new Ze;function Ih(n,e=Kf,t=hd){let i=t.map(s=>{let r=new ur(s,e,n);return r.castShadow=r.receiveShadow=e===Kf,r.count=0,r.frustumCulled=!1,As.add(r),r});return{collection:i,clear(){for(let s of i)s.count=0},flush(){for(let s of i)s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)},putM(s,r,a=0){let o=i[a];o.count>=n||(o.setMatrixAt(o.count,r),o.setColorAt(o.count++,Qf.set(s)))},put(s,r,a,o,c,l,h,u=0,d=0,f=0,g=0){let y=i[u];y.count>=n||(da.position.set(r,a,o),da.scale.set(c,l,h),da.rotation.set(g,f,d),da.updateMatrix(),y.setMatrixAt(y.count,da.matrix),y.setColorAt(y.count++,Qf.set(s)))}}}var Ch=Jf(As,jf),D_=new Map(nt.map((n,e)=>[n.name,e])),ud=1,Ai=Ih(4e3),Zt=Ih(16e3),Sr=Ih(600,L_),Pt,si,In="home",Zn=0,Oo=0,ri=0,Pn=.73,Jn=1,Ln=[0,0];var U_=null,ai=1,N_=[8767828,13086328,11919093,16039014,7359334,6662229,9620884,15052136,13674349,5273493,8896374,11511002,14584148,14269068,9553265,15135480,5588815,7323466,9225834,6262618,4168266,12105412],fd={15:["radial-gradient(ellipse at 60% 80%,#f4fbff 0%,#bfe3f5 40%,#7aa6d6)",15398655,2.3],16:["radial-gradient(ellipse at 60% 85%,#ff9a3c 0%,#a3324a 38%,#2b1630)",16751196,2.4],17:["linear-gradient(#6f7c96,#aab7c9 60%,#c7d1dc)",14673648,1.6],18:["radial-gradient(ellipse at 60% 80%,#ffe7b0 0%,#9fd3f0 45%,#5aa0d8)",16773328,2.3],19:["radial-gradient(ellipse at 50% 70%,#6b6f9a 0%,#3a3d63 45%,#1b1c35)",12043007,1.5],20:["radial-gradient(ellipse at 60% 80%,#f6ffb0 0%,#77c08a 40%,#2d6b56)",16774082,2.1],21:["radial-gradient(ellipse at 50% 60%,#3a3f74 0%,#15173a 50%,#07081a)",14542591,2.5]};function Th(n,e,t,i){let s=Ai.put,r=i===16?3812143:7819331;if(i===16){s(r,n,.7*t,e,.14*t,1.4*t,.14*t,4);for(let l of[-1,1])s(r,n+l*.22*t,1.15*t,e,.07*t,.6*t,.07*t,4,-l*.7),s(16742959,n+l*.42*t,1.36*t,e,.06*t,.06*t,.06*t,2);return}if(i===20){for(let l=0;l<5;l++)s(l%2?9071173:7755834,n+l*.04*t,(.3+l*.42)*t,e,.15*t,.44*t,.15*t,4,-.08);for(let l=0;l<7;l++){let h=l/7*Math.PI*2;s(l%2?3116874:4630618,n+.2*t+Math.cos(h)*.45*t,2.15*t,e+Math.sin(h)*.45*t,.9*t,.06*t,.22*t,8,.45,-h)}s(7031338,n+.2*t,2.05*t,e,.12*t,.12*t,.12*t,2);return}let a=i===2||i===15,o=a?2977370:i===12?16756532:i===19?2775624:2589282,c=a?4164204:i===12?16761694:i===19?3633498:4957018;s(r,n,.45*t,e,.14*t,.9*t,.14*t,4),s($n(r,.2,it),n,.05*t,e,.24*t,.1*t,.24*t,4),[[1.05,.78,1.05,o],[1.55,.64,.95,c],[2,.48,.85,o]].forEach(([l,h,u,d],f)=>{s(d,n,l*t,e,h*t,u*t,h*t,3,0,f*.4),a&&s(ot,n,(l+.2)*t,e,h*.55*t,u*.45*t,h*.55*t,3,0,f*.4)})}function ed(n,e,t,i,s=.24){Ai.put(i,n,s,e,t,t*1.15,t,7,.2,n*3.1+e),Ai.put($n(i,.25,it),n+t*.55,.08,e+t*.3,t*.35,t*.3,t*.35,7,0,e)}function td(n,e,t,i){let s=Ai.put;s(Ki,n,t*.5,e,1.55,t,1.5),s(i,n,t+.38,e,1.38,1.2,1.38,3,0,.4),s(it,n,t*.34,e+.76,.44,t*.68,.04),s(Ge,n+.5,t*.64,e+.76,.29,.38,.05)}function F_(n,e){let t=Ai.put,{x:i,z:s,r,k:a}=n;if(a==="ice"){t(12577275,i,.012,s,r,.02,r,4),t(15268095,i-r*.2,.024,s-r*.15,r*.55,.01,r*.4,4);for(let o=0;o<7;o++){let c=o*.9+i;t(9422045,i+Math.cos(c)*r*.45,.03,s+Math.sin(c)*r*.45,r*.7,.006,.03,0,0,c)}}if(a==="lava"){t(2958896,i,.03,s,r*1.12,.06,r*1.12,4),t(16734751,i,.045,s,r,.06,r,4),t(16758858,i,.06,s,r*.6,.05,r*.6,4);for(let o=0;o<10;o++){let c=o/10*Math.PI*2;t(2958896,i+Math.cos(c)*r*1.05,.12,s+Math.sin(c)*r*1.05,.22,.2,.22,7,o)}for(let o=0;o<4;o++)t(3877675,i+Math.cos(o*1.9)*r*.5,.08,s+Math.sin(o*1.9)*r*.5,.25,.04,.18,8,0,o)}if(a==="mud"){t(7228466,i,.012,s,r,.02,r*.85,4);for(let o=0;o<5;o++)t(o%2?5913638:8675391,i+Math.cos(o*1.3)*r*.5,.028,s+Math.sin(o*1.3)*r*.45,r*.3,.012,r*.24,4);t(9287625,i+r*.2,.034,s-r*.2,r*.22,.005,r*.16,4)}if(a==="pit"){[[1,5918790],[.93,3813954],[.8,2235699],[.62,1380906],[.4,723224]].forEach(([o,c],l)=>t(c,i,.012+l*.004,s,r*o,.02,r*o,4));for(let o=0;o<22;o++){let c=o/22*Math.PI*2,l=i+Math.cos(c)*r,h=s+Math.sin(c)*r;t(o%2?9076076:7234391,l,.08,h,.3,.22,.3,7,o)}for(let o=0;o<9;o++){let c=Math.PI*(Math.sign(s)>0?1.15:.15)+o*.09,l=i+Math.cos(c)*(r+.4)*(Math.sign(s)>0,1),h=s+Math.sin(c)*(r+.4);Math.abs(h)>7.8||t(xa,l,.35,h,.05,.7,.05,4)}}}function Cs(n,e,t=0,i=0,s=[],r=[]){Rh=0,Es=-1,As.children[0].intensity=1.9,ko.shadowMap.enabled=ai===1&&e==="play";let a=fd[n];document.body.style.background=a&&e!=="home"?a[0]:"",Dn.color.set(a&&e!=="home"?a[1]:16772040),Dn.intensity=a&&e!=="home"?a[2]:2.2,Pt=n,si=zr(n),In=e,Oo=t,Zn=i,Jn=1,Pn=e==="deploy"?1.04:.74,ri=0,Ln=[0,0],Ai.clear();let o=Ai.put,c=N_[n]??[9555558,11516620,14001011,9015471,16768146,13799528,6665582,14983513,7777896,8871914,11647438,8489112][n-22];for(let l=n>=22?-2:0;l<(n>=22?17:15);l++)for(let h=0;h<8;h++){let u=l*2-14,d=h*2-7,f=si.river&&u===0,g=e==="deploy"||e==="home"?0:kt(n,u,d);o(f?n===4?16737079:n===6?8945349:3520732:c+(l+h)%2*197122,u,g-.36-(f?.26:0),d,2.005,.71,2.005),o(7754858,u,g-1.13,d,2,1.02+(l*13+h*11)%6*.14,2)}if(si.river){for(let l of si.lanes)if(!r.some(h=>h.z===l)){for(let h=-3;h<=3;h++)o(h%2?13010264:14855016,h*.44,.025,l,.4,.15,2.7);for(let h of[-1,1])for(let u of[-1,1])o(7623242,h*1.31,.28,l+u*1.35,.2,.6,.2)}}if(e!=="home"){for(let l of si.blocks)if(!s.some(h=>h.x===l.x&&h.z===l.z)){if(e==="play"&&[23,24,25,30,32].includes(n)){o(15448708,l.x,.63,l.z,1.3,1.28,.45),o(4083817,l.x,1.49,l.z,1.56,.2,.56);for(let h of[-1,1])o(8905727,l.x+h*.32,.89,l.z+.24,.5,.66,.08);continue}if(e==="play"&&n===0){for(let h of[-1,1])o(9458989,l.x+h*.46,.39,l.z,.14,.77,.17);o(16234343,l.x,.78,l.z,1.29,.14,.74),o(4351875,l.x,.96,l.z,.57,.23,.4);continue}if(e==="play"&&n===7){for(let h=-1;h<=1;h++)o(16767378,l.x,.55,l.z+h*.53,.17,1.1,.41);o(9458989,l.x,.64,l.z,.25,.2,1.65);continue}if([1,10,11].includes(n))td(l.x,l.z,1.6,14769489);else if(n===5)Th(l.x,l.z,1.4,n);else if(n===20){o(12037524,l.x,.75,l.z,l.r*.8,1.5,l.r*.8,4),o(13616554,l.x,.05,l.z,l.r*1.1,.12,l.r*1.1,8),o(13616554,l.x+.1,1.6,l.z,l.r*.95,.2,l.r*.95,0,.18);for(let h=0;h<4;h++)o(4168266,l.x+Math.cos(h*1.6)*l.r*.82,.3+h*.32,l.z+Math.sin(h*1.6)*l.r*.82,.14,.22,.14,2)}else n===21?(o(14672878,l.x,0,l.z,l.r,l.r*.9,l.r,2),o(8378111,l.x,.4,l.z,l.r*1.01,.12,l.r*1.01,4),o(it,l.x,1.2,l.z,.04,.8,.04,4),o(16730208,l.x,1.62,l.z,.08,.08,.08,2)):n===19?(ed(l.x,l.z,l.r,6119283),o(13224406,l.x,1.5,l.z,.04,1.6,.04,4),o(Ge,l.x,2.32,l.z,.08,.08,.08,2)):ed(l.x,l.z,l.r,n===3?11302982:n===15?12575474:n===16?2958896:7830917);n===16&&o(16738858,l.x,.5,l.z+l.r*.6,.05,.6,.04,0,.4)}for(let l of si.zones||[])F_(l,n);if(n<15||![16,21].includes(n))for(let l=0;l<70;l++){let h=l*9.73%28-14,u=l*5.17%15-7.5;if([...si.zones||[],...si.blocks].some(f=>(h-f.x)**2+(u-f.z)**2<(f.r+.3)**2))continue;let d=e==="deploy"?0:kt(n,h,u);o($n(c,.22,it),h,d+.08,u,.07,.2,.07,3,.2,l),o($n(c,.12,it),h+.09,d+.06,u+.03,.05,.14,.05,3,-.3,l),l%6===0&&o([16773544,16752578,ot][l%3],h-.05,d+.17,u,.05,.05,.05,2)}if(n===16||n===21)for(let l=0;l<24;l++){let h=l*9.73%26-13,u=l*5.17%14-7;n===21?o(9999784,h,.01,u,.35+l%3*.15,.08,.35+l%3*.15,5):o(2958896,h,.06,u,.12,.1,.12,7,l)}if(n===17)for(let l of[-1,1]){for(let h of[-1.2,1.2])o(ot,l*14.4,1.6,h,.07,3.2,.07,4);o(ot,l*14.4,1.2,0,.07,2.4,.07,4,Math.PI/2)}}for(let l of[-1,1]){for(let h=0;h<14;h++){let u=2*h-13,d=l*8.4;if(l===-1&&[1,9,10,11,13].includes(n))td(u,d,1.2+h%3*.54,h%2?ji:_a);else if(n===21)h%3===0?(o(14672878,u,0,d,.8,.75,.8,2),o(8378111,u,.35,d+.5,.25,.18,.08,2)):o(9999784,u,.1,d,.45,.35,.45,7,h);else if(n===17&&l>0&&h>1&&h<12)for(let f=0;f<3;f++)o(f%2?14278118:12633812,u,.2+f*.3,d+f*.35,1.9,.3,.4);else l<0||h<2||h>11?Th(u,d,.58+h*17%7*.12,n):o(n===15?15135480:5016934,u,.15,d,.5,.38,.53,7,0,h)}for(let h of[-6,0,6])o(it,l*(Tt(n)+1),1.3,h,.1,3,.11),o(l<0?_a:ji,l*(Tt(n)+1)+.62,2.39,h,1.2,.78,.08),o(Ge,l*(Tt(n)+1),2.9,h,.14,.14,.14,1)}if(n>=22)for(let l of[-11,-5,5,11])if([23,24,25,27,30,32,33].includes(n)){let h=n===25?6:n===30?4:3;o(n===30?9737884:14269607,l,h/2,-10,5,h,3),o(5257301,l,h,-10,5.3,.3,3.2);for(let u=-2;u<=2;u++)for(let d=.7;d<h;d+=1.3)o(7130850,l+u*.89,d,-8.47,.63,.89,.09);if(n===30)for(let u=-2;u<=2;u++)o(8817047,l+u,h+.4,-9,.61,.65,.66)}else n===22?(o(Ge,l,1,-8,1.45,.16,4,0,0,0,.46),o(ji,l,1.14,-9,.21,2.28,.22)):n===26&&Th(l,-9,1.6,20);if(e==="deploy"){for(let l of[-1,1])for(let h=-7;h<=7;h++)for(let u=4;u<=Tt(n);u++){let d=0;o(l<0?3767972:12080483,l*u,d+.043,h,.965,.035,.965),o(l<0?6731229:14649738,l*u,d+.07,h,.89,.025,.89)}for(let l=-7;l<=7;l++)o(ot,0,.18,l,.08,.08,.55)}Ai.flush()}var Bo=new pt,nd=new pt,id=new pt,dd=new xn,zo=new Kt,pd=new V,md=new V,$i=new V,sd=[Ge,Ki,9563581,16750933,ot,9559549,14584575,9625762,15706187,16499821,6356978,Ge,13500277,16764738,16360918,16763972,16497407,14212582,8257456,13220095,16769126],pa=14673646,xa=9067068,Vo=8386303,wr=12578815,va=10132134,ma=Ki,rd=16757672,O_={22:3,23:6,24:2,25:1,26:7,27:8,28:9,29:5},B_=new Set([0,1,4,5,16,17,19,24,26,28]),k_=new Set([2,6,7,20,22,23]),z_=new Set([25,27,29]),V_=new Set([0,1,4,17,28]),H_=new Set([3,6,7,22]);function G_(n,e,t,i,s,r,a){Bo.compose(pd.set(n,e,t),dd.setFromEuler(zo.set(s,i,r,"YXZ")),md.set(a,a,a))}function ce(n,e,t,i,s,r,a,o=0,c=0,l=0,h=0,u=Zt){nd.compose(pd.set(e,t,i),dd.setFromEuler(zo.set(c,l,h,"XYZ")),md.set(s,r,a)),id.multiplyMatrices(Bo,nd),u.putM(n,id,o)}function No(n,e,t,i,s,r,a,o,c=0,l=6,h=0){$i.set(0,-1,0).applyEuler(zo.set(o,0,c,"XYZ"));let u=$i.x,d=$i.y,f=$i.z,g=h+r/2;return ce(n,e+u*g,t+d*g,i+f*g,s,r,a,l,o,0,c),[e+u*(h+r),t+d*(h+r),i+f*(h+r)]}var Ft=(n,e,t,i,s,r,a=r,o=0,c=0)=>No(n,e[0],e[1],e[2],r,s,a,t-Math.PI/2,i,o,c);function br(n,e,t,i,s,r){let a=t-Math.PI/2;$i.set(0,-1,0).applyEuler(zo.set(a,0,i,"XYZ"));let o=s/2,c=e[0]+$i.x*o,l=e[1]+$i.y*o,h=e[2]+$i.z*o;ce(n,c,l,h,r,s,r,3,a+Math.PI,0,-i)}var ad=(n,e,t,i=2)=>ce(n,e[0],e[1],e[2],t,t,t,i);function Eh(n,e,t,i,s,r,a,o=!1){let c=n.r,l=a.t;if(c===0||c===1){Ft(it,e,t,i,.12,.07,.07,4),Ft(Ge,e,t,i,.05,.3,.08,8,.1);let h=Ft(pa,e,t,i,.46,.1,.035,0,.12);br(pa,h,t,i,.12,.07),ad(Ge,e,.06)}else if(c===2){let h=Ft(it,e,t,i,.42,.13,.13,4,-.06);ce(r,h[0],h[1],h[2],.1,.1,.1,2),Ft(s,e,t,i,.18,.2,.22,8,.02),Ft(r,e,t,i,.04,.22,.24,0,.12)}else if([3,6,7,20,22,23].includes(c)){Ft(xa,e,t+.2,i,1,.055,.055,4,-.32),Ft(Ge,e,t+.2,i,.06,.09,.09,4,.58);let h=Ft(xa,e,t+.2,i,.001,.01,.01,0,.7);if(c===22){br(wr,h,t+.2,i,.34,.12);for(let u of[-1,1])ce(wr,h[0]+u*.08,h[1]-.02,h[2],.05,.18,.05,3,0,0,u*.6)}else c===23?(ce(10479871,h[0],h[1]+.08,h[2],.18,.18,.18,2),ce(Ge,h[0],h[1]+.08,h[2],.17,.17,.17,5,.3+l*.003)):(ad(c===3?6946718:c===6?Ge:c===7?13073919:Vo,[h[0],h[1]+.05,h[2]],.17),ce(r,h[0],h[1]+.05,h[2],.16,.16,.16,5,l*.004))}else if(c===4){Ft(xa,e,t,i,.78,.06,.06,4,-.1);let h=Ft(it,e,t,i,.001,.01,.01,0,.62);ce(7172736,h[0],h[1],h[2],.44,.28,.28,8,t,0,Math.PI/2),ce(r,h[0],h[1],h[2],.46,.08,.3,0,t)}else if(c===5||c===24){Ft(it,e,t,i,.1,.06,.06,4);let h=Ft(c===24?14137599:pa,e,t,i,.26,.07,.03,0,.08);br(c===24?14137599:pa,h,t,i,.1,.05)}else if(c===16){Ft(it,e,t,i,.16,.06,.06,4),Ft(Ge,e,t,i,.03,.17,.12,4,.14);let h=Ft(16054527,e,t,i,.66,.06,.025,0,.16);br(16054527,h,t,i,.1,.045)}else if(c===19){Ft(xa,e,t,i,.55,.05,.05,4,-.05);let h=Ft(it,e,t,i,.001,.01,.01,0,.42);ce(pa,h[0],h[1],h[2],.05,.32,.24,8,t,0,i)}else if(c===25){if(a.swing>.05)return;for(let h of[-1,1])ce(h<0?r:s,e[0]+h*.04,e[1]-.12,e[2],.13,.04,.13,4,0,0,Math.PI/2)}else if(c===26){let h=Ft(ot,e,t,i,.5,.04,.04,4,-.05);ce(16736162,h[0],h[1],h[2],.26,.05,.26,4,Math.PI/2+t),ce(ot,h[0],h[1],h[2]+.03,.17,.17,.17,5,Math.PI/2+t+l*.01)}else if(c===27){if(a.swing>.2)return;ce(7061306,e[0],e[1]-.05,e[2],.22,.22,.22,2),ce(it,e[0],e[1]+.08,e[2],.06,.06,.06,4),ce(11992954,e[0],e[1]+.16,e[2],.05,.05,.05,1,l*.05)}else if(c===28)ce(va,e[0],e[1],e[2],.32,.3,.32,7,l*2e-4);else if(c===29&&o){ce(11039807,e[0],e[1]+.08,e[2]+.06,.3,.38,.03,8),ce(ot,e[0],e[1]+.06,e[2]+.08,.24,.28,.02);for(let h=0;h<3;h++)ce(8029864,e[0],e[1]+.13-h*.07,e[2]+.095,.16,.015,.01)}}function W_(n,e,t,i,s,r){let a=s.t;if(n===0)for(let o of[-1,0,1])ce(Ge,.21*o,e+.5,0,.135,.34,.135,3);if(n===1){ce(i,0,e+.2,0,.42,.09,.38,4);for(let o=0;o<2;o++)ce(i,.04*o,e+.18-o*.05,-.32-o*.12,.1,.08,.3,8,-.5-o*.3)}if(n===2)for(let o of[-1,1])ce(ot,o*.3,e+.4,0,.13,.28,.13,3,0,0,-o*.6),ce(ot,o*.42,e+.56,0,.08,.22,.08,3,0,0,-o*1.05);if(n===3&&(ce(t,0,e+.25,0,.47,.05,.47,4),ce(t,0,e+.58,-.02,.37,.69,.37,3,-.19),ce(i,0,e+.31,0,.42,.08,.42,4),ce(Ge,0,e+.34,.2,.08,.08,.03,1)),n===4){ce(it,0,e+.06,.05,.42,.07,.36,4);for(let o of[-1,1])ce(4936035,o*.12,e+.06,.2,.15,.13,.08,4,Math.PI/2),ce(Vo,o*.12,e+.06,.24,.11,.09,.03,4,Math.PI/2)}if(n===5&&(ce(2502746,0,e+.25,-.02,.44,.16,.42,4),ce(2502746,0,e+.17,.2,.36,.04,.22,8),ce(Ge,0,e+.29,.21,.1,.1,.03,2)),n===6&&ce(Ge,0,e+.5+Math.sin(a*.004)*.04,0,.3,.3,.3,5),n===7)for(let o=0;o<7;o++){let c=o/7*Math.PI*2;ce([16736162,8250367,16769126][o%3],Math.cos(c)*.15,e+.32,Math.sin(c)*.15-.03,.1,.3,.1,3,Math.sin(c)*.6,0,-Math.cos(c)*.6)}if(n===8){ce(6120560,0,e-.06,.16,.34,.24,.16,2),ce(it,0,e-.12,.3,.1,.1,.12,4,Math.PI/2);for(let o of[-1,1])ce(10479792,o*.11,e+.05,.24,.1,.1,.04,4,Math.PI/2)}n===9&&(ce(va,0,e+.17,.05,.46,.2,.38,7,.2),ce(va,-.12,e+.34,-.06,.18,.16,.16,7))}function X_(n,e,t,i,s=0){let r=n.r,a=i.seat?0:Math.sin(i.phase)*(i.move?.75:0),o=i.move&&!i.seat?Math.abs(Math.sin(i.phase))*.06:0,c=Math.sin(i.t*.004+n.id)*.012,l=(n.build===1?1.34:1.16)+o+c+s,h=i.swing,u=i.air>.15?Math.sin(i.t*.04)*.9:0,d=i.act&8,f=s+o,g=$n(e,.35,it);if(r===23)ce(e,0,.42+f,0,.5,.84,.46,3),ce(t,0,.12+f,0,.5,.05,.46,4);else for(let B of[-1,1]){let T=i.seat?-1.35:i.act&1?-.6+B*.4:B*a+u*B,k=i.seat?B*.35:0,ne=No(it,B*.145,.44+f,0,.17,.34,.2,T,k);ce(e,ne[0],ne[1]+.03,ne[2]+.05,.22,.15,.32,2),ce(g,ne[0],ne[1]-.02,ne[2]+.05,.23,.04,.33,8)}if(ce(it,0,.5+f,0,.36,.2,.28,2),ce(e,0,.7+f,0,.35,.46,.28,2),ce(it,0,.52+f,0,.5,.1,.37,8),ce(Ge,0,.52+f,.18,.09,.07,.03,0),ce(t,0,.94+f,0,.17,.17,.17,5),ce(t,0,.82+f,.13,.26,.08,.06,8),V_.has(r))for(let B of[-1,1])ce(r===28?va:t,B*.3,.92+f,0,.22,.14,.24,r===28?7:2),ce(Ge,B*.3,.98+f,0,.06,.06,.06,1);if(H_.has(r)||r===23){let B=.15+(i.move?.25:0)+Math.sin(i.t*.005+n.id)*.06;ce(g,0,.66+f,-.2-B*.15,.46,.64,.05,8,B)}if((r===3||r===23)&&(ce(ot,0,.7+f,.15,.08,.24,.04),ce(ot,0,.72+f,.15,.24,.08,.04)),r===29&&ce(16742959,0,.72+f,.02,.08,.58,.32,0,0,0,.75),r===20){ce(4936035,0,.78+f,-.2,.3,.36,.16,8),ce(14060090,0,1.08+f,-.22,.07,.42,.07,4);let B=.16+.05*Math.sin(i.t*.05);ce(Vo,0,1.32+f,-.22,B,B,B,1,i.t*.01);for(let T=0;T<3;T++)ce(14060090,0,.95+T*.11+f,-.22,.2,.2,.2,5)}if(r===24){for(let B=0;B<4;B++)ce(e,Math.sin(i.t*.006+B)*.06,.55+f+B*.06,-.2-B*.1,.06,.06,.12,6,.8);br(e,[0,.8+f,-.6],-.3,0,.14,.1)}let y=r!==21,m=B_.has(r),p=k_.has(r),E=z_.has(r),R=m?-.35-2.2*h*h:p?-1.45+.35*h:E?h>0?-2.6+1.7*(1-h):-.6:-.4,S=.86+f,N=d?-.2+Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===19&&h>0?-1.5:i.act&1?-2.6:y?R+(i.move&&!p?a*.3:0):-a,I=d?-.2-Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===4||r===28?R:r===1||r===29?-.9:r===19&&h>0?-1.5:i.act&1?-2.6:r===5||r===24?R*.7:a*.8-(p?.6:0)+u,L=r===19&&h>0?1.15:d?.9:.29,w=r===28?.2:.15,x=No(e,-.3,S,.02,w,.42,w+.04,N,-L),_=No(e,.3,S,.02,w,.42,w+.04,I,L);if(ce(t,...x,.15,.15,.15,2),ce(t,..._,.15,.15,.15,2),Eh(n,x,N,-L,e,t,i),(r===5||r===19||r===24||r===28)&&Eh(n,_,I,L,e,t,i),r===29&&Eh(n,_,I,L,e,t,i,!0),r===1&&(ce(t,_[0]+.04,_[1]+.06,_[2]+.12,.46,.54,.1,8),ce(e,_[0]+.04,_[1]+.06,_[2]+.17,.3,.32,.04,2),ce(Ge,_[0]+.04,_[1]+.06,_[2]+.2,.1,.1,.05,2)),r===17){let B=-1+.25*h;Ft(Ge,x,B,-.1,.12,.2,.2,3,-.05);let T=Ft(n.f===18?14277081:Ge,x,B,-.1,1.7,.08,.08,4,-.4);br(n.f===18?3645514:e,T,B,-.1,.42,.14)}if(r===21){let B=.08+.05*Math.abs(Math.sin(i.t*.07+n.id));ce(3947080,0,l+.68,.05,.5,.5,.5,2),ce(16742959,0,l+.96,.05,.22,.2,.22,3),ce(Ge,0,l+1.12,.05,B,B,B,1,i.t*.02)}ce(ma,0,l-.2,0,.12,.12,.12,4),ce(ma,0,l,.01,.36,.355,.33,2);for(let B of[-1,1])ce(ma,B*.18,l+.01,-.01,.07,.11,.06,2),ce(rd,B*.12,l-.09,.27,.07,.04,.03,2);if(ce($n(ma,.15,rd),0,l-.04,.33,.06,.06,.06,2),n.gear===1||n.boss)for(let B=0;B<4;B++)ce(t,0,.83-B*.18,-.27-B*.06+Math.sin(i.t*.009-B)*.055,.55+B*.055,.23,.09);if(n.gear===2&&ce(t,0,.63,-.33,.48,.58,.25,8),n.gear===3)for(let B of[-1,1])ce(it,B*.38,l,0,.19,.29,.3,2);if(n.eyes)for(let B of[-1,1])(B===1||n.eyes!==3)&&ce(it,B*.142,l+.035,.37,.12,.12,.025,n.eyes===2?0:5);if(n.hair)for(let B=-2;B<=2;B++)ce(6043691,B*.112,l+.25,n.hair===3?.27:-.19,.16,.27,.17,n.hair===1?3:2);n.build===3&&ce(ma,0,l,-.14,.49,.44,.46,2),n.build===2&&ce(e,0,.68,0,.76,.58,.48,8);let b=O_[r]??(n.f===16?n.look:n.f===18?4:n.f%4),P=b===6||b===9;P||ce(e,0,l+.19,-.035,.406,.288,.36,2),r!==16&&!P&&b!==5&&b!==3&&ce(t,0,l+.22,.19,.6,.08,.34,8);let D=(i.t*.001+n.id*.37)%4<.08?.03:1,O=i.hit>.3||d,J=h>.3||i.act&4;for(let B of[-1,1])ce(ot,B*.142,l+.035,.27,.137,.15*D,.111,2),ce(it,B*.13,l+.045,.33,O?.09:.055,O?.02:.071*D,.035,O?0:2,0,0,O?B*.6:0),O||ce(ot,B*.12,l+.07,.345,.02,.02,.01,1),ce(it,B*.14,l+.14,.3,.13,.028,.03,0,0,0,J?-B*.35:B*.1);if(ce(it,0,l-.13,.29,O||h>.5?.12:.1,O||h>.5?.07:.03,.04,O||h>.5?2:0),r===29&&ce(14277081,.03,l-.13,.36,.05,.05,.12,4,Math.PI/2),r===16){ce(it,0,l-.07,.16,.38,.14,.12,8);for(let B=0;B<3;B++)ce(t,Math.sin(i.t*.012+B)*.05,l+.2-B*.04,-.28-B*.2,.12,.07,.22,8)}if(W_(b,l,e,t,i,r),d)for(let B=0;B<3;B++){let T=i.t*.008+B*Math.PI*2/3;ce(Ge,Math.cos(T)*.32,l+.55,Math.sin(T)*.32,.1,.1,.1,1,T)}if(i.act&4)for(let B=0;B<2;B++){let T=(i.t*.002+B*.5+n.id*.3)%1;ce(ot,(B-.5)*.25,l+.4+T*.6,-.05,.12*(1-T),.12*(1-T),.12*(1-T),2)}}function q_(n,e,t){let i=n.r,s=[1,2.3,1.55,.18,1.6,3,1.2,1.35][i-8];if(ce(it,0,s*.45,0,.92,s*.9,.9,8),ce(e,0,s*.51,0,.96,s*.57,.94),ce(Ge,0,s*.8,0,.98,.09,.96),ce($n(e,.3,it),0,.06,0,1.04,.12,1.02,8),s>1)for(let r of[-1,1])ce(it,r*.25,s*.55,.48,.16,.22,.03),ce(16770977,r*.25,s*.55,.49,.11,.16,.02);if(i===13||i===9||i===12){ce(e,0,s+.17,0,.8,.89,.8,3);for(let r of[-1,1])for(let a of[-1,1])ce(Ge,r*.4,s*.92,a*.4,.14,.18,.14,0);ce(Ge,0,s+.7,0,.08,.08,.08,2)}else ce(Ki,0,s,0,.38,.24,.38,2);if(i===9&&ce(Ge,0,s*.72,0,.3,.3,.3,3,Math.PI),i===10&&(ce(ot,0,.85,.5,.58,.15,.08),ce(ot,0,.85,.5,.15,.58,.08),ce(6946718,0,s+.4+Math.sin(t.t*.004)*.08,0,.2,.2,.2,2)),i===14&&ce(10479871,0,s+.3,0,.25,.25,.25,5,t.t*.003),i===15)for(let r=0;r<3;r++)ce(Ge,0,.22+r*.09,.62,.22,.06,.22,4)}var Y_=new Ze,Z_=new Ze;function $n(n,e,t=5985896){return Y_.set(n).lerp(Z_.set(t),e).getHex()}function Ei(n,e,t,i,s){let r=(s.size??1)*n.size,a=s.team,o=s.act??0,c=s.flash?ot:s.corpse?$n(Fo[a],.45):Fo[a],l=s.corpse?$n(sd[n.f]??Ge,.45):sd[n.f]??Ge;if(n.tint&&!s.flash&&(c=[c,16747298,9694531,12547327][n.tint]),n.squad&&(l=[l,Ge,5238971,12478463][n.squad]),n.veteran>=3&&(l=Ge),n.gait===1&&(t+=Math.abs(Math.sin(s.phase||0))*.22),n.gait===2&&(s.roll=Math.sin(s.phase||0)*.31),n.gait===3&&(t+=.28,s.move=!1),n.boss&&In==="play"&&!s.corpse){let u=Math.max(0,1-(s.t/100-n.born)/10);t+=u*u*4,s.yaw+=u*6.28}!s.flash&&o&16&&(c=$n(c,.55,wr)),!s.flash&&o&4&&(c=$n(c,.3+.2*Math.sin((s.t??0)*.02),16722474)),G_(e,t,i,s.yaw??0,s.pitch??0,s.roll??0,r),(n.leader||n.boss||n.veteran>=3)&&ce(Ge,0,2,0,.34,.34,.34,1,0,(s.t||0)*.004),n.squad&&ce(l,0,1.92,0,.26,.24,.26,1);let h=n.f===16?void 0:n.name==="Tiny helper"?4:D_.get(n.name);if(h!==void 0){if(!s.corpse&&[25,29,35,41,51,77].includes(h)){let u=(h===77?.16:.075)+.07*Math.sin((s.t||0)*.005+(n.id||0));Bo.elements[13]+=u*r}Ch.render(h,ud,Bo,c,s,n.id||0)}else{let u={phase:s.phase??0,move:!!s.move,swing:s.swing??0,hit:s.hit??0,air:s.air??0,act:o,t:s.t??0,seat:!1};n.r===13?q_(n,c,u):X_(n,c,l,u)}if(o&16)for(let u=0;u<4;u++){let d=u*1.57+n.id;ce(wr,Math.cos(d)*.32,.12,Math.sin(d)*.32,.12,.3,.12,3,0,0,Math.cos(d)*.3)}if(o&32&&ce(8382719,0,.85,0,.85,1.05,.85,2,0,(s.t??0)*.001,0,Sr),s.show&&s.hp>0){let u=t+(n.r>=8&&n.r<16?3:n.r===17?2.7:2.18)*r;Zt.put(it,e,u,i,.92,.105,.12),Zt.put(c,e-.44*(1-s.hp),u+.038,i+.05,.88*s.hp,.08,.115)}}function J_(){let n=Mr.clientWidth,e=Mr.clientHeight;if(!n||!e)return;let t=ai*Math.min(1,1460/n);(Mr.width!==Math.floor(n*t)||Mr.height!==Math.floor(e*t))&&ko.setSize(Math.floor(n*t),Math.floor(e*t),!1);let i=(In==="home"?Math.max(10,7*n/e):Math.max(Tt(Pt)*2+5,(In==="deploy"?17:19)*n/e))/Jn,s=i*e/n/2;Cn.left=-i/2,Cn.right=i/2,Cn.top=s,Cn.bottom=-s,Cn.updateProjectionMatrix();let[r,a]=Ln,o=48*Math.cos(Pn);if(Cn.position.set(r+Math.sin(ri)*o,48*Math.sin(Pn),a+Math.cos(ri)*o),Cn.lookAt(r,0,a),Rn>.01){let c=performance.now();Cn.translateX(Math.sin(c*.091)*Rn*.35),Cn.translateY(Math.cos(c*.077)*Rn*.35)}Cn.updateMatrixWorld()}var od=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},$_={4:1.1,6:.9,11:1.4,17:1.7,18:1.3,19:.85,21:1.9};function j_(n){if(n.fling)return n.fling;let e={},t=(i,s)=>n.frames[Math.min(n.frames.length-1,Math.floor(s/2))][i];for(let[i,s,r]of n.events){let a=t(r,i);if(!a)continue;if(s===-2){e[r]={dx:Math.cos(r*2.4),dz:Math.sin(r*2.4),power:1.3};continue}if(s<0){e[r]={drown:!0,pit:s===-1&&!si.river};continue}let o=t(s,i)||[n.all[s].x,n.all[s].z],c=a[0]-o[0],l=a[1]-o[1],h=Math.hypot(c,l)||1,u=$_[n.all[s].r]??.6;h>6&&(u=Math.max(u,1.1)),e[r]={dx:c/h,dz:l/h,power:u}}return n.fling=e}var Rn=0,yr=null;function ld(n,e,t,i){for(let[s,r,a,o]of n)Ei({...s,id:o},r,.11,a,{team:e,yaw:(e?-1:1)*.95,phase:0,t:t+o*97,swing:0,flash:i})}function K_(n,e){Rn=0;for(let[t,i,s,r,a,o,c,l=4]of n.bursts){let h=e-t,u=h/l;if(u<0||u>1)continue;let d=Zt.put;if(c===4)d(Ge,r,1+7*(1-u),a,1,.9,1,2),d(16745271,r+.64,1+7*(1-u),a+.67,.65,.23,.6),Rn+=u>.8?.3:0;else if(c===5||c===11){let f=i+(r-i)*u,g=s+(a-s)*u,y=1.8+Math.hypot(r-i,a-s)*.38,m=1.6*(1-u)+.3+Math.sin(u*Math.PI)*y;c===11?d(5687551,f,m,g,.3,.3,.3,2):d(8089446,f,m,g,.34,.34,.34,1,e*.3,e*.2),d(4345944,f,.03+kt(Pt,f,g),g,.2,.01,.2,4)}else if(c===6){if(Math.floor(e)%2&&u>.5)continue;let f=6,g=i,y=s,m=1.3;for(let p=1;p<=f;p++){let E=p/f,R=p===f?0:Math.sin(t*13.7+p*7.1+Math.floor(e))*.35,S=i+(r-i)*E+R,N=s+(a-s)*E-R*.5,I=1.3-.4*E+Math.cos(t+p*3.3)*.25,L=Math.hypot(S-g,N-y,I-m),w=Math.atan2(-(N-y),S-g),x=Math.asin((I-m)/(L||1));d(p%2?Vo:ot,(g+S)/2,(m+I)/2,(y+N)/2,L,.07,.07,0,x,w),g=S,y=N,m=I}d(ot,r,1,a,.4*(1-u),.4*(1-u),.4*(1-u),1,e)}else if(c===7||c===12){let f=c===12,g=kt(Pt,r,a);Rn+=(1-u)*(f?.18:.45);let y=.4+1.5*Math.sqrt(u);if(!f&&u<.55){let m=y*(1-u)*.9;d(u<.25?16773544:16747052,r,g+.45+u*.6,a,m,m,m,2,e*.1)}if(!f)for(let m=0;m<4;m++){let p=m*1.57+t,E=.35*Math.sin(u*Math.PI);d(m%2?9406358:11775160,r+Math.cos(p)*y*.45,g+.5+u*1.8+m*.15,a+Math.sin(p)*y*.45,E,E,E,2,p)}d(f?8378111:6051168,r,g+.012,a,y*.7,.006,y*.7,4);for(let m=0;m<12;m++){let p=m*.5236+t,E=y*(.8+m%3*.2),R=Math.sin(u*Math.PI)*(f?1.6:1.2)*(1+m%2);d(f?m%2?ot:5687551:m%3?16738858:Ge,r+Math.cos(p)*E,g+.2+R,a+Math.sin(p)*E,.16*(1-u*.6),.16*(1-u*.6),.16*(1-u*.6),1,e*.4+m)}}else if(c===8||c===9||c===10){let f=kt(Pt,i,s),g=c===10?1.15:.4+(c===9?2.2:1.8)*u,y=c===10?10:16;c===9&&(Rn+=(1-u)*.35);for(let m=0;m<y;m++){let p=m/y*Math.PI*2+(c===10?-u*6:0);d(c===9?m%2?Ge:ot:c===10?ot:15918793,i+Math.cos(p)*g,f+(c===10?.9:.12),s+Math.sin(p)*g,.15*(1-u),(c===10?.06:.15)*(1-u)+.01,.15*(1-u)+(c===10?.25:0),c===10?0:1,0,-p)}if(c===9)for(let m=0;m<6;m++){let p=m*1.047+t;d(Ge,r+Math.cos(p)*.6*u,1.2+u*.4,a+Math.sin(p)*.6*u,.14,.5*(1-u),.14,3,0,-p,Math.PI/2)}}else if(c>=14)Q_(c,t,i,s,r,a,u,h,e);else{let f=i+(r-i)*u,g=s+(a-s)*u;d(c===3?6946718:c===2?Ge:Fo[o],f,1.1+Math.sin(u*Math.PI)+kt(Pt,f,g),g,.15,.15,.15,1)}}Rn=Math.min(.7,Rn)}function Q_(n,e,t,i,s,r,a,o,c){let l=Zt.put,h=Sr.put,u=kt(Pt,t,i),d=(f,g)=>f+(g-f)*a;if(n===14){let f=d(t,s),g=d(i,r),y=Math.atan2(-(r-i),s-t);l(wr,f,1.1+u,g,.12,.42,.12,3,-Math.PI/2,y);for(let m=1;m<4;m++){let p=Math.max(0,a-m*.08);l(ot,d(t,s)-(s-t)*m*.08,1.1+u,d(i,r)-(r-i)*m*.08,.07*(1-m/4),.07*(1-m/4),.07*(1-m/4),1,c+m)}if(a>.85)for(let m=0;m<6;m++)l(wr,s+Math.cos(m)*.4,.2,r+Math.sin(m)*.4,.08,.3,.08,3)}else if(n===15){for(let f=0;f<6;f++){let g=f/6;l(Ge,t+(s-t)*g,1.2+Math.sin(g*Math.PI)*.6,i+(r-i)*g,.08,.08,.08,2)}h(8382719,s,.9,r,.4+a*.6,.4+a*.7,.4+a*.6,2)}else if(n===16){for(let f=0;f<10;f++){let g=f*.628+e,y=.2+a*.8;l(f%2?11563519:4922490,t+Math.cos(g)*y,.3+a*1.2+f%3*.2,i+Math.sin(g)*y,.2*(1-a),.2*(1-a),.2*(1-a),2)}h(11563519,t,.8,i,.6*(1-a)+.1,1.2*(1-a)+.1,.6*(1-a)+.1,4)}else if(n===17){let f=a<.5?a*2:2-a*2,g=t+(s-t)*f,y=i+(r-i)*f,m=Math.hypot(g-t,y-i),p=Math.atan2(-(y-i),g-t);m>.05&&l(ot,(t+g)/2,.95,(i+y)/2,m,.02,.02,0,0,p),l(16736162,g,.95,y,.16,.16,.06,4,0,p,Math.PI/2),l(Ge,g,.95,y,.17,.17,.17,5,c,p)}else if(n===18)for(let f=0;f<12;f++){let g=f*.5236,y=.4+a*1.4;l([16736162,8250367,16769126][f%3],t+Math.cos(g)*y,1+Math.sin(a*Math.PI)*.8,i+Math.sin(g)*y,.12,.12,.12,0,c,g)}else if(n===19){let f=d(t,s),g=d(i,r);l(7061306,f,.9+Math.sin(a*Math.PI)*1.8,g,.2,.2,.2,2,c)}else if(n===24){if(o<5)return;let f=Math.min(1,(o-5)/6)*Math.min(1,(65-o)/10);for(let g=0;g<5;g++){let y=g*1.256+c*.03,m=.7+.25*Math.sin(c*.05+g);h(g%2?9296974:6270510,t+Math.cos(y)*m*.8,.35+g%3*.25,i+Math.sin(y)*m*.8,m*f,m*.7*f,m*f,2)}Math.floor(c)%3===0&&l(11992954,t+Math.sin(c)*.8,.3+c%10*.12,i+Math.cos(c)*.8,.06,.06,.06,1)}else if(n===20){Rn+=(1-a)*.5;for(let f=0;f<14;f++){let g=f/14*Math.PI*2,y=.5+a*2.6;l(va,t+Math.cos(g)*y,u+.1+Math.sin(a*Math.PI)*.9*(f%3/2+.3),i+Math.sin(g)*y,.2*(1-a*.5),.18*(1-a*.5),.2*(1-a*.5),7,c*.2+f)}l(6051168,t,u+.012,i,.8+a*2,.006,.8+a*2,4)}else if(n===21)for(let f=0;f<3;f++){let g=(a+f*.25)%1,y=.4+g*3.4;l(f%2?16742959:ot,t,1.25,i,y,1-g,y,5)}else if(n===22){let f=1.7-a*.9;l(Ge,t,u+.04,i,f,.25,f,5),Math.floor(c)%2&&l(ot,t,u+.03,i,f*.6,.02,f*.6,4)}else if(n===23){Rn+=(1-a)*.6;let f=t,g=i,y=12;for(let m=1;m<=7;m++){let p=12-12*m/7,E=t+(m===7?0:Math.sin(e*3.1+m*2.3)*.5),R=i+(m===7?0:Math.cos(e*1.7+m*1.9)*.4),S=Math.hypot(E-f,p-y,R-g);ga.set(E-f,p-y,R-g).normalize(),l(a<.5?ot:14087935,(f+E)/2,(y+p)/2,(g+R)/2,.14*(1-a*.6),S,.14*(1-a*.6),0,Math.atan2(-ga.x,ga.y),0,Math.atan2(ga.z,ga.y)),f=E,y=p,g=R}l(3879744,t,u+.012,i,1.3,.006,1.3,4);for(let m=0;m<8;m++){let p=m*.785;l(Ge,t+Math.cos(p)*a*1.6,u+.2+Math.sin(a*Math.PI),i+Math.sin(p)*a*1.6,.1,.1,.1,1)}}}var ga=new V;function ev(n){let e=Zt.put,t=Pt;if(t===15)for(let i=0;i<140;i++){let s=i*7.31%32-16+Math.sin(n*6e-4+i)*.6,r=i*3.77%18-9,a=9-(n*.0012+i*.37)%9;e(ot,s,a,r,.07,.07,.07,1,i)}if(t===17||t===19||In==="play"&&t<15&&n>13500&&n<23500&&ai===1)for(let i=0;i<170;i++){let s=i*7.31%32-16,r=i*3.77%18-9,a=10-(n*.012+i*.53)%10;e(11131135,s+a*.05,a,r,.025,.45,.025,0,.1)}if(t===16)for(let i=0;i<90;i++){let s=i*7.31%30-15,r=i*3.77%16-8,a=(n*.0015+i*.29)%6,o=1-a/6;e(i%3?16742959:Ge,s+Math.sin(n*.002+i)*.3,a,r,.07*o,.07*o,.07*o,1,i)}if(t===20)for(let i=0;i<40;i++){let s=Math.max(0,Math.sin(n*.003+i*1.7));s<.2||e(15400811,i*7.31%28-14+Math.sin(n*7e-4+i)*.8,.6+i*1.3%2.4+Math.sin(n*.001+i)*.3,i*3.77%15-7.5,.06*s,.06*s,.06*s,2)}if(t===18)for(let i=0;i<30;i++){let s=(n*.006*(i%2?1:-1)+i*3.1)%34-17,r=i*5.3%18-9;e(ot,s,.5+i*.7%3,r,.9,.015,.015)}if(t===21)for(let i=0;i<30;i++){let s=.5+.5*Math.sin(n*.004+i);e(ot,i*7.31%36-18,7+i*1.7%4,-10-i*2.3%5,.06*s,.06*s,.06*s,1)}}var Rh="",Es=-1;function tv(n,e){let t=Zt.put,i=Pt-22;if(Zn===5||Zn===13){let s=Zn===5?3:Math.max(1,17-e*.04);for(let r=0;r<72;r++){let a=s*Math.cos(r*Math.PI/36),o=s*Math.sin(r*Math.PI/36);t(Zn===5?Ge:16730946,a,kt(Pt,a,o)+.1,o,.18,.15,.18,1)}}if(Zn===10)for(let{x:s,z:r,side:a}of n.timeline.slice(Math.max(0,Math.floor(e-1)*2),Math.floor(e)*2))for(let o=-1;o<=1;o++)Ei({...nt[28],id:o+2},s+o*.65,.1,r,{team:a>0?0:1,t:e*100,move:!0,phase:e,yaw:a>0?3:0,flash:!0});if(ai===1)for(let s=0;s<26;s++){let r=s-13,a=.62+Math.abs(Math.sin(e*.36+s))*.27;t(s<13?_a:ji,r,a,-8,.38,.56,.36,8),t(Ki,r,a+.42,-8,.24,.26,.24,2);for(let o of[-1,1])t(Ge,r+o*.26,a+.32,-8,.1,.45,.1,0,o*Math.sin(e+s))}if(!(i<0)){if(i===0){for(let r of[-1,1])t(ji,r,1.85,0,.13,3.7,.17);t(Ge,0,3.6,0,2.2,.16,.17);let s=Math.sin(e*.15)*1.2;for(let r of[-.52,.52])t(it,r,3.6-1.55*Math.cos(s),1.55*Math.sin(s),.05,3.1,.05,0,0,0,-s);t(_a,0,3.6-3.1*Math.cos(s),3.1*Math.sin(s),1.3,.17,.6,0,0,0,-s)}if(i===1)for(let s=-10;s<=10;s++)for(let r of[-1,1])t(s%2?3426149:5531784,r,.15+Math.max(0,4-Math.abs(s*.5))*.13,s*.5+r*(e*.12%.5),1.85,.16,.49);if(i===2){let s=Math.min(1,Math.max(0,(e-120)/9));for(let r=-4;r<=4;r++)t(r%2?13463619:14850151,r,.52-s*.42,0,.99,.12,7,0,s*Math.sin(r));for(let r=-2;r<=2;r++)t(15045704,r*1.5,.94+Math.sin(s*3.14)*2,-3+s*7,.58,.7,.6,8,s*6)}if(i===4)for(let s=-15;s<16;s++)t(5295342,s,.39,8-e%80*.28,1.1,.8,1.2,8);if(i===5)for(let s of[-3,3])t(Ki,s,1,-4,1.2,2,1.2,4),t(5715234,s,2,-4,1.12,.09,1.12,4),t(Ki,s+1,1,-4,.78,.78,.15,5);if(i===6)for(let s of[-1,1])t(9462585,s,1.1,0,.4,4,.4,4,Math.min(1,e%65/9)*1.5*s);if(i===7||i===11)for(let s=0;s<(i===7?5:1);s++){let r=e%80*.2-8,a=(s-2)*.8;if(i===7)Ei({...nt[10],id:s},a,.08,r,{team:s%2,move:!0,phase:e,t:e*100});else{t(ji,0,.49,r,2.1,.8,3,8),t(it,0,1,r,1.8,.6,1.8,8);for(let o of[-1,1])for(let c of[-1,1])t(it,o,.4,r+c,.41,.33,.41,4,1.57)}}if(i===8&&e<106)for(let s=-3;s<=3;s++)t(9855031,0,1.45+Math.max(0,e-100)*.65,s*.45,.35,3,.39);if(i===9)for(let s of[-1,1])t(2697539,s*4,.07,s*2,1.55,.09,1.55,4),t(2350810,s*4,.17,s*2,1.19,.1,1.19,4);if(i===10)for(let s=0;s<26;s++)t(s%2?it:6712196,(s+e*.15)%26-13,.05,0,.97,.12,4)}}function nv(n,e,t,i){tv(n,e);let s=Zt.put,r=e*.28,a=n.wreck.filter(l=>l.tick<=e),o=n.broken.filter(l=>l.tick<=e),c=100*a.length+o.length;if(c!==Rh){let l=[ri,Pn,Jn,Ln];Cs(Pt,"play",Oo,Zn,a,o),[ri,Pn,Jn,Ln]=l,Rh=c}if(t.light!==Es){Es=t.light;let l=fd[Pt];document.body.style.background=[l?.[0]||"","linear-gradient(#5b3d86,#ff8c66,#ffda85)","radial-gradient(ellipse at bottom,#475d9b,#0a102b)"][Es],Dn.color.set([l?.[1]||16772040,16748890,10079231][Es]),Dn.intensity=[l?.[2]||2.2,2.5,1.25][Es],As.children[0].intensity=[1.9,1.5,.92][Es]}for(let l of[...a,...o])for(let h=0;h<13;h++){let u=Math.min(1,(e-l.tick)/9),d=h*.14*u;s(h%2?11167043:16764288,(l.x||0)+Math.cos(h*4)*d,.15+Math.sin(u*Math.PI)*(1+h%3),l.z+Math.sin(h*4)*d,.16,.12,.21,7,u*h)}for(let l of[-1,1])for(let h=0;h<9;h++)s(Fo[+(l>0)],l*(Tt(Pt)+1+h*.19),2.35,Math.sin(r-h*.55)*.22,.21,1.22,.06),h===4&&s(Ge,l*(Tt(Pt)+1+h*.19),2.35,Math.sin(r-h*.55)*.22+.05,.34,.34,.08,0,.78);if(ai===1){for(let l=0;l<46;l++){let h=l*7.87%29-14.5,u=l%2?7.66:-7.66;s(7640135,h,.16,u,.09,.33,.1,3,Math.sin(l+r*.45)*.4),si.river&&s(11597306,Math.sin(l*42)*.96,-.22,(l*.97+e*.06)%16-8,.16,.025,.055),l<14&&Pt!==21&&Pt!==16&&s(6526808,h+Math.sin(r*.4+l)*.08,1.95,-8.5,.22,.41,.22,1,r*.4+l)}for(let[l,,,h,u,,d]of n.bursts)e>=l&&e-l<42&&[7,8,9,23].includes(d)&&s(6309176,h,kt(Pt,h,u)+.027,u,.65,.019,.65,4);for(let l of[4,8,12])n.frames[Math.floor((e-l)/2)]?.forEach(([h,u,d,,,,f],g)=>{d&&g%2===0&&i[g]?.[0]!==h&&s(8942678,h,kt(Pt,h,u)+.022,u,.087,.018,.17,0,0,f)})}for(let l of n.show){let h=e-l.tick;if(h<0||h>42||l.kind<0||l.kind===void 0)continue;let u=l.x,d=l.z,f=h/24;if(l.kind===0)for(let g=0;g<48;g++){let y=.25+g*.038,m=r*2+g*.93;s(g%3?12900579:7897513,u+y*Math.sin(m),g*.09,d+y*Math.cos(m),.34,.17,.33,1,m)}if(l.kind===1){u+=h*1.4-3,s(Ge,u,.85,d,4,1.4,1.65,8);for(let g=-1;g<=1;g++)s(it,u+g,1.1,d,.77,.54,1.69);for(let g of[-1,1])s(it,u+g,.39,d,.48,1.86,.48,4,0,0,1.57)}if(l.kind===2)for(let g=0;g<38;g++)s(g%2?Ge:16730418,u+Math.sin(g)*f*4,6*f*(1-f)+g%3*.4,d+Math.cos(g)*f*4,.22,.22,.22,1,r);if(l.kind===3&&ai===1)for(let g=0;g<104;g++){let y=(g*5.73+h*.54)%30-15,m=g*4.57%15-7.5,p=.19+Math.abs(Math.sin(h+g))*.18;s(ot,y,p,m,.19,.18,.16,2),s(ji,y+.08,p+.17,m,.062,.068,.062,1),s(Ge,y+.18,p+.04,m,.07,.05,.05,1)}if(l.kind===4)for(let g=-14;g<=14;g++)s(5491439,g,.38+.27*Math.sin(r+g),h*.74-8,1.12,1.1,1.43,8);if(l.kind===5&&(s(9107965,u,4.5,d,1.3,.65,1.3,2),s(it,u,4,d,1.8,.3,1.8,2),Sr.put(10353842,u,2,d,1.6,4,1.6,3)),l.kind===8&&s(16758840,u,kt(Pt,u,d)+.045,d,1.7,.025,1.7,4),(l.kind===6||l.kind===7)&&h<15)for(let g=0;g<24;g++)s(Ge,u+f*9*Math.sin(g*6.283/24),1,d+f*9*Math.cos(g*6.283/24),.12,.12,.12,2)}}function gd(n,e,t,i,s={}){if(Ch.start(),ud=ai<.5?0:ai<1?1:In==="play"&&t?.all.length>75?Jn>1.75?1:0:In==="home"||Jn>1.75?2:1,Zt.clear(),Sr.clear(),Rn=0,In==="home"){Ln=[0,0],Pn=.32,ri=.13;let r=[[2,22],[39,45],[69,73],[35,33],[72,13]];for(let a of[-1,1]){let o=nt[a<0?2:77];Ei({...o,id:a},a*1.85,.07,1.2,{team:a<0?0:1,yaw:-a*.55,pitch:.06*Math.sin(n*.003+a),phase:n*.002,swing:Math.max(0,Math.sin(n*.003))**3,size:a<0?1.42:2.15,t:n});for(let c=0;c<4;c++){let l=nt[r[c+1][a<0?0:1]];Ei({...l,id:c*7+a},a*(3+c*.85),0,-1.1+c*.9,{team:a<0?0:1,yaw:-a*.7,phase:n*.009+c,move:!0,swing:Math.max(0,Math.sin(n*.004+c*1.7))**4,size:1.24,t:n})}}}else if(In==="deploy"){for(let{army:r,team:a}of s.teams||[{army:e,team:Oo}]){let o=r.list.map(([c,l,h],u)=>[{...Gt(r,c),squad:r.squads?.[u]},l*(a?1:-1),h,u+a*100]);(Zn===2||Zn===6||Zn===12&&!a)&&o.push([Zn===6?{...nt[2],leader:!0}:{r:13,f:15,size:1.5,id:0},(a?1:-1)*Tt(Pt),0,900+a]),ld(o,a,n,!1)}if(s.box){let[[r,a],[o,c]]=s.box;for(let l=Math.min(r,o);l<=Math.max(r,o);l++)for(let h=Math.min(a,c);h<=Math.max(a,c);h++)Math.abs(l)<=Tt(Pt)&&Math.abs(h)<8&&Zt.put(Ge,l,.14,h,.93,.04,.93)}if(s.hover){let[r,a]=s.hover;if(Zt.put(Ge,r,.145,a,.94,.06,.94),s.ghost&&!s.taken&&ld([[s.ghost,r,a,999]],s.side??Oo,n,Math.floor(n/300)%2===0),s.reach)for(let o=0;o<36;o++){let c=o*Math.PI/18+n*4e-4;Zt.put(Ki,r+s.reach*Math.cos(c),.45,a+s.reach*Math.sin(c),.064,.064,.064,1)}}}else if(t){let r=i>=t.result.tick?t.frames.length-1:i/2,a=Math.min(t.frames.length-1,Math.floor(r)),o=t.frames[a],c=t.frames[a+1]||o,l=r-a,h=j_(t);if(U_=o,n=i*100,nv(t,i,s,o),o.forEach(([u,d,f,g,y,m,p,E,R],S)=>{let N=t.all[S],I=c[S]||o[S];u+=(I[0]-u)*l,d+=(I[1]-d)*l,E+=(I[7]-E)*l,p+=od(p,I[6])*l;let L=N.throws?.find(k=>i>=k.tick-4&&i<k.tick+2);if(L&&o[L.k]){let[k,ne,,,,,ie]=o[L.k],me=Math.min(1,(i-L.tick+4)/3,(L.tick+2-i)/2);u+=(k+Math.sin(ie)*.7-u)*me,d+=(ne+Math.cos(ie)*.7-d)*me,E+=me*1.15*t.all[L.k].size}let w=kt(Pt,u,d),x=I[0]!==o[S][0]||I[1]!==o[S][1],_=Math.max(0,1-(i-y)/3),b=Math.max(0,1-(i-m)/(N.r===18?10:4)),P=N.speed*(R&2?2.4:1)*(R&16?.4:1)*(R&4?1.5:1);if(!f){let k=Math.max(0,i-(N.dead??i)),ne=h[S];if(N.r===21)return;if(N.r>=8&&N.r<16||ne?.drown){if(k>10)return;if(ne?.pit){if(k>16)return;let G=Math.sign(d)||1;Ei(N,u,w-k*k*.05,d+G*k*.08,{team:N.i,yaw:p,pitch:k*.4,roll:k*.2,t:n,air:1,hit:1});return}Ei(N,u,w+.08-k*.14,d,{team:N.i,yaw:p,pitch:ne?.drown?.4:0,size:1-k*.06,t:n,corpse:!0});return}let ie=Math.min(1,k/12),me=1-(1-ie)**2,xe=ne?.power??.6,Le=ne?.dx??-Math.sin(p),ae=ne?.dz??-Math.cos(p),$=xe>1.25?Math.PI*2:0,pe=kt(Pt,u,d);pe>.1&&(d+=Math.sign(d-3||1)*pe*2*ie,$+=6),u+=Le*xe*1.9*me,d+=ae*xe*1.9*me;let he=kt(Pt,u,d)+Math.sin(Math.min(1,k/10)*Math.PI)*xe*1.5;Zt.put(4345944,u,kt(Pt,u,d)+.025,d,.42*N.size,.018,.33*N.size,4),Ei(N,u,he+.08+.2*me*N.size,d,{team:N.i,yaw:Math.atan2(-Le,-ae),pitch:-(Math.PI/2+$)*me,roll:Math.sin(S*1.7)*.5*me,air:ie<1?1:0,t:ie<1?n:0,corpse:ie>=1,hit:1});return}let D=N.cheers?.some(k=>i>=k&&i<k+9)||i>t.result.tick-6&&t.result.winner===N.i;!D&&f<N.max*.22&&N.speed&&(b=.65+.3*Math.sin(i+S),p+=.28*Math.sin(i*1.7)),D&&(b=.85+.15*Math.cos(i));let O=E>.02?E:0;if(Zt.put(4345944,u,w+.025,d,.33*N.size*(N.r===17||N.r===18?1.8:1)/(1+O*.4),.018,.29*N.size*(N.r===17||N.r===18?2.4:1)/(1+O*.4),4),x&&!O&&(R&2||R&4||N.speed>=2.5||N.r===17))for(let k=0;k<2;k++){let ne=(i*.12*P+S*.37+k*.5)%1,ie=.35+ne*.9;Zt.put(N.f===18&&N.r===17?7327578:15392711,u-Math.sin(p)*ie*N.size,w+.12+ne*.3,d-Math.cos(p)*ie*N.size,.2*(1-ne)*N.size,.2*(1-ne)*N.size,.2*(1-ne)*N.size,1,ne*4)}let J=N.r===19&&b>0?(1-b)*Math.PI*2:0,B=!(R&1)&&O>.15,T=R&8?Math.sin(n*.012+S)*.18:0;Ei(N,u,w+.08+O+(D?.41*Math.abs(Math.sin(i*.59)):0)+_*.12,d,{team:N.i,yaw:p+J+(D?.55*Math.sin(i):0),pitch:(R&1?.35:B?-Math.min(1.4,O*1.1):0)+(x?R&2?.32:.1:0)+([0,1,4,5,16,17].includes(N.r)?b*.22:-b*.1)-_*.22,roll:(D?.27*Math.sin(i):0)+(B?.7*Math.sin(i):0)+(x?.07*Math.sin(i*P*.62+S):0)+T,phase:x?i*P*.62+S:0,move:x,swing:b,hit:_,air:B?O:0,act:R,t:n,hp:f/N.max,show:s.bars,flash:i-y<1.5})}),K_(t,i),s.camera==="Cinema"){let u=s.shot,d=o[u?.id],f=u?Math.min(1,(14-Math.abs(i-u.tick))/6):0;f=f*f*(3-2*f);let g=Math.max(0,1-i/20);if(!u&&i>20){let m=o.map((p,E)=>p[2]>0?E:-1).filter(p=>p!==-1);m.length<=4&&m.length&&(d=o[m[0]],f=.45)}ri=Math.sin(i*.013)*.36+g*.55,Pn=.75-f*.31-g*.36;let y=Math.min(1,Math.max(0,(o.length-35)/85));Jn=1.06+f*(1.48-y*1.1)+g*.21,Pn+=y*.28,Ln=[(1-.45*y)*f*(d?.[0]??u?.x??0),(1-.45*y)*f*((d?.[1]??u?.z??0)-(d?.[7]||0)*.8)]}if(s.camera==="Follow"||s.camera==="POV"){let u=o[s.follow]||o[0],d=(u[6]??0)+Math.PI;Ln=[u[0],u[1]],Jn=s.camera==="POV"?4.2:2.6,Pn=s.camera==="POV"?.22:.62,yr=yr===null?d:yr+od(yr,d)*.06,ri=yr}else yr=null}In!=="home"&&ev(n),J_(),Zt.flush(),Sr.flush(),Ch.flush(),ko.render(As,Cn)}function Ph(n){let e=Mr.getBoundingClientRect(),t=new Io;t.setFromCamera(new Ne((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),Cn);let i=new V;for(let s=0;s<3;s++)t.ray.intersectPlane(new Wn(new V(0,1,0),-.1),i);return[Math.round(i.x),Math.round(i.z)]}function xd(n,e,t=!1){t?(Ln[0]=Math.max(-14,Math.min(14,Ln[0]-n*.03)),Ln[1]=Math.max(-7,Math.min(7,Ln[1]-e*.03))):(ri+=n*.009,Pn=Math.min(1.52,Math.max(.16,Pn+e*.007)))}function _d(n){Jn=Math.min(5,Math.max(.65,Jn*n))}function Lh(){Jn=1,ri=0,Pn=In==="deploy"?1.04:.74,Ln=[0,0]}var cd={2:new pr(1,1),3:new la(1,1,8),4:new dr(1,1,1,10),5:new ha(.8,.2,5,12).rotateX(Math.PI/2),6:new fr(.5,1,2,6).scale(1,.5,1),7:new ca(1,0)};function Tr(n,e=!1){ai=e?.48:n?.65:1,ko.shadowMap.enabled=ai===1&&In==="play";for(let t of[Ai,Zt,Sr])for(let i in cd)t.collection[i].geometry=n?cd[i]:hd[i]}var ye=n=>document.getElementById(n),Ur=ye("ui"),yn=ye("modal"),ns=ye("stage"),Mt=localStorage,Je=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),le=(n,e,t="",i=!1)=>"<button "+(i?"disabled":"")+' class="'+t+'" onclick="'+e+'">'+n+"</button>",At=(n,e,t,i="")=>'<select aria-label="'+n+'" id="'+n+'" onchange="'+i+'">'+e.map((s,r)=>'<option value="'+r+'" '+(t===r?"selected":"")+">"+Je(s)+"</option>").join("")+"</select>",li,W,Ee,We,yt,Ct=!0,vd,Go,Qi=0,Uh,Un,es,jn=!1,is=[],Ir=[],Mn=0,Nn=0,Wo=0,vn=0,ts=1,Ar=0,Ma=!1,ba,ya,lt=0,bn=!1,Pr=1,rt={},Nh=0,Dh=0,Ri=Mt.lowSim==="true",en=!1,xt=0,on=null,Er={mode:0,map:0,budget:1800,manual:!0},iv=["\u2726","\u2B1F","\u25CE","\u271A","\u265B","\u27A4","\u2739","\u265F","\u25A6","\u265C","\u271A","\u2715","\u2302","\u265C","\u25C8","\u25C6","\u2934","\u265E","\u2604","\u273A","\u21AF","\u2738","\u2744","\u25CD","\u2727","\u229A","\u2668","\u2601","\u26F0","\u266A"],Fh=!0,yd={16:"Leaps onto enemies 2.5\u20137 m away every 7.5 s and slams on landing.",17:"Charges targets 2.6\u20139 m away, trampling and launching them.",18:"Lobs slow area shells from 10 m. Moving targets can dodge.",19:"Spins to hit every enemy within reach.",20:"Zaps a target, then chains to two more nearby.",21:"Sprints in and explodes, launching everything nearby.",22:"Ice bolts slow the target to a crawl for 4.5 s.",23:"Bubbles up to three nearby allies with a 60-point shield.",24:"Teleports behind the frailest enemy, backstabs, then vanishes for a moment.",25:"Yo-yo yanks enemies towards your lines.",26:"Below half health, flies into a sugar rage: faster and harder hitting.",27:"Lobs stink bombs that leave a poison cloud for 6 s.",28:"Stomps the ground, knocking back and stunning everyone nearby.",29:"Blows the whistle to stun two or more nearby enemies."},sv={ice:"slippery ice",lava:"lava pools",mud:"slowing mud",pit:"bottomless drops"};function Ho(n){if(n>=22)return au[n-22];let e=zr(n),t=[...new Set((e.zones||[]).map(i=>sv[i.k]))];return e.wind&&t.push("gusting wind"),e.storm&&t.push("lightning strikes"),e.moon&&t.push("low gravity"),t.length?"Hazards: "+t.join(", ")+".":""}var kh=()=>W?.solo||Fh,rv=["Single","Line of 5","Wedge","Square 3\xD73","Column of 4","Copied squad"],Sd=["One independent battle at a time. Mix factions freely.","First to three wins. Bank spare credits and invest in upgrades between rounds.","Defend your keep and destroy theirs. Both keeps start in the back row.","Win districts across a 24-territory campaign. Own 13 or lead after 24 rounds.",...lu],av=["Keep the credits","+6.5% team power next round","+6% team health next round","Earn 300 credits next round"],ln=(n,e)=>ol(Mt.pdToken,n,e);function ut(n){if(yn.open){ye("error").textContent=n;return}clearTimeout(vd),ye("toast").textContent=n,vd=setTimeout(()=>ye("toast").textContent="",3300)}window.onunhandledrejection=n=>{ut(n.reason?.message||"Connection lost. Try again."),en=!1};function bt(n,e){ye("toast").textContent="",yn.innerHTML=le("\u2715","closeBox()","close")+"<small>Professional Destructions</small><h2>"+n+"</h2>"+e+"<p id=error class=err></p>",yn.open||yn.showModal()}function Bt(){yn.close()}function Sa(n){Qi++,clearTimeout(Uh),Bt(),yt=n,document.body.className=n,Ct=!0,Un=es=null,Ur.innerHTML="",bn=!1}var wd=()=>"<div class=brand><span class=crest>PD</span> Staffroom league</div>",ov=()=>li?.id||"local",rs=n=>"war5."+ov()+"."+n,zh=()=>rs("draft."+W.code+"."+W.turn),Td={name:"Deputy Duck",r:4,hp:205,dmg:22,speed:2,size:1.3,look:0},Cr=()=>({...On("school",{}),list:[],power:0,at:8,perk:0,custom:JSON.parse(Mt[rs("custom")]||"null")||Td});function wa(){!Ci&&location.hash.startsWith("#watch-")&&window.history.replaceState(null,"",location.pathname+location.search),Sa("home"),W=null,We=null,Go=null,Cs(0,"home"),Tr(Ri||oi,oi),Ur.innerHTML="<header>"+wd()+"<div class=row>"+le("Standings","ladder()","plain")+le("How to play","guide()","plain")+le(li?Je(li.name):"Sign in","account()")+"</div></header><div class=splash><main><span class=kicker>1V1 &nbsp; / &nbsp; AUTO BATTLER</span><h1><span>Professional</span><em>Destructions</em></h1><p>Plan in secret. Lock in. Watch the chaos later.</p><div class=launch>"+le("Host a battle <span>\u2192</span>","configure(false)","primary")+le("Join a room","joinBox()")+le("Solo sandbox","configure(true)")+le("My battles &nbsp; \xB7 &nbsp; Resume or replay","rooms()","quiet")+"</div></main></div><footer><div class=row>"+le("School","school()")+le("Report","archive()")+le("Unit creator","creator()")+le("Settings","preferences()")+'<a class=link href="./paintball.html">Play paintball \u2197</a></div><span class=muted>Silent play &nbsp; \xB7 &nbsp; No planning timer</span></footer>'}function lv(){bt("Your first battle","<p>Try Chaos Mode for surprise events, or pick one modifier. Watch in Cinema for slow-motion close-ups. Use \u2039 and \u203A to step through the action, Studio to inspect or bookmark, and Highlights for the best moments.</p><div class=mode><b>1 &nbsp; Enter a room</b><p>Sign in with your paintball key or create a profile. Host a room and share its code privately. Either teacher can deploy first.</p><b>2 &nbsp; Build an army</b><p>Your half is highlighted by your team colour. Pick a faction, then click or drag to place a squad. Right-click removes pieces. Try Auto-fill for a starter army.</p><b>3 &nbsp; Lock in</b><p>Each submission is final. Wait for confirmation before closing. The second submission triggers the battle. Open My battles anytime to watch it.</p></div><p>Hold position lasts 20 seconds. Guard stays near its starting point for 14 seconds. Command powers trigger at your chosen time. If time expires, surviving combat health breaks ties. Buildings other than keeps and recruitment halls need active fighters to stay in play.</p>"+le("Try the sandbox","configure(true)","primary"))}function Ed(){bt("Settings","<p>Sound is always off. Laptop mode lowers the 3D resolution while keeping the menus sharp.</p>"+le("Laptop mode \xB7 "+(Ri?"On":"Off"),"qualityToggle()",Ri?"active":"")+" <div class=form><label>Frame limit"+At("fps",[24,40,60],[24,40,60].indexOf(Zh),"graphics()")+"</label><label>Potato mode"+At("potato",["Off","On"],+oi,"graphics()")+"</label><label>Auto optimise"+At("auto",["Off","On"],+Jh,"graphics()")+"</label></div>"+le("Fullscreen","document.documentElement.requestFullscreen()"))}function cv(){Ri=!Ri,Mt.lowSim=Ri,Tr(Ri||oi,oi),Ct=!0,Ed()}function Lr(n){return li?!1:(Go=n,Vh(),!0)}function Vh(){if(li)return bt("Player profile","<p>Signed in as <strong>"+Je(li.name)+"</strong>. This private key restores your account on another laptop. Save it somewhere safe.</p><details><summary>Show recovery key</summary><code>"+Je(Mt.pdToken)+"</code>"+le("Copy key","copyKey()")+"</details><p></p>"+le("Sign out","logout()")+" "+le(Go?"Continue \u2192":"Back to lobby","continueLogin()","primary"));bt("Sign in or register",'<p>Already played paintball here? Use the same recovery key. Your original account still works.</p><form onsubmit="event.preventDefault();login(false)" class=row><input id=token autocomplete=off type=password placeholder="Recovery key" required>'+le("Sign in","void 0","primary")+'</form><div class=mode><b>New player</b><p>Create a permanent profile and save your key.</p><form class=row onsubmit="event.preventDefault();login(true)"><input id=name maxlength=16 required placeholder="Nickname">'+le("Create account","void 0")+"</form></div>")}async function hv(n){if(en)return;let e=ye("name").value.trim(),t=n?crypto.randomUUID():ye("token").value.trim();if(n&&!e)return ut("Enter a name.");en=!0;try{li=await ol(t,n?"new":"getUser",{name:e}),Mt.pdToken=t}finally{en=!1}n?Vh():Ad()}function Ad(){let n=Go;wa(),n?.()}function uv(){delete Mt.pdToken,delete Mt.pdRoom,li=null,wa()}async function fv(){await navigator.clipboard.writeText(Mt.pdToken),ye("error").textContent="Key copied."}async function Cd(){if(Lr(Cd))return;bt("48-hour standings","Loading\u2026");let n=await ln("board");if(!yn.open)return;let e=n.find(t=>t.mine);bt("48-hour standings","<p>Battle simulator wins over the last two days. Paintball has a separate table.</p>"+(e?"<div class=mode>Career &nbsp; "+e.totalwins+" W \xB7 "+e.losses+" L \xB7 "+e.career+" games</div>":"")+(n.filter(t=>t.games).map((t,i)=>'<div class="room mode"><b>'+(i+1)+" &nbsp; "+Je(t.name)+(t.mine?" (you)":"")+"</b><em>"+t.wins+" wins / "+t.games+" games</em></div>").join("")||"No duels yet."))}async function Rd(){if(Lr(Rd))return;bt("My battles","Checking your rooms\u2026");let n=await ln("list");yn.open&&bt("My battles",n.map(e=>le("<span>"+fi[e.mode]+" \xB7 "+Je(e.rival||"Awaiting rival")+"<small>"+Je(e.code)+" &nbsp; / &nbsp; Round "+e.turn+"</small></span><em>"+e.status+" \u2192</em>","openRoom('"+e.code+"')","room")).join("")||"<p>No rooms yet. Host a private battle or enter a friend\u2019s code.</p>")}function Id(){Lr(Id)||bt("Join a room",'<p>Enter your co-teacher\u2019s eight-character room code.</p><div class=row><input id=code maxlength=8 placeholder="Room code">'+le("Join \u2192","openRoom(document.getElementById('code').value.trim().toUpperCase(),true)","primary")+"</div>")}async function Xo(n,e=!1,t){if(!/^[A-F0-9]{8}$/.test(n))return ut("Check the eight-character code.");let i=await ln(e?"join":"get",{code:n,turn:t});Fn(i)}function Hh(n){if(!n&&Lr(()=>Hh(!1)))return;let e=Er;!n&&!Fh&&e.map>=Ds&&(e.map=0),bt(n?"Solo sandbox":"Host a battle","<div class=form><label>Mode"+At("mode",fi,e.mode,"changeMode("+n+")")+"</label><label>Map"+At("map",n||Fh?zn:zn.slice(0,Ds),e.map,"changeMode("+n+")")+"</label><label>Base budget"+At("budget",[1e3,1800,3e3,5e3],[1e3,1800,3e3,5e3].indexOf(e.budget))+"</label><label>Command"+At("manual",["Hands off","Scheduled powers"],+e.manual)+"</label><label>Modifier"+At("rule",Vr,e.rule||0,"changeMode("+n+")")+"</label><label>Battle events"+At("chaos",["Off","Chaos Mode"],+!!e.chaos,"changeMode("+n+")")+"</label></div><div class=mode><b>"+(e.rule===11?"Blue\u2019s first mobile unit becomes a giant. Red brings a full army.<br>":"")+(e.chaos?"A surprise event every 6.8 seconds.<br>":"")+fi[e.mode]+"</b><p>"+Sd[e.mode]+"</p>"+(Ho(e.map)?"<p><b>"+zn[e.map]+"</b> \xB7 "+Ho(e.map)+"</p>":"")+"</div><p>"+(n?"Experiment against a computer opponent. Results stay on this device for this session.":"There\u2019s no deployment deadline. You\u2019ll get a code to share.")+"</p>"+le(n?"Plan army \u2192":"Create room \u2192","createRoom("+n+")","primary full"))}function Pd(){Er={mode:+ye("mode").value,map:+ye("map").value,budget:[1e3,1800,3e3,5e3][+ye("budget").value],rule:+ye("rule").value,chaos:!!+ye("chaos").value,manual:!!+ye("manual").value}}function dv(n){Pd(),Hh(n)}async function pv(n){if(!en){if(Pd(),n){let{mode:e,map:t,budget:i,manual:s}=Er;Fn({solo:!0,run:crypto.randomUUID(),state:sl(e,t,i,s,Er.rule,Er.chaos),turn:1,latest:1,code:"SOLO",names:[li?.name||"You","Coach Byte"],side:0,locked:[!1,!1],armies:[null,null]});return}en=!0;try{Fn(await ln("host",{settings:Er}))}finally{en=!1}}}function Fn(n){if(Tr(Ri||oi,oi),W=n,Ht=[],Rs=null,ss=null,Rr=!1,Zd=0,n.state.phase)return jv();if(n.result)return Hd();if(n.locked[n.side])return xv();n.solo?(n.teams||=[Cr(),Cr()],on=n.teams,xt=0,Ee=on[0]):(on=null,xt=n.side,Ee=JSON.parse(Mt[zh()]||"null")||Cr()),is=[],Ir=[],Mn=0,Nn=0,jn=!1,Wo=0,vn=0,ba=null,Ma=!1,ts=1,Ar=0,Sa("deploy"),Cs(n.state.map,"deploy",n.side,n.state.mode),n.state.mode===16&&(Mn=n.state.picks[xt][0],Nn=nt[Mn].f),Ld(),n.state.mode===16&&ut("Your picks \xB7 "+n.state.picks[xt].map(e=>nt[e].name).join(", ")+" \xB7 Open Find for your pool"),n.state.mode===4&&n.state.garrisons[n.state.target]&&ut("Defending garrison \xB7 "+n.state.garrisons[n.state.target].map(e=>nt[e].name).join(", ")),n.solo||qo()}function qo(){let n=Qi;clearTimeout(Uh),Uh=setTimeout(async()=>{if(n===Qi){try{let e=await ln("get",{code:W.code,turn:W.turn});if(n!==Qi)return;if(yt==="prep"&&e.state.revision!==W.state.revision||e.result||e.locked[e.side]&&yt==="deploy"){Fn(e);return}W=e,ye("rival")&&(ye("rival").textContent=Yo())}catch{n===Qi&&ut("Reconnecting to your room\u2026")}n===Qi&&qo()}},yt==="prep"?4e3:yt==="wait"?6e3:13e3)}function Yo(){return(W.state.rule?Vr[W.state.rule]+" \xB7 ":"")+(W.state.chaos?"Chaos \xB7 ":"")+mv()}function mv(){if(W.solo)return on?.[1].list.length?"Red \xB7 "+on[1].list.length+" placed by you":"Red \xB7 Coach Byte auto-fills";let n=1-W.side;return W.names[n]?W.names[n]+(W.locked[n]?" \xB7 Locked":" \xB7 Planning"):"Waiting for rival"}function Zo(){return W.viewer?"<b>Screening</b>":W.solo?"<b>Sandbox</b>":le("Room <em>"+W.code+"</em> \u29C9","copyRoom()")}async function gv(){await navigator.clipboard.writeText(W.code),ut("Room code copied")}function xv(){Sa("wait"),Cs(W.state.map,"deploy",W.side,W.state.mode),Ee=W.armies[W.side],Ur.innerHTML="<header>"+wd()+le("Lobby","home()")+"</header><div class=waitbox><small>Orders received</small><h2>Army locked in</h2>"+Zo()+"<p id=rival>"+Je(Yo())+"</p><p>You can close this tab. Come back to <strong>My battles</strong> for the replay when both sides are ready.</p>"+le("Back to lobby","home()","primary")+"</div>",qo()}function Ld(){let n=W.state,e=W.side;Ur.innerHTML="<header><div class=row>"+le("\u2190 Lobby","home()")+Zo()+(W.solo?"<div class=teams role=group aria-label='Team to place'>"+le("Blue \xB7 left","switchTeam(0)",xt?"":"on blue")+le("Red \xB7 right","switchTeam(1)",xt?"on red":"")+"</div>":'<b class="'+(e?"red":"blue")+'">'+(e?"RED \xB7 RIGHT":"BLUE \xB7 LEFT")+"</b>")+"</div><div class=row><span id=rival class=muted>"+Je(Yo())+"</span>"+le("Find","catalogue()")+le("Round "+W.turn+" \xB7 "+fi[n.mode],"worldMap()")+'</div></header><div class="strip between"><div class=row>'+At("faction",kh()?kr:kr.slice(0,17),Nn,"chooseFaction()")+At("formation",rv,vn,"formationChange()")+At("order",Aa,Wo,"orderChange()")+"</div><div class=row>"+le("\u21B6 Undo","undoArmy()")+le("Redo","redoArmy()")+le("Erase","eraseMode()")+(W.solo?le(xt?"Copy blue \u2192 red":"Copy red \u2192 blue","mirrorTeam()")+le("Clear "+(xt?"red":"blue"),"clearArmy()"):"")+le("Command","commandPanel()")+"</div></div><div class=float><span class=status>"+zn[n.map]+" \xB7 "+(xt?"Deploy on red \u2192":"\u2190 Deploy on blue")+"</span>"+(Ho(n.map)?"<span class=status>"+Ho(n.map):"<span hidden>")+"</span><span class=status>Drag to place \xB7 Right-click to remove</span></div><div class=dock><nav id=nav></nav><div id=cards class=cards></div><div class=action><div><span class=total id=budget></span><small id=count></small></div><p id=detail></p><div class=row>"+le("Auto-fill","autoFill()")+le("Orders","ordersBox()")+le(W.solo?"Start battle \u2192":"Lock in \u2192","confirmBattle()","primary")+"</div></div></div>",Pi()}function _v(){let n=[["Staff",0],["Students",1],["Australia",2],["Medieval",3],["Fantasy",6],["Undead",7],["Animals",11],["Buildings",15],["Custom",16]];kh()&&n.splice(0,0,["Legends",22],["Staffroom",21],["Mythic",19],["Playground",20],["Warband",17],["Science Fair",18]),ye("nav").innerHTML=n.map(([e,t])=>le(e,"switchFac("+t+")",Nn===t?"tab on":"tab")).join("")+le("Unit creator +","creator()")}function Pi(){ye("cards").classList.toggle("many",Nn===22||Nn===21),ye("faction").value=Nn,_v();let n=Nn===16?[-1]:nt.map((e,t)=>e.f===Nn?t:-2).filter(e=>e!==-2);ye("cards").innerHTML=n.map(e=>{let t=Gt(Ee,e);return le("<i class=glyph>"+iv[t.r]+"</i><span>"+Je(t.name)+"<small>"+t.trait+"</small><b>\u25C6 "+t.cost+"</b></span>","chooseUnit("+e+")",Mn===e&&!jn?"active":"",!Us(W.state,xt,e))}).join("");for(let e of ye("cards").children)e.title=e.innerText+" \xB7 "+Dd(Gt(Ee,n[[...ye("cards").children].indexOf(e)]));Ii()}function Dd(n){return n.hp+" HP \xB7 "+n.dmg+" power \xB7 "+n.range+" reach \xB7 "+n.speed+" speed"}function Gh(n){Nn=n,Mn=n===16?-1:nt.findIndex(e=>e.f===n),jn=!1,Pi()}function vv(){Gh(+ye("faction").value)}function Ud(n){Mn=n,jn=!1,Pi()}function yv(){vn=+ye("formation").value,vn===5&&!ba&&(vn=0,ye("formation").value=0,ut("Copy a squad in Army tools first."))}function Mv(){Wo=+ye("order").value}function bv(){jn=!jn,Pi()}function Ii(){let n=W.state,e=Ni(n,xt)-os(Ee);ye("budget").textContent=n.rule===9?"\u25C6 Unlimited":"\u25C6 "+e+" left",Ee.squads=Ee.list.map(i=>Ee.tags?.[i.slice(1,3)]||0),ye("count").textContent=Ee.list.length+(n.rule===11&&!xt?" / 1 giant":n.rule===9?" / 96 pieces":" / 96 pieces \xB7 "+Ni(n,xt)+" budget");let t=Gt(Ee,Mn);ye("detail").textContent=jn?"Erase mode \xB7 select a unit to return":({"Substitute Teacher":"Occasionally runs the wrong way","Kindergarten Teacher":"Summons tiny helpers","IT Technician":"Reboots fallen Future units","Deputy Principal":"Sends one rival to detention","Canteen Lady":"Leaves slippery lunch spills",Librarian:"Delays nearby abilities","Union Rep":"Stops nearby teams for a meeting","PE Coach":"Sprints and celebrates KOs",Principal:"Rallies nearby staff","Class Clown":"Distracts nearby rivals"}[t.name]||Dd(t))+(yd[t.r]?" \xB7 "+yd[t.r]:""),ye("rival")&&(ye("rival").textContent=Yo()),W.solo||(Mt[zh()]=JSON.stringify(Ee)),Ct=!0}function ci(){is.push(structuredClone(Ee)),is.length>60&&is.shift(),Ir=[]}function Jo(n){Ee=n,on&&(on[xt]=n)}function Nd(){is.length&&(Ir.push(Ee),Jo(is.pop()),Pi())}function Fd(){Ir.length&&(is.push(Ee),Jo(Ir.pop()),Pi())}function Od(n){!on||xt===n||(xt=n,Ee=on[n],W.state.mode===16&&(Mn=W.state.picks[n][0],Nn=nt[Mn].f),is=[],Ir=[],jn=!1,Ld())}function Sv(){if(W.state.rule===11&&!xt)return ut("Choose a single mobile giant for Blue.");let n=on[1-xt];if(!n.list.length)return ut("Place the other team first.");ci(),Ee.custom=n.custom,Ee.list=[];for(let e of n.list)os({...Ee,list:[...Ee.list,e]})<=Ni(W.state,xt)&&Ee.list.push([...e]);Ii(),ut("Copied "+Ee.list.length+" units")}function Oh(n,e,t,i,s,r){return W.state.rule===11&&!r&&(n.list.length||!Gt(n,e).speed)||!Us(W.state,r,e)||W.state.mode===14&&n.list.length&&n.list[0][0]!==e||n.list.length>=(W.state.edition===13?96:80)||t<4||t>Tt(W.state.map)||Math.abs(i)>7||(W.state.mode===2||W.state.mode===6||W.state.mode===12&&!r)&&t===Tt(W.state.map)&&!i||n.list.some(a=>a[1]===t&&a[2]===i)||os(n)+Gt(n,e).cost>Ni(W.state,r)?!1:(n.list.push([e,t,i,s]),!0)}function Md(n,e,t){let i=xt;if(n*=i?1:-1,n<4||n>Tt(W.state.map)||Math.abs(e)>7)return;if(t||jn){Ee.list=Ee.list.filter(r=>r[1]!==n||r[2]!==e),Ii();return}let s=vn===5?ba:[[0,0]];vn===1&&(s=[-2,-1,0,1,2].map(r=>[0,r])),vn===2&&(s=[[0,0],[1,1],[1,-1],[2,2],[2,-2]]),vn===3&&(s=Array.from({length:9},(r,a)=>[a%3-1,Math.floor(a/3)-1])),vn===4&&(s=[[0,0],[1,0],[2,0],[3,0]]);for(let[r,a,o=Mn,c=Wo]of s){for(let l=0;l<Ar;l++)[r,a]=[-a,r];Oh(Ee,o,n+r*ts,e+a*ts,c,i),Ma&&Oh(Ee,o,n+r*ts,-e-a*ts,c,i)}Ii()}function Bd(n,e){let t=Array.from({length:60},(s,r)=>r);if(kh())for(let s=uu;s<nt.length;s++)t.push(s);t=t.filter(s=>Us(W.state,e,s)),W.state.mode===14&&(t=[n.list[0]?.[0]??(e===xt?Mn:4)]);let i=(W.turn*11+e*19+W.state.map)%t.length;for(let s=0;s<160;s++){let r=t[(s*7+i)%t.length];Oh(n,r,5+s%5+Math.floor(s/75)*5,(s*7+Math.floor(s/15))%15-7,s%3?0:4,e)}}function wv(){ci(),Bd(Ee,xt),Ii()}function $o(){bt("Army tools","<div class=row>"+le("Rotate "+Ar*90+"\xB0","turnGroup()")+le("Mirror "+(Ma?"on":"off"),"mirrorGroup()")+le("Spacing "+ts,"gapGroup()")+"</div><p>Copy the current formation and click a new origin to stamp it. Only legal, affordable cells are filled.</p><div class=row>"+le("Copy squad","copySquad()")+le("Clear army","clearArmy()")+le("Reset camera","resetView()")+"</div><div class=mode><small>Saved on this device</small><p class=row>"+At("slot",["Slot 1","Slot 2","Slot 3"],0)+le("Save army","saveArmy()")+le("Load army","loadArmy()")+"</p></div><p>Press R to rotate. Scroll to zoom. Double-click a unit to inspect it. Ctrl+Z undoes the last stroke.</p>")}function Tv(){Ar=(Ar+1)%4,yn.open?$o():ut("Rotation "+Ar*90+"\xB0")}function Ev(){ts=3-ts,$o()}function Av(){Ma=!Ma,$o()}function Cv(){if(!Ee.list.length)return ut("Place units first.");let[,n,e]=Ee.list[0];ba=Ee.list.map(([t,i,s,r])=>[i-n,s-e,t,r]),vn=5,ye("formation").value=5,Bt()}function Rv(){ci(),Ee.list=[],Ii(),Bt()}function Iv(){Lh(),Ct=!0,Bt()}function Pv(){Mt[rs("slot"+ye("slot").value)]=JSON.stringify(Ee),Bt(),ut("Army saved")}function Lv(){let n=Mt[rs("slot"+ye("slot").value)];if(!n)return ut("Empty slot");ci(),Jo(JSON.parse(n)),W.state.manual||(Ee.power=0),[1,3,4].includes(W.state.mode)||(Ee.perk=0),Pi(),Bt()}function Dv(){let n=W.state;bt("Commander orders",(n.manual?"<div class=form><label>Power"+At("power",nl,Ee.power)+'</label><label>Trigger after (seconds)<input id=delay type=number min=1 max=40 value="'+Ee.at+'"></label></div>':"<p>Hands-off match. Powers are disabled.</p>")+"<p>Schedule a single intervention before deployment. Both players can leave while the battle resolves.</p>"+([1,3,4].includes(n.mode)?"<label>Investment \xB7 200 credits"+At("perk",il,Ee.perk)+"</label><p>"+av.slice(1).join(" \xB7 ")+"</p>":"")+le("Save orders","saveOrders()","primary"))}function Uv(){ci(),Ee.power=+(ye("power")?.value||0),Ee.at=Math.max(1,Math.min(40,Math.round(+ye("delay")?.value||8))),Ee.perk=+(ye("perk")?.value||0),Ii(),Bt()}function Wh(){let n=yt==="deploy"?Ee.custom:JSON.parse(Mt[rs("custom")]||"null")||Td;bt("Unit creator",'<div class=form><label>Name<input id=unitName maxlength=20 value="'+Je(n.name)+'"></label><label>Specialty'+At("role",Ls.slice(0,8).map(t=>t[7]),n.r)+"</label><label>Appearance"+At("look",fu,n.look)+"</label>"+[["hp",40,360,5],["dmg",8,48,1],["speed",1,4,.1],["size",.7,1.6,.1]].map(([t,i,s,r])=>"<label>"+{hp:"Health",dmg:"Power",speed:"Speed",size:"Size"}[t]+' <em id="'+t+'val"></em><input type=range id="'+t+'" value="'+n[t]+'" min='+i+" max="+s+" step="+r+"></label>").join("")+Object.entries(Qd).map(([t,i])=>"<label>"+t+At(t,i,n[t]||0)+"</label>").join("")+"</div><div class=between><strong id=quote class=total></strong>"+le("Save recruit","saveRecruit()","primary")+'</div><div class="row wrap">'+le("Training","trial()")+le("Copy design","shareUnit()")+At("closet",["Saved designs",...On("closet").map(t=>t.name)],0,"dress()")+'</div><div class=row><input id=blueprint placeholder="Paste design">'+le("Import","importUnit()")+"</div><p>One custom design per army. Editing updates all copies.</p>");function e(){let t=jo();ye("quote").textContent="\u25C6 "+Ns(t).cost+" each";for(let i of["hp","dmg","speed","size"])ye(i+"val").textContent=t[i]}yn.querySelector(".form").oninput=e,e()}function jo(){return{...Object.fromEntries(Object.keys(Qd).map(n=>[n,+ye(n).value])),name:ye("unitName").value.trim()||"Recruit",look:+ye("look").value,r:+ye("role").value,hp:+ye("hp").value,dmg:+ye("dmg").value,speed:+ye("speed").value,size:+ye("size").value}}function Nv(){let n=jo();el(n),Bt(),ut("Recruit saved in Custom")}function kd(){if(!W.solo)try{rl(Ee,W.state,W.side)}catch(n){return ut(n.message)}if(W.solo){let n=on[1];n.list.length||(n=Cr(),Bd(n,1),W.state.manual&&(n.power=1));let e=0;try{W.armies=[on[0],n].map((t,i)=>(e=i,rl(t,W.state,i)))}catch(t){return Od(e),ut((e?"Red: ":"Blue: ")+t.message)}return Hd()}bt("Lock in "+Ee.list.length+" units?","<p>Your placement is final for this round. You can leave after confirmation and watch later from My battles.</p>"+le("Lock in army","submitArmy()","primary"))}async function Fv(){if(en)return;en=!0;let n=Qi,e=zh();try{let t=await ln("submit",{code:W.code,turn:W.turn,army:Ee});delete Mt[e],n===Qi&&Fn(t)}finally{en=!1}}async function Ov(){if(W.solo)return Fn({...W,state:W.next,teams:[11,16].includes(W.state.mode)?null:W.teams,turn:W.turn+1,latest:W.turn+1,result:null,next:null,armies:[null,null]});if(W.turn<W.latest)return Xo(W.code);if(!en){en=!0;try{Fn(await ln("next",{code:W.code,turn:W.turn}))}catch(n){let e=await ln("get",{code:W.code});if(e.turn===W.turn)throw n;Fn(e)}finally{en=!1}}}function Xh(n){let e=[3,4].includes(n.mode)?[0,1].map(t=>n.lands.filter(i=>i===t).length):n.score;return"<p>"+([3,4].includes(n.mode)?"Districts":"Wins")+" &nbsp; "+e.join(" \u2013 ")+(n.champion!==void 0?n.champion<0?" \xB7 Championship drawn":" \xB7 Champion "+Je(W.names[n.champion]):n.done?" \xB7 "+(e[0]===e[1]?"Series drawn":Je(W.names[+(e[1]>e[0])])+" wins the series"):"")+"</p>"}function Bv(){let n=W.next||W.state;bt(fi[n.mode],Xh(n)+"<p>"+Sd[n.mode]+"</p>"+(n.mode===4&&n.target>=0?"District "+(n.target+1)+" \xB7 "+(n.garrisons[n.target]||[]).map(e=>nt[e].name).join(", "):"")+(n.mode===4?Jd(n,!1):n.mode===3?"<div class=world>"+n.lands.map((e,t)=>'<div class="side'+e+(t===n.target&&!n.done?" target":"")+'">'+(t+1)+"</div>").join("")+"</div>"+(n.done?"":"Contested district "+(n.target+1)+" \xB7 "+zn[n.map]):"")+W.names.map((e,t)=>'<p class="'+(t?"red":"blue")+'">'+Je(e||"Open seat")+([1,3,4].includes(n.mode)?" \xB7 Bank "+n.bank[t]+" \xB7 Power level "+n.tech[t]+" \xB7 Health level "+n.fort[t]:"")+"</p>").join("")+(!W.solo&&!W.viewer?'<div class="row wrap">'+Array.from({length:W.latest},(e,t)=>le("R"+(t+1),"openRoom('"+W.code+"',false,"+(t+1)+")","",W.turn===t+1)).join("")+"</div>":"")+(W.result?le("Results","results()"):""))}var zd=["Free","Cinema","Follow","POV"],Vd=[.25,.5,1,2,5,10];function Hd(){Sa("play"),We=pu(W.state,W.armies),W.result=We.result,W.next=du(W.state,W.armies,We.result.winner,We.result),gy(),Cs(W.state.map,"play",W.side,W.state.mode),lt=0,bn=!0,Nh=performance.now(),Pr=1,mu(We,W.names);let n=rs("marks."+W.code+"."+W.turn);rt={camera:"Cinema",follow:0,bars:!1,light:0,key:n,marks:W.solo?[]:JSON.parse(Mt[n]||"[]")},Ur.innerHTML="<header><div class=row>"+le("\u2190 Lobby","home()")+Zo()+"</div>"+le(fi[W.state.mode]+" \xB7 Round "+W.turn,"worldMap()")+"<div class=row>"+(!W.solo&&!W.viewer?le("Room chat","social()"):"")+le("Studio","desk()")+le("Highlights","cuts()")+'<button id=light onclick="light()">Day</button>'+le("Results \u2192","results()","primary")+"</div></header><div id=legends></div><div id=callout></div><div class=score><span class=blue>"+Je(W.names[0])+"</span><b id=alive></b><span class=red>"+Je(W.names[1])+"</span></div><div class=feed id=feed></div><div class=toolbar><div class=row>"+le("\u21BA","restart()")+le("\u2039","step(-1)")+le("\u203A","step(1)")+'<button id=toggle onclick="toggle()">Pause</button><b id=time></b><input aria-label="Replay time" type=range min=0 step=0.1 max='+We.result.tick+' id=seek oninput="seekTo(+this.value)">'+At("speed",Vd.map(e=>e+"\xD7"),2,"setSpeed()")+At("camera",zd,1,"setCamera()")+At("follow",We.all.map((e,t)=>(e.i?"Red":"Blue")+" "+(t+1)+" \xB7 "+e.name),0,"followUnit()")+le("Health","bars()")+le("Reset","freeView()")+"</div></div>",W.viewer&&(Qo(),lt=Math.min(W.elapsed*10,We.result.tick),bn=lt<We.result.tick),Ci&&Ci[1]===W.code&&+Ci[2]===W.turn&&(Nr(+Ci[3]),Ci=null)}function kv(){Pr=Vd[+ye("speed").value]}function Ko(){rt.camera=zd[+ye("camera").value],Lh(),Ct=!0}function Qo(){ye("camera").value=0,Ko()}function zv(){rt.follow=+ye("follow").value,rt.camera!=="POV"&&(ye("camera").value=2),Ko()}function Vv(){rt.bars=!rt.bars,Ct=!0}function Nr(n){rt.queue=null,bn=!1,lt=Math.max(0,Math.min(n,We.result.tick)),Ct=!0}function Gd(){lt>=We.result.tick&&(lt=0),bn=!bn,Ct=!0}function Wd(){rt.queue=null,Bt(),lt=0,bn=!0,Ct=!0}function qh(){Nr(We.result.tick);let n=We.result;bt(n.winner<0?"Draw":Je(W.names[n.winner])+" wins!","<p>"+Je(n.reason)+" \xB7 "+n.tick/10+" seconds \xB7 "+n.alive.join(" \u2013 ")+" remaining</p><div class=mode><small>Most valuable unit</small><h2>"+Je(n.mvp)+"</h2>"+Je(W.names[n.star])+" \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs</div>"+Xh(W.next)+'<div class="row wrap">'+le("Newspaper","headline()")+le("Awards","awards()")+le("Best moment","cuts(true)")+le("Highlights","cuts()")+le("Replay","restart()")+le("Series","worldMap()")+le("Lobby","home()")+(W.viewer||W.next.done?"":le(W.turn<W.latest?"Latest round":"Next round \u2192","nextRound()","primary"))+"</div>")}function Hv(){$v();let n=[0,0];We.frames[lt>=We.result.tick?We.frames.length-1:Math.min(We.frames.length-1,Math.floor(lt/2))].forEach((i,s)=>{i[2]>0&&n[We.all[s].i]++}),ye("alive").textContent=W.state.mode===5?"Hill "+(We.timeline[Math.max(0,Math.floor(lt)-1)]||[0,0]).map(i=>(i/10).toFixed(1)).join(" / "):n.join(" : ");let e=We.frames[Math.min(We.frames.length-1,Math.floor(lt/2))];ye("legends")&&(ye("legends").innerHTML=We.all.filter(i=>(i.boss||i.leader)&&e[i.id]?.[2]).slice(0,4).map(i=>'<div class="'+(i.i?"red":"blue")+'">'+Je(i.name)+'<progress max="'+i.max+'" value="'+e[i.id][2]+'"></progress></div>').join("")),ye("seek").value=lt,ye("time").textContent=(lt/10).toFixed(1)+"s",ye("toggle").textContent=bn?"Pause":"Play";let t=We.events.filter(i=>i[0]<=lt&&i[0]>lt-36).slice(-4).map(([,i,s])=>"<div>"+Je(We.all[i]?.name||(i===-2?"Hazard":"Fall"))+" \u203A "+Je(We.all[s].name)+"</div>").join("");rt.feed!==t&&(ye("feed").innerHTML=t,rt.feed=t)}function Xd(n){requestAnimationFrame(Xd);let e=Math.max(0,Math.min(n-Nh,250));if(Nh=n,!(document.hidden||yn.open&&!Ct)){if(yt==="play"&&bn&&!yn.open){if(lt+=e*Pr/100*(rt.camera==="Cinema"&&Pr===1&&rt.shot&&Math.abs(lt-rt.shot.tick)<4?.38:1),rt.queue&&lt>=rt.stop){qd();return}lt>=We.result.tick&&qh(),Ct=!0}yt==="play"&&bn&&n-Dh<1e3/Zh||(yt==="play"&&bn&&Jh&&e>57&&++Zd===12&&Tr(!0,!0),!(!Ct&&(yt!=="home"||n-Dh<45))&&(Dh=n,Ct=!1,yt==="play"&&Hv(),gd(n,Ee,We,lt,yt==="deploy"?{hover:es,box:Rs,reach:jn?0:Gt(Ee,Mn).range,ghost:jn?null:Gt(Ee,Mn),side:xt,taken:es&&Ee.list.some(t=>t[1]===es[0]*(xt?1:-1)&&t[2]===es[1]),teams:on?on.map((t,i)=>({army:t,team:i})):[{army:Ee,team:W.side}]}:yt==="play"?rt:{})))}}window.onresize=()=>Ct=!0;ns.oncontextmenu=n=>n.preventDefault();ns.onpointerdown=n=>{if(["deploy","play"].includes(yt)&&(ns.setPointerCapture(n.pointerId),Un={x:n.clientX,y:n.clientY,right:n.button===2},yt==="deploy")){if(Rr||n.shiftKey){ss=Ph(n),Rs=[ss,ss];return}ci(),ya=null,ns.onpointermove(n)}};ns.onpointermove=n=>{if(yt==="deploy"){let e=Ph(n);if(ss){Rs=[ss,e],Ct=!0;return}if(es=e[0]*(xt?1:-1)>=4&&Math.abs(e[0])<=Tt(W.state.map)&&Math.abs(e[1])<=7?e:null,Ct=!0,Un&&es&&String(e)!==ya){if(ya&&vn===0){let[t,i]=ya.split(",").map(Number),s=e[0]-t,r=e[1]-i,a=Math.max(Math.abs(s),Math.abs(r));for(let o=1;o<a;o++)Md(Math.round(t+o*s/a),Math.round(i+o*r/a),Un.right)}ya=String(e),Md(...e,Un.right)}}else yt==="play"&&Un&&(rt.camera!=="Free"&&Qo(),xd(n.clientX-Un.x,n.clientY-Un.y,n.shiftKey||Un.right),Un.x=n.clientX,Un.y=n.clientY,Ct=!0)};ns.onlostpointercapture=()=>{if(Un=null,!ss)return;let[[n,e],[t,i]]=Rs;ss=Rs=null,Rr=!1,Ct=!0,Ht=Ee.list.filter(([,s,r])=>(s*(xt?1:-1)-n)*(s*(xt?1:-1)-t)<=0&&(r-e)*(r-i)<=0),Ht.length?$d():ut("No units selected")};ns.onpointerleave=()=>{es=null,Ct=!0};ns.onwheel=n=>{(yt==="deploy"||yt==="play")&&(n.preventDefault(),_d(Math.exp(-n.deltaY*.001)),Ct=!0)};window.onkeydown=n=>{yn.open||/INPUT|SELECT/.test(n.target.tagName)||(yt==="deploy"&&n.ctrlKey&&n.key==="z"&&(n.preventDefault(),n.shiftKey?Fd():Nd()),yt==="play"&&((n.key===","||n.key===".")&&Yd(n.key===","?-1:1),n.code==="Space"&&(n.preventDefault(),Gd()),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&Nr(lt+(n.key==="ArrowLeft"?-30:30))))};var Ci=/^#watch-([A-F0-9]{8})-(\d+)-(\d+)$/.exec(location.hash);function bd(){let n=/^#screen-([a-f0-9-]{36})$/.exec(location.hash);if(n){let t=()=>ln("spectate",{invite:n[1]}).then(Fn);Lr(t)||t();return}if(!Ci)return;let e=()=>Xo(Ci[1],!1,+Ci[2]);Lr(e)||e()}function Gv(n=!1){Bt(),ye("camera").value=1,Ko(),Pr=1,ye("speed").value=2,rt.queue=n?[We.best]:[...We.cuts],qd()}function qd(){let n=rt.queue.shift();if(!n){qh();return}lt=Math.max(0,n.tick-14),rt.stop=Math.min(We.result.tick,n.tick+13),bn=!0,Ct=!0}function Wv(n){Bt(),Nr(n)}function Yd(n){Nr((n<0?Math.ceil(lt/2)-1:Math.floor(lt/2)+1)*2)}function Yh(){bn=!1,Ct=!0;let n=We.all[rt.follow],e=n.id,t=r=>le((r/10).toFixed(1)+"s","jump("+r+")"),i=We.frames[Math.min(We.frames.length-1,Math.floor(lt/2))],s=We.hits.filter(([,r,a])=>r===e||a===e).map(([r,a,o,c])=>[r,(a===e?"+"+c+" to ":"\u2212"+c+" from ")+(We.all[a===e?o:a]?.name||"the arena")]);for(let[r,a,o]of We.events)(a===e||o===e)&&s.push([r,a===e?"KO \xB7 "+We.all[o].name:"Eliminated by "+(We.all[a]?.name||"the arena")]);bt("Replay studio",'<div class="row wrap">'+le("\u2605 Bookmark","markTime()")+(W.solo||W.viewer?"":le("Copy timestamp link","shareTime()"))+le("Highlights","cuts()")+le("Best moment","cuts(true)")+"</div><p>"+rt.marks.map(t).join(" ")+'</p><div class="mode">'+At("inspect",We.all.map((r,a)=>(r.i?"Red ":"Blue ")+(a+1)+" \xB7 "+r.name),e,"inspectUnit()")+" "+le("Follow","closeBox();followUnit()")+"<p>At "+(lt/10).toFixed(1)+"s \xB7 "+(i[e]?.[2]??"Off field")+" HP<br>"+Je(n.title||n.name)+" \xB7 "+(["Independent","Flanker","Protector","Tactician"][n.mind]||"Independent")+" \xB7 "+(n.veteran||0)+" survival streak<br>Full battle \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs \xB7 "+(n.airMiles||0).toFixed(1)+" m airborne</p></div><div class=history>"+s.sort((r,a)=>r[0]-a[0]).map(([r,a])=>"<div>"+t(r)+" "+Je(a)+"</div>").join("")+"</div>"+le("Awards","awards()"))}function Xv(){rt.follow=+ye("inspect").value,ye("follow").value=rt.follow,Yh()}function qv(){rt.marks=[...new Set([...rt.marks,Math.round(lt)])].slice(-20),W.solo||(Mt[rt.key]=JSON.stringify(rt.marks)),Yh()}async function Yv(){await navigator.clipboard.writeText(location.origin+location.pathname+"#watch-"+W.code+"-"+W.turn+"-"+Math.round(lt)),ut("Link copied for your opponent. Sign in to open it.")}function Zv(){bt("Staff awards",We.awards.map(([n,e])=>'<div class="prize"><b>'+n+'</b><span class="'+(e.i?"red":"blue")+'">'+Je(e.name)+" #"+(e.id+1)+"</span></div>").join("")+le("Results","results()")+" "+le("Highlights","cuts()","primary"))}function Jv(){rt.light=(rt.light+1)%3,ye("light").textContent=["Day","Sunset","Night"][rt.light],Ct=!0}function $v(){let n=We.cuts.find(i=>Math.abs(lt-i.tick)<14);rt.shot=n;let e=n&&lt>=n.tick?n:We.show.findLast(i=>lt>=i.tick&&lt-i.tick<15),t=lt<15?zn[W.state.map]+" \xB7 "+Vr[We.rule]+(W.state.chaos?" \xB7 CHAOS":""):e?.label||"";rt.line!==t&&(ye("callout").textContent=t,rt.line=t)}var Rr=!1,ss=null,Rs=null,Ht=[],Zh=+Mt.rate||40,oi=Mt.potato==="1",Jh=Mt.optimise!=="0",Zd=0,On=(n,e=[])=>JSON.parse(Mt[rs(n)]||JSON.stringify(e)),Dr=(n,e)=>Mt[rs(n)]=JSON.stringify(e);function Jd(n,e){return"<div class=district>"+n.lands.map((t,i)=>le(i+1+"<small>"+["Lab","Gym","Cafe"][i%3]+"</small>","act("+i+")","own"+t+(n.target===i?" chosen":""),!e||n.actor===t)).join("")+"</div>"}function jv(){let n=W.state,e=W.solo||W.side===n.actor;Sa("prep"),Cs(n.map,"home");let t=n.phase==="attack"?"Choose a district":n.phase==="draft"?"Draft a recruit":"Staff auction",i=n.phase==="attack"?Jd(n,e)+"<p>Captures earn 80 per lab, 55 per gym and 35 per cafe each round. Every ten minutes adds bank credits. Captured districts keep your first four standard fighters as permanent defenders. Lab, gym and cafe payouts stack.</p>"+le("Day two championship","act(54)","primary",!e||Date.now()-n.started<864e5):n.phase==="draft"?"<div class=lots>"+n.pool.map(s=>le(Je(nt[s].name)+" \xB7 "+nt[s].cost,"act("+s+")","",!e)).join("")+"</div>":"<h2>"+nt[n.pool[n.lot]].name+"</h2><p>"+tricks[n.pool[n.lot]-90]+" \xB7 Lot "+(n.lot+1)+" of 4 \xB7 Current bid "+n.offer+"</p>"+le("Bid "+(n.offer+50),"act(1)","primary",!e)+" "+le("Pass","act(0)","",!e)+"<p>Bids buy exclusive recruitment rights. Deployment costs still apply. Unaffordable lots can be skipped.</p>";Ur.innerHTML="<header>"+le("Lobby","home()")+Zo()+(W.solo?"":le("Refresh","refreshPrep()"))+"</header><main class=board><small>"+fi[n.mode]+" / Round "+W.turn+"</small><h2>"+t+'</h2><p class="'+(n.actor?"red":"blue")+'">'+(n.actor?"Red":"Blue")+" to choose \xB7 "+(e?"Your turn":"Waiting for rival")+"</p>"+i+[0,1].map(s=>'<p class="'+(s?"red":"blue")+'">'+Je(W.names[s]||"Open seat")+" \xB7 "+Ni(n,s)+" credits \xB7 "+n.picks[s].map(r=>nt[r].name).join(" / ")+"</p>").join("")+"</main>",W.solo||qo()}function Kv(){Xo(W.code)}async function Qv(n){if(en||yt!=="prep")return;let e=W;en=!0;try{if(e.solo)e.state=hu(e.state,e.state.actor,n),Fn(e);else{let t=await ln("decide",{code:e.code,turn:e.turn,choice:n,revision:e.state.revision});W?.code===e.code&&yt==="prep"&&Fn(t)}}finally{en=!1}}function ey(){bt("Recruitment",'<div class=row><input id=query placeholder="Find a unit or faction" oninput="filterUnits()">'+le("\u2605 Favourites","filterUnits(true)")+"</div><p id=summary></p><div class=lots id=lots></div>"),$h(),ye("query").focus()}function $h(n=!1){let e=On("stars"),t=ye("query").value.toLowerCase(),i=Ee.list.map(a=>Gt(Ee,a[0])),s=i.filter(a=>a.range>=3).length,r=i.filter(a=>a.r===3).length;ye("summary").textContent=i.length+" deployed \xB7 "+s+" ranged \xB7 "+r+" healers \xB7 "+(i.length?s?r?s>i.length*.7?"Add a front line":"Mixed formation":"No healing support":"Add range":"Try a balanced line"),ye("lots").innerHTML=nt.map((a,o)=>Us(W.state,xt,o)&&(!n||e.includes(o))&&(a.name+" "+kr[a.f]+" "+a.trait).toLowerCase().includes(t)?"<div class=row>"+le(e.includes(o)?"\u2605":"\u2606","starUnit("+o+")")+le(a.name+" \xB7 "+a.cost+"<small>"+a.trait+" \xB7 "+a.speed+" speed \xB7 "+a.range+" reach</small>","recruit("+o+")")+"</div>":"").join("")}function ty(n){let e=On("stars");Dr("stars",e.includes(n)?e.filter(t=>t!==n):[...e,n]),$h()}function ny(n){Nn=nt[n].f,Bt(),Ud(n)}function iy(){Bt(),Rr=!Rr,Ht=[],Rs=null,Ct=!0,ut(Rr?"Drag a box around your squad":"Placement active")}function $d(){if(Ht=Ht.filter(n=>Ee.list.includes(n)),Ht.length||(Ht=Ee.list.slice()),!Ht.length)return ut("Place a squad first");bt("Squad \xB7 "+Ht.length,"<div class=form><label>Orders"+At("orders2",Aa,Ht[0][3])+"</label><label>Marker"+At("colour",["Team","Gold","Mint","Violet"],Ee.tags?.[Ht[0].slice(1,3)]||0)+'</label></div><div class="row wrap">'+le("Apply","editSquad(0)","primary")+le("Rotate","editSquad(1)")+le("Duplicate","editSquad(2)")+le("Remove","editSquad(3)")+"</div>")}function sy(n){let e=Ht.map(a=>a.slice(1,3)),t=a=>Math.min(...e.map(o=>o[a])),i=a=>Math.max(...e.map(o=>o[a]));if(n===2){ba=Ht.map(([a,o,c,l])=>[o-t(0),c-t(1),a,l]),vn=5,ye("formation").value=5,Bt(),ut("Click a free space to paste");return}let s=e.map(([a,o])=>[t(0)+i(1)-o,t(1)+a-t(0)]);if(n===1&&s.some(([a,o])=>a>Tt(W.state.map)||o>7||W.state.mode===2&&a===Tt(W.state.map)&&!o||Ee.list.some(c=>!Ht.includes(c)&&c[1]===a&&c[2]===o)))return ut("No room to rotate here");ci(),Ee.tags??={};let r=e.map(a=>Ee.tags[a]||0);e.forEach(a=>delete Ee.tags[a]),Ht.forEach((a,o)=>{n===1&&([a[1],a[2]]=s[o]),n||(a[3]=+ye("orders2").value),n!==3&&(Ee.tags[a.slice(1,3)]=n?r[o]:+ye("colour").value)}),n===3&&(Ee.list=Ee.list.filter(a=>!Ht.includes(a))),Ht=[],Bt(),Ii()}function jd(){let n=On("presets");bt("Formation library",'<div class=row><input id=preset placeholder="Name your formation" maxlength=40>'+le("Save","keepArmy()","primary")+"</div><p>Presets stay in this browser. Online formations can also be recalled from earlier rounds.</p>"+(!W.solo&&W.turn>1?le("Recall previous defence","recall()"):"")+"<div class=lots>"+n.map(([e,t],i)=>le(Je(e)+" \xB7 "+t.list.length,"restore("+i+")")).join("")+"</div>")}function ry(){let n=ye("preset").value.trim();if(!n)return ut("Choose a name");Dr("presets",[[n,Ee],...On("presets").filter(e=>e[0]!==n)]),jd()}function ay(n){ci(),Jo(On("presets")[n][1]),W.state.manual||(Ee.power=0),[1,3,4].includes(W.state.mode)||(Ee.perk=0),Pi(),Bt()}async function oy(){let n=await ln("get",{code:W.code,turn:W.turn-1}),e=n.armies[xt];if(!e)return ut("No previous army");ci(),Ee.list=e.list,Ee.custom=e.custom||Ee.custom,Ee.tags=Object.fromEntries(e.list.map((t,i)=>[t.slice(1,3),e.squads?.[i]||0])),Pi(),Bt()}function ly(){bt("Command centre","<div class=lots>"+le("Select squad","selectBox()")+le("Edit entire army","subsetAll()")+le("Formation library","library()")+le("School identity","school()")+le("Full screen","document.documentElement.requestFullscreen();closeBox()")+le("Focus view","focusMode()")+le("Careers","careers()")+le("Formation tools","toolsBox()")+"</div><p>Drag to draw troops. Shift-drag selects a rectangle. Use two fingers to zoom, or right-click to erase.</p>")}function cy(){document.body.classList.toggle("focus"),Bt(),Ct=!0}function hy(){Ht=[],$d()}function uy(){let n=yt==="deploy"?Ee:On("school",{});bt("Your school",'<div class=form><label>School name<input maxlength=24 id=schoolName value="'+Je(n.school||"")+'"></label><label>Crest'+At("crest",Bh,Math.max(0,Bh.indexOf(n.logo)))+'</label></div><label>Match message<input id=quip maxlength=90 value="'+Je(n.taunt||"")+'"></label><p>Your opponent sees this after both armies lock in.</p>'+le("Save school","setSchool()","primary"))}var Bh=["\u{1F989}","\u{1F413}","\u{1F409}","\u{1F3EB}","\u{1F34E}","\u{1F428}","\u26A1","\u{1F986}"];function fy(){let n={school:ye("schoolName").value.trim(),logo:Bh[+ye("crest").value],taunt:ye("quip").value};Dr("school",n),yt==="deploy"&&(Object.assign(Ee,n),Ii()),Bt()}function dy(){let n=W.next||W.state;if(!n.careers)return ut("Start a new series for careers");bt("Hall of fame",[0,1].map(e=>{let t=Object.values(n.careers[e]).sort((i,s)=>s.kos-i.kos);return'<h3 class="'+(e?"red":"blue")+'">'+Je(W.names[e]||"Open seat")+"</h3>"+t.slice(0,12).map(i=>"<p>"+Je(i.name)+" \xB7 "+i.kos+" KOs \xB7 "+i.played+" matches \xB7 "+(i.alive>=3?"Legend":i.alive?"Veteran":"Rookie")+(i.rival?" \xB7 Rival "+Je(i.rival):"")+"</p>").join("")+"<small>Memorial wall</small><p>"+t.filter(i=>i.deaths).slice(0,10).map(i=>Je(i.name)+" \xD7"+i.deaths).join(", ")+"</p>"}).join(""))}function py(){let n=We.result,e=W.armies.map((t,i)=>Je((t.logo||"")+" "+(t.school||W.names[i])));bt("The Staffroom Times","<div class=paper><small>Sport / Round "+W.turn+" \xB7 "+zn[W.state.map]+"</small><h2>"+(n.winner<0?"Staff meeting ends in stalemate":e[n.winner]+" claims victory")+"</h2><p>"+Je(n.mvp)+" earned employee of the match with "+n.damage+" damage. "+n.fallen+" absences have been referred to administration.</p>"+e.map((t,i)=>"<p><b>"+t+"</b> \xB7 "+os(W.armies[i])+" credits \xB7 "+(i===n.winner?"A+":n.winner<0?"B":"Requires improvement")+"<br>"+Je(W.armies[i].taunt||"No comment.")+"</p>").join("")+"</div>"+Xh(W.next)+le("Careers","careers()")+" "+le("Results","results()"))}function my(){let n=On("records"),e=new Date().toLocaleDateString(),t=n.filter(s=>s.day===e),i=t.filter(s=>s.win).length;bt("School report","<small>"+Je(e)+"</small><h2>"+i+" wins from "+t.length+" matches</h2><p>Daily challenge \xB7 Win with at least one "+kr[new Date().getDate()%15]+" unit. "+(t.some(s=>s.challenge)?"\u2713 Complete":"In progress")+"</p><div class=mode>Achievements \xB7 "+[n.length&&"First bell",n.some(s=>s.win)&&"First win",n.some(s=>s.sweep)&&"Clean sweep",n.length>=10&&"Perfect attendance"].filter(Boolean).join(" \xB7 ")+"</div><p>Head to head on this browser</p>"+[...new Set(n.map(s=>s.rival))].map(s=>"<p>"+Je(s)+" \xB7 "+n.filter(r=>r.rival===s&&r.win).length+" W / "+n.filter(r=>r.rival===s&&!r.win&&!r.draw).length+" L</p>").join("")+n.slice(0,40).map(s=>"<div class=prize>"+Je(s.day+" \xB7 "+s.rival)+"<b>"+(s.win?"W":s.draw?"D":"L")+" \xB7 "+Je(s.map)+"</b></div>").join(""))}function gy(){if(W.viewer)return;let n=On("records"),e=(W.solo?W.run:W.code)+"-"+W.turn;if(n.some(a=>a.id===e))return;let t=W.side,i=W.armies[t],s=We.result.winner===t,r=new Date;Dr("records",[{id:e,win:s,draw:We.result.winner<0,day:r.toLocaleDateString(),challenge:s&&i.list.some(a=>Gt(i,a[0]).f===r.getDate()%15),sweep:s&&We.result.alive[t]>=i.list.length,rival:W.names[1-t],map:zn[W.state.map]},...n])}function Kd(){bt("Match room","<p>"+[0,1].map(n=>Je(W.names[n])+" \xB7 "+Je(W.reactions?.[n]||"No reaction")).join("<br>")+'</p><div class="row wrap">'+["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"].map((n,e)=>le(n,"react("+e+")")).join("")+le("Refresh","react(-1)")+"</div><p>Start a synchronised replay. Anyone signed in with your invite can view both armies and match messages for 15 minutes.</p>"+le("Start screening and copy link","screening()","primary"))}async function xy(n){let e=await ln(n<0?"get":"react",{code:W.code,turn:W.turn,reaction:["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"][n]});W.reactions=e.reactions,Kd()}async function _y(){let n=await ln("screen",{code:W.code,turn:W.turn});await navigator.clipboard.writeText(location.origin+location.pathname+"#screen-"+n.invite),Qo(),ye("speed").value=2,Pr=1,Wd(),ut("Invite copied \xB7 15 minutes")}var Qd={tint:["Team","Sunset","Lime","Purple"],hair:["Plain","Spikes","Bun","Fringe"],eyes:["Plain","Glasses","Visor","Monocle"],gear:["Basic","Cape","Backpack","Headphones"],build:["Regular","Tall","Stocky","Big head"],gait:["Walk","Skip","Waddle","Glide"],mind:["Adaptive","Flanker","Protector","Tactician"],gift:["None","Shield","Sprint","Heal"],bonus:["None","Slow","Stun","Launch"]};async function vy(){await navigator.clipboard.writeText(JSON.stringify(jo())),ut("Design copied. Paste it into Import on another laptop.")}function yy(){try{let n=Ns(JSON.parse(ye("blueprint").value));el(n),Wh()}catch{ut("Paste a valid design")}}function el(n){Dr("custom",n),Dr("closet",[n,...On("closet").filter(e=>e.name!==n.name)]),yt==="deploy"&&(ci(),Ee.custom=n,Gh(16))}function My(){let n=On("closet")[+ye("closet").value-1];n&&(el(n),Wh())}function by(){let n=jo();if(Ns(n),el(n),yt==="deploy"){ut("Saved. Use Training in the lobby creator to keep this formation.");return}let e=Cr(),t=Cr();e.list=[[-1,5,0,0]],t.list=[[4,5,0,0],[1,7,2,0]],Fn({solo:!0,run:crypto.randomUUID(),state:sl(0,7,5e3),turn:1,latest:1,code:"SOLO",names:["Training","Practice"],side:0,teams:[e,t],locked:[!1,!1],armies:[null,null]}),kd()}function Sy(){Mt.rate=Zh=+ye("fps").value==0?24:+ye("fps").value==1?40:60,Mt.potato=+ye("potato").value,oi=Mt.potato==="1",Mt.optimise=+ye("auto").value,Jh=Mt.optimise!=="0",Tr(Ri||oi,oi),Ct=!0}Object.assign(window,{act:Qv,refreshPrep:Kv,catalogue:ey,filterUnits:$h,starUnit:ty,recruit:ny,commandPanel:ly,selectBox:iy,subsetAll:hy,editSquad:sy,library:jd,restore:ay,keepArmy:ry,recall:oy,focusMode:cy,school:uy,setSchool:fy,careers:dy,archive:my,headline:py,social:Kd,react:xy,screening:_y,shareUnit:vy,importUnit:yy,dress:My,trial:by,graphics:Sy,desk:Yh,inspectUnit:Xv,markTime:qv,shareTime:Yv,step:Yd,light:Jv,cuts:Gv,jump:Wv,awards:Zv,closeBox:Bt,home:wa,account:Vh,ladder:Cd,guide:lv,joinBox:Id,rooms:Rd,creator:Wh,preferences:Ed,qualityToggle:cv,configure:Hh,createRoom:pv,changeMode:dv,openRoom:Xo,copyRoom:gv,login:hv,continueLogin:Ad,copyKey:fv,logout:uv,chooseFaction:vv,formationChange:yv,orderChange:Mv,undoArmy:Nd,redoArmy:Fd,eraseMode:bv,toolsBox:$o,switchFac:Gh,switchTeam:Od,mirrorTeam:Sv,chooseUnit:Ud,autoFill:wv,ordersBox:Dv,confirmBattle:kd,turnGroup:Tv,mirrorGroup:Av,gapGroup:Ev,copySquad:Cv,clearArmy:Rv,resetView:Iv,saveArmy:Pv,loadArmy:Lv,saveOrders:Uv,saveRecruit:Nv,worldMap:Bv,submitArmy:Fv,nextRound:Ov,results:qh,restart:Wd,toggle:Gd,seekTo:Nr,setSpeed:kv,setCamera:Ko,followUnit:zv,bars:Vv,freeView:Qo});wa();requestAnimationFrame(Xd);Mt.pdToken?ln("getUser").then(n=>{li=n,yt==="home"&&!yn.open&&(wa(),bd())}):bd();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
