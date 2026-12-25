// real squads (EA SPORTS FC 27 data); gaps and clubs without data get generated players
function squad(name,base){
  const real=(SQUADS[name]||'').split(';').filter(Boolean).map(v=>{const[n,p,r,a]=v.split('|');return{id:G.nid++,n,p:+p,r:+r,a:+a}});
  return[3,7,7,5].flatMap((c,p)=>{const have=real.filter(q=>q.p===p);return have.concat(Array.from({length:c-have.length},()=>mk(p,base)))});
}
// club strength shown and used for filling comes from the real best eleven
for(const k in DATA)DATA[k]=DATA[k].split(',').map(s=>{const i=s.lastIndexOf(' '),n=s.slice(0,i),r=(SQUADS[n]||'').split(';').map(v=>+v.split('|')[2]||0).sort((a,b)=>b-a).slice(0,11);return n+' '+(r[10]?Math.round(r.reduce((a,v)=>a+v,0)/11):s.slice(i+1))}).join(',');
const teamsOf=k=>DATA[k].split(',').map(s=>{const i=s.lastIndexOf(' '),n=s.slice(0,i);return{n,sq:squad(n,+s.slice(i+1))}});
const DATES=[2,4,6,8,10,12,15,17,20,21,23,24,26,27,29,30,33];
const HO='Silva Müller Rossi García Martin Smith Dubois Costa Weber Romano López Bernard Walker Santos Fischer Moreau Ricci Torres Hughes Keller Mendes Ferrari Navarro Petit Nguyễn Jansen Novak Diallo Sato Berg'.split(' ');
const TEN='Luca Marco João Leon Hugo Jack Pablo Noah Enzo Mateo Lukas Théo Harry Iker Nico Adam Rafael Omar Minh Sven'.split(' ');
const POS=['GK','DF','MF','FW'],KEY='ghe-hlv-v1';
const MENTAL=['1. Park the bus','2. Defensive','3. Balanced','4. Attacking','5. All-out attack'];
const FORM={
  '4-2-3-1':[4,2,3,1],
  '4-3-3':[4,3,3],
  '4-3-3 H':[4,1,2,3],
  '4-3-3 A':[4,2,1,3],
  '4-4-2':[4,4,2],
  '4-4-1-1':[4,4,1,1],
  '4-1-4-1':[4,1,4,1],
  '4-1-2-1-2':[4,1,2,1,2],
  '4-2-2-2':[4,2,2,2],
  '4-2-4':[4,2,4],
  '3-5-2':[3,5,2],
  '3-4-3':[3,4,3],
  '3-4-2-1':[3,4,2,1],
  '3-1-4-2':[3,1,4,2],
  '5-3-2':[5,3,2],
  '5-2-3':[5,2,3],
  '5-4-1':[5,4,1],
  '5-2-1-2':[5,2,1,2]
};
const FORM_POS={
  '4-2-3-1':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[35,51,2,'CDM'],[65,51,2,'CDM'],[20,31,2,'LM'],[50,31,2,'CAM'],[80,31,2,'RM'],[50,12,3,'ST']],
  '4-3-3':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[26,48,2,'CM'],[50,48,2,'CM'],[74,48,2,'CM'],[20,16,3,'LW'],[50,12,3,'ST'],[80,16,3,'RW']],
  '4-3-3 H':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[50,55,2,'CDM'],[30,41,2,'CM'],[70,41,2,'CM'],[20,16,3,'LW'],[50,12,3,'ST'],[80,16,3,'RW']],
  '4-3-3 A':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[33,51,2,'CM'],[67,51,2,'CM'],[50,32,2,'CAM'],[20,16,3,'LW'],[50,12,3,'ST'],[80,16,3,'RW']],
  '4-4-2':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[18,46,2,'LM'],[40,46,2,'CM'],[60,46,2,'CM'],[82,46,2,'RM'],[36,14,3,'ST'],[64,14,3,'ST']],
  '4-4-1-1':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[18,48,2,'LM'],[40,48,2,'CM'],[60,48,2,'CM'],[82,48,2,'RM'],[50,29,2,'CAM'],[50,12,3,'ST']],
  '4-1-4-1':[[50,88,0,'GK'],[16,70,1,'LB'],[38,70,1,'CB'],[62,70,1,'CB'],[84,70,1,'RB'],[50,55,2,'CDM'],[16,35,2,'LM'],[38,35,2,'CM'],[62,35,2,'CM'],[84,35,2,'RM'],[50,12,3,'ST']],
  '4-1-2-1-2':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[50,56,2,'CDM'],[30,42,2,'CM'],[70,42,2,'CM'],[50,28,2,'CAM'],[36,13,3,'ST'],[64,13,3,'ST']],
  '4-2-2-2':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[36,52,2,'CDM'],[64,52,2,'CDM'],[26,31,2,'CAM'],[74,31,2,'CAM'],[36,13,3,'ST'],[64,13,3,'ST']],
  '4-2-4':[[50,88,0,'GK'],[16,69,1,'LB'],[38,69,1,'CB'],[62,69,1,'CB'],[84,69,1,'RB'],[36,50,2,'CM'],[64,50,2,'CM'],[16,20,3,'LW'],[38,13,3,'ST'],[62,13,3,'ST'],[84,20,3,'RW']],
  '3-5-2':[[50,88,0,'GK'],[25,69,1,'CB'],[50,69,1,'CB'],[75,69,1,'CB'],[14,46,2,'LWB'],[35,50,2,'CDM'],[50,36,2,'CAM'],[65,50,2,'CDM'],[86,46,2,'RWB'],[36,14,3,'ST'],[64,14,3,'ST']],
  '3-4-3':[[50,88,0,'GK'],[25,69,1,'CB'],[50,69,1,'CB'],[75,69,1,'CB'],[16,46,2,'LM'],[39,46,2,'CM'],[61,46,2,'CM'],[84,46,2,'RM'],[20,17,3,'LW'],[50,12,3,'ST'],[80,17,3,'RW']],
  '3-4-2-1':[[50,88,0,'GK'],[25,69,1,'CB'],[50,69,1,'CB'],[75,69,1,'CB'],[16,49,2,'LM'],[39,49,2,'CM'],[61,49,2,'CM'],[84,49,2,'RM'],[34,27,3,'CAM'],[66,27,3,'CAM'],[50,11,3,'ST']],
  '3-1-4-2':[[50,88,0,'GK'],[25,70,1,'CB'],[50,70,1,'CB'],[75,70,1,'CB'],[50,55,2,'CDM'],[14,39,2,'LM'],[37,39,2,'CM'],[63,39,2,'CM'],[86,39,2,'RM'],[36,13,3,'ST'],[64,13,3,'ST']],
  '5-3-2':[[50,88,0,'GK'],[12,67,1,'LWB'],[31,70,1,'CB'],[50,70,1,'CB'],[69,70,1,'CB'],[88,67,1,'RWB'],[28,46,2,'CM'],[50,46,2,'CM'],[72,46,2,'CM'],[36,14,3,'ST'],[64,14,3,'ST']],
  '5-2-3':[[50,88,0,'GK'],[12,67,1,'LWB'],[31,70,1,'CB'],[50,70,1,'CB'],[69,70,1,'CB'],[88,67,1,'RWB'],[36,46,2,'CM'],[64,46,2,'CM'],[22,18,3,'LW'],[50,12,3,'ST'],[78,18,3,'RW']],
  '5-4-1':[[50,88,0,'GK'],[12,67,1,'LWB'],[31,70,1,'CB'],[50,70,1,'CB'],[69,70,1,'CB'],[88,67,1,'RWB'],[18,45,2,'LM'],[40,45,2,'CM'],[60,45,2,'CM'],[82,45,2,'RM'],[50,14,3,'ST']],
  '5-2-1-2':[[50,88,0,'GK'],[12,67,1,'LWB'],[31,70,1,'CB'],[50,70,1,'CB'],[69,70,1,'CB'],[88,67,1,'RWB'],[35,51,2,'CDM'],[65,51,2,'CDM'],[50,32,2,'CAM'],[36,14,3,'ST'],[64,14,3,'ST']]
};
const ROLES_BY_POS={
  0:['Goalkeeper','Sweeper Keeper'],
  1:['Defender','Fullback','Ball-Playing CB','Wingback'],
  2:['Box-to-Box','Deep Playmaker','Shadow Striker','Wide Midfielder'],
  3:['Advanced Forward','Inside Forward','Poacher','Target Forward']
};
const FOCUS_BY_POS={
  0:['Defend','Build-Up'],
  1:['Defend','Balanced','Attack'],
  2:['Build-Up','Balanced','Attack'],
  3:['Attack','Balanced']
};
const CLR=Object.fromEntries("Arsenal:ef0107,Man City:6cabdd,Liverpool:c8102e,Chelsea:034694,Man United:da291c,Aston Villa:670e36,Newcastle:241f20,Tottenham:132257,Brighton:0057b8,Bournemouth:b50e12,Nottingham Forest:dd0000,Crystal Palace:1b458f,Brentford:d20000,Everton:003399,Fulham:111111,Leeds:ffcd00,Sunderland:eb172b,Ipswich:0044a9,Coventry:59cbe8,Hull City:f5a12d,Real Madrid:ffffff,Barcelona:a50044,Atlético Madrid:cb3524,Villarreal:ffe667,Athletic Club:ee2523,Real Betis:00954c,Real Sociedad:0067b1,Celta Vigo:8ac3ee,Valencia:ee7b00,Sevilla:d81920,Osasuna:b50b2e,Getafe:005999,Rayo Vallecano:e53027,Espanyol:007fc8,Alavés:0761af,Elche:05642c,Levante:005a9c,Deportivo:1a5fb4,Málaga:0094d9,Racing Santander:00804a,Inter:0b3ea8,Napoli:12a0d7,Juventus:000000,AC Milan:fb090b,Roma:8e1f2f,Atalanta:1e71b8,Como:10528c,Lazio:87d8f7,Bologna:a21c26,Fiorentina:592c82,Torino:8a1e03,Udinese:222222,Genoa:ad2a2f,Sassuolo:00a752,Parma:fdd200,Cagliari:a4142b,Lecce:ffd700,Monza:e4002b,Venezia:e36f1e,Frosinone:ffd100,Bayern München:dc052d,Dortmund:fde100,RB Leipzig:dd0741,Leverkusen:e32221,Stuttgart:e30613,Frankfurt:e1000f,Hoffenheim:1961b5,Freiburg:5b0f14,Mainz:c3141e,M'gladbach:1b9e4b,Werder Bremen:1d9053,Augsburg:ba3733,Union Berlin:eb1923,Köln:ed1c24,Hamburg:0a3f86,Schalke 04:004d9d,Paderborn:005ca9,Elversberg:222222,Paris SG:004170,Marseille:2faee0,Monaco:e63031,Lille:e01e13,Lyon:14387f,Lens:ffd200,Strasbourg:009fe3,Rennes:e13327,Nice:c8102e,Toulouse:5b2b82,Brest:ed1c24,Paris FC:14284b,Lorient:f58025,Auxerre:1b4f9c,Angers:222222,Le Havre:79bce7,Troyes:0055a4,Le Mans:d4002a".split(',').map(x=>x.split(':')));
const ART={'First Division England':['#7a1f3d','ENG','M9 19V9h3v3h2V9h4v3h2V9h3v10z'],'First Division Spain':['#a8431a','ESP','M16 7l2 5 5-2-3 5 4 4h-6l-2 3-2-3H8l4-4-3-5 5 2z'],'First Division Italy':['#0d6b52','ITA','M8 20v-6a8 8 0 0116 0v6h-4v-6a4 4 0 00-8 0v6z'],'First Division Germany':['#2b2b33','GER','M6 20l7-11 3 5 3-4 7 10z'],'First Division France':['#1d3f8f','FRA','M16 6l8 7-8 8-8-8zM16 10l-3 3 3 3 3-3z']};

let G,tab='hub',pick='First Division England',live=null,lastResult=null,lastHurt=[],selSlot=0,sqMode='3d',tl='',utab='table',calMonth=null,calOpen=false;
let scr='menu',sel=null,nat=null,coach='',slot=1,SPD=1,THEME='purple',LANG='en',mtab='hub',talk=null,flg='',fpos=-1,q='';
try{SPD=+localStorage.getItem('ghe-hlv-spd')||1}catch(e){}
try{THEME=localStorage.getItem('ghe-hlv-theme')||'purple'}catch(e){}
try{LANG=localStorage.getItem('ghe-hlv-lang')||'en'}catch(e){}

const R=n=>Math.random()*n|0, $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const income=t=>{const o=t.sq.map(p=>p.r).sort((a,b)=>b-a).slice(0,11).reduce((s,r)=>s+r,0)/11;
  const[,start,ticket,merch]=[[85,150,3,60],[82,100,2.2,40],[80,80,1.5,25],[75,50,.8,15],[0,30,.4,8]].find(x=>o>=x[0]);return{start,ticket,merch}};
const value=p=>Math.max(.5,+Math.min(250,200*Math.pow(1.2,p.r-91)*(p.a<24?1.15:p.a<28?1.1:p.a<30?.85:p.a<32?.6:p.a<34?.35:.18)).toFixed(1));
const mk=(pos,base,a)=>({id:G.nid++,n:TEN[R(20)]+' '+HO[R(30)],p:pos,a:a||18+R(17),r:Math.max(55,Math.min(94,base+R(9)-4))});
const club=()=>G.L[G.me[0]].t[G.me[1]];
const rounds=()=>G.L[G.me[0]].fx.length;
const open=()=>{const m=rounds()/2;return G.round<4||(G.round>=m&&G.round<m+3)};
const fit=p=>p.fit??100;
const stamina=p=>60+p.id*7%35-(p.a>31?10:0);
const aid=p=>p.inj?`<svg width="16" height="14" viewBox="0 0 18 16" style="vertical-align:-2px;margin-left:3px" aria-label="Injured"><path d="M6 4V1.5h6V4" fill="none" stroke="#16a34a" stroke-width="2"/><rect x="1" y="3.5" width="16" height="12" rx="2" fill="#16a34a"/><path d="M7.5 6h3v2h2v3h-2v2h-3v-2h-2V8h2z" fill="#fff"/></svg>`:'';
const fitness=p=>p.ban>0?'Suspended':p.inj?`Out ${p.inj}`:Math.round(fit(p))+'%';
const key=n=>n>1?KEY+'-'+n:KEY;
const OLD_LG={"Premier League": "First Division England", "Championship": "Second Division England", "League One": "Third Division England", "La Liga": "First Division Spain", "Segunda División": "Second Division Spain", "Primera Federación": "Third Division Spain", "Serie A": "First Division Italy", "Serie B": "Second Division Italy", "Serie C": "Third Division Italy", "Bundesliga": "First Division Germany", "2. Bundesliga": "Second Division Germany", "3. Liga": "Third Division Germany", "Ligue 1": "First Division France", "Ligue 2": "Second Division France", "National": "Third Division France"};
const OLD_CUP={"FA Cup": "England Cup", "EFL Cup": "England League Cup", "Copa del Rey": "Spain Cup", "Coppa Italia": "Italy Cup", "DFB-Pokal": "Germany Cup", "Coupe de France": "France Cup", "Champions League": "First Europe Cup", "Europa League": "Second Europe Cup", "Conference League": "Third Europe Cup", "UCL · ": "EC1 · ", "UEL · ": "EC2 · ", "UECL · ": "EC3 · "};
const saved=n=>{try{let raw=localStorage.getItem(key(n));for(const[o,t]of Object.entries(OLD_LG))raw=raw&&raw.split(`"${o}"`).join(`"${t}"`);for(const[o,t]of Object.entries(OLD_CUP))raw=raw&&raw.split(o).join(t);const g=JSON.parse(raw);if(g&&!g.v){g.men++;g.v=2}if(g)g.slot=n;return g}catch(e){return null}};
const paint=t=>{THEME=t;document.documentElement.dataset.t=t;try{localStorage.setItem('ghe-hlv-theme',t)}catch(e){}};
paint(THEME);
const tone=n=>`--c:#${CLR[n]||'333333'}`;
PYR.forEach(p=>p.slice(1).forEach(k=>ART[k]=ART[p[0]]));
const lg=k=>{const[c,n,d]=ART[k];return`<svg width="26" height="30" viewBox="0 0 32 36" style="vertical-align:middle" role="img" aria-label="${k}"><path d="M16 1l14 6v19l-14 9-14-9V7z" fill="${c}" stroke="#d9c7ff" stroke-width="1.5"/><path d="${d}" fill="#fff" fill-rule="evenodd"/><text x="16" y="29" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">${n}</text></svg>`};

/* Calendar & Rest Days */
const DAY_MS=86400000;
const isoDate=ts=>{const d=new Date(ts);return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`};
const fmtDate=ts=>{const d=new Date(ts),m=d.getUTCMonth(),dy=d.getUTCDate(),y=d.getUTCFullYear();const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];if(LANG==='vi')return `${dy} Thg ${m+1}, ${y}`;if(LANG==='zh')return `${y}年${m+1}月${dy}日`;return `${M[m]} ${dy}, ${y}`};
function ensureCalendar(){
  if(!G.kc)G.kc=newKC();
  if(!G.date)G.date=Date.UTC(G.year,7,8);
  if(G.calV!==3)buildSeasonCalendar(G.calEvents);
}
function buildSeasonCalendar(old){
  const start=Date.UTC(G.year,7,8),evs=[],l=G.L[G.me[0]],me=G.me[1],inCup=G.cup.e.some((_,j)=>T(j)===club());
  const prev=(type,round)=>(old||[]).find(e=>e.done&&e.type===type&&e.round===round);
  const add=(ev,done)=>{const o=done&&prev(ev.type,ev.round);evs.push({...ev,iso:isoDate(ev.ts),done,res:o?o.res:null,outcome:o?o.outcome:undefined})};
  for(let r=0;r<rounds();r++){
    const ts=start+r*7*DAY_MS,d=DATES.indexOf(r);
    if(d>=0&&inCup&&(d>=G.cup.d||prev('ucl',r)))add({id:'ucl-'+r,type:'ucl',round:r,d,ts:ts-3*DAY_MS,title:`${euShort()} · ${stage(d)}`,opp:'EC1',home:true},d<G.cup.d);
    G.kc.forEach((c,j)=>{const i=c.r.indexOf(r);if(i>=0&&((inKC(c)&&i>=c.d&&!(i===c.d&&!myTie(c)))||prev('kc',r)))add({id:'kc-'+r,type:'kc',c:j,d:i,round:r,ts:ts-3*DAY_MS,title:`${c.name} · ${roundName(i)}`,opp:c.name,home:true},i<c.d)});
    const m=l.fx[r].find(x=>x.includes(me)),home=m[0]===me,opp=l.t[home?m[1]:m[0]].n;
    add({id:'lg-'+r,type:'league',round:r,ts,title:`${home?'vs':'@'} ${opp}`,opp,home},r<G.round);
  }
  G.calEvents=evs;G.calV=3;calMonth=null;
  const next=evs.find(e=>!e.done);G.date=old&&next?next.ts:start;
  if(G.cup.d>7)dropCup();
}
const eventFor=(isCup,j)=>G.calEvents.find(e=>!e.done&&(isCup==='kc'?e.type==='kc'&&e.c===j&&e.d===G.kc[j].d:isCup?e.type==='ucl'&&e.d===G.cup.d:e.type==='league'&&e.round===G.round));
function dropCup(){
  const c=G.cup,j=c.e.findIndex((_,i)=>T(i)===club());
  if(c.ties.flat().includes(j)||(c.d<10&&c.top?.includes(j)))return;
  G.calEvents=(G.calEvents||[]).filter(e=>e.type!=='ucl'||e.done);
}
function markCalendarEvent(target,scoreStr){
  if(target){target.done=true;target.res=scoreStr;const parts=String(scoreStr).match(/(\d+)\s*-\s*(\d+)/);if(parts){const homeGoals=+parts[1],awayGoals=+parts[2],clubGoals=target.home?homeGoals:awayGoals,oppGoals=target.home?awayGoals:homeGoals;target.outcome=clubGoals>oppGoals?'win':clubGoals<oppGoals?'loss':'draw'}}
}
function applyRestDay(days){
  ensureCalendar();
  const sq=club().sq;
  for(let d=0;d<days;d++){
    sq.forEach(p=>{
      if(p.inj){p.fit=Math.min(100,fit(p)+3.5)}
      else p.fit=Math.min(100,fit(p)+4.5);
    });
  }
  G.date+=days*DAY_MS;
  calMonth=null;
}
function advanceToNextMatch(){
  ensureCalendar();
  const next=G.calEvents.find(e=>!e.done);
  if(!next)return;
  const days=Math.max(0,Math.round((next.ts-G.date)/DAY_MS));
  if(days){G.lastRest=days;applyRestDay(days)}
  calMonth=null;
  G.news=`Match day: ${next.title} (${fmtDate(G.date)}). Play it or Quick sim from the Match tab.`;
  tab='match';
  save();render();
}
function stepOneDay(){
  ensureCalendar();
  const next=G.calEvents.find(e=>!e.done);
  if(next&&next.ts<=G.date){
    G.news=`${next.title} is today. Play it or Quick sim from the Match tab first.`;
    tab='match';
  } else {
    applyRestDay(1);
    G.lastRest=(G.lastRest||0)+1;
    G.news=`Advanced 1 day to ${fmtDate(G.date)}`;
  }
  save();render();
}

function save(){try{localStorage.setItem(key(G.slot||1),JSON.stringify(G))}catch(e){$('info').textContent=tr('Save blocked by browser')}}
function start(lgName,ci){
  G={nid:1,year:2026,L:{},me:[lgName,ci],form:'4-2-3-1',men:2,int:1,v:2,coach:coach.trim()||'Unnamed',slot,news:'',lastRest:4,roles:{},focuses:{}};
  for(const k in DATA)G.L[k]={t:teamsOf(k)};
  G.money=income(club()).start;
  lastResult=null;season();buildSeasonCalendar();save();render();
}
function schedule(l){
  const n=l.t.length;let a=[...Array(n).keys()].sort(()=>Math.random()-.5),f=[];
  for(let r=0;r<n-1;r++){f.push(Array.from({length:n/2},(_,i)=>r%2?[a[n-1-i],a[i]]:[a[i],a[n-1-i]]));a.splice(1,0,a.pop())}
  l.fx=f.concat(f.map(d=>d.map(([h,w])=>[w,h])));
  l.t.forEach(t=>Object.assign(t,{P:0,W:0,D:0,Lo:0,F:0,A:0,pt:0}));
}
function season(){G.round=0;for(const k in G.L)schedule(G.L[k]);newCup();G.kc=newKC()}
function addTiers(){
  for(const k in DATA){if(G.L[k])continue;const l=G.L[k]={t:teamsOf(k)};schedule(l);
    for(let r=0;r<G.round;r++)(l.fx[r]||[]).forEach(([h,a])=>record(l.t[h],l.t[a],sim(l.t[h],l.t[a]).g))}
}
function addCups(){
  if(G.kc)return;G.kc=newKC();G.calV=0;
  G.kc.forEach(c=>{while(c.d<c.r.length&&c.r[c.d]<G.round)kcDay(c)});
}
function promote(){
  const me=club(),next={},news=[];
  PYR.forEach(p=>{const tb=p.map(table);p.forEach((k,i)=>{
    const up=i?tb[i].slice(0,3):[],down=i<2?tb[i].slice(-3):[];
    const inc=[...(i<2?tb[i+1].slice(0,3):[]),...(i?tb[i-1].slice(-3):[])];
    next[k]=G.L[k].t.filter(t=>!up.includes(t)&&!down.includes(t)).concat(inc);
    if(up.includes(me))news.push(`Promoted to ${p[i-1]}`);
    if(down.includes(me))news.push(`Relegated to ${p[i+1]}`);
  })});
  for(const k in next){G.L[k].t=next[k];const i=next[k].indexOf(me);if(i>=0)G.me=[k,i]}
  return news.join('');
}
function tire(starters){
  const lvl=G.int??1,ids=new Set(starters.map(p=>p.id)),sq=club().sq;
  let healthy=sq.filter(p=>!p.inj).length;
  sq.forEach(p=>{
    if(!ids.has(p.id))return;
    const drain=[10,17,26][lvl]*(1.45-stamina(p)/155)*(1-bonus()[5]*.04);
    p.fit=Math.max(35,Math.min(100,fit(p)-drain));
    if(!p.inj&&healthy>13&&Math.random()<[.004,.009,.02][lvl]+Math.max(0,72-p.fit)*.0038){
      p.inj=1+R(5);healthy--;lastHurt.push({id:p.id,n:p.n,dur:p.inj});
    }
  });
  return lastHurt.length?'. Injured: '+lastHurt.map(x=>`${x.n} (${x.dur} ${x.dur===1?'match':'matches'})`).join(', '):'';
}
function recoverySession(){
  const me=club();if(!me)return;
  me.sq.forEach(p=>{p.fit=Math.min(100,fit(p)+(p.inj?6:12))});
  G.lastRest=(G.lastRest||0)+1;
  G.news=`Recovery session complete: squad fitness boosted (+12%)`;
  save();render();
}
function formSlots(f){return (FORM_POS[f]||FORM_POS['4-2-3-1']).map(([, ,s])=>s)}
const morale=p=>p.mood??60,moraleMod=p=>Math.round((morale(p)-60)/15);
function addMorale(p,d){p.mood=Math.max(0,Math.min(100,morale(p)+d))}
const moraleText=p=>{const v=morale(p);return`${v>=80?say('😄 Rất vui','😄 Very happy','😄 非常开心'):v>=65?say('🙂 Vui','🙂 Happy','🙂 开心'):v>=50?say('😐 Bình thường','😐 Content','😐 一般'):v>=30?say('🙁 Không vui','🙁 Unhappy','🙁 不开心'):say('😠 Bất mãn','😠 Very unhappy','😠 非常不满')} (${v}/100)`};
function xi(t){
  const mine=t===club(),f=FORM_POS[mine?G.form:'4-2-3-1']||FORM_POS['4-2-3-1'],slots=f.map(x=>x[2]);
  const pool=t.sq.filter(p=>!(p.ban>0)&&!(p.inj>0)&&!(mine&&p.off)).sort((a,b)=>b.r-a.r);
  if(mine&&G.line&&G.line.length===11){
    const take=id=>{const i=pool.findIndex(p=>p.id===id);return i>=0?pool.splice(i,1)[0]:null};
    const got=G.line.map(id=>take(id));
    return slots.map((q,i)=>{const p=got[i]||take(pool.find(x=>x.p===q)?.id)||pool.shift();return p?{...p,slot:q,r:p.r-(p.p===q?0:10)-Math.round(Math.max(0,85-fit(p))*.18)+moraleMod(p)}:null}).filter(Boolean);
  }
  const out=[];
  slots.forEach((q,i)=>{const j=pool.findIndex(p=>p.p===q);if(j>=0)out[i]={...pool.splice(j,1)[0],slot:q}});
  const rest=pool.concat(mine?t.sq.filter(p=>p.off&&!p.inj&&!(p.ban>0)):[]);
  slots.forEach((q,i)=>{if(!out[i]&&rest.length){const p=rest.shift();out[i]={...p,slot:q,r:p.r-10}}});
  if(mine)out.forEach(p=>{if(p)p.r+=moraleMod(p)-Math.round(Math.max(0,85-fit(p))*.18)});
  return out.filter(Boolean);
}
const power=t=>xi(t).reduce((s,p)=>s+p.r,0)/11;
const MEN_ATT=[.60,.80,1,1.18,1.34];
const MEN_DEF=[.70,.85,1,1.16,1.34];
const FORM_MOD={
  '4-2-3-1':{att:1,def:1,mid:1.01},
  '4-3-3':{att:1.04,def:.97,mid:1.01},
  '4-3-3 H':{att:1.01,def:1.02,mid:1.02},
  '4-3-3 A':{att:1.07,def:.94,mid:1.01},
  '4-4-2':{att:1.02,def:1,mid:.98},
  '4-4-1-1':{att:1,def:1.02,mid:1.01},
  '4-1-4-1':{att:.97,def:1.04,mid:1.02},
  '4-1-2-1-2':{att:1.05,def:.96,mid:1.03},
  '4-2-2-2':{att:1.04,def:.99,mid:1},
  '4-2-4':{att:1.12,def:.89,mid:.93},
  '3-5-2':{att:1.01,def:.98,mid:1.04},
  '3-4-3':{att:1.07,def:.93,mid:1.01},
  '3-4-2-1':{att:1.05,def:.96,mid:1.02},
  '3-1-4-2':{att:1.03,def:.95,mid:1.04},
  '5-3-2':{att:.94,def:1.07,mid:.99},
  '5-2-3':{att:1.01,def:1.03,mid:.95},
  '5-4-1':{att:.9,def:1.11,mid:1},
  '5-2-1-2':{att:.97,def:1.06,mid:1}
};
const counterMult=(myM,opM)=>(myM<=1&&opM>=3)?1+.05*(opM-myM-1):1;
const aiMentality=(ownPw,oppPw,isHome)=>{
  const diff=ownPw+(isHome?3.2:0)-oppPw;
  if(diff<=-12)return 0;
  if(diff<=-5)return 1;
  if(diff<5)return 2;
  if(diff<12)return 3;
  return isHome?4:3;
};
const roleFocusMod=(p,isMine)=>{
  if(!isMine)return{att:1,def:1,goalW:1,astW:1};
  const role=(G.roles&&G.roles[p.id])||ROLES_BY_POS[p.slot][0];
  const focus=(G.focuses&&G.focuses[p.id])||FOCUS_BY_POS[p.slot][0];
  let att=1,def=1,goalW=1,astW=1;
  if(focus==='Attack'){att+=.08;def-=.05;goalW+=.28}
  if(focus==='Defend'){att-=.06;def+=.09;goalW-=.18}
  if(focus==='Build-Up'){att+=.02;astW+=.3}
  if(role==='Poacher'||role==='Advanced Forward'){goalW+=.4;astW-=.1;att+=.02}
  if(role==='Inside Forward'||role==='Shadow Striker'){goalW+=.3;att+=.04}
  if(role==='Target Forward'){goalW+=.15;astW+=.2;att+=.02}
  if(role==='Deep Playmaker'){astW+=.45;att+=.03}
  if(role==='Box-to-Box'){att+=.03;def+=.04;goalW+=.15;astW+=.15}
  if(role==='Wingback'){att+=.05;def-=.03;astW+=.25}
  if(role==='Fullback'||role==='Defender'){def+=.06;goalW-=.2}
  if(role==='Ball-Playing CB'){astW+=.2;att+=.02}
  if(role==='Sweeper Keeper'){def+=.04;astW+=.15}
  return{att,def,goalW:Math.max(.2,goalW),astW:Math.max(.2,astW)};
};
function simMinutes(S,ev,startMin,endMin,active,carded,sentOff,boostSide=-1,boostEnd=0,boostVal=0){
  for(let min=startMin;min<=endMin;min++)for(let s=0;s<2;s++){
    const me=S[s],op=S[1-s],on=active[s],opp=active[1-s],isMine=me.isMine;
    if(!on.length)continue;
    const manpower=Math.max(.48,on.length/11),oppManpower=Math.max(.48,opp.length/11);
    const pwMod=(s===boostSide&&min<=boostEnd)?boostVal:0;
    const opMod=(1-s===boostSide&&min<=boostEnd)?boostVal:0;
    const redPenMe=(11-on.length)*4.5,redPenOp=(11-opp.length)*4.5;
    const pwDiff=((me.pw+pwMod)-redPenMe+(s?0:3.2))-((op.pw+opMod)-redPenOp);
    const manFac=Math.pow(manpower/oppManpower,.45);
    const fm=me.fm||FORM_MOD['4-2-3-1'],ofm=op.fm||FORM_MOD['4-2-3-1'];
    const ch=Math.min(.95,.12*Math.exp(pwDiff/22)*MEN_ATT[me.m]*MEN_DEF[op.m]*counterMult(me.m,op.m)*(1+(me.cb[0]+me.cb[2]+me.cb[3])*.01)*(1-op.cb[4]*.02)*((me.attMod*fm.att)/(op.defMod*ofm.def))*(fm.mid/ofm.mid)*manFac);
    if(Math.random()<ch){
      const w=on.flatMap(p=>{const i=me.x.findIndex(q=>q.id===p.id);const gw=i>=0&&me.mods[i]?me.mods[i].goalW:1;return Array(Math.max(1,Math.round([0,1,3,6][p.slot]*gw))).fill(p)}),p=w[R(w.length)]||on[0];
      const goal=Math.random()<.12*(1+me.cb[1]*.03);let as=null;
      if(goal&&Math.random()<.75){const v=on.flatMap(q=>q.id===p.id?[]:(()=>{const i=me.x.findIndex(z=>z.id===q.id);const aw=i>=0&&me.mods[i]?me.mods[i].astW:1;return Array(Math.max(1,Math.round([0,2,5,3][q.slot]*aw))).fill(q)})());as=v[R(v.length)]}
      ev.push({min,s,id:p.id,aid:as&&as.id,n:p.n,goal})}
    // Cards and injuries remove the affected player from the active match simulation.
    const cardCh=isMine?.008+[0,.003,.008][G.int??1]:.011;
    if(Math.random()<cardCh&&on.length>7){
      const candidates=on.filter(p=>p.slot!==0&&!carded[s].has(p.id));
      const vp=candidates[R(candidates.length)];
      if(vp){
        carded[s].add(vp.id);
        if(Math.random()<.09){ev.push({min,s,id:vp.id,n:vp.n,type:'red',goal:false});sentOff[s].add(vp.id);active[s]=active[s].filter(p=>p.id!==vp.id)}
        else ev.push({min,s,id:vp.id,n:vp.n,type:'yellow',goal:false});
      }
    }else if(Math.random()<(isMine?[.0012,.0022,.004][G.int??1]:.0015)){
      const candidates=on.filter(p=>p.slot!==0),ip=candidates[R(candidates.length)];
      if(ip){ev.push({min,s,id:ip.id,n:ip.n,type:'inj',dur:1+R(4),goal:false});active[s]=active[s].filter(p=>p.id!==ip.id)}
    }
  }
}
function sim(h,a){
  const raw=[h,a].map(t=>{
    const isMine=t===club(),x=xi(t);
    const mods=x.map(p=>roleFocusMod(p,isMine));
    const attMod=x.length?mods.reduce((s,m)=>s+m.att,0)/x.length:1;
    const defMod=x.length?mods.reduce((s,m)=>s+m.def,0)/x.length:1;
    const fm=FORM_MOD[isMine?G.form:'4-2-3-1']||FORM_MOD['4-2-3-1'];
    return{t,isMine,x,mods,attMod,defMod,fm,pw:power(t),cb:isMine?bonus():[0,0,0,0,0,0]};
  });
  const S=raw.map((s,i)=>({...s,m:s.isMine?G.men:aiMentality(s.pw,raw[1-i].pw,i===0)}));
  const ev=[],active=S.map(x=>x.x.slice()),sentOff=[new Set(),new Set()],carded=[new Set(),new Set()];
  simMinutes(S,ev,1,90,active,carded,sentOff);
  const shots=[0,1].map(s=>Math.max(ev.filter(e=>e.s===s).length,3+R(5)));
  const p0=Math.round(Math.max(28,Math.min(72,50+(S[0].pw-S[1].pw)*1.4+(S[0].m-S[1].m)*2.2+(S[0].fm.mid-S[1].fm.mid)*120+R(9)-4)));
  return{S,ev,g:[0,1].map(s=>ev.filter(e=>e.s===s&&e.goal).length),shots,poss:[p0,100-p0]};
}
function record(h,a,[x,y]){[[h,x,y],[a,y,x]].forEach(([t,f,g])=>{t.P++;t.F+=f;t.A+=g;if(f>g){t.W++;t.pt+=3}else if(f===g){t.D++;t.pt++}else t.Lo++})}
const table=k=>[...G.L[k].t].sort((a,b)=>b.pt-a.pt||(b.F-b.A)-(a.F-a.A)||b.F-a.F);
function others(r){for(const k in G.L){const l=G.L[k];(l.fx[r]||[]).forEach(([h,a])=>{if(k===G.me[0]&&(h===G.me[1]||a===G.me[1]))return;const m=sim(l.t[h],l.t[a]);applyMatchEvents(m);record(l.t[h],l.t[a],m.g)})}}

/* Domestic cups */
const LANDS=['England','Spain','Italy','Germany','France'],SOLO=[3,9,14,19,25,31];
const CUPS=[[['England Cup',[13,18,22,25,28,32]],['England League Cup',[1,3,7,11,16,19]]],[['Spain Cup',SOLO]],[['Italy Cup',SOLO]],[['Germany Cup',SOLO]],[['France Cup',SOLO]]];
const land=()=>PYR.findIndex(p=>p.includes(G.me[0]));
const team=([k,i])=>G.L[k].t[i],isMe=([k,i])=>k===G.me[0]&&i===G.me[1];
const kcStage=c=>c.alive.length>32?'Round 1':c.alive.length>16?'Round of 32':c.alive.length>8?'Round of 16':['Quarter-final','Semi-final','Final'][c.alive.length>4?0:c.alive.length>2?1:2];
const roundName=d=>['Round 1','Round of 32','Round of 16','Quarter-final','Semi-final','Final'][d];
function draw(c){
  const a=[...c.alive].sort(()=>Math.random()-.5),n=a.length>32?a.length-32:a.length/2;
  c.pairs=Array.from({length:n},(_,i)=>[a[2*i],a[2*i+1]]);c.byes=a.slice(2*n);
}
function newKC(){return CUPS[land()].map(([name,r])=>{const c={name,r,d:0,win:null,alive:PYR[land()].flatMap(k=>G.L[k].t.map((_,i)=>[k,i]))};draw(c);return c})}
const myTie=c=>c.pairs.find(p=>p.some(isMe));
const inKC=c=>c.alive.some(isMe);
const kcDue=()=>(G.kc||[]).findIndex(c=>c.d<c.r.length&&G.round>=c.r[c.d]&&myTie(c));
function kcDay(c,myWinner){
  if(!myWinner&&G.calEvents){const j=G.kc.indexOf(c);G.calEvents=G.calEvents.filter(e=>e.done||e.type!=='kc'||e.c!==j||e.d!==c.d)}
  const w=c.pairs.map(p=>{if(myWinner&&p.some(isMe))return myWinner;const m=sim(team(p[0]),team(p[1]));applyMatchEvents(m);const[x,y]=m.g;return x>y?p[0]:y>x?p[1]:p[R(2)]});
  c.alive=w.concat(c.byes);c.d++;
  if(c.alive.length===1){c.win=team(c.alive[0]).n;if(isMe(c.alive[0])){G.money+=15;(G.won=G.won||[]).push(c.name);addTrophy(c.name)}}
  else draw(c);
  if(!inKC(c)&&G.calEvents){const j=G.kc.indexOf(c);G.calEvents=G.calEvents.filter(e=>e.done||e.type!=='kc'||e.c!==j)}
}
const kcPanel=c=>`<p><b>${c.win?esc(c.win)+' won':kcStage(c)}</b></p><p>${inKC(c)?'You are still in':'You are out'}</p>${(c.win?[]:c.pairs.slice(0,16)).map(p=>`<div class="row ${p.some(isMe)?'me':''}"><span data-no-tr>${esc(team(p[0]).n)} v ${esc(team(p[1]).n)}</span></div>`).join('')}`;
const euName=()=>G.cup.name||'First Europe Cup',euShort=()=>({'Second Europe Cup':'EC2','Third Europe Cup':'EC3'})[euName()]||'EC1';
const compName=()=>G.cup.due?`${euName()}, ${stage(G.cup.d)}`:kcDue()>=0?`${G.kc[kcDue()].name}, ${kcStage(G.kc[kcDue()])}`:`${G.me[0]}, Matchday ${G.round+1}`;

/* European cups */
const EUROPA='Braga 76,PAOK 74,Ferencváros 72,Dinamo Zagreb 74,Young Boys 72,Basel 73,Genk 74,Anderlecht 73,AZ 75,Twente 74,Midtjylland 73,Rangers 73,Panathinaikos 74,Viktoria Plzeň 72,Sturm Graz 72,Malmö 70,Bodø/Glimt 74,Ludogorets 70,Beşiktaş 75,Union SG 75,Sparta Praha 73,Utrecht 72,Lech Poznań 70,Legia 69,AEK 74,Maccabi 68';
const CONF='Rapid Wien 70,Hajduk Split 70,Shamrock Rovers 62,APOEL 66,Omonia 67,Jagiellonia 68,Raków 69,Brøndby 70,AGF 66,Gent 71,Vitória SC 71,Servette 69,Lugano 69,Hearts 70,Aberdeen 66,Molde 68,Rosenborg 67,AIK 66,Häcken 67,HJK 62,Partizan 67,CSKA Sofia 66,FCSB 68,CFR Cluj 66,Qarabağ 72,Sheriff 64,Larnaca 64,Celje 65,Slovan 67,Zrinjski 63,Riga 62';

const stage=d=>{if(d<8)return LANG==='vi'?`Vòng phân hạng ${d+1}/8`:LANG==='zh'?`联赛阶段 ${d+1}/8`:`League phase ${d+1}/8`;if(d>15)return LANG==='vi'?'Chung kết':LANG==='zh'?'决赛':'Final';const names=LANG==='vi'?['Play-off loại trực tiếp','Vòng 16 đội','Tứ kết','Bán kết']:LANG==='zh'?['淘汰赛附加赛','16强','四分之一决赛','半决赛']:['Knockout play-off','Round of 16','Quarter-final','Semi-final'];const nm=names[(d-8)>>1];return LANG==='vi'?`${nm}, lượt ${d%2+1}`:LANG==='zh'?`${nm} · 第${d%2+1}回合`:`${nm}, leg ${d%2+1}`};
const T=j=>{const[k,i]=G.cup.e[j];return k==='X'?G.cup.x[i]:G.L[k].t[i]};
function newCup(){
  const rank=(a,b)=>PYR.flatMap(p=>G.L[p[0]].t.map((t,i)=>[p[0],i,Math.max(...t.sq.map(x=>x.r))+t.sq.reduce((s,x)=>s+x.r,0)/22]).sort((x,y)=>y[2]-x[2]).slice(a,b).map(x=>[x[0],x[1]]));
  G.ucl=G.ucl||rank(0,4);G.uel=G.uel||rank(4,6);G.uecl=G.uecl||rank(6,7);
  G.won=[];
  G.cup=buildCup(G.uel.some(isMe)?1:G.uecl.some(isMe)?2:0);
}
const EU_NAMES=['First Europe Cup','Second Europe Cup','Third Europe Cup'],euId=v=>v.slice(0,v.lastIndexOf(' '));
function buildCup(n0){
  const q=[G.ucl,G.uel,G.uecl][n0],hold=G.hold||[[],[],[]];
  // foreign title holders go first; the other lists only top up a short pool
  const seen=new Set(hold.flatMap((h,i)=>i===n0?[]:h.map(euId)));
  const pool=[...hold[n0],...[EURO,EUROPA,CONF][n0].split(','),...CONF.split(','),...EUROPA.split(',')].filter(v=>!seen.has(euId(v))&&seen.add(euId(v)));
  const x=pool.slice(0,36-q.length).map(v=>{const i=v.lastIndexOf(' ');return{n:v.slice(0,i),sq:squad(v.slice(0,i),+v.slice(i+1))}});
  const e=[...q,...x.map((t,i)=>['X',i])],n=e.length,a=[...Array(n).keys()].sort(()=>Math.random()-.5),fx=[];
  for(let r=0;r<8;r++){fx.push(Array.from({length:n/2},(_,i)=>(r+i)%2?[a[n-1-i],a[i]]:[a[i],a[n-1-i]]));a.splice(1,0,a.pop())}
  return{name:EU_NAMES[n0],d:0,due:false,e,x,fx,st:e.map(()=>({P:0,pt:0,gd:0,f:0})),ties:[],agg:{},win:null};
}

/* Season end: finish every cup, including the ones the player is not in */
function euWinners(){
  const mine=G.cup,cal=G.calEvents;G.calEvents=null;
  const win=EU_NAMES.map((name,i)=>{
    if(mine.name===name)G.cup=mine;else if(G.ucl)G.cup=buildCup(i);else return null;
    while(G.cup.d<17&&!G.cup.win)cupDay();
    const j=G.cup.e.findIndex((_,j)=>T(j).n===G.cup.win);
    return G.cup.e[j][0]==='X'?[EURO,EUROPA,CONF].join(',').split(',').find(v=>euId(v)===G.cup.win):T(j);
  });
  G.cup=mine;G.calEvents=cal;return win;
}
function kcWinners(){
  return CUPS.map((cups,l)=>cups.map(([name,r],n)=>{
    let c=l===land()?G.kc[n]:null;
    if(!c){c={name,r,d:0,win:null,alive:PYR[l].flatMap(k=>G.L[k].t.map((_,i)=>[k,i]))};draw(c)}
    while(c.alive.length>1)kcDay(c);
    return PYR[l].flatMap(k=>G.L[k].t).find(t=>t.n===c.win);
  }));
}
/* Per country: top 4 to C1, 2 places for C2 (cup winner first), 1 for C3 (league cup winner first).
   Title holders are extra: C1 and C2 winners play C1, the C3 winner plays C2. */
function qualify(tables,cups,eu){
  const q=[new Set,new Set,new Set],hold=[[],[],[]],has=t=>q.some(s=>s.has(t));
  eu.forEach((w,i)=>{const to=i===2?1:0;if(typeof w==='string')hold[to].push(w);else if(w)q[to].add(w)});
  tables.forEach((tb,l)=>{
    tb.slice(0,4).forEach(t=>{q[1].delete(t);q[0].add(t)});
    const fill=(s,n,w)=>[...new Set(w?[w,...tb]:tb)].filter(t=>!has(t)).slice(0,n).forEach(t=>s.add(t));
    fill(q[1],2,cups[l][0]);fill(q[2],1,cups[l][1]);
  });
  return{q,hold};
}
const cupGames=()=>{const c=G.cup;return c.d<8?c.fx[c.d]:c.ties.map(([a,b])=>c.d<16&&c.d%2?[b,a]:[a,b])};
const myCup=()=>cupGames().find(m=>m.some(j=>T(j)===club()));
const cupTable=()=>G.cup.st.map((v,j)=>({...v,j})).sort((a,b)=>b.pt-a.pt||b.gd-a.gd||b.f-a.f);
function simPens(){let a=0,b=0;for(let i=0;i<5;i++){if(Math.random()<.76)a++;if(Math.random()<.76)b++}while(a===b){if(Math.random()<.74)a++;if(Math.random()<.74)b++}return[a,b]}
function cupScore(h,a,[x,y]){const c=G.cup;if(c.d<8)[[h,x,y],[a,y,x]].forEach(([j,f,g])=>{const v=c.st[j];v.P++;v.f+=f;v.gd+=f-g;v.pt+=f>g?3:f===g?1:0});else{c.agg[h]=(c.agg[h]||0)+x;c.agg[a]=(c.agg[a]||0)+y}}
function cupDay(mine){const c=G.cup;
  cupGames().forEach(([h,a])=>{if(!mine||h!==mine[0]){const m=sim(T(h),T(a));applyMatchEvents(m);cupScore(h,a,m.g)}});
  if(c.d===7){const s=cupTable().map(v=>v.j);c.top=s.slice(0,8);c.ties=Array.from({length:8},(_,i)=>[s[23-i],s[8+i]]);c.agg={}}
  else if(c.d>7&&(c.d%2||c.d===16)){const w=c.ties.map(([a,b])=>{const d=(c.agg[a]||0)-(c.agg[b]||0);return d>0?a:d<0?b:R(2)?a:b});
    if(c.d===16){c.win=T(w[0]).n;if(T(w[0])===club())addTrophy(euName());G.news+=`. ${c.win} won the ${euName()}`}
    else c.ties=c.d===9?w.map((j,i)=>[j,c.top[7-i]]):Array.from({length:w.length/2},(_,i)=>[w[i],w[w.length-1-i]]);
    c.agg={}}
  if(!mine&&G.calEvents)G.calEvents=G.calEvents.filter(e=>e.done||e.type!=='ucl'||e.d!==c.d);
  c.d++;c.due=false;
  if(c.d>7&&G.calEvents)dropCup();
}
function cupCheck(){const c=G.cup;(G.kc||[]).forEach(k=>{while(k.d<k.r.length&&G.round>=k.r[k.d]&&!myTie(k))kcDay(k)});while(!c.due&&c.d<17&&G.round>=DATES[c.d]){if(myCup())c.due=true;else cupDay()}}
function nextGame(forceCup=null){const j=kcDue();if(!G.cup.due&&j>=0)return myTie(G.kc[j]).map(team);const useCup=forceCup===null?!!G.cup.due:!!forceCup;if(useCup)return myCup().map(T);const l=G.L[G.me[0]];const fixture=l.fx[G.round].find(m=>m.includes(G.me[1]));if(!fixture)throw new Error('No league fixture available for the current round');return fixture.map(i=>l.t[i])}

// career-mode style: morale follows role, playing time, results and form; OVR grows from match XP by age
const XP_UP=20;
const squadRole=p=>p.role??(r=>r<11?2:r<18?1:0)([...club().sq].sort((a,b)=>b.r-a.r).indexOf(p));
const ageRate=a=>a<=21?1.6:a<=24?1.2:a<=28?.7:a<=31?.4:0;
function playerForm(p,l,result){
  addMorale(p,result+Math.min(5,l.g*2+l.a+(l.v>=7.5?1:l.v<6.5?-2:0))+(squadRole(p)?1:2));
  p.pot=potential(p); // fix the ceiling before OVR moves
  if(p.r>=p.pot)return;
  p.xp=(p.xp||0)+Math.max(0,l.v-6.2)*ageRate(p.a)*(morale(p)>=65?1.2:morale(p)<50?.8:1);
  if(p.xp<XP_UP)return;
  p.xp-=XP_UP;p.r++;mail(p.n,say('Tôi đang tiến bộ','I am improving','我在进步'),say(`Nhờ phong độ trên sân, OVR của tôi đã tăng lên ${p.r}.`,`My form on the pitch has raised my OVR to ${p.r}.`,`凭借场上表现，我的能力值升至 ${p.r}。`));
}
// healthy players left out lose morale according to the role they expect
function benched(ids,result){
  club().sq.forEach(p=>{if(ids.has(p.id)||p.inj||p.ban||p.from)return;
    const role=squadRole(p);if(role<2&&morale(p)<=40)return; // only key players get angry from benching
    addMorale(p,[0,-1,-3][role]+(ctEnd(p)<=G.year+1?-1:0)+Math.min(0,result))});
}
// season review: potential rises or falls with the season's average rating
function reviewPotential(p){
  const t=p.st;if(!t||t.m<15)return;
  const avg=t.sum/t.m;p.pot=potential(p);
  if(avg>=7.3&&p.a<=27)p.pot=Math.min(94,p.pot+2);else if(avg<6.4)p.pot=Math.max(p.r,p.pot-1);
}
function addStats(m,side){
  const x=m.S[side].x,f=m.g[side],ag=m.g[1-side],avg=x.reduce((t,p)=>t+p.r,0)/x.length;
  const list=x.concat(m.out||[]).map(q=>{
    const n=k=>m.ev.filter(e=>e.s===side&&e.goal&&e[k]===q.id).length,g=n('id'),a=n('aid'),back=q.slot<2;
    let v=6.4+(q.r-avg)*.03+g+a*.6+Math.sign(f-ag)*.3+Math.random()*.8-.4;
    if(back)v+=ag?-.15*ag:.5;
    return{id:q.id,g,a,cs:back&&!ag?1:0,v:Math.max(4,Math.min(10,v))}});
  const best=Math.max(...list.map(l=>l.v)),result=Math.sign(f-ag);
  benched(new Set(list.map(l=>l.id)),result);
  list.forEach(l=>{const p=club().sq.find(y=>y.id===l.id);if(!p)return;
    const t=p.st||(p.st={m:0,g:0,a:0,cs:0,mom:0,sum:0});
    t.m++;t.g+=l.g;t.a+=l.a;t.cs+=l.cs;t.sum+=l.v;if(l.v===best)t.mom++;playerForm(p,l,result)});
}
function applyMatchEvents(m){
  // Injuries and suspensions are measured in matches, not calendar days.
  m.S.forEach(side=>side.t.sq.forEach(p=>{if(p.ban>0)p.ban=Math.max(0,p.ban-1);if(p.inj>0)p.inj=Math.max(0,p.inj-1)}));
  m.ev.forEach(e=>{
    if(!['yellow','red','inj'].includes(e.type))return;
    const p=m.S[e.s].t.sq.find(x=>x.id===e.id);if(!p)return;
    if(e.type==='yellow'){
      p.yc=(p.yc||0)+1;
      if(p.yc>=5){p.yc=0;p.ban=Math.max(p.ban||0,1);e.suspension=true}
    }else if(e.type==='red')p.ban=Math.max(p.ban||0,1);
    else p.inj=Math.max(p.inj||0,e.dur||2);
  });
}
function canSellFromSquad(squad,p){
  if(!p||p.from||squad.length<=15)return false;
  const minimum=[2,5,5,3],count=squad.filter(x=>x.p===p.p).length;
  return count>minimum[p.p];
}
function commitQuick(h,a,m,isCup,m2){
  const home=h===club(),mySide=home?0:1;
  lastHurt=[];
  applyMatchEvents(m);
  m.ev.forEach(e=>{
    if(e.type==='inj'&&e.s===mySide){
      const p=club().sq.find(x=>x.id===e.id);
      if(p&&!lastHurt.some(x=>x.id===p.id))lastHurt.push({id:p.id,n:p.n,dur:Math.max(p.inj||0,e.dur||2)});
    }
  });
  addStats(m,mySide);trainYouth();
  ensureCalendar();const ev=eventFor(isCup,m2),kc=isCup==='kc'?G.kc[m2]:null,kcLabel=kc?`${kc.name} · ${kcStage(kc)}`:'';
  const d=isCup==='kc'?G.kc[m2].d:isCup?G.cup.d:G.round,diff=(m.g[0]-m.g[1])*(home?1:-1);
  let pen=null,agg=null,cupNote='';
  if(kc){
    const p=myTie(kc),mineIdx=isMe(p[0])?0:1;
    let won=diff>0;
    if(!diff){pen=simPens();won=(pen[0]>pen[1])===home}
    kcDay(kc,p[won?mineIdx:1-mineIdx]);
    if(!won)cupNote=`You are out of the ${kc.name}.`;
  }else if(isCup){
    const[hj,aj]=m2;cupScore(hj,aj,m.g);
    if(d>7&&(d%2||d===16)){
      const tA=G.cup.agg[hj]||0,tB=G.cup.agg[aj]||0;agg=[tA,tB];
      if(tA===tB)pen=simPens();
    }
    cupDay(m2);
    if(d>7&&(d%2||d===16)&&!G.cup.win&&!myCup())cupNote=`You are out of the ${euName()}.`;
  }else{
    record(h,a,m.g);others(G.round);G.round++;aiDeal();aiDeal();aiOfferMe();
  }
  markCalendarEvent(ev,`${m.g[0]} - ${m.g[1]}`);
  const restDays=G.lastRest||0;G.lastRest=0;
  const bonus=+((isCup?(diff>0?3:diff?.5:1):(diff>0?1.5:diff?0:.5))+(home?income(club()).ticket:0)+(isCup?0:tvMoney()/rounds())).toFixed(1);
  const costs=+(bonus*OPS+(isCup?0:weekly()*52/1000/rounds())).toFixed(1);
  G.money=+(G.money+bonus-costs).toFixed(1);
  const hurtStr=tire(m.S[home?0:1].x);
  G.news=`${h.n} ${m.g[0]} - ${m.g[1]} ${a.n}`+hurtStr+`. Wages and running costs: -€${costs}M`;
  let seasonEnd=null;
  if(!isCup&&G.round===rounds()){
    const year=G.year,pos=table(G.me[0]).indexOf(club())+1;
    seasonEnd={year,pos,...endSeason()};
  }else{cupCheck();playerMails()}
  lastResult={
    isCup,cupStageIdx:d,compLabel:kc?kcLabel:isCup?`${euName()} · ${stage(d)}`:`${G.me[0]} · Matchday ${d+1}`,
    venueTxt:home?'Home':'Away',hName:h.n,aName:a.n,hPw:power(h).toFixed(1),aPw:power(a).toFixed(1),
    g:m.g,agg,pen,outcome:diff>0?'win':diff<0?'loss':'draw',
    scorers:[0,1].map(s=>m.ev.filter(e=>e.s===s&&e.goal).map(e=>({min:e.min,n:e.n}))),
    poss:m.poss,shots:m.shots,bonus,restDays,hurt:[...lastHurt],cupNote,seasonEnd
  };
  save();
}
function play(watch){
  ensureCalendar();
  const j=kcDue(),isCup=G.cup.due?true:j>=0?'kc':false,m2=isCup==='kc'?j:isCup?myCup():null,ev=eventFor(isCup,m2);
  if(ev&&ev.ts>G.date){const days=Math.round((ev.ts-G.date)/DAY_MS);G.lastRest=days;applyRestDay(days)}
  const[h,a]=nextGame(isCup),m=sim(h,a);
  if(watch){watchMatch(h,a,m,isCup,m2);return}
  commitQuick(h,a,m,isCup,m2);render();
}
/* TV money per season (EUR M) and the squad cost ratio, modelled on the Premier League's 2026/27 rule */
const tvMoney=()=>{const d=PYR[land()].indexOf(G.me[0]);return d?[0,20,6][d]:land()?90:150};
const inEurope=()=>!!G.cup&&G.cup.e.some((_,j)=>T(j)===club());
// expected football revenue: home tickets, shirts and products, TV, then a typical prize and win money
const revenue=()=>{const i=income(club()),d=PYR[land()].indexOf(G.me[0]);return Math.round(i.ticket*rounds()/2+i.merch+tvMoney()+[90,35,18][d])};
// yearly wages plus transfer fees spread over 5 years (sales count against them)
const squadCost=()=>weekly()*52/1000+board().spent/5;
const costRatio=()=>Math.round(squadCost()/revenue()*100);
const spendRoom=max=>Math.max(0,Math.round((max/100*revenue()-squadCost())*5));
// the same rule, shown to the player as money: what is allowed, used and still affordable
const spendMax=max=>Math.max(0,Math.round(spendRoom(max)+board().spent));
function spendNote(max){const used=board().spent,left=spendRoom(max),now=Math.round(Math.max(0,Math.min(left,G.money)));
  if(costRatio()>max)return say('Đang vượt mức: hãy bán bớt cầu thủ lương cao','Over the limit: sell some high earners','超出限额：请出售高薪球员');
  return say(`đã tiêu €${used}M · mua ngay được €${now}M`,`spent €${used}M · can spend €${now}M now`,`已支出 €${used}M · 现在可支出 €${now}M`)}

/* Board objectives: set once per season from the club's strength rank in its league */
const say=(vi,en,zh)=>LANG==='vi'?vi:LANG==='zh'?zh:en;
const best11=t=>t.sq.map(q=>q.r).sort((a,b)=>b-a).slice(0,11).reduce((a,v)=>a+v,0);
function newBoard(){const ts=G.L[G.me[0]].t,n=ts.length,rank=ts.filter(t=>best11(t)>best11(club())).length;
  const tier=rank<2?0:rank<6?1:rank<n/2?2:3,pos=[2,4,Math.floor(n/2),n-3][tier];
  const must=[['pos',pos],['scr',inEurope()?70:85],...(tier===0?[['trophy',1]]:[])];
  const opt=[[['league'],['europe']],[['cup'],['pos',2]],[['cup'],['youth',1]],[['pos',Math.floor(n/2)],['youth',1]]][tier];
  return{y:G.year,tier,must,opt,spent:0,promoted:0}}
const board=()=>{if(G.trust==null)G.trust=60;
  if(!G.board||G.board.y!==G.year){G.board=newBoard();mail(boardName(),say('Yêu cầu mùa này','This season’s objectives','本赛季目标'),taskLines(G.board.must)+`\n${say('Thưởng thêm','Bonus','额外目标')}:\n`+taskLines(G.board.opt))}
  G.board.must=G.board.must.map(t=>t[0]==='spend'?['scr',inEurope()?70:85]:t);return G.board};
function addSpend(v){const b=board();b.spent=+(b.spent+v).toFixed(1)}
const wonNow=()=>history().filter(t=>t.y===G.year).map(t=>t.c);
function met([k,v],pos){const b=board(),w=wonNow();
  return k==='pos'?pos<=v:k==='scr'?costRatio()<=v:k==='trophy'?w.length>=v:k==='league'?w.includes(G.me[0]):k==='europe'?w.includes(euName()):
    k==='cup'?w.some(c=>G.kc.some(x=>x.name===c)):b.promoted>=v}
function taskText([k,v]){return{
  pos:say(`Kết thúc giải trong top ${v}`,`Finish in the top ${v}`,`联赛排名进入前 ${v}`),
  scr:say(`Tiền mua cầu thủ mùa này: tối đa €${spendMax(v)}M`,`Transfer spending this season: up to €${spendMax(v)}M`,`本赛季引援预算：最多 €${spendMax(v)}M`),
  trophy:say('Giành ít nhất 1 danh hiệu','Win at least one trophy','至少赢得一座奖杯'),
  league:say('Vô địch giải quốc nội','Win the league','赢得联赛冠军'),
  europe:say(`Vô địch ${euName()}`,`Win the ${euName()}`,`赢得 ${euName()}`),
  cup:say('Vô địch một cúp trong nước','Win a domestic cup','赢得一项国内杯赛'),
  youth:say('Đôn ít nhất 1 cầu thủ từ học viện','Promote at least one academy player','至少提拔一名青训球员')}[k]}
// required tasks move the board's trust both ways, optional ones only pay a bonus
function reviewBoard(pos){const b=board(),failed=b.must.filter(t=>!met(t,pos)).length,extra=b.opt.filter(t=>met(t,pos)).length;
  const prize=[20,14,8,5][b.tier]*extra;
  G.trust=Math.max(0,Math.min(100,G.trust+(failed?-20*failed:15)+5*extra));
  G.money=+(G.money+prize-(failed&&G.money>0?G.money*.25:0)).toFixed(1);
  G.lastBoard={y:G.year,failed,extra,prize};
  mail(boardName(),G.trust<=SACK_AT?say('Chấm dứt hợp đồng','Your contract is terminated','解除合同'):failed?say('Chúng tôi thất vọng','We are disappointed','我们很失望'):say('Một mùa giải tốt','A good season','出色的赛季'),
    `${taskLines(b.must,pos)}\n${taskLines(b.opt,pos)}\n${say('Niềm tin','Trust','信任度')}: ${G.trust}/100`);
  G.news+=failed?say(`. Ban lãnh đạo: trượt ${failed} yêu cầu bắt buộc, cắt 25% ngân sách`,`. Board: ${failed} required objective(s) missed, budget cut by 25%`,`。董事会：${failed} 项必须目标未完成，预算削减 25%`)
    :say(`. Ban lãnh đạo hài lòng${prize?`, thưởng €${prize}M`:''}`,`. The board is satisfied${prize?`, bonus €${prize}M`:''}`,`。董事会很满意${prize?`，奖金 €${prize}M`:''}`)}
function boardView(){const b=board(),now=table(G.me[0]).indexOf(club())+1,r=G.lastBoard;
  const list=(tasks,title)=>`<div class="tile"><h2 data-no-tr>${title}</h2>${tasks.map(t=>{const ok=met(t,now),note=t[0]==='pos'?say(`đang hạng ${now}`,`now ${now}`,`当前第 ${now}`):t[0]==='scr'?spendNote(t[1]):'';
    return`<div class="row" data-no-tr><span>${ok?'✅':'⬜'} ${taskText(t)}</span><small>${note}</small></div>`}).join('')}</div>`;
  return`<div class="tile" data-no-tr><h2>${say('Yêu cầu của ban lãnh đạo','Board objectives','董事会目标')} · ${seasonLabel(G.year)}</h2><p>${say('Niềm tin','Trust','信任度')}: <b>${G.trust}/100</b></p><div style="height:8px;background:var(--line);border-radius:4px"><div style="height:8px;border-radius:4px;width:${G.trust}%;background:${G.trust<35?'var(--bad)':G.trust<60?'var(--warn)':'var(--good)'}"></div></div>
  ${r?`<p><small>${say('Mùa trước','Last season','上赛季')} ${seasonLabel(r.y)}: ${r.failed?say(`trượt ${r.failed} yêu cầu`,`${r.failed} missed`,`${r.failed} 项未完成`):say('đạt mọi yêu cầu bắt buộc','all required objectives met','必须目标全部完成')}</small></p>`:''}</div>
  <div class="hub">${list(b.must,say('Bắt buộc','Required','必须完成'))}${list(b.opt,say('Không bắt buộc (có thưởng)','Optional (bonus)','可选（有奖励）'))}</div>`}

/* Trophy room */
const seasonLabel=y=>`${y}/${String(y+1).slice(2)}`;
// cups already won this season in an older save are picked up from G.won
const history=()=>G.hist||(G.hist=(G.won||[]).map(c=>({y:G.year,c,club:club().n})));
function addTrophy(c){const h=history();if(h.some(t=>t.y===G.year&&t.c===c))return;h.push({y:G.year,c,club:club().n});
  mail(boardName(),say('Chúc mừng danh hiệu','Congratulations on the trophy','祝贺夺冠'),say(`Đội đã vô địch ${c}. Làm tốt lắm!`,`We won the ${c}. Brilliant work!`,`我们赢得了 ${c}。干得漂亮！`))}
function trophyView(){const h=history();
  if(!h.length)return'<div class="tile"><h2>Trophy room</h2><p>No trophies yet.</p></div>';
  const group=(k)=>[...new Set(h.map(t=>t[k]))].map(v=>[v,h.filter(t=>t[k]===v)]);
  return`<div class="tile"><h2>Trophy room</h2><p>🏆 ${h.length}</p></div><div class="hub">
  <div class="tile"><h2>By competition</h2>${group('c').sort((a,b)=>b[1].length-a[1].length).map(([c,l])=>`<div class="row"><span>🏆 <b data-no-tr>${esc(c)}</b> × ${l.length}</span><small data-no-tr>${l.map(t=>seasonLabel(t.y)).join(', ')}</small></div>`).join('')}</div>
  <div class="tile"><h2>By season</h2>${group('y').sort((a,b)=>b[0]-a[0]).map(([y,l])=>`<p><b>${seasonLabel(y)}</b> <small data-no-tr>${esc(l[0].club)}</small></p>${l.map(t=>`<div class="row"><span data-no-tr>🏆 ${esc(t.c)}</span></div>`).join('')}`).join('')}</div></div>`;
}
function endSeason(){
  const merch=+(income(club()).merch*(1-OPS)).toFixed(1);G.money=+(G.money+merch).toFixed(1);G.news+=`. Shirt and product sales: €${merch}M`;
  for(let r=G.round;r<rounds();r++)others(r);
  if(table(G.me[0])[0]===club())addTrophy(G.me[0]);
  reviewBoard(table(G.me[0]).indexOf(club())+1);
  const pos=table(G.me[0]).indexOf(club())+1,prize=Math.max(10,110-pos*5)*[1,.4,.2][PYR.find(p=>p.includes(G.me[0])).indexOf(G.me[0])];
  const got=+(prize*(1-OPS)).toFixed(1);G.money=+(G.money+got).toFixed(1);
  const eu=euWinners(),cups=kcWinners(),tables=PYR.map(p=>table(p[0]));
  const left=loansBack();G.line=null;delete G.mp;
  if(left.length)G.news+=say(`. Hết hợp đồng, đã rời đội: ${left.join(', ')}`,`. Out of contract and gone: ${left.join(', ')}`,`。合同到期离队：${left.join('、')}`);
  for(const k in G.L)G.L[k].t.forEach(t=>{const own=t===club();t.sq.forEach(p=>{if(own)reviewPotential(p);const cap=p.pot=potential(p);p.a++;delete p.pat;p.fit=100;p.inj=0;delete p.st;delete p.seen;delete p.promise;delete p.mood;delete p.angry;p.r=Math.min(cap,p.r+(p.a>31?-R(4):own?(p.a<24?R(2):0):p.a<24?R(4):R(3)-1))});
    t.sq=t.sq.map(p=>p.a>36?mk(p.p,p.r-6,18):p)});
  const moved=promote();if(moved)G.news+=`. ${moved}`;
  const{q,hold}=qualify(tables,cups,eu),ref=t=>{for(const k in G.L){const i=G.L[k].t.indexOf(t);if(i>=0)return[k,i]}};
  [G.ucl,G.uel,G.uecl]=q.map(s=>[...s].map(ref));G.hold=hold;
  ageYouth();delete G.pool;delete G.offers;delete G.inOffers;delete G.found;G.year++;season();G.calEvents=null;buildSeasonCalendar();
  if(G.trust<=SACK_AT)G.jobs=jobOffers();
  return{prize:got,left};
}

/* Sacking: low board trust ends the job, weaker clubs make offers */
const SACK_AT=20;
function jobOffers(){
  const mine=club(),max=power(mine);
  const all=Object.keys(G.L).flatMap(k=>G.L[k].t.map((t,i)=>({k,i,t,pw:power(t)}))).filter(c=>c.t!==mine).sort((a,b)=>b.pw-a.pw);
  let pool=all.filter(c=>c.pw<max).slice(0,15);
  if(pool.length<3)pool=all.slice(-3); // already at the weakest clubs
  return pool.sort(()=>Math.random()-.5).slice(0,3).map(c=>[c.k,c.i]);
}
function takeJob(n){
  G.me=[...G.jobs[n]];G.trust=50;
  for(const k of ['jobs','board','youth','staff','offers','inOffers','found','pool','mail','mp','midY'])delete G[k];
  G.line=null;G.roles={};G.focuses={};G.money=income(club()).start;talk=null;lastResult=null;tab='hub';
  season();G.calEvents=null;buildSeasonCalendar();
  G.news=say(`Bạn đã nhận dẫn dắt ${club().n}`,`You are now in charge of ${club().n}`,`你已接手 ${club().n}`);
  save();render();
}
function jobsView(){
  const se=lastResult?.seasonEnd;
  return`<div class="hub" data-no-tr><div class="tile"><h2>${say('Bạn đã bị sa thải','You have been sacked','你已被解雇')}</h2><p>${say('Niềm tin của ban lãnh đạo đã cạn. Hãy chọn một lời mời để tiếp tục.','The board lost trust in you. Pick an offer to continue.','董事会对你失去信任。请选择一份邀请继续。')}</p>${se?`<p><small>${say('Mùa vừa rồi bạn xếp hạng','You finished','上赛季排名')} ${se.pos}</small></p>`:''}
  ${G.jobs.map(([k,i],n)=>{const t=G.L[k].t[i];return`<div class="row"><span><b>${esc(t.n)}</b> <small>${esc(tr(k))} · ${say('sức mạnh','strength','实力')} ${Math.round(power(t))}</small></span><button onclick="takeJob(${n})">${say('Nhận việc','Accept','接受')}</button></div>`}).join('')}</div></div>`;
}

/* Inbox: board reports and player requests */
let mailSel=null;
const mails=()=>G.mail||(G.mail=[]);
function mail(from,title,body,extra){const m=mails();m.unshift({id:G.nid++,from,title,body,date:G.date,...extra});if(m.length>40)m.pop()}
const boardName=()=>say('Ban lãnh đạo','The board','董事会');
function taskLines(tasks,pos){return tasks.map(t=>`${pos?met(t,pos)?'✅':'❌':'•'} ${taskText(t)}`).join('\n')}
// called after every league or cup match that does not end the season
function playerMails(){
  G.mp=(G.mp||0)+1;
  const sq=club().sq.filter(p=>!p.from),best=[...sq].sort((a,b)=>b.r-a.r).slice(0,18),played=p=>p.st?.m||0;
  sq.forEach(p=>{
    p.seen??=G.mp-1;
    const pr=p.promise;if(!pr)return;
    if(p.inj||p.ban){pr.until++;return}
    if(played(p)>=pr.need){delete p.promise;addMorale(p,10);mail(p.n,say('Cảm ơn thầy','Thank you, boss','谢谢教练'),say('Thầy đã giữ lời. Tinh thần của tôi +10.','You kept your word. My morale +10.','你信守了承诺。我的士气 +10。'))}
    else if(G.mp>=pr.until){delete p.promise;addMorale(p,-10);mail(p.n,say('Tôi muốn ra đi','I want to leave','我想离队'),say('Thầy đã hứa cho tôi ra sân nhưng không giữ lời. Tinh thần của tôi -10.','You promised me minutes and did not deliver. My morale -10.','你承诺让我出场却没有兑现。我的士气 -10。'),{act:'sell',pid:p.id})}
  });
  const angry=sq.find(p=>morale(p)<30&&p.angry!==G.year);
  if(angry){angry.angry=G.year;mail(angry.n,say('Tôi muốn ra đi','I want to leave','我想离队'),say('Tôi không còn vui ở đây. Xin hãy bán tôi.','I am no longer happy here. Please sell me.','我在这里不开心。请把我卖掉。'),{act:'sell',pid:angry.id})}
  const ending=best.find(p=>ctEnd(p)<=G.year+1&&p.asked!==G.year);
  if(G.round>=3&&ending){ending.asked=G.year;mail(ending.n,say('Hợp đồng của tôi','About my contract','关于我的合同'),say('Hợp đồng của tôi hết hạn cuối mùa này. Nếu không gia hạn, tôi sẽ rời đội.','My contract ends this season. Without a renewal I will leave.','我的合同本赛季到期。不续约我就离队。'),{act:'renew',pid:ending.id})}
  const bench=best.slice(0,15).find(p=>!p.inj&&!p.ban&&!p.promise&&p.wanted!==G.year&&G.mp-p.seen>=6&&played(p)<(G.mp-p.seen)*.4);
  if(bench){bench.wanted=G.year;mail(bench.n,say('Tôi muốn được ra sân','I want to play','我想上场'),say(`Tôi mới ra sân ${played(bench)}/${G.mp-bench.seen} trận. Thầy có cho tôi cơ hội không?`,`I have played ${played(bench)} of ${G.mp-bench.seen} matches. Will you give me a chance?`,`${G.mp-bench.seen} 场比赛我只踢了 ${played(bench)} 场。能给我机会吗？`),{act:'minutes',pid:bench.id})}
  if(G.round===rounds()>>1&&G.midY!==G.year){G.midY=G.year;
    const now=table(G.me[0]).indexOf(club())+1,check=board().must.filter(t=>t[0]!=='trophy'),ok=check.every(t=>met(t,now));
    mail(boardName(),ok?say('Giữa mùa: làm tốt lắm','Mid-season: good work','赛季中期：表现出色'):say('Giữa mùa: chúng tôi lo ngại','Mid-season: we are concerned','赛季中期：我们很担心'),`${say('Đang đứng hạng','Current position','当前排名')} ${now}.\n${taskLines(check,now)}`)}
}
function answerMail(id,yes){
  const m=mails().find(x=>x.id===id),p=club().sq.find(x=>x.id===m.pid);if(!p)return;
  if(yes){p.promise={need:(p.st?.m||0)+3,until:(G.mp||0)+5};m.done=say('Bạn đã hứa: cho đá 3 trong 5 trận tới.','You promised 3 appearances in the next 5 matches.','你承诺接下来 5 场让他出场 3 次。')}
  else{m.done=say('Bạn đã từ chối.','You said no.','你拒绝了。');mail(p.n,say('Tôi muốn ra đi','I want to leave','我想离队'),say('Vậy xin hãy bán tôi.','Then please sell me.','那请把我卖掉吧。'),{act:'sell',pid:p.id})}
  save();render();
}
function mailView(){
  const list=mails(),m=list.find(x=>x.id===mailSel)||list[0];
  if(!m)return`<div class="tile" data-no-tr><h2>${say('Hộp thư','Inbox','收件箱')}</h2><p>${say('Chưa có thư. Thư sẽ đến khi bạn thi đấu.','No mail yet. It arrives as you play.','暂无邮件，比赛后会收到。')}</p></div>`;
  if(!m.read){m.read=1;save()}
  const p=m.pid&&club().sq.find(x=>x.id===m.pid);
  const acts=m.done?`<p><small>${esc(m.done)}</small></p>`:!m.act?'':!p?`<p><small>${say('Cầu thủ không còn trong đội.','This player has left the squad.','该球员已离队。')}</small></p>`
    :m.act==='minutes'?`<div class="row"><button onclick="answerMail(${m.id},1)">${say('Hứa cho ra sân','Promise minutes','承诺出场')}</button><button onclick="answerMail(${m.id},0)">${say('Từ chối','Say no','拒绝')}</button></div>`
    :m.act==='renew'?`<button onclick="tab='market';negotiate(${p.id})">${say('Đàm phán hợp đồng','Negotiate contract','谈判合同')}</button>`
    :`<button onclick="sell(${p.id})" ${open()?'':'disabled'}>${open()?say('Bán cầu thủ','Sell player','出售球员'):say('Chờ kỳ chuyển nhượng','Transfer window closed','转会窗口已关闭')}</button>`;
  return`<div class="hub mailbox" data-no-tr><div class="tile"><h2>${esc(m.title)}</h2><small>${esc(m.from)} · ${fmtDate(m.date)}</small><p class="mail-body">${esc(m.body)}</p>${acts}</div>
  <div class="tile mail-list">${list.map(x=>`<button class="${x===m?'on':''}" onclick="mailSel=${x.id};render()">${x.read?'':'● '}<b>${esc(x.title)}</b><small>${esc(x.from)}</small></button>`).join('')}</div></div>`;
}
const unread=()=>mails().filter(m=>!m.read).length;

/* Transfers & Contracts */
const ctEnd=p=>p.ct??(p.ct=G.year+1+p.id%4);
const ROLES=['Backup','Rotation','Key player'],wage=p=>p.w??Math.round(105*Math.pow(1.12,p.r-82));
const weekly=()=>Math.round(club().sq.reduce((t,p)=>t+wage(p),0)+staff().reduce((t,c)=>t+c.stars*c.stars*4,0)+(G.youth?.lv||1)*20),OPS=.2;
function deal(p,from,to,fee,type){(G.deals=G.deals||[]).unshift({n:p.n,from,to,fee:+fee.toFixed(1),type});G.deals.length=Math.min(G.deals.length,30)}
function aiDeal(){if(!open())return;const all=Object.values(G.L).flatMap(l=>l.t).filter(t=>t!==club()),a=all[R(all.length)],b=all[R(all.length)];if(a===b)return;
  const p=a.sq[R(a.sq.length)],out=b.sq.filter(x=>x.p===p.p).sort((x,y)=>x.r-y.r)[0];if(!out)return;
  a.sq=a.sq.map(x=>x===p?mk(p.p,p.r-6,19):x);b.sq=b.sq.map(x=>x===out?p:x);deal(p,a.n,b.n,value(p),'Transfer')}
/* === PATCH 1: AI Incoming Offers === */
function pruneOffers(){
  if(!G||!G.inOffers||!G.inOffers.length)return;
  if(!open()){G.inOffers=[];return}
  const me=club();
  G.inOffers=G.inOffers.filter(o=>{
    const p=me.sq.find(x=>x.id===o.pid);
    return p&&!p.from&&canSellFromSquad(me.sq,p);
  });
}
function aiOfferMe(){
  pruneOffers();
  if(!open()||Math.random()>.28)return;
  G.inOffers=G.inOffers||[];
  if(G.inOffers.length>=3)return;
  const me=club();
  if(me.sq.length<=15)return;
  const cands=me.sq.filter(p=>!p.from&&!p.inj&&canSellFromSquad(me.sq,p)&&!G.inOffers.some(o=>o.pid===p.id));
  if(!cands.length)return;
  const p=cands[R(cands.length)];
  const buyers=Object.values(G.L).flatMap(l=>l.t).filter(t=>t!==me&&best11(t)>=best11(me)-80);
  if(!buyers.length)return;
  const b=buyers[R(buyers.length)],fee=+(value(p)*(.9+Math.random()*.35)).toFixed(1);
  G.inOffers.push({id:G.nid++,pid:p.id,pn:p.n,pos:p.p,r:p.r,from:b.n,fee});
  G.news=LANG==='vi'?`📩 ${b.n} đã trả €${fee}M để mua ${p.n}! Xem mục Chuyển nhượng hoặc Trang chủ.`:LANG==='zh'?`📩 ${b.n} 报价 €${fee}M 求购 ${p.n}！请在转会或主页查看。`:`📩 ${b.n} offered €${fee}M for ${p.n}! Check Transfers or Hub.`;
}
function acceptOffer(oid){
  pruneOffers();
  if(!open()){save();return render()}
  const o=(G.inOffers||[]).find(x=>x.id===oid);if(!o)return render();
  const me=club(),p=me.sq.find(x=>x.id===o.pid);
  if(!p||!canSellFromSquad(me.sq,p)){pruneOffers();save();return render()}
  me.sq=me.sq.filter(x=>x!==p);
  const t=Object.values(G.L).flatMap(l=>l.t).find(x=>x.n===o.from);if(t)t.sq.push(p);
  G.money=+(G.money+o.fee).toFixed(1);addSpend(-o.fee);deal(p,me.n,o.from,o.fee,'Transfer');
  G.line=null;pruneOffers();
  G.news=say(`Đã bán ${p.n} cho ${o.from} với giá €${o.fee}M`,`Sold ${p.n} to ${o.from} for €${o.fee}M`,`已将 ${p.n} 出售给 ${o.from}，转会费 €${o.fee}M`);
  save();render();
}
function rejectOffer(oid){G.inOffers=(G.inOffers||[]).filter(x=>x.id!==oid);save();render()}
function counterOffer(oid){
  pruneOffers();
  if(!open()){save();return render()}
  const o=(G.inOffers||[]).find(x=>x.id===oid);if(!o)return render();
  if(Math.random()<.55){o.fee=+(o.fee*1.15).toFixed(1);G.news=say(`${o.from} đã nâng giá hỏi mua ${o.pn} lên €${o.fee}M!`,`${o.from} raised bid for ${o.pn} to €${o.fee}M!`,`${o.from} 将对 ${o.pn} 的报价提高至 €${o.fee}M！`);}
  else{G.inOffers=G.inOffers.filter(x=>x.id!==oid);G.news=say(`${o.from} đã rút đề nghị €${o.fee}M cho ${o.pn}.`,`${o.from} withdrew their €${o.fee}M bid for ${o.pn}.`,`${o.from} 撤回了对 ${o.pn} 的 €${o.fee}M 报价。`);}
  save();render();
}
const offersHtml=()=>{pruneOffers();const list=G.inOffers||[];if(!list.length)return'';
  return`<div class="tile" style="grid-column:1/-1;border-color:var(--acc)"><h2>📩 ${say('Đề nghị mua cầu thủ','Incoming offers','转会报价')} (${list.length})</h2>`+
  list.map(o=>`<div class="row"><span><b data-no-tr>${esc(o.pn)}</b> (${POS[o.pos]} ${o.r}) · <span data-no-tr>${esc(o.from)}</span> → <b>€${o.fee}M</b></span><span><button class="go" onclick="acceptOffer(${o.id})">${say('Bán','Accept','接受')}</button><button onclick="counterOffer(${o.id})">+15%</button><button onclick="rejectOffer(${o.id})">${say('Từ chối','Reject','拒绝')}</button></span></div>`).join('')+`</div>`};
function buy(k,i,id){const t=G.L[k].t[i],p=t.sq.find(x=>x.id===id),cost=+(value(p)*1.15).toFixed(1);
  if(!open()||G.money<cost||club().sq.length>=28)return;
  G.money-=cost;addSpend(cost);t.sq=t.sq.filter(x=>x!==p);if(t.sq.filter(x=>x.p===p.p).length<[2,5,5,3][p.p])t.sq.push(mk(p.p,p.r-6,19));
  delete p.off;p.ct=G.year+4;deal(p,t.n,club().n,cost,'Transfer');club().sq.push(p);G.news=LANG==='vi'?`Đã chiêu mộ ${p.n} từ ${t.n} với giá €${cost}M`:LANG==='zh'?`已从 ${t.n} 签下 ${p.n}，转会费 €${cost}M`:`Signed ${p.n} from ${t.n} for €${cost}M`;save();render()}
function borrow(k,i,id){const t=G.L[k].t[i],p=t.sq.find(x=>x.id===id),fee=+(value(p)*.1).toFixed(1);
  if(!open()||G.money<fee||club().sq.length>=28)return;
  G.money-=fee;addSpend(fee);t.sq=t.sq.filter(x=>x!==p);t.sq.push(mk(p.p,p.r-6,19));p.from=[k,i];delete p.off;club().sq.push(p);deal(p,t.n,club().n,fee,'Loan');G.news=LANG==='vi'?`Đã mượn ${p.n} từ ${t.n} với phí €${fee}M`:LANG==='zh'?`已从 ${t.n} 租借 ${p.n}，租借费 €${fee}M`:`Loaned ${p.n} from ${t.n} for €${fee}M`;save();render()}
function sell(id){const me=club(),p=me.sq.find(x=>x.id===id);
  if(!p||!open()||!canSellFromSquad(me.sq,p))return;
  const targets=PYR.flatMap(p=>G.L[p[0]].t).filter(t=>t&&t!==me);
  if(!targets.length)return;
  const t=targets[R(targets.length)],fee=value(p);
  me.sq=me.sq.filter(x=>x!==p);G.line=null;pruneOffers();t.sq.push(p);G.money+=fee;addSpend(-fee);deal(p,me.n,t.n,fee,'Transfer');G.news=LANG==='vi'?`Đã bán ${p.n} sang ${t.n} với giá €${fee}M`:LANG==='zh'?`已将 ${p.n} 出售至 ${t.n}，转会费 €${fee}M`:`Sold ${p.n} to ${t.n} for €${fee}M`;save();render()}
function lend(id){const me=club(),p=me.sq.find(x=>x.id===id);
  if(!p||!open()||!canSellFromSquad(me.sq,p))return;
  const all=Object.values(G.L).flatMap(l=>l.t).filter(t=>t!==me),t=all[R(all.length)];me.sq=me.sq.filter(x=>x!==p);G.line=null;pruneOffers();(G.out=G.out||[]).push({p,to:t.n});deal(p,me.n,t.n,0,'Loan');save();render()}
function loansBack(){const me=club();me.sq.filter(p=>p.from).forEach(p=>{const[k,i]=p.from;delete p.from;G.L[k].t[i].sq.push(p)});
  me.sq=me.sq.filter(p=>!p.from);(G.out||[]).forEach(o=>{o.p.r=Math.min(94,o.p.r+R(3));me.sq.push(o.p)});G.out=[];const left=[];me.sq=me.sq.map(p=>{if(ctEnd(p)>G.year+1)return p;left.push(p.n);return mk(p.p,p.r-10,18)});
  return left}
function negotiate(id){const p=club().sq.find(x=>x.id===id),rank=[...club().sq].sort((a,b)=>b.r-a.r).indexOf(p),role=rank<11?2:rank<18?1:0;
  talk={id,wage:wage(p),bonus:+(value(p)*.04).toFixed(1),years:3,role,need:{wage:Math.round(wage(p)*(p.a<24?1.3:p.a>31?1.05:1.18)),bonus:+(value(p)*.07).toFixed(1),years:p.a<24?5:p.a>31?2:4,role},msg:'I am listening. What is your offer?'};mtab='contracts';render()}
function offer(){const p=club().sq.find(x=>x.id===talk.id),n=talk.need;talk.wage=Math.max(1,Number.isFinite(+talk.wage)?+talk.wage:1);talk.bonus=Math.max(0,Number.isFinite(+talk.bonus)?+talk.bonus:0);const cost=+(talk.bonus+Math.max(0,talk.wage-wage(p))*.052).toFixed(1);
  if(G.money<cost){talk.msg='Your budget cannot cover this offer.';return render()}
  const score=.6*Math.min(1.3,talk.wage/n.wage)+.25*Math.min(1.3,talk.bonus/n.bonus)+.15-.05*Math.abs(talk.years-n.years)-.15*Math.max(0,n.role-talk.role);
  if(score>=.99){G.money-=cost;p.w=talk.wage;p.ct=G.year+talk.years;p.role=talk.role;addMorale(p,10);G.news=LANG==='vi'?`Đã gia hạn ${p.n} đến ${p.ct}`:LANG==='zh'?`已续约 ${p.n} 至 ${p.ct}`:`Renewed ${p.n} until ${p.ct}`;talk=null;save();return render()}
  p.pat=(p.pat??3)-1;if(p.pat<=0){p.nogo=G.year;G.news=LANG==='vi'?`${p.n} đã chấm dứt đàm phán`:LANG==='zh'?`${p.n} 已结束谈判`:`${p.n} ended the talks`;talk=null}else if(score>=.82){n.wage=Math.round(n.wage*.97);talk.msg=LANG==='vi'?`Sát rồi. Tôi muốn €${n.wage}K/tuần, thưởng €${n.bonus}M, ${n.years} năm (${tr(ROLES[n.role])}).`:LANG==='zh'?`很接近了。我想要 €${n.wage}K/周，奖金 €${n.bonus}M，${n.years}年（${tr(ROLES[n.role])}）。`:`Close. I want €${n.wage}K/wk, €${n.bonus}M bonus, ${n.years}y (${ROLES[n.role]}).`}else talk.msg='That offer is far too low.';save();render()}

/* Live 2D Match (FM-style Top-Down Stadium) with Live Tactics & Substitutions */
function watchMatch(h,a,m,isCup,m2){
  const home=h===club(),mySide=home?0:1;
  const W=1040,H=560,PX=160,PY=30,PW=720,PH=432;
  const clubCode=n=>{const ws=n.replace(/[^A-Za-z0-9 ]/g,'').trim().split(/\s+/);return(ws.length>1?ws.map(w=>w[0]).join(''):n).toUpperCase().slice(0,3)||'CLB'};
  const shortName=n=>{const p=String(n||'').trim().split(/\s+/);return p.length>1?p[0][0]+'. '+p.slice(1).join(' '):p[0]||''};
  const normHex=hx=>{const s=String(hx||'').replace('#','');return s.length===6?'#'+s:'#2563eb'};
  const hexRgb=hx=>{const s=normHex(hx).slice(1);return[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]};
  const lum=hx=>{const[r,g,b]=hexRgb(hx);return(r*299+g*587+b*114)/1000};
  const colorDist=(a_,b_)=>{const x=hexRgb(a_),y=hexRgb(b_);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
  let hKit=normHex(CLR[h.n]||'e11d48'),aKit=normHex(CLR[a.n]||'f8fafc');
  if(colorDist(hKit,aKit)<115)aKit=lum(hKit)>140?'#1e3a8a':'#f8fafc';
  const kitCfg=[
    {bg:hKit,txt:lum(hKit)>148?'#0f172a':'#f8fafc',rim:lum(hKit)>148?'#0f172a':'#ffffff',gk:colorDist(hKit,'#facc15')<120?'#22d3ee':'#facc15'},
    {bg:aKit,txt:lum(aKit)>148?'#0f172a':'#f8fafc',rim:lum(aKit)>148?'#0f172a':'#ffffff',gk:colorDist(aKit,'#34d399')<120?'#fb923c':'#34d399'}
  ];
  const hCode=clubCode(h.n),aCode=clubCode(a.n);
  let subsLeft=5,pickedOut=null,shoutCd=0,shoutEnd=0,shoutBoost=0,paused=false,min=0,secFrac=0,acc=0,last=0,speed=SPD;
  let carrierId=null,carrierSide=-1,highlightName='',highlightUntil=0,highlightColor='#fff',goalFlashUntil=0,goalRipple=null;
  const trail=[];
  const bench=club().sq.filter(p=>!p.inj&&!(p.ban>0)&&!m.S[mySide].x.some(x=>x.id===p.id)).sort((x,y)=>y.r-x.r);
  live={stop:false};const me=live,g=[0,0];
  $('nav').innerHTML='';
  $('view').innerHTML=`<div class="fm-stage">
    <div id="sc" class="fm-hud">
      <span class="fm-team" data-no-tr><i class="fm-swatch" style="background:${hKit}"></i>${esc(hCode)}</span>
      <span id="fmScore" class="fm-score" data-no-tr>0 - 0</span>
      <span class="fm-team" data-no-tr>${esc(aCode)}<i class="fm-swatch" style="background:${aKit}"></i></span>
      <span id="fmClock" class="fm-clock" data-no-tr>00:00</span>
    </div>
    <div id="goalFlash" class="fm-goal-flash"></div>
    <canvas id="cv" width="${W}" height="${H}"></canvas>
    <div class="fm-prog"><i id="fmBar" style="width:0%"></i></div>
    <div id="fmStrip" class="fm-strip"></div>
  </div>
  <div class="live-controls">
    <button id="pauseBtn">Pause</button>
    <button id="spd">Speed x${SPD}</button>
    <button id="skip" class="go">Skip to full time</button>
    <span style="margin-left:auto;font-size:13px"><b>Subs left:</b> <span id="subsLeft">5</span></span>
  </div>
  <div class="live-grid">
    <div class="tile">
      <h2>Live Tactics</h2>
      <div class="row"><span>Play style</span><select id="liveMen">${MENTAL.map((n,i)=>`<option value="${i}" ${i===G.men?'selected':''}>${n}</option>`).join('')}</select></div>
      <div class="row"><span>Intensity</span><select id="liveInt">${['Low','Medium','High'].map((n,i)=>`<option value="${i}" ${i===(G.int??1)?'selected':''}>${n}</option>`).join('')}</select></div>
      <div class="shout-row" id="shouts">
        <button onclick="doShout('Encourage')">Encourage</button>
        <button onclick="doShout('Push Forward')">Push Forward</button>
        <button onclick="doShout('Focus!')">Focus!</button>
        <span class="shout-cd" id="shoutCdLbl"></span>
      </div>
      <h2 style="margin-top:8px">Commentary</h2>
      <div id="log"></div>
    </div>
    <div class="tile">
      <h2>Substitutions</h2>
      <div id="liveOn"></div>
      <div style="margin-top:8px;color:var(--hi);font-weight:700;font-size:12px">Bench</div>
      <div id="liveBench" style="max-height:190px;overflow:auto"></div>
    </div>
  </div>`;
  function resimFrom(fromMin){
    if(me.stop||fromMin>=90)return;
    const past=m.ev.filter(e=>e.min<=fromMin);
    const carded=[new Set(),new Set()],sentOff=[new Set(),new Set()];
    past.forEach(e=>{
      if(e.type==='yellow'||e.type==='red')carded[e.s].add(e.id);
      if(e.type==='red')sentOff[e.s].add(e.id);
    });
    const active=m.S.map(S=>S.x.filter(p=>!p._sentOff&&!p._inj));
    simMinutes(m.S,past,fromMin+1,90,active,carded,sentOff,mySide,shoutEnd,shoutBoost);
    m.ev=past;
    m.g=[0,1].map(s=>m.ev.filter(e=>e.s===s&&e.goal).length);
    m.shots=[0,1].map(s=>Math.max(m.ev.filter(e=>e.s===s).length,m.shots[s]));
  }
  function updateShouts(){
    const locked=shoutCd>0||me.stop||min>=90;
    document.querySelectorAll('#shouts button').forEach(b=>b.disabled=locked);
    const lbl=$('shoutCdLbl');
    if(lbl)lbl.textContent=(shoutCd>0&&!me.stop&&min<90)?`(${shoutCd}')`:'';
  }
  window.doShout=txt=>{
    if(shoutCd>0||me.stop||min>=90)return;
    shoutCd=12;shoutEnd=Math.min(90,min+12);shoutBoost=txt==='Push Forward'?1.5:txt==='Focus!'?.9:1.1;
    resimFrom(min);
    $('log').insertAdjacentHTML('afterbegin',`<div><b>${min}' ${tr('[Shout]')}</b> ${tr(txt)}!</div>`);
    updateShouts();
  };
  $('liveMen').onchange=e=>{if(me.stop)return;G.men=+e.target.value;m.S[mySide].m=G.men;resimFrom(min);save()};
  $('liveInt').onchange=e=>{if(me.stop)return;G.int=+e.target.value;resimFrom(min);save()};
  function renderStrip(){
    const st=$('fmStrip');if(!st)return;
    st.innerHTML=m.S[mySide].x.map((p,i)=>{
      const f=Math.max(0,Math.min(100,Math.round(fit(p)-(p._inj?35:0))));
      const clr=p._sentOff?'#ef4444':p._inj?'#f59e0b':f>74?'#4ade80':f>54?'#facc15':'#f87171';
      const cls=`fm-pl${pickedOut===i?' picked':''}${p._sentOff?' off':''}`;
      const tag=p._sentOff?'🟥':p._inj?'🚑':`${f}%`;
      return`<button class="${cls}" data-no-tr onclick="pickOut(${i})" ${p._sentOff?'disabled':''}><b title="${esc(p.n)}">${POS[p.slot]} ${esc(p.n.split(' ').pop())}</b><div class="fm-fit"><i style="width:${p._sentOff?0:f}%;background:${clr}"></i></div><small>${tag}</small></button>`;
    }).join('');
  }
  function renderSubs(){
    $('subsLeft').textContent=subsLeft;
    $('liveOn').innerHTML=m.S[mySide].x.map((p,i)=>`<div class="sub-item ${pickedOut===i?'picked':''}" ${p._sentOff?'style="opacity:.5"':''}><span><b>${POS[p.slot]}</b> <span data-no-tr>${esc(p.n)}</span> (${p.r})${p._sentOff?' 🟥':p._inj?' 🚑':''}</span><button data-no-tr onclick="pickOut(${i})" ${(subsLeft&&!p._sentOff)?'':'disabled'}>${LANG==='vi'?'Ra':LANG==='zh'?'换下':'Out'}</button></div>`).join('');
    $('liveBench').innerHTML=bench.map((p,i)=>`<div class="sub-item"><span><b>${POS[p.p]}</b> <span data-no-tr>${esc(p.n)}</span> (${p.r}, ${Math.round(fit(p))}%)</span><button onclick="makeSub(${i})" ${pickedOut!==null&&subsLeft?'':'disabled'}>In</button></div>`).join('');
    renderStrip();
  }
  window.pickOut=i=>{if(m.S[mySide].x[i]&&m.S[mySide].x[i]._sentOff)return;pickedOut=pickedOut===i?null:i;renderSubs()};
  window.makeSub=bi=>{if(pickedOut===null||subsLeft<=0||me.stop)return;const outP=m.S[mySide].x[pickedOut],inP=bench.splice(bi,1)[0];
    const subP={...inP,slot:outP.slot,r:inP.r-(inP.p===outP.slot?0:8)};
    m.S[mySide].x[pickedOut]=subP;(m.out=m.out||[]).push(outP);
    m.S[mySide].mods[pickedOut]=roleFocusMod(subP,true);
    m.S[mySide].attMod=m.S[mySide].mods.reduce((s,md)=>s+md.att,0)/Math.max(1,m.S[mySide].mods.length);
    m.S[mySide].defMod=m.S[mySide].mods.reduce((s,md)=>s+md.def,0)/Math.max(1,m.S[mySide].mods.length);
    m.S[mySide].pw=m.S[mySide].x.reduce((s,p)=>s+p.r,0)/Math.max(1,m.S[mySide].x.length);
    const outDot=dots.find(d=>d.s===mySide&&d.id===outP.id);
    if(outDot){outDot.id=inP.id;outDot.name=shortName(inP.n);outDot.inj=false;outDot.out=false;}
    resimFrom(min);subsLeft--;pickedOut=null;
    $('log').insertAdjacentHTML('afterbegin',`<div><b>${min}' ${tr('[Sub]')}</b> <span data-no-tr>${esc(inP.n)}</span> ${tr('replaces')} <span data-no-tr>${esc(outP.n)}</span></div>`);renderSubs()};
  renderSubs();

  const cv=$('cv');
  cv.width=W*RES;cv.height=H*RES;
  const c=cv.getContext('2d');c.setTransform(RES,0,0,RES,0,0);

  // Pre-render static FM-style aerial stadium, crowd, cross-cut pitch, lines, nets & shadow once
  const bgCv=document.createElement('canvas');bgCv.width=W*RES;bgCv.height=H*RES;
  const bc=bgCv.getContext('2d');bc.setTransform(RES,0,0,RES,0,0);
  const hash=n=>{const x=Math.sin(n*12.9898+78.233)*43758.5453;return x-Math.floor(x)};
  const drawStand=(x,y,w,h,horiz,sidePalette,seedBase)=>{
    // Tiered concrete bowl background
    bc.fillStyle='#a8988a';bc.fillRect(x,y,w,h);
    const tiers=horiz?12:18;
    const step=(horiz?h:w)/tiers;
    for(let i=0;i<tiers;i++){
      const shade=i%2?'#86776a':'#948578';
      bc.fillStyle=shade;
      if(horiz)bc.fillRect(x,y+i*step,w,step-.8);
      else bc.fillRect(x+i*step,y,step-.8,h);
      // Spectator dots along each row
      const seats=Math.floor((horiz?w:h)/5.2);
      for(let j=0;j<seats;j++){
        const rv=hash(seedBase+i*211+j*17);
        if(rv<.16)continue; // empty seat gap
        const aisle=horiz?(j%16===0||j%16===1):(j%14===0);
        if(aisle)continue;
        const cp=sidePalette[Math.floor(hash(seedBase+i*37+j*93)*sidePalette.length)];
        bc.fillStyle=cp;
        const sx=horiz?x+j*5.2+1:x+i*step+1.4;
        const sy=horiz?y+i*step+1.2:y+j*5.2+1;
        bc.fillRect(sx,sy,horiz?3.4:3.8,horiz?3.2:3.4);
      }
      // Subtle stairway dividers
      bc.fillStyle='#d1c3b6';
      if(horiz){
        for(let ax=80;ax<w;ax+=83)bc.fillRect(x+ax,y+i*step,6,step);
      }else{
        for(let ay=72;ay<h;ay+=73)bc.fillRect(x+i*step,y+ay,step,6);
      }
    }
    // Thin inner concourse wall
    bc.strokeStyle='#574d45';bc.lineWidth=1.5;bc.strokeRect(x+.5,y+.5,w-1,h-1);
  };
  const crowdH=[hKit,'#f1f5f9','#d6cfc7','#cbd5e1','#475569','#94a3b8','#334155',hKit];
  const crowdA=[aKit,'#f8fafc','#cbd5e1','#64748b','#1e293b','#e2e8f0','#94a3b8',aKit];
  // Outer concourse concrete
  bc.fillStyle='#c5b5a4';bc.fillRect(0,0,W,H);
  // Subtle paving grid on corner plazas
  bc.strokeStyle='rgba(70,58,48,0.14)';bc.lineWidth=1;
  for(let gx=0;gx<W;gx+=24){bc.beginPath();bc.moveTo(gx,0);bc.lineTo(gx,H);bc.stroke()}
  for(let gy=0;gy<H;gy+=24){bc.beginPath();bc.moveTo(0,gy);bc.lineTo(W,gy);bc.stroke()}
  // Grandstands (Left home, Right away, Bottom mixed)
  drawStand(0,0,126,478,false,crowdH,101);
  drawStand(914,0,126,478,false,crowdA,307);
  drawStand(130,494,780,66,true,[...crowdH,...crowdA],613);
  // Corner stadium roof blocks & subtle walkways
  bc.fillStyle='#e2d6c8';
  bc.beginPath();bc.moveTo(0,478);bc.lineTo(128,478);bc.lineTo(128,560);bc.lineTo(0,560);bc.closePath();bc.fill();
  bc.beginPath();bc.moveTo(912,478);bc.lineTo(1040,478);bc.lineTo(1040,560);bc.lineTo(912,560);bc.closePath();bc.fill();
  bc.fillStyle='#b8a898';
  bc.beginPath();bc.moveTo(0,492);bc.lineTo(98,560);bc.lineTo(0,560);bc.closePath();bc.fill();
  bc.beginPath();bc.moveTo(1040,492);bc.lineTo(942,560);bc.lineTo(1040,560);bc.closePath();bc.fill();

  // Perimeter advertising boards around touchlines
  bc.fillStyle='#1f2937';bc.fillRect(136,8,768,7);bc.fillRect(136,478,768,7);
  for(let ax=136;ax<904;ax+=48){
    bc.fillStyle=(ax/48|0)%2?hKit:'#0f172a';bc.fillRect(ax+1,9,46,5);
    bc.fillStyle=(ax/48|0)%2?'#1e293b':aKit;bc.fillRect(ax+1,479,46,5);
  }
  // Dugouts on top touchline flanking halfway line
  [[415,58,hKit],[567,58,aKit]].forEach(([dx,dw,kc])=>{
    bc.fillStyle='#334155';bc.fillRect(dx,5,dw,8);
    bc.fillStyle=kc;bc.fillRect(dx+2,6,dw-4,2);
    bc.strokeStyle='#cbd5e1';bc.lineWidth=.8;bc.strokeRect(dx,5,dw,8);
  });

  // Outer run-off grass apron
  bc.fillStyle='#317423';bc.fillRect(PX-22,PY-16,PW+44,PH+32);
  // Cross-cut mowed lawn stripes (12 crisp vertical + faint horizontal weave)
  const nStr=12,sw=PW/nStr;
  for(let i=0;i<nStr;i++){
    bc.fillStyle=i%2?'#3d8c2c':'#489b34';
    bc.fillRect(PX+i*sw,PY,sw+.5,PH);
  }
  const nRow=8,sh=PH/nRow;
  for(let j=0;j<nRow;j++){
    bc.fillStyle=j%2?'rgba(255,255,255,0.035)':'rgba(0,0,0,0.035)';
    bc.fillRect(PX,PY+j*sh,PW,sh);
  }
  // Subtle organic turf grain dots
  for(let gi=0;gi<1400;gi++){
    const tx=PX-14+hash(gi*13)*(PW+28),ty=PY-10+hash(gi*29)*(PH+20);
    bc.fillStyle=gi%2?'rgba(255,255,255,0.025)':'rgba(0,0,0,0.035)';
    bc.fillRect(tx,ty,2,2);
  }

  // Crisp FIFA pitch markings
  bc.strokeStyle='rgba(255,255,255,0.86)';bc.lineWidth=1.8;
  bc.strokeRect(PX,PY,PW,PH);
  // Halfway line & center circle
  const CX=PX+PW/2,CY=PY+PH/2;
  bc.beginPath();bc.moveTo(CX,PY);bc.lineTo(CX,PY+PH);bc.stroke();
  bc.beginPath();bc.arc(CX,CY,62,0,Math.PI*2);bc.stroke();
  bc.fillStyle='rgba(255,255,255,0.92)';bc.beginPath();bc.arc(CX,CY,2.6,0,Math.PI*2);bc.fill();
  // Penalty areas (18-yard) & 6-yard boxes & spots & D-arcs
  const pbW=112,pbH=276,gbW=38,gbH=124,pSpot=76;
  bc.strokeRect(PX,CY-pbH/2,pbW,pbH);
  bc.strokeRect(PX+PW-pbW,CY-pbH/2,pbW,pbH);
  bc.strokeRect(PX,CY-gbH/2,gbW,gbH);
  bc.strokeRect(PX+PW-gbW,CY-gbH/2,gbW,gbH);
  bc.beginPath();bc.arc(PX+pSpot,CY,2.4,0,Math.PI*2);bc.fill();
  bc.beginPath();bc.arc(PX+PW-pSpot,CY,2.4,0,Math.PI*2);bc.fill();
  bc.beginPath();bc.arc(PX+pSpot,CY,58,-0.88,0.88);bc.stroke();
  bc.beginPath();bc.arc(PX+PW-pSpot,CY,58,Math.PI-0.88,Math.PI+0.88);bc.stroke();
  // 4 corner arcs
  const cr=10;
  [[PX,PY,0,Math.PI/2],[PX+PW,PY,Math.PI/2,Math.PI],[PX+PW,PY+PH,Math.PI,Math.PI*1.5],[PX,PY+PH,Math.PI*1.5,Math.PI*2]].forEach(([x,y,a1,a2])=>{
    bc.beginPath();bc.arc(x,y,cr,a1,a2);bc.stroke();
  });
  // Recessed goals & fine white net mesh
  const gH=56,gD=15;
  [[PX-gD,CY-gH/2],[PX+PW,CY-gH/2]].forEach(([gx,gy])=>{
    bc.fillStyle='rgba(255,255,255,0.18)';bc.fillRect(gx,gy,gD,gH);
    bc.strokeStyle='rgba(255,255,255,0.45)';bc.lineWidth=.7;
    for(let nx=gx+3;nx<gx+gD;nx+=3){bc.beginPath();bc.moveTo(nx,gy);bc.lineTo(nx,gy+gH);bc.stroke()}
    for(let ny=gy+4;ny<gy+gH;ny+=4){bc.beginPath();bc.moveTo(gx,ny);bc.lineTo(gx+gD,ny);bc.stroke()}
    bc.strokeStyle='#fff';bc.lineWidth=2;bc.strokeRect(gx,gy,gD,gH);
  });

  // Dramatic afternoon stadium roof & stand shadow (diagonal FM atmosphere)
  bc.save();
  bc.beginPath();bc.rect(PX-22,PY-16,PW+44,PH+32);bc.clip();
  bc.fillStyle='rgba(6,24,14,0.34)';
  // Left stand shadow + angled roof overhang shadow across lower pitch
  bc.beginPath();bc.moveTo(PX-22,PY-16);bc.lineTo(PX+62,PY-16);bc.lineTo(PX+42,PY+PH+16);bc.lineTo(PX-22,PY+PH+16);bc.closePath();bc.fill();
  bc.beginPath();bc.moveTo(PX-22,PY+178);bc.lineTo(PX+PW+22,PY+164);bc.lineTo(PX+PW+22,PY+PH+16);bc.lineTo(PX-22,PY+PH+16);bc.closePath();bc.fill();
  // Soft feathered gradient edge along the main shadow line
  const shGr=bc.createLinearGradient(0,PY+154,0,PY+192);
  shGr.addColorStop(0,'rgba(6,24,14,0)');shGr.addColorStop(1,'rgba(6,24,14,0.22)');
  bc.fillStyle=shGr;bc.fillRect(PX-22,PY+154,PW+44,38);
  bc.restore();

  const dots=m.S.flatMap((S,s)=>{
    const count=[0,0,0,0],tot=[0,0,0,0];S.x.forEach(p=>tot[p.slot]++);
    return S.x.map((p,i)=>{
      const frac=[.045,.21,.38,.48][p.slot];
      const bx=PX+(s?1-frac:frac)*PW;
      const by=PY+28+(PH-56)*(++count[p.slot])/(tot[p.slot]+1);
      return{s,id:p.id,name:shortName(p.n),no:i+1,slot:p.slot,bx,by,x:bx,y:by,tx:bx,ty:by,out:false,inj:false};
    });
  });
  const ball={x:CX,y:CY,tx:CX,ty:CY};
  let lastClk='',lastScoreTxt='';
  function score(){
    const sec=min>=90?0:Math.floor((acc/420)*60)%60;
    const clk=`${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    const sTxt=`${g[0]} - ${g[1]}`;
    if(sTxt!==lastScoreTxt){lastScoreTxt=sTxt;const fs=$('fmScore');if(fs)fs.textContent=sTxt}
    if(clk!==lastClk){lastClk=clk;const fc=$('fmClock');if(fc)fc.textContent=clk;const bar=$('fmBar');if(bar)bar.style.width=`${Math.min(100,min/.9)}%`}
  }
  function triggerGoalFlash(txt,now){
    goalFlashUntil=now+1900;
    const gf=$('goalFlash');if(gf){gf.textContent=txt;gf.classList.add('on')}
  }
  function step(){
    min++;if(shoutCd>0)shoutCd--;
    const es=m.ev.filter(e=>e.min===min),e=es.find(x=>x.goal)||es[0],s=e?e.s:R(2);
    const evDot=e?dots.find(d=>d.s===e.s&&d.id===e.id&&!d.out):null;
    const mates=dots.filter(d=>d.s===s&&d.slot&&!d.out);
    const who=evDot||mates[R(mates.length)]||dots.find(d=>d.s===s&&!d.out)||dots[0];
    carrierId=who?who.id:null;carrierSide=who?who.s:s;
    // Target ball position
    if(e&&e.goal){
      ball.tx=e.s?PX-6:PX+PW+6;ball.ty=CY+(R(34)-17);
      goalRipple={x:e.s?PX:PX+PW,y:ball.ty,t:performance.now(),clr:kitCfg[e.s].bg};
    }else if(e&&!e.type){
      ball.tx=e.s?PX+22:PX+PW-22;ball.ty=CY+(R(150)-75);
    }else if(who){
      ball.tx=who.tx;ball.ty=who.ty;
    }
    const bnx=(ball.tx-PX)/PW,bny=(ball.ty-PY)/PH;
    const shiftX=(bnx-.5)*145,shiftY=(bny-.5)*58;
    dots.forEach(d=>{
      if(d.out)return;
      if(d.slot===0){
        d.tx=d.bx+(bnx-.5)*22;
        d.ty=Math.max(CY-36,Math.min(CY+36,CY+(bny-.5)*50));
      }else{
        const lineW=d.slot===1?.62:d.slot===2?.92:1.08;
        const press=(d.s===s?1:-1)*(d.slot===3?28:12);
        const nx=d.bx+shiftX*lineW+press+(R(28)-14);
        const ny=d.by+shiftY*(d.slot===1?.55:.82)+(R(28)-14);
        d.tx=Math.max(PX+18,Math.min(PX+PW-18,nx));
        d.ty=Math.max(PY+16,Math.min(PY+PH-16,ny));
      }
    });
    if(!e&&who){ball.tx=who.tx;ball.ty=who.ty}
    const now=performance.now();
    es.forEach(ev=>{
      if(ev.type==='yellow'){
        highlightName=shortName(ev.n);highlightUntil=now+2600;highlightColor='#facc15';
        $('log').insertAdjacentHTML('afterbegin',`<div>${ev.min}' 🟨 <b>${say('Thẻ vàng:','Yellow:','黄牌：')}</b> <span data-no-tr>${esc(ev.n)}</span> (<span data-no-tr>${esc(m.S[ev.s].t.n)}</span>)</div>`);
      }else if(ev.type==='red'){
        highlightName=shortName(ev.n);highlightUntil=now+3000;highlightColor='#ef4444';
        const rp=m.S[ev.s].x.find(x=>x.id===ev.id);if(rp)rp._sentOff=true;
        const rd=dots.find(d=>d.s===ev.s&&d.id===ev.id);if(rd)rd.out=true;
        if(ev.s===mySide){if(pickedOut!==null&&m.S[mySide].x[pickedOut]&&m.S[mySide].x[pickedOut]._sentOff)pickedOut=null;renderSubs();}
        $('log').insertAdjacentHTML('afterbegin',`<div style="color:#f87171">${ev.min}' 🟥 <b>${say('THẺ ĐỎ!','RED CARD!','红牌！')}</b> <span data-no-tr>${esc(ev.n)}</span> (<span data-no-tr>${esc(m.S[ev.s].t.n)}</span>)</div>`);
      }else if(ev.type==='inj'){
        highlightName=shortName(ev.n);highlightUntil=now+3000;highlightColor='#f59e0b';
        const mp=m.S[ev.s].x.find(x=>x.id===ev.id);if(mp)mp._inj=true;
        const idot=dots.find(d=>d.s===ev.s&&d.id===ev.id);if(idot)idot.inj=true;
        if(ev.s===mySide)renderSubs();
        const subHint=say('Hãy thay ra!','Sub him out!','请将其换下！');
        $('log').insertAdjacentHTML('afterbegin',`<div style="color:#fbbf24">${ev.min}' 🚑 <b>${say('Chấn thương:','Injury:','受伤：')}</b> <span data-no-tr>${esc(ev.n)}</span> (${ev.s===mySide?subHint:esc(m.S[ev.s].t.n)})</div>`);
      }else{
        if(ev.goal){
          g[ev.s]++;
          highlightName=shortName(ev.n);highlightUntil=now+3200;highlightColor='#4ade80';
          triggerGoalFlash(`⚽ ${say('VÀO!','GOAL!','进球！')} ${clubCode(m.S[ev.s].t.n)}`,now);
        }
        $('log').insertAdjacentHTML('afterbegin',`<div>${ev.min}' ${ev.goal?`⚽ <b>${say('Vào!','Goal!','进球！')}</b>`:say('Sút trượt:','Missed shot:','射门偏出：')} <span data-no-tr>${esc(ev.n)}</span> (<span data-no-tr>${esc(m.S[ev.s].t.n)}</span>)</div>`);
      }
    });
    updateShouts();score();
  }
  function draw(){
    const now=performance.now();
    const gf=$('goalFlash');if(gf&&now>goalFlashUntil&&gf.classList.contains('on'))gf.classList.remove('on');
    c.drawImage(bgCv,0,0,W,H);
    // Goal ripple celebration
    if(goalRipple){
      const age=(now-goalRipple.t)/900;
      if(age<1){
        c.save();c.strokeStyle=goalRipple.clr;c.globalAlpha=(1-age)*.8;c.lineWidth=3*(1-age)+1;
        c.beginPath();c.arc(goalRipple.x,goalRipple.y,10+age*78,0,Math.PI*2);c.stroke();c.restore();
      }else goalRipple=null;
    }
    // Draw player tokens (FM crisp top-down discs with drop shadows)
    c.font='bold 8.5px "Be Vietnam Pro",sans-serif';c.textAlign='center';c.textBaseline='middle';
    let labelDot=null;
    dots.forEach(d=>{
      if(d.out)return;
      const kc=kitCfg[d.s];
      const fill=d.slot===0?kc.gk:kc.bg;
      const txt=d.slot===0?'#0f172a':kc.txt;
      const isCar=d.s===carrierSide&&d.id===carrierId;
      if(isCar)labelDot=d;
      c.save();
      if(d.inj)c.globalAlpha=.56;
      // Grounded shadow
      c.fillStyle='rgba(0,0,0,0.42)';
      c.beginPath();c.ellipse(d.x+1.8,d.y+3.2,8.4,7.2,0,0,Math.PI*2);c.fill();
      // Subtle possession ring
      if(isCar){
        c.strokeStyle='rgba(255,255,255,0.75)';c.lineWidth=1.6;
        c.beginPath();c.arc(d.x,d.y,11.2,0,Math.PI*2);c.stroke();
      }
      // Main disc
      c.fillStyle=fill;
      c.beginPath();c.arc(d.x,d.y,8.4,0,Math.PI*2);c.fill();
      c.strokeStyle=d.inj?'#f59e0b':kc.rim;c.lineWidth=d.inj?2:1.25;c.stroke();
      // Shirt number
      c.fillStyle=txt;c.fillText(d.no,d.x,d.y+.4);
      c.restore();
    });
    // Ball trail
    if(trail.length>1){
      c.save();
      for(let i=1;i<trail.length;i++){
        c.strokeStyle=`rgba(255,255,255,${i/trail.length*.35})`;
        c.lineWidth=2.5*(i/trail.length);
        c.beginPath();c.moveTo(trail[i-1].x,trail[i-1].y);c.lineTo(trail[i].x,trail[i].y);c.stroke();
      }
      c.restore();
    }
    // Classic FM white/black football
    c.save();
    c.fillStyle='rgba(0,0,0,0.45)';c.beginPath();c.ellipse(ball.x+1.5,ball.y+2.5,4.2,3.4,0,0,Math.PI*2);c.fill();
    c.fillStyle='#ffffff';c.strokeStyle='#111827';c.lineWidth=.9;
    c.beginPath();c.arc(ball.x,ball.y,4.2,0,Math.PI*2);c.fill();c.stroke();
    c.fillStyle='#111827';c.beginPath();c.arc(ball.x-1,ball.y-1,1.1,0,Math.PI*2);c.fill();
    c.restore();
    // Floating player name label (FM-style pill above ball carrier / event player)
    const showName=(now<highlightUntil&&highlightName)?highlightName:(labelDot?labelDot.name:'');
    const namePos=labelDot||{x:ball.x,y:ball.y};
    if(showName){
      c.save();
      c.font='700 10px "Be Vietnam Pro",sans-serif';
      const tw=c.measureText(showName).width+10;
      const lx=Math.max(PX+tw/2+2,Math.min(PX+PW-tw/2-2,namePos.x));
      const ly=Math.max(PY+12,namePos.y-19);
      c.fillStyle='rgba(10,16,24,0.82)';
      c.strokeStyle=now<highlightUntil?highlightColor:'rgba(255,255,255,0.3)';
      c.lineWidth=1;
      c.beginPath();if(c.roundRect)c.roundRect(lx-tw/2,ly-7,tw,14,4);else c.rect(lx-tw/2,ly-7,tw,14);c.fill();c.stroke();
      c.fillStyle='#f8fafc';c.textAlign='center';c.textBaseline='middle';
      c.fillText(showName,lx,ly+.2);
      c.restore();
    }
  }
  function done(){
    me.stop=true;updateShouts();score();renderStrip();commitQuick(h,a,m,isCup,m2);
    $('pauseBtn')?.remove();$('spd')?.remove();
    const b=$('skip');if(b){b.textContent=tr('Full time — Back to Match');b.onclick=()=>{live=null;render()}}
  }
  function frame(t){
    if(me.stop)return;
    if(last&&t-last<1000/fpsCap()-2)return void requestAnimationFrame(frame);
    const dt=Math.min(100,t-(last||t));
    if(!paused){acc+=dt*speed;if(acc>420){acc=0;step()}else{score()}}
    last=t;
    [...dots,ball].forEach(o=>{const k=1-Math.pow(o===ball?.82:.93,dt*.06);o.x+=(o.tx-o.x)*k;o.y+=(o.ty-o.y)*k});
    trail.push({x:ball.x,y:ball.y});if(trail.length>7)trail.shift();
    draw();if(min>=90)return done();requestAnimationFrame(frame);
  }
  $('pauseBtn').onclick=e=>{paused=!paused;e.target.textContent=tr(paused?'Resume':'Pause')};
  $('spd').onclick=e=>{speed=speed===8?1:speed*2;e.target.textContent=tr('Speed')+' x'+speed};
  $('skip').onclick=()=>{while(min<90)step();draw();done()};
  if(typeof bindSliders==='function')bindSliders();
  score();draw();requestAnimationFrame(frame);
}

/* FC IQ 3D Tactical Board + Drag & Drop */
let dragState=null;
function syncLine(){if(!G.line||G.line.length!==11)G.line=xi(club()).map(p=>p.id)}
function swapSlots(a,b){syncLine();if(a===b)return;const t=G.line[a];G.line[a]=G.line[b];G.line[b]=t;save();render()}
function subBenchIntoSlot(bid,sIdx){syncLine();const p=club().sq.find(x=>x.id===bid);if(!p||p.inj||p.ban>0)return;delete p.off;
  const ex=G.line.indexOf(bid);if(ex>=0)G.line[ex]=G.line[sIdx];else G.line[sIdx]=bid;selSlot=sIdx;save();render()}
function setRole(pid,r){G.roles=G.roles||{};G.roles[pid]=r;save();render()}
function setFocus(pid,f){G.focuses=G.focuses||{};G.focuses[pid]=f;save();render()}
function cycleMen(d){G.men=Math.max(0,Math.min(4,(G.men??2)+d));save();render()}
function pickForm(f){G.form=f;G.line=null;save();render()}

function bindBoardDnD(){
  const stage=document.querySelector('.fc-stage');
  if(!stage)return;
  const startDrag=(type,val,label,e)=>{
    if(e.target.closest('button,select,input'))return;
    e.preventDefault();
    const g=document.createElement('div');g.className='drag-ghost';g.textContent=label;document.body.appendChild(g);
    g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';
    dragState={type,val,ghost:g};
  };
  document.querySelectorAll('.fc-node').forEach(el=>{
    el.addEventListener('pointerdown',e=>{
      const s=+el.dataset.slot;
      if(e.button!==0&&e.pointerType==='mouse')return;
      el._down=[e.clientX,e.clientY];
      el._timer=setTimeout(()=>startDrag('slot',s,el.dataset.name,e),120);
    });
    el.addEventListener('click',e=>{
      if(dragState)return;
      selSlot=+el.dataset.slot;render();
    });
  });
  document.querySelectorAll('.bench-row').forEach(el=>{
    el.addEventListener('pointerdown',e=>{
      if(e.target.closest('button,select,input'))return;
      el._timer=setTimeout(()=>startDrag('bench',+el.dataset.pid,el.dataset.name,e),100);
    });
  });
}
addEventListener('pointermove',e=>{
  if(!dragState)return;
  dragState.ghost.style.left=e.clientX+'px';dragState.ghost.style.top=e.clientY+'px';
  document.querySelectorAll('.drag-over,.zone-over').forEach(x=>x.classList.remove('drag-over','zone-over'));
  const under=document.elementFromPoint(e.clientX,e.clientY);
  const node=under&&under.closest('.fc-node');
  const zone=under&&under.closest('.tac-bench');
  if(node)node.classList.add('drag-over');
  else if(zone&&dragState.type==='slot')zone.classList.add('zone-over');
});
function finishDrag(e){
  document.querySelectorAll('.fc-node,.bench-row').forEach(x=>{if(x._timer)clearTimeout(x._timer)});
  if(!dragState)return;
  const ds=dragState;dragState=null;
  ds.ghost.remove();
  document.querySelectorAll('.drag-over,.zone-over').forEach(x=>x.classList.remove('drag-over','zone-over'));
  const under=document.elementFromPoint(e.clientX,e.clientY);
  const node=under&&under.closest('.fc-node');
  const zone=under&&under.closest('.tac-bench');
  if(node){
    const targetSlot=+node.dataset.slot;
    if(ds.type==='slot')swapSlots(ds.val,targetSlot);
    else subBenchIntoSlot(ds.val,targetSlot);
  }else if(zone&&ds.type==='slot'){
    const p=xi(club())[ds.val];
    const raw=p&&club().sq.find(x=>x.id===p.id);
    if(raw){raw.off=true;G.line=null;save();render()}
  }
}
addEventListener('pointerup',finishDrag);
addEventListener('pointercancel',finishDrag);

function tacticalBoard(isSquad){
  const me=club(),on=xi(me),coords=FORM_POS[G.form]||FORM_POS['4-2-3-1'];
  const onIds=new Set(on.map(p=>p.id));
  const bench=me.sq.filter(p=>!onIds.has(p.id)).sort((a,b)=>(b.ban||0)-(a.ban||0)||(b.inj||0)-(a.inj||0)||b.r-a.r);
  if(selSlot>=on.length)selSlot=0;
  const sp=on[selSlot]||on[0];
  const rawSp=me.sq.find(x=>x.id===sp.id)||sp;
  const rOpts=ROLES_BY_POS[sp.slot]||ROLES_BY_POS[2];
  const fOpts=FOCUS_BY_POS[sp.slot]||FOCUS_BY_POS[2];
  const curRole=(G.roles&&G.roles[sp.id])||rOpts[0];
  const curFocus=(G.focuses&&G.focuses[sp.id])||fOpts[0];
  const canSell=open()&&canSellFromSquad(me.sq,rawSp);

  const pitchSvg=`<svg class="fc-pitch-svg" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
    <g fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="0.45">
      <rect x="2" y="2" width="96" height="66"/>
      <line x1="2" y1="35" x2="98" y2="35"/>
      <circle cx="50" cy="35" r="9"/>
      <circle cx="50" cy="35" r="0.8" fill="rgba(255,255,255,0.7)"/>
      <rect x="24" y="2" width="52" height="14"/>
      <rect x="37" y="2" width="26" height="5.5"/>
      <path d="M40 16 A 10 10 0 0 0 60 16"/>
      <rect x="24" y="54" width="52" height="14"/>
      <rect x="37" y="62.5" width="26" height="5.5"/>
      <path d="M40 54 A 10 10 0 0 1 60 54"/>
    </g>
  </svg>`;

  const nodes=on.map((p,i)=>{
    const[x,y,posIdx,lbl]=coords[i];
    const role=(G.roles&&G.roles[p.id])||ROLES_BY_POS[posIdx][0];
    const last=p.n.split(' ').pop();
    const fc=fit(p);
    const barClr=p.inj?'#ef4444':fc>75?'#4ade80':fc>55?'#facc15':'#f87171';
    return`<div class="fc-node ${i===selSlot?'selected':''}" data-slot="${i}" data-name="${esc(last)}" style="left:${x}%;top:${y}%">
      <span class="fc-ovr">${p.r}</span>
      <span class="fc-grip">⋮⋮</span>
      <div class="fc-shield">
        <div class="fc-name" data-no-tr>${esc(last)}${aid(p)}</div>
        <div class="fc-role">${esc(role)}</div>
        <div class="fc-pos">${lbl}</div>
        <div class="fc-fitbar"><i style="width:${fc}%;background:${barClr}"></i></div>
      </div>
    </div>`;
  }).join('');

  return`<div class="tac-board-wrap">
    <div class="tac-topbar">
      <div class="tac-forms">${Object.keys(FORM).map(f=>`<button class="${f===G.form?'on':''}" onclick="pickForm('${f}')">${f}</button>`).join('')}</div>
      <div class="tac-mental">
        <button onclick="cycleMen(-1)">◀</button>
        <div><div class="tac-mental-lbl">${MENTAL[G.men??2]}</div><div class="tac-dots">${[0,1,2,3,4].map(i=>`<i class="${i===(G.men??2)?'on':''}"></i>`).join('')}</div></div>
        <button onclick="cycleMen(1)">▶</button>
      </div>
      <button onclick="G.line=null;save();render()">Auto pick</button>
    </div>
    <div class="tac-grid">
      <div class="fc-stage">
        <div class="fc-persp"><div class="fc-pitch">${pitchSvg}${nodes}</div></div>
        <div class="fc-hint">Click a shield card to inspect · Drag between cards or Bench to swap</div>
      </div>
      <div class="tac-side">
        <div class="tile">
          <div class="row"><h2 data-no-tr>${esc(rawSp.n)}${aid(rawSp)}</h2><span class="num" style="color:var(--hi)">${rawSp.r}</span></div>
          <div style="font-size:12.5px;color:var(--mut)">${POS[rawSp.p]} · Age ${rawSp.a} · Fitness ${fitness(rawSp)}${isSquad?` · ${moraleText(rawSp)}`:''}</div>
          <div class="row"><span>Role</span><select onchange="setRole(${rawSp.id},this.value)">${rOpts.map(r=>`<option value="${r}" ${r===curRole?'selected':''}>${r}</option>`).join('')}</select></div>
          <div class="row"><span>Focus</span><select onchange="setFocus(${rawSp.id},this.value)">${fOpts.map(f=>`<option value="${f}" ${f===curFocus?'selected':''}>${f}</option>`).join('')}</select></div>
          ${isSquad?`<div style="font-size:12.5px;margin-top:4px">€${value(rawSp)}M · €${wage(rawSp)}${LANG==='vi'?'K/tuần':LANG==='zh'?'K/周':'K/wk'} · Until ${ctEnd(rawSp)}</div><div class="row" style="margin-top:6px"><button onclick="const p=club().sq.find(x=>x.id===${rawSp.id});p.off=true;G.line=null;save();render()">Bench</button><button onclick="sell(${rawSp.id})" ${canSell?'':'disabled'}>Sell</button></div>`:''}
        </div>
        <div class="tile tac-bench">
          <div class="row"><h2>Bench (${bench.length})</h2><small style="color:var(--mut)">Tap/drag to swap</small></div>
          ${bench.map(p=>`<div class="bench-row" data-pid="${p.id}" data-name="${esc(p.n)}">
            <span class="bench-grip">⋮⋮</span>
            <div class="bench-meta"><b data-no-tr>${esc(p.n)}${aid(p)}</b><small>${POS[p.p]} · Age ${p.a} · ${fitness(p)}</small></div>
            <span class="bench-ovr">${p.r}</span>
            <button onclick="subBenchIntoSlot(${p.id},${selSlot})" ${p.inj?'disabled':''}>In</button>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function renderResultCard(r){
  const badgeTxt=r.outcome==='win'?'Win':r.outcome==='loss'?'Loss':'Draw';
  const scLines=i=>(r.scorers[i]||[]).length?`<div class="res-scorers">${r.scorers[i].map(x=>`<div>⚽ ${x.min}' <span data-no-tr>${esc(x.n)}</span></div>`).join('')}</div>`:'';
  const aggPill=r.agg?`<span class="res-subpill">Agg ${r.agg[0]} - ${r.agg[1]}</span>`:'';
  const penPill=r.pen?`<span class="res-subpill">Penalties ${r.pen[0]} - ${r.pen[1]}</span>`:'';
  const restDays=r.restDays??G.lastRest??4;
  const injHtml=r.hurt&&r.hurt.length?`<div class="res-inj"><span>Injured:</span>${r.hurt.map(x=>`<span class="res-inj-chip">${aid({inj:1})} <span data-no-tr>${esc(x.n)}</span> (${x.dur} ${x.dur===1?'match':'matches'})</span>`).join('')}</div>`:'';
  const seHtml=r.seasonEnd?`<div class="res-note"><b>End of season ${r.seasonEnd.year}/${r.seasonEnd.year+1-2000}:</b> Position <b>${r.seasonEnd.pos}</b> · +€${r.seasonEnd.prize}M${r.seasonEnd.left?.length?`<br>${say('Hết hợp đồng, đã rời đội','Out of contract and gone','合同到期离队')}: <span data-no-tr>${esc(r.seasonEnd.left.join(', '))}</span>`:''}</div>`:'';
  const cupNoteHtml=r.cupNote?`<div class="res-note">${esc(r.cupNote)}</div>`:'';
  return`<div class="hub"><div class="tile hero res-hero">
    <div class="res-top"><span class="res-badge ${r.outcome}">${badgeTxt}</span><span class="ucl-pill">Full time</span><span>${r.compLabel} · ${r.venueTxt}</span></div>
    <div class="vs">
      <div><div data-no-tr>${esc(r.hName)}</div><small>Strength ${r.hPw}</small>${scLines(0)}</div>
      <div class="res-score-wrap"><div class="res-score-pill">${r.g[0]} - ${r.g[1]}</div>${aggPill}${penPill}</div>
      <div><div data-no-tr>${esc(r.aName)}</div><small>Strength ${r.aPw}</small>${scLines(1)}</div>
    </div>
    <div class="res-stats">
      <span class="res-stat-pill">Possession: <b>${r.poss[0]}% - ${r.poss[1]}%</b></span>
      <span class="res-stat-pill">Shots: <b>${r.shots[0]} - ${r.shots[1]}</b></span>
      <span class="res-stat-pill">Match income: <b>+€${r.bonus}M</b></span>
      <span class="rest-pill">📅 ${restDays} ${restDays===1?'day':'days'} rest · ${fmtDate(G.date)}</span>
    </div>
    ${cupNoteHtml}${seHtml}${injHtml}
    <div class="tac-hero-modes">
      <button class="btn-mode primary" onclick="lastResult=null;render()"><span>Next match</span></button>
      <button class="btn-mode secondary" onclick="lastResult=null;tab='hub';calOpen=true;render()"><span>Calendar</span></button>
      <button class="btn-mode secondary" onclick="lastResult=null;tab='hub';render()"><span>Hub</span></button>
    </div>
  </div></div>`;
}

/* Youth Academy */
const acad=()=>G.youth||(G.youth={lv:1,list:[0,1,2,3].map(newKid)});
function newKid(i){const q=mk(i%4,58,15+R(3));q.pot=Math.min(94,q.r+10+R(18));return q}
function trainYouth(){acad().list.forEach(q=>{if(q.r<q.pot&&Math.random()<.08*G.youth.lv)q.r++})}
function ageYouth(){const y=acad();y.list.forEach(q=>q.a++);y.list=y.list.filter(q=>q.a<20);while(y.list.length<4)y.list.push(newKid(R(4)))}
function pay(c){if(G.money<c)return false;G.money=+(G.money-c).toFixed(1);return true}
function scoutKid(){if(acad().list.length<8&&pay(5)){G.youth.list.push(newKid(R(4)));save();render()}}
function upAcademy(){const y=acad();if(y.lv<5&&pay(y.lv*20)){y.lv++;save();render()}}
function promoteKid(id){const y=acad(),i=y.list.findIndex(q=>q.id===id);if(i<0||y.list[i].a<16)return;const[q]=y.list.splice(i,1);club().sq.push(q);board().promoted++;save();render()}
function dropKid(id){const y=acad();y.list=y.list.filter(q=>q.id!==id);save();render()}
function academyView(){const y=acad();
  return`<div class="tile"><h2>Youth Academy</h2>
  <p>Level ${y.lv}/5 · ${y.list.length}/8
  <button onclick="scoutKid()" ${y.list.length<8&&G.money>=5?'':'disabled'}>Scout player (€5M)</button>
  <button onclick="upAcademy()" ${y.lv<5&&G.money>=y.lv*20?'':'disabled'}>${y.lv<5?`Upgrade (€${y.lv*20}M)`:'Max level'}</button></p>
  ${tbl(['Player','Pos','Age','OVR','Potential','',''],y.list.map(q=>`<tr><td data-no-tr>${esc(q.n)}</td><td>${POS[q.p]}</td><td>${q.a}</td><td>${q.r}</td><td>${potRange(q)}</td><td><button onclick="promoteKid(${q.id})" ${q.a<16?'disabled':''}>Promote</button></td><td><button onclick="dropKid(${q.id})">Release</button></td></tr>`).join(''))}</div>`;
}
function calendarView(){
  ensureCalendar();
  const curD=new Date(G.date);
  if(!calMonth)calMonth=[curD.getUTCFullYear(),curD.getUTCMonth()];
  const[yr,mo]=calMonth;
  const first=new Date(Date.UTC(yr,mo,1));
  const startDow=first.getUTCDay();
  const daysInMonth=new Date(Date.UTC(yr,mo+1,0)).getUTCDate();
  const prevDays=new Date(Date.UTC(yr,mo,0)).getUTCDate();
  const todayIso=isoDate(G.date);
  const byIso={};
  (G.calEvents||[]).forEach(e=>{byIso[e.iso]=e});
  const monthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dows=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  let cells=dows.map(d=>`<div class="cal-dow">${d}</div>`).join('');
  for(let i=0;i<startDow;i++){
    const dn=prevDays-startDow+1+i;
    cells+=`<div class="cal-day muted"><div class="cal-num"><span>${dn}</span></div></div>`;
  }
  for(let day=1;day<=daysInMonth;day++){
    const ts=Date.UTC(yr,mo,day);
    const iso=isoDate(ts);
    const ev=byIso[iso];
    const isToday=iso===todayIso;
    let cls='cal-day';
    if(isToday)cls+=' today';
    if(ev)cls+=ev.type==='ucl'?' ucl-day':' match-day';
    let badge='';
    if(ev){
      const tCls=ev.done?`done ${ev.outcome||'draw'}`:(ev.type==='ucl'?'ucl':'lg');
      const marker=ev.done?'✓':'⚽';
      const lbl=ev.done?`${ev.type==='league'?'':esc(ev.title.split(' · ')[0])} <span data-no-tr>${esc(ev.res||'')}</span>`:ev.type==='league'?`${ev.home?'vs':'@'} <span data-no-tr>${esc(ev.opp)}</span>`:esc(ev.title);
      badge=`<span class="cal-tag ${tCls}" data-no-tr title="${esc(ev.title)}"><span class="cal-marker">${marker}</span> ${lbl}</span>`;
    }else if(isToday){
      badge=`<span class="cal-tag">Today</span>`;
    }
    cells+=`<div class="${cls}"><div class="cal-num"><span>${day}</span>${isToday?'<small class="cal-marker" title="Current day">🧳</small>':''}</div>${badge}</div>`;
  }
  const rem=(startDow+daysInMonth)%7;
  if(rem)for(let i=1;i<=7-rem;i++)cells+=`<div class="cal-day muted"><div class="cal-num"><span>${i}</span></div></div>`;

  const upcoming=(G.calEvents||[]).filter(e=>!e.done).slice(0,5).map(e=>{
    const diff=Math.max(0,Math.round((e.ts-G.date)/DAY_MS));
    const ttl=e.type==='league'?`${e.home?'vs':'@'} <span data-no-tr>${esc(e.opp)}</span>`:esc(e.title);
    return`<div class="row ${e.iso===todayIso?'me':''}"><span><b>${ttl}</b> · <small>${fmtDate(e.ts)}</small></span><span data-no-tr>${diff===0?tr('Today'):diff+(LANG==='vi'?' ngày':LANG==='zh'?'天':'d')}</span></div>`;
  }).join('')||'<div>Season complete</div>';

  return`<div class="cal-wrap">
    <div class="tile">
      <div class="cal-head">
        <div>
          <h2 style="display:inline-block;margin-right:10px" data-no-tr>${LANG==='vi'?`Tháng ${mo+1}, ${yr}`:LANG==='zh'?`${yr}年${mo+1}月`:`${monthNames[mo]} ${yr}`}</h2>
          <span class="rest-pill">📅 ${fmtDate(G.date)}</span>
        </div>
        <div>
          <button onclick="calMonth=[${mo===0?yr-1:yr},${mo===0?11:mo-1}];render()">◀</button>
          <button onclick="calMonth=null;render()">Today</button>
          <button onclick="calMonth=[${mo===11?yr+1:yr},${mo===11?0:mo+1}];render()">▶</button>
          <button class="btn-rest" onclick="stepOneDay()">Next Day</button>
          <button class="go" onclick="advanceToNextMatch()">Next match</button>
        </div>
      </div>
      <div class="cal-grid">${cells}</div>
    </div>
    <div class="tile"><h2>Upcoming schedule</h2>${upcoming}</div>
  </div>`;
}

/* Tooltips */
const P={},ov=p=>{P[p.id]=p;return`<button class="ovr" data-i="${p.id}">${p.r}</button>`};
const tip=document.body.appendChild(document.createElement('div'));tip.id='tip';tip.hidden=true;
function statList(p){
  const off=[[-25,-40,-15,-25,0,-5],[-3,-22,-8,-10,5,3],[0,-6,5,2,-8,-3],[5,4,-7,3,-35,-2]][p.p];
  const names=p.p?AB:['Reflexes','Kicking','Handling','Diving','Positioning','Physical'];
  const gk=[2,-8,1,2,0,-5];
  return names.map((n,i)=>[n,Math.max(25,Math.min(99,p.r+(p.p?off[i]:gk[i])+p.id*(i+3)%7-3))]);
}
function attrs(p){const cb=club().sq.some(x=>x.id===p.id)?bonus():[];
  return statList(p).map(([n,v],i)=>`<div class="row"><span>${n}</span><b>${Math.min(99,v+(cb[i]||0))}${cb[i]?` <small>(+${cb[i]})</small>`:''}</b></div>`).join('');
}
function showTip(e){const b=e.target.closest&&e.target.closest('.ovr,.pl');if(!b){tip.hidden=true;return}const p=P[b.dataset.i];if(!p)return;
  tip.innerHTML=`<b data-no-tr>${esc(p.n)}</b>${aid(p)}<div class="num">${p.r} <small style="font-size:13px">OVR</small></div><div>${POS[p.p]}, Age ${p.a}, €${value(p)}M</div><div>Fitness ${fitness(p)} · Potential ${potRange(p)}</div>`+attrs(p);
  tip.hidden=false;const r=b.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(innerWidth-195,r.left-60))+'px';tip.style.top=(r.bottom+tip.offsetHeight+8>innerHeight?Math.max(8,r.top-tip.offsetHeight-6):r.bottom+6)+'px'}
['mouseover','focusin'].forEach(n=>document.addEventListener(n,showTip));
addEventListener('scroll',()=>tip.hidden=true,true);

/* Localization (synchronized EN / VI / ZH) */
const rows=t=>Object.fromEntries(t.split('\n').filter(Boolean).map(l=>{const[e,v,z]=l.split('|');return[e,{vi:v,zh:z}]}));
const WORDS=rows(`Choose your league and club|Chọn giải đấu và câu lạc bộ của bạn|选择你的联赛和俱乐部
Step 1: pick a country|Bước 1: chọn quốc gia|第1步：选择国家
Step 2: pick a division|Bước 2: chọn hạng đấu|第2步：选择联赛级别
pick a club|chọn câu lạc bộ|选择俱乐部
Choose a club|Chọn câu lạc bộ|选择俱乐部
Choose a country|Chọn quốc gia|选择国家
Choose a division|Chọn hạng đấu|选择联赛级别
First Division England|Hạng Nhất Anh|英格兰甲级联赛
Second Division England|Hạng Nhì Anh|英格兰乙级联赛
Third Division England|Hạng Ba Anh|英格兰丙级联赛
First Division Spain|Hạng Nhất Tây Ban Nha|西班牙甲级联赛
Second Division Spain|Hạng Nhì Tây Ban Nha|西班牙乙级联赛
Third Division Spain|Hạng Ba Tây Ban Nha|西班牙丙级联赛
First Division Italy|Hạng Nhất Ý|意大利甲级联赛
Second Division Italy|Hạng Nhì Ý|意大利乙级联赛
Third Division Italy|Hạng Ba Ý|意大利丙级联赛
First Division Germany|Hạng Nhất Đức|德国甲级联赛
Second Division Germany|Hạng Nhì Đức|德国乙级联赛
Third Division Germany|Hạng Ba Đức|德国丙级联赛
First Division France|Hạng Nhất Pháp|法国甲级联赛
Second Division France|Hạng Nhì Pháp|法国乙级联赛
Third Division France|Hạng Ba Pháp|法国丙级联赛
England League Cup|Cúp Liên đoàn Anh|英格兰联赛杯
England Cup|Cúp Anh|英格兰足总杯
Spain Cup|Cúp Tây Ban Nha|西班牙国王杯
Italy Cup|Cúp Ý|意大利杯
Germany Cup|Cúp Đức|德国杯
France Cup|Cúp Pháp|法国杯
First Europe Cup|Cúp C1 Châu Âu|欧洲冠军杯
Second Europe Cup|Cúp C2 Châu Âu|欧罗巴杯
Third Europe Cup|Cúp C3 Châu Âu|欧协杯
England|Anh|英格兰
Spain|Tây Ban Nha|西班牙
Italy|Ý|意大利
Germany|Đức|德国
France|Pháp|法国
Save blocked by browser|Trình duyệt chặn lưu dữ liệu|浏览器阻止了保存
Enter your name|Nhập tên của bạn|输入你的名字
Unnamed|Chưa đặt tên|未命名
Manager|HLV|主教练
Slot|Ô lưu|存档位
Empty|Trống|空
Press again|Nhấn lại để xác nhận|再次点击确认
divisions|hạng đấu|个级别
clubs|câu lạc bộ|家俱乐部
Default match speed|Tốc độ trận đấu mặc định|默认比赛速度
Color theme|Giao diện màu|主题配色
Purple / Blue|Tím / Xanh dương|紫 / 蓝
Green / Black|Xanh lá / Đen|绿 / 黑
White / Red|Trắng / Đỏ|白 / 红
Ocean Blue|Xanh đại dương|海洋蓝
Black / Gold|Đen / Vàng|黑 / 金
Language|Ngôn ngữ|语言
Layout mode|Chế độ giao diện|界面模式
Auto (by screen)|Tự động (theo màn hình)|自动（按屏幕）
Desktop|Máy tính|电脑版
Mobile|Điện thoại|手机版
Low (780×420)|Thấp (780×420)|低 (780×420)
Standard (1040×560)|Tiêu chuẩn (1040×560)|标准 (1040×560)
High (1560×840)|Cao (1560×840)|高 (1560×840)
Ultra (2080×1120)|Siêu nét (2080×1120)|超高 (2080×1120)
On (no effects, 30 FPS)|Bật (tắt hiệu ứng, 30 FPS)|开（关闭特效，30 FPS）
Off|Tắt|关
Screen refresh rate detected:|Tần số quét màn hình:|检测到的屏幕刷新率：
Refresh rate|Tần số quét|刷新率
Frame rate|Tốc độ khung hình|帧率
Match resolution|Độ phân giải trận đấu|比赛分辨率
Battery saver|Tiết kiệm pin|省电模式
Click a shield card to inspect · Drag between cards or Bench to swap|Bấm thẻ để xem · Kéo giữa các thẻ hoặc Dự bị để hoán đổi|点击卡片查看 · 在卡片或替补席间拖动换人
Tap/drag to swap|Chạm/kéo để đổi|点击/拖动换人
Full time — Back to Match|Hết giờ — Quay lại Trận đấu|全场结束 — 返回比赛
Skip to full time|Bỏ qua đến hết giờ|跳过至全场结束
Subs left:|Quyền thay người:|剩余换人：
Play style|Lối chơi|比赛风格
Push Forward|Đẩy cao đội hình|压上进攻
Encourage|Khích lệ|鼓励
Focus!|Tập trung!|集中注意力！
Missed shot:|Sút trượt:|射门偏出：
Yellow:|Thẻ vàng:|黄牌：
Goal!|Vào!|进球！
replaces|thay|换下
[Shout]|[Chỉ đạo]|[喊话]
[Sub]|[Thay người]|[换人]
Speed|Tốc độ|速度
1. Park the bus|1. Đổ bê tông|1. 摆大巴
2. Defensive|2. Phòng ngự|2. 防守
3. Balanced|3. Cân bằng|3. 平衡
4. Attacking|4. Tấn công|4. 进攻
5. All-out attack|5. Tổng tấn công|5. 全力进攻
Sweeper Keeper|Thủ môn quét|清道夫门将
Goalkeeper|Thủ môn|门将
Ball-Playing CB|Trung vệ triển khai bóng|出球中卫
Fullback|Hậu vệ biên|边后卫
Wingback|Hậu vệ chạy cánh|翼卫
Defender|Hậu vệ|后卫
Deep Playmaker|Tiền vệ kiến thiết lùi sâu|后置组织核心
Shadow Striker|Tiền đạo ảo|影子前锋
Wide Midfielder|Tiền vệ biên|边前卫
Box-to-Box|Tiền vệ con thoi|全能中场
Advanced Forward|Tiền đạo mục tiêu cao|突前前锋
Inside Forward|Tiền đạo cánh bó trong|内锋
Target Forward|Tiền đạo làm tường|站桩中锋
Poacher|Sát thủ vòng cấm|抢点型前锋
Build-Up|Xây dựng lối chơi|组织推进
Defend|Phòng ngự|防守
Balanced|Cân bằng|平衡
Attack|Tấn công|进攻
Low|Thấp|低
Medium|Trung bình|中
High|Cao|高
Backup|Dự bị|替补
Rotation|Xoay tua|轮换
Key player|Trụ cột|核心球员
Matchday today|Hôm nay có trận|今日比赛
days until match|ngày tới trận đấu|天后比赛
day until match|ngày tới trận đấu|天后比赛
days rest|ngày nghỉ|天休息
day rest|ngày nghỉ|天休息
match|trận|场
Match income:|Thu nhập trận đấu:|比赛收入：
Possession:|Kiểm soát bóng:|控球率：
Shots:|Số cú sút:|射门：
Penalties|Luân lưu|点球大战
Agg|Tổng tỉ số|总比分
Injured:|Chấn thương:|受伤：
Injured|Chấn thương|受伤
matches|trận|场
End of season|Kết thúc mùa giải|赛季结束
Season complete|Mùa giải đã kết thúc|赛季已完成
Upcoming schedule|Lịch sắp tới|即将到来
Current day|Ngày hiện tại|当前日期
Today|Hôm nay|今天
Next Day|Ngày tiếp theo|下一天
Next match|Trận tiếp theo|下一场
Full time|Hết giờ|全场结束
Calendar|Lịch thi đấu|赛程日历
3D Pitch|Sân 3D|3D球场
List|Danh sách|列表
All leagues|Tất cả giải đấu|所有联赛
All positions|Tất cả vị trí|所有位置
Search...|Tìm kiếm...|搜索...
Search|Tìm kiếm|搜索
Looking for|Tìm kiếm|查找
Any|Bất kỳ|任意
Minimum|Tối thiểu|最低
results|kết quả|条结果
(top 30 shown)|(hiển thị 30 đầu tiên)|（仅显示前30条）
No match. Loosen the filters.|Không có kết quả. Hãy nới bộ lọc.|无匹配结果，请放宽筛选条件。
Max level|Cấp tối đa|已满级
Scout player|Tuyển cầu thủ trẻ|球探搜寻新秀
Upgrade|Nâng cấp|升级
Level|Cấp|等级
Total bonus|Tổng cộng thêm|总加成
Hire coaches in Transfers → Scout.|Thuê HLV tại Chuyển nhượng → Trinh sát.|请在 转会 → 球探 中聘用教练。
Max +5 per ability, +10 total|Tối đa +5 mỗi chỉ số, +10 tổng|单项最高+5，总计最高+10
Preferred foot|Chân thuận|惯用脚
Weak foot|Chân không thuận|逆足
Skill moves|Kỹ thuật|花式技巧
Man of the match|Cầu thủ hay nhất trận|全场最佳
Clean sheets|Sạch lưới|零封
Avg rating|Điểm TB|平均评分
Wage / week|Lương / tuần|周薪
Wage (€K)|Lương (€K)|周薪 (€K)
Bonus (€M)|Thưởng (€M)|奖金 (€M)
Weekly costs:|Chi phí tuần:|每周支出：
Recent transfers|Chuyển nhượng gần đây|近期转会
Nothing yet|Chưa có dữ liệu|暂无记录
Send offer|Gửi đề nghị|发送报价
Contract:|Hợp đồng:|合同：
Contracts|Hợp đồng|合同
Renew|Gia hạn|续约
I am listening. What is your offer?|Tôi đang nghe. Đề nghị của bạn là gì?|我在听，你的报价是多少？
Your budget cannot cover this offer.|Ngân sách không đủ cho đề nghị này.|你的预算不足以承担此报价。
That offer is far too low.|Đề nghị đó quá thấp.|这个报价太低了。
You are still in|Bạn vẫn đang dự giải|你仍在赛事中
You are out|Bạn đã bị loại|你已被淘汰
You are out of the|Bạn đã bị loại khỏi|你已被淘汰出
won the|vô địch|夺得
won|vô địch|夺冠
League phase|Vòng phân hạng|联赛阶段
Knockout play-off|Play-off loại trực tiếp|淘汰赛附加赛
Round of 32|Vòng 32 đội|32强
Round of 16|Vòng 16 đội|16强
Quarter-final|Tứ kết|四分之一决赛
Semi-final|Bán kết|半决赛
Round 1|Vòng 1|第1轮
Final|Chung kết|决赛
leg|lượt|回合
Promoted to|Thăng hạng lên|升入
Relegated to|Xuống hạng xuống|降入
Wages and running costs:|Lương và chi phí vận hành:|工资及运营成本：
Shirt and product sales:|Doanh thu áo đấu & sản phẩm:|球衣及周边销售：
Recovery session complete: squad fitness boosted (+12%)|Tập hồi phục xong: thể lực toàn đội (+12%)|恢复训练完成：全队体能提升 (+12%)
Advanced 1 day to|Qua 1 ngày, đến|推进1天至
is today. Play it or Quick sim from the Match tab first.|diễn ra hôm nay. Hãy chơi hoặc giả lập nhanh ở mục Trận đấu.|就在今天，请先在比赛标签页进行比赛或快速模拟。
Play it or Quick sim from the Match tab.|Hãy chơi hoặc giả lập nhanh ở mục Trận đấu.|请在比赛标签页进行比赛或快速模拟。
Match day:|Ngày thi đấu:|比赛日：
Signed|Đã chiêu mộ|已签下
Renewed|Đã gia hạn|已续约
Loaned|Đã mượn|已租借
Sold|Đã bán|已出售
from|từ|自
for|với giá|转会费
until|đến|至
ended the talks|đã chấm dứt đàm phán|已结束谈判
Youth Academy|Trung tâm đào tạo trẻ|青训中心
Player info|Thông tin cầu thủ|球员信息
Live Tactics|Chỉ đạo chiến thuật|实时战术
Substitutions|Thay người|换人
Commentary|Bình luận|解说
2D Match Sim|Giả lập 2D|2D 比赛模拟
Quick sim|Giả lập nhanh|快速模拟
Auto pick|Tự chọn|自动选人
Main menu|Menu chính|主菜单
New game|Game mới|新游戏
Load game|Tải game|读取游戏
Fitness coach|HLV thể lực|体能教练
Tactical coach|HLV chiến thuật|战术教练
Positioning|Chọn vị trí|站位
Ball Control|Kiểm soát bóng|控球
Short Passing|Chuyền ngắn|短传
Long Passing|Chuyền dài|长传
Long Shots|Sút xa|远射
Shot Power|Lực sút|射门力量
Sprint Speed|Tốc độ chạy|冲刺速度
Acceleration|Tăng tốc|加速
Finishing|Dứt điểm|射术
Volleys|Vô-lê|凌空抽射
Crossing|Tạt bóng|传中
Free Kick|Đá phạt|任意球
Vision|Tầm nhìn|视野
Curve|Độ xoáy|弧线
Agility|Linh hoạt|敏捷
Balance|Thăng bằng|平衡
Reactions|Phản ứng|反应
Dribbling|Rê bóng|盘带
Composure|Bình tĩnh|沉着
Interceptions|Cắt bóng|拦截
Heading|Đánh đầu|头球
Def Awareness|Nhận thức phòng ngự|防守意识
Standing Tackle|Tắc bóng đứng|抢断
Sliding Tackle|Xoạc bóng|铲球
Jumping|Bật nhảy|弹跳
Stamina|Thể lực|体力
Aggression|Quyết liệt|侵略性
Reflexes|Phản xạ|反应扑救
Kicking|Phát bóng|大脚开球
Handling|Bắt bóng|手控球
Diving|Đổ người|扑救
Shooting|Dứt điểm|射门
Passing|Chuyền bóng|传球
Defending|Phòng ngự|防守
Physical|Thể chất|身体
Pace|Tốc độ|速度
Ability|Khả năng|能力
Rating|Đánh giá|星级
Potential|Tiềm năng|潜力
Promote|Đôn lên đội 1|提拔
Release|Thanh lý|解约
✕ Close|✕ Đóng|✕ 关闭
📋 Board|📋 Ban lãnh đạo|📋 董事会
🏆 Trophies|🏆 Danh hiệu|🏆 荣誉
Trophy room|Phòng truyền thống|荣誉室
No trophies yet.|Chưa có danh hiệu nào.|暂无荣誉
By competition|Theo giải đấu|按赛事
By season|Theo mùa giải|按赛季
⚙ Settings|⚙ Cài đặt|⚙ 设置
Settings|Cài đặt|设置
Fixtures|Lịch thi đấu|赛程
Academy|Học viện trẻ|青训营
Scouting|Tuyển trạch|球探搜寻
Scout|Trinh sát|球探
Coaches|Huấn luyện viên|教练
Coach|HLV|教练
Players|Cầu thủ|球员
Player|Cầu thủ|球员
Fitness|Thể lực|体能
Intensity|Cường độ|比赛强度
Strength|Sức mạnh|实力
Transfers|Chuyển nhượng|转会
Transfer|Chuyển nhượng|转会
Continue|Tiếp tục|继续
Delete|Xóa|删除
Back|Quay lại|返回
Home|Sân nhà|主场
Away|Sân khách|客场
Bench|Dự bị|替补
Start|Đá chính|首发
Pause|Tạm dừng|暂停
Resume|Tiếp tục|继续
Hire|Thuê|聘用
Sign|Ký hợp đồng|签约
Apply|Áp dụng|启用
Remove|Gỡ|停用
Buy|Mua|买入
Sell|Bán|出售
Loan|Mượn|租借
Role|Vai trò|角色
Focus|Trọng tâm|重心
Squad|Đội hình|阵容
Table|Bảng xếp hạng|积分榜
Match|Trận đấu|比赛
Hub|Trung tâm|主页
Season|Mùa|赛季
Matchday|Vòng|轮次
Position|Hạng|排名
Budget|Ngân sách|预算
Window|Chợ|转会窗
Open|Mở|开放
Closed|Đóng|关闭
Apps|Số trận|出场
Goals|Bàn thắng|进球
Assists|Kiến tạo|助攻
MOTM|Hay nhất trận|全场最佳
Bonus|Cộng thêm|加成
Contract|Hợp đồng|合同
Value|Giá trị|身价
Price|Giá|价格
Height|Chiều cao|身高
Right|Phải|右
Left|Trái|左
Club|CLB|俱乐部
Age|Tuổi|年龄
Until|Đến|至
Out|Nghỉ|缺阵
In|Vào|上场
Win|Thắng|胜
Draw|Hòa|平
Loss|Thua|负
All|Tất cả|全部
January|Tháng 1|1月
February|Tháng 2|2月
March|Tháng 3|3月
April|Tháng 4|4月
May|Tháng 5|5月
June|Tháng 6|6月
July|Tháng 7|7月
August|Tháng 8|8月
September|Tháng 9|9月
October|Tháng 10|10月
November|Tháng 11|11月
December|Tháng 12|12月
Jan|Thg 1|1月
Feb|Thg 2|2月
Mar|Thg 3|3月
Apr|Thg 4|4月
Jun|Thg 6|6月
Jul|Thg 7|7月
Aug|Thg 8|8月
Sep|Thg 9|9月
Oct|Thg 10|10月
Nov|Thg 11|11月
Dec|Thg 12|12月
Sun|CN|周日
Mon|T2|周一
Tue|T3|周二
Wed|T4|周三
Thu|T5|周四
Fri|T6|周五
Sat|T7|周六
Pts|Điểm|积分
GD|HS|净胜
Pos|VT|位置`);
const keys=Object.keys(WORDS).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\/]/g,'\\$&'));
const CLUB_PROT=/\b(Athletic Club|Club Brugge|Racing Santander|Hull City|Real Madrid|Aston Villa|Man United|Man City|Crystal Palace|Nottingham Forest|West Ham|Sheffield United|West Brom|Bristol City|Oxford United|Sporting Gijón|Rayo Vallecano|Celta Vigo|Real Betis|Real Sociedad|Atalanta|Bayern München|Union Berlin|Werder Bremen|Paris SG|Paris FC|Red Star FC)\b/g;
const RX=new RegExp('(?<![A-Za-z0-9_])('+keys.join('|')+')(?![A-Za-z0-9_])','g');
const tr=t=>{if(LANG==='en'||!t)return t;const saved=[];const safe=String(t).replace(CLUB_PROT,m=>{saved.push(m);return `\u0000${saved.length-1}\u0000`});const out=safe.replace(RX,m=>WORDS[m]&&WORDS[m][LANG]?WORDS[m][LANG]:m).replace(/\u0000(\d+)\u0000/g,(_,i)=>saved[+i]);return LANG==='zh'?out.replace(/：\s+/g,'：'):out};
function localize(n){
  if(!n)return;
  if(n.nodeType===3){
    if(n.parentElement&&n.parentElement.closest('[data-no-tr],script,style'))return;
    const raw=n.nodeValue;
    if(!raw||!raw.trim())return;
    if(raw!==n._t){const v=tr(raw);n._t=v;if(v!==raw)n.nodeValue=v}
    return;
  }
  if(n.nodeType===1){
    if(n.nodeName==='SCRIPT'||n.nodeName==='STYLE')return;
    if(n.hasAttribute&&n.hasAttribute('data-no-tr'))return;
    ['placeholder','title','aria-label'].forEach(attr=>{
      const val=n.getAttribute(attr);
      if(val&&val!==n['_t_'+attr]){const v=tr(val);n['_t_'+attr]=v;if(v!==val)n.setAttribute(attr,v)}
    });
    n.childNodes.forEach(localize);
  }
}
new MutationObserver(l=>{if(LANG!=='en')l.forEach(m=>m.type==='characterData'?localize(m.target):m.addedNodes.forEach(localize))}).observe(document.body,{childList:true,subtree:true,characterData:true});
function setLang(v){LANG=v;document.documentElement.lang=v;try{localStorage.setItem('ghe-hlv-lang',v)}catch(e){}render();if(LANG!=='en')localize(document.body)}
document.documentElement.lang=LANG;

/* Screens */
const tbl=(head,rows)=>`<div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows}</table></div>`;
function go(s){scr=s;render()}
function openLeague(k){sel=k;if(k)pick=k;render();scrollTo(0,0)}
function load(n){G=saved(n);if(G){addTiers();addCups();tab='hub';lastResult=null}render()}
function drop(b,n){if(!b.dataset.ask){b.dataset.ask=1;b.textContent=tr('Press again');return}try{localStorage.removeItem(key(n))}catch(e){}render()}
/* Display settings */
const load_=(k,d)=>{try{return+localStorage.getItem('ghe-hlv-'+k)||d}catch(e){return d}};
let FPS=load_('fps',60),RES=load_('res',1),ECO=load_('eco',0),HZSEL=load_('hz',60),HZ=60,UIMODE='auto';
try{UIMODE=localStorage.getItem('ghe-hlv-ui')||'auto'}catch(e){}
const mql=matchMedia('(max-width:680px)');
function applyUI(){
  const r=document.documentElement;
  if(UIMODE==='mobile'||UIMODE==='desktop')r.dataset.ui=UIMODE;
  else delete r.dataset.ui;
  r.toggleAttribute('data-mob',UIMODE==='mobile'||(UIMODE==='auto'&&mql.matches));
}
function setUI(v){UIMODE=v;try{localStorage.setItem('ghe-hlv-ui',v)}catch(e){}applyUI();render()}
mql.addEventListener?.('change',applyUI);
applyUI();
function setOpt(k,v){if(k==='fps')FPS=v;if(k==='res')RES=v;if(k==='eco')ECO=v;if(k==='hz')HZSEL=v;try{localStorage.setItem('ghe-hlv-'+k,v)}catch(e){}applyEco();render()}
function applyEco(){document.documentElement.toggleAttribute('data-eco',!!ECO)}
function detectHz(){let n=0,t0;const f=t=>{t0??=t;if(++n<31)return requestAnimationFrame(f);const hz=30000/(t-t0);HZ=hz>105?120:hz>75?90:60};requestAnimationFrame(f)}
const fpsCap=()=>ECO?30:Math.min(FPS,HZSEL,HZ);
const opt=(label,k,cur,list,off)=>`<div class="row"><span>${label}</span><select onchange="setOpt('${k}',+this.value)" ${off?'disabled':''}>${list.map(([v,n,no])=>`<option value="${v}" ${v===cur?'selected':''} ${no?'disabled':''}>${n}</option>`).join('')}</select></div>`;
function settings(){return`<div class="tile"><h2>Settings</h2>
  <div class="row"><span>Layout mode</span><select onchange="setUI(this.value)">${[['auto','Auto (by screen)'],['desktop','Desktop'],['mobile','Mobile']].map(([v,n])=>`<option value="${v}" ${v===UIMODE?'selected':''}>${n}</option>`).join('')}</select></div>
  ${opt('Frame rate','fps',ECO?30:FPS,[30,60,90,120].map(n=>[n,n+' FPS',n>Math.max(60,HZ)]),ECO)}
  ${opt('Refresh rate','hz',ECO?60:Math.min(HZSEL,HZ),[60,90,120].map(n=>[n,n+' Hz',n>HZ]),ECO)}
  <div class="row"><small style="color:var(--mut)">Screen refresh rate detected: ${HZ} Hz</small></div>
  ${opt('Match resolution','res',RES,[[.75,'Low (780×420)'],[1,'Standard (1040×560)'],[1.5,'High (1560×840)'],[2,'Ultra (2080×1120)']])}
  ${opt('Battery saver','eco',ECO,[[0,'Off'],[1,'On (no effects, 30 FPS)']])}
  <div class="row"><span>Default match speed</span><select onchange="SPD=+this.value;try{localStorage.setItem('ghe-hlv-spd',SPD)}catch(e){}">${[1,2,4,8].map(n=>`<option value="${n}" ${n===SPD?'selected':''}>x${n}</option>`).join('')}</select></div>
  <div class="row"><span>Language</span><select onchange="setLang(this.value)">${[['en','English'],['vi','Tiếng Việt'],['zh','中文']].map(([v,n])=>`<option value="${v}" ${v===LANG?'selected':''}>${n}</option>`).join('')}</select></div>
  <div class="row"><span>Color theme</span><select onchange="paint(this.value)">${[['purple','Purple / Blue'],['green','Green / Black'],['red','White / Red'],['ocean','Ocean Blue'],['gold','Black / Gold']].map(([v,n])=>`<option value="${v}" ${v===THEME?'selected':''}>${n}</option>`).join('')}</select></div>
</div>`}
function chooser(){
  const teams=k=>DATA[k].split(',').map(s=>{const i=s.lastIndexOf(' ');return[s.slice(0,i),+s.slice(i+1)]});
  $('info').textContent=tr(sel?`${sel}: pick a club`:nat===null?'Step 1: pick a country':'Step 2: pick a division');
  $('nav').innerHTML=sel?'<button onclick="openLeague(null)">Back</button>':nat===null?'<button onclick="go(\'menu\')">Back</button>':'<button onclick="nat=null;render()">Back</button>';
  $('view').innerHTML=`<h2 class="banner">${sel?'Choose a club':nat===null?'Choose a country':'Choose a division'}</h2>${sel?'':`<p>Manager <input maxlength="24" placeholder="Enter your name" value="${esc(coach)}" oninput="coach=this.value"> Slot <select onchange="slot=+this.value">${[1,2,3].map(n=>{const g=saved(n);return`<option value="${n}" ${n===slot?'selected':''}>${n}: ${g?esc(g.coach||'Unnamed'):'Empty'}</option>`}).join('')}</select></p>`}<div class="cards">`+(sel?
    teams(sel).map(([n,r],i)=>`<button onclick="start(pick,${i})"><span class="num">${r}</span><svg viewBox="0 0 40 46"><path d="M20 1l18 7v23L20 45 2 31V8z" fill="hsl(${i*67%360} 60% 38%)" stroke="#fff" stroke-width="2"/><text x="20" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${n.split(' ').length>1?n.split(' ').map(w=>w[0]).join('').slice(0,3):n.slice(0,3).toUpperCase()}</text></svg><b data-no-tr>${n}</b></button>`):
    nat===null?LANDS.map((n,i)=>`<button onclick="nat=${i};render()">${lg(PYR[i][0])}<b>${n}</b><small>${PYR[i].length} divisions</small></button>`):
    PYR[nat].map((k,i)=>{const t=teams(k);return`<button onclick="openLeague('${k}')"><span class="num">${Math.max(...t.map(x=>x[1]))}</span>${lg(k)}<b>${k}</b><small>${LANG==='vi'?`Hạng ${i+1}`:LANG==='zh'?`第${i+1}级`:`Tier ${i+1}`} · ${t.length} clubs</small></button>`})).join('')+'</div>';
}
/* Main menu background: a full-screen pitch with two teams of mini players */
function menuPitch(cv){
  const c=cv.getContext('2d'),rnd=(a,b)=>a+Math.random()*(b-a);
  // positions are 0..1 of the pitch, so any screen shape works
  const shape=[[.04,.5],[.18,.18],[.16,.4],[.16,.6],[.18,.82],[.36,.25],[.32,.5],[.36,.75],[.56,.2],[.6,.5],[.56,.8]];
  const men=[0,1].flatMap(t=>shape.map(([x,y])=>{const hx=t?1-x:x;return{t,hx,hy:y,x:hx,y,run:rnd(0,9),kit:t?'#f4f4f4':'#e8b020'}}));
  const ball={x:.5,y:.5};let to=men[9],hold=0,last=0,W=0,H=0;
  function draw(){
    const r=Math.min(devicePixelRatio||1,2);if(W!==cv.clientWidth*r||H!==cv.clientHeight*r){W=cv.width=cv.clientWidth*r;H=cv.height=cv.clientHeight*r}
    const L=W*.025,T=H*.09,w=W-2*L,h=H*.88-T+H*.02,X=v=>L+v*w,Y=v=>T+v*h,u=Math.max(Math.min(W,H)/55,6);
    for(let i=0;i<14;i++){c.fillStyle=i%2?'#2f7d32':'#37903a';c.fillRect(i*W/14,0,W/14+1,H)}
    const sky=c.createLinearGradient(0,0,0,T);sky.addColorStop(0,'#06110d');sky.addColorStop(1,'#1d3b2a');c.fillStyle=sky;c.fillRect(0,0,W,T*.8);
    for(let i=0;i<W;i+=u*.9){c.fillStyle=['#c9a23a','#5f7a68','#2c4638'][(i/u*7|0)%3];c.fillRect(i,T*.25+(i*13%11)*T*.03,u*.45,u*.45)}
    c.strokeStyle='#ffffffb0';c.lineWidth=Math.max(2,u/6);c.strokeRect(L,T,w,h);
    c.beginPath();c.moveTo(X(.5),T);c.lineTo(X(.5),T+h);c.stroke();
    c.beginPath();c.arc(X(.5),Y(.5),Math.min(w,h)*.14,0,7);c.stroke();
    [0,1].forEach(s=>{const bx=(v)=>s?X(1-v):X(v);[[.15,.22,.78],[.055,.37,.63]].forEach(([d,a,b])=>c.strokeRect(Math.min(bx(0),bx(d)),Y(a),d*w,(b-a)*h));
      c.strokeStyle='#fff';c.strokeRect(Math.min(bx(0),bx(-.018)),Y(.43),.018*w,.14*h);c.strokeStyle='#ffffffb0'});
    [...men].sort((a,b)=>a.y-b.y).forEach(m=>{const x=X(m.x),y=Y(m.y),step=Math.sin(m.run)*u*.45;
      c.fillStyle='#0005';c.beginPath();c.ellipse(x,y,u*.7,u*.25,0,0,7);c.fill();
      c.strokeStyle='#1b1b1b';c.lineWidth=u*.28;c.beginPath();c.moveTo(x-u*.2,y-u*.8);c.lineTo(x-u*.2+step,y);c.moveTo(x+u*.2,y-u*.8);c.lineTo(x+u*.2-step,y);c.stroke();
      c.fillStyle=m.kit;c.fillRect(x-u*.55,y-u*1.9,u*1.1,u*1.15);
      c.fillStyle='#e0a878';c.beginPath();c.arc(x,y-u*2.35,u*.45,0,7);c.fill()});
    c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=1;c.beginPath();c.arc(X(ball.x),Y(ball.y)-u*.35,u*.38,0,7);c.fill();c.stroke();
  }
  function move(dt){
    const go=(o,x,y,v)=>{const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy),k=d?Math.min(1,v*dt/d):0;o.x+=dx*k;o.y+=dy*k;return d};
    men.forEach(m=>{const d=m===to?go(m,ball.x,ball.y,.00009):go(m,m.hx+(ball.x-.5)*(m.hx<.1||m.hx>.9?.05:.3),m.hy+(ball.y-m.hy)*.18,.00007);if(d>.004)m.run+=dt*.014});
    if(go(ball,to.x,to.y,.00045)<.012&&(hold+=dt)>450){hold=0;
      const near=men.filter(m=>m!==to).sort((a,b)=>Math.hypot(a.x-to.x,a.y-to.y)-Math.hypot(b.x-to.x,b.y-to.y));to=near[rnd(0,7)|0]}
  }
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function frame(t){
    if(!cv.isConnected)return;
    requestAnimationFrame(frame);
    if(last&&t-last<1000/fpsCap()-2)return;
    if(!still&&!ECO)move(Math.min(50,t-(last||t)));
    last=t;draw();
  }
  requestAnimationFrame(frame);
}
function menu(){
  sel=null;nat=null;$('nav').innerHTML='';
  if(scr==='load'){$('view').innerHTML='<h2>Load game</h2>'+[1,2,3].map(n=>{const g=saved(n);return`<div class="tile" style="margin-bottom:8px"><h2>Slot ${n}</h2><div>${g?`<span data-no-tr>${esc(g.coach||'Unnamed')} · ${g.L[g.me[0]].t[g.me[1]].n}</span> · Season ${g.year}`:'Empty'}</div>${g?`<div><button class="go" onclick="load(${n})">Continue</button><button onclick="drop(this,${n})">Delete</button></div>`:''}</div>`}).join('')+'<p><button onclick="go(\'menu\')">Back</button></p>';return}
  if(scr==='set'){$('view').innerHTML=settings()+'<p><button onclick="go(\'menu\')">Back</button></p>';return}
  $('view').innerHTML=`<div class="stage"><canvas id="bg" aria-hidden="true"></canvas><img alt="The Dugout" src="assets/logo.webp"><div class="mbtns"><button onclick="go('new')"><i data-no-tr>▶</i><span>New game</span></button><button onclick="go('load')"><i data-no-tr>💾</i><span>Load game</span></button><button onclick="go('set')"><i data-no-tr>⚙</i><span>Settings</span></button></div></div>`;
  menuPitch($('bg'));
}
function uclPanel(){const c=G.cup,thP=LANG==='vi'?'Tr':LANG==='zh'?'场':'P',head=`<p style="margin:4px 0"><b>${c.win?esc(c.win)+' won':stage(c.d)}</b></p>`;
  if(c.d<8)return head+`<table class="stand"><tr><th>Club</th><th data-no-tr>${thP}</th><th>GD</th><th>Pts</th></tr>${cupTable().map((v,i)=>{const t=T(v.j);return`<tr class="${t===club()?'mine':''}" style="${tone(t.n)}"><td data-no-tr>${i+1}. ${esc(t.n)}</td><td>${v.P}</td><td>${v.gd}</td><td><b>${v.pt}</b></td></tr>`}).join('')}</table>`;
  return head+c.ties.map(([a,b])=>`<div class="row ${[a,b].some(j=>T(j)===club())?'me':''}"><span data-no-tr>${esc(T(a).n)} - ${esc(T(b).n)}</span><b>${c.agg[a]||0}:${c.agg[b]||0}</b></div>`).join('')}
/* Scouting & Coaching staff */
const AB=['Pace','Shooting','Passing','Dribbling','Defending','Physical'],CTYPE={fit:['Fitness coach',[0,5]],tac:['Tactical coach',[1,2,3,4]]};
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const staff=()=>G.staff||(G.staff=[]);
const boost=list=>AB.map((_,i)=>list.reduce((t,c)=>t+(c.b[i]||0),0));
const bonus=()=>boost(staff().filter(c=>c.on));
const fits=list=>{const b=boost(list);return b.every(v=>v<=5)&&b.reduce((a,v)=>a+v,0)<=10};
function newCoach(type,st){const b=[0,0,0,0,0,0],ab=CTYPE[type][1];for(let i=0;i<st;i++)b[ab[R(ab.length)]]++;return{id:G.nid++,n:TEN[R(20)]+' '+HO[R(30)],type,stars:st,b,fee:st*st}}
const boostText=c=>c.b.map((v,i)=>v?`+${v} ${AB[i]}`:'').filter(Boolean).join(', ');
function newPool(){const many=(n,f)=>Array.from({length:n},(_,i)=>f(i));return{
  players:many(300,i=>{const st=1+i%5,q=mk(i%4,58+st*6,16+R(20));q.pot=potential(q);return q}),
  coaches:many(60,i=>newCoach(i%2?'tac':'fit',1+(i>>1)%5))}}
const pool=()=>G.pool||(G.pool=newPool(),delete G.offers,save(),G.pool);
const potential=p=>Math.max(p.r,p.pot??Math.min(94,p.r+Math.max(0,27-p.a)+p.id%4));
const price=x=>x.type?x.fee:+(value(x)*1.15).toFixed(1);
const MAXC=5;
function recruit(id){const m=pool(),pl=m.players.find(x=>x.id===id),x=pl||m.coaches.find(x=>x.id===id);
  if(!x||(pl?!open():staff().length>=MAXC)||!pay(price(x)))return;
  if(pl){addSpend(price(x));club().sq.push(x);m.players=m.players.filter(y=>y!==x)}else{staff().push(x);m.coaches=m.coaches.filter(y=>y!==x)}
  save();render()}
function toggleCoach(id){const c=staff().find(x=>x.id===id);if(!c.on&&!fits([...staff().filter(x=>x.on),c]))return;c.on=!c.on;save();render()}
function fireCoach(id){G.staff=staff().filter(c=>c.id!==id);save();render()}
const sf={kind:'player',pos:-1,age:'0',ovr:0,pot:0,ab:-1,min:60,role:'',stars:0};
function pick_(key,label,opts){return`<label style="display:inline-block;margin:0 8px 8px 0"><small>${label}</small><br><select onchange="sf.${key}=typeof sf.${key}==='number'?+this.value:this.value;render()">${opts.map(([k,n])=>`<option value="${k}" ${k===sf[key]?'selected':''}>${n}</option>`).join('')}</select></label>`}
function offerRow(x){const pl=!x.type,c=price(x),ok=G.money>=c&&(pl?open():staff().length<MAXC);
  return`<div class="row" style="border:1px solid var(--line);border-radius:10px;padding:10px;margin-bottom:8px;gap:10px"><b style="color:#fbbf24;white-space:nowrap">${pl?`${x.r} → ${potRange(x)}`:stars(x.stars)}</b>
  <span style="flex:1;min-width:0"><b data-no-tr>${esc(x.n)}</b> <small>${pl?`${POS[x.p]} · Age ${x.a}`:CTYPE[x.type][0]}</small><br><small style="color:var(--mut)">${pl?statList(x).map(([n,v])=>`${n} ${v}`).join(' · '):boostText(x)}</small></span>
  <button onclick="recruit(${x.id})" ${ok?'':'disabled'}>€${c}M</button></div>`}
function scoutView(){const m=pool(),pl=sf.kind==='player',nums=(a,any='Any')=>[[0,any],...a.map(n=>[n,n+'+'])];
  const found=pl?m.players.filter(x=>{const[lo,hi]=sf.age==='0'?[0,99]:sf.age.split('-').map(Number);
      return(sf.pos<0||x.p===sf.pos)&&x.a>=lo&&x.a<=hi&&x.r>=sf.ovr&&potLo(x)>=sf.pot&&(sf.ab<0||statList(x)[sf.ab][1]>=sf.min)}).sort((a,b)=>b.r-a.r||potential(b)-potential(a))
    :m.coaches.filter(x=>(!sf.role||x.type===sf.role)&&x.stars>=sf.stars&&(sf.ab<0||x.b[sf.ab])).sort((a,b)=>b.stars-a.stars);
  return`<div class="tile"><h2>Scouting</h2><p>${pick_('kind','Looking for',[['player','Player'],['coach','Coach']])}
  ${pl?pick_('pos','Position',[[-1,'All positions'],...POS.map((n,i)=>[i,n])])+pick_('age','Age',[['0','Any'],['16-20','16–20'],['21-25','21–25'],['26-30','26–30'],['31-40','31+']])+pick_('ovr','OVR',nums([60,70,75,80,85,90]))+pick_('pot','Potential',nums([70,80,85,90]))
    :pick_('role','Role',[['','Any'],['fit','Fitness coach'],['tac','Tactical coach']])+pick_('stars','Rating',[[0,'Any'],...[1,2,3,4,5].map(n=>[n,stars(n)])])}
  ${pick_('ab','Ability',[[-1,'Any'],...AB.map((n,i)=>[i,n])])}${pl&&sf.ab>=0?pick_('min','Minimum',[60,70,75,80,85,90].map(n=>[n,n+'+'])):''}</p>
  <p><small>${found.length} results${found.length>30?' (top 30 shown)':''}${pl?'':` · Coaches ${staff().length}/${MAXC}`}</small></p>${found.slice(0,30).map(offerRow).join('')||'No match. Loosen the filters.'}</div>`;
}
function coachView(){const b=bonus(),total=b.reduce((a,v)=>a+v,0),on=staff().filter(c=>c.on);
  return`<div class="tile"><h2>Coaches (${staff().length}/5)</h2><p>Total bonus ${total}/10 · ${b.map((v,i)=>`${AB[i]} +${v}`).join(' · ')}</p>
  ${staff().length?tbl(['Coach','Role','Rating','Bonus','',''],staff().map(c=>`<tr class="${c.on?'me':''}"><td data-no-tr>${esc(c.n)}</td><td>${CTYPE[c.type][0]}</td><td>${stars(c.stars)}</td><td>${boostText(c)}</td><td><button onclick="toggleCoach(${c.id})" ${c.on||fits([...on,c])?'':'disabled title="Max +5 per ability, +10 total"'}>${c.on?'Remove':'Apply'}</button></td><td><button onclick="fireCoach(${c.id})">Release</button></td></tr>`).join('')):'<p>Hire coaches in Transfers → Scout.</p>'}</div>`;
}
/* Player detail panel */
let selP=null;
const potLo=p=>Math.max(p.r,potential(p)-p.id%5),potRange=p=>`${potLo(p)}–${Math.max(potential(p),Math.min(99,potLo(p)+5))}`;
const SUBS=[['Acceleration','Sprint Speed'],['Positioning','Finishing','Shot Power','Long Shots','Volleys','Penalties'],['Vision','Crossing','Free Kick','Short Passing','Long Passing','Curve'],['Agility','Balance','Reactions','Ball Control','Dribbling','Composure'],['Interceptions','Heading','Def Awareness','Standing Tackle','Sliding Tackle'],['Jumping','Stamina','Strength','Aggression']];
const tone_=v=>v>=75?'#34d399':v>=50?'#facc15':'#f87171';
function playerPanel(p){const cb=bonus(),n=(k,m)=>(p.id*k)%m;
  const subLabel=x=>x==='Penalties'?(LANG==='vi'?'Phạt đền':LANG==='zh'?'点球':x):x==='Strength'?(LANG==='vi'?'Sức mạnh':LANG==='zh'?'力量':x):tr(x);
  const groups=statList(p).map(([name,v],i)=>{const main=Math.min(99,v+cb[i]);
    const subs=p.p?SUBS[i].map((x,j)=>[x,Math.max(20,Math.min(99,main+(p.id*(j+2)+i*5)%11-5))]):[];
    return`<div><div class="row"><b>${name}${cb[i]?` <small>(+${cb[i]})</small>`:''}</b><b style="color:${tone_(main)}">${main}</b></div>${(p.p?subs:[[name,main]]).map(([x,y])=>`<div class="row"><small data-no-tr>${subLabel(x)}</small><small>${y}</small></div><div style="height:3px;background:var(--line)"><div style="height:3px;width:${y}%;background:${tone_(y)}"></div></div>`).join('')}</div>`}).join('');
  const info=[['Age',p.a],['Potential',potRange(p)],['Fitness',fitness(p)],['Morale',moraleText(p)],['Role',tr(ROLES[squadRole(p)])],['Value',`€${value(p)}M`],['Wage / week',`€${wage(p)}K`],['Contract',ctEnd(p)],
    ['Preferred foot',n(7,4)?'Right':'Left'],['Weak foot',stars(2+n(3,3))],['Skill moves',stars(p.p?2+n(5,3):1)],['Height',`${(p.p?170:185)+n(11,p.p?22:12)} cm`],
    ['Clean sheets',p.p<2?p.st?.cs||0:'–'],['Man of the match',p.st?.mom||0]];
  return`<dialog id="plDlg" onclose="if(this.isConnected){selP=null;render()}">
  <div class="row"><h2 data-no-tr>${esc(p.n)} · ${POS[p.p]} · ${p.r}</h2><button onclick="this.closest('dialog').close()">✕ Close</button></div>
  <p><button onclick="const x=club().sq.find(y=>y.id===${p.id});x.off=!x.off;G.line=null;save();render()">${p.off?'Start':'Bench'}</button> <button onclick="sell(${p.id})" ${open()&&canSellFromSquad(club().sq,p)?'':'disabled'}>Sell</button></p>
  <div class="plgrid">${info.map(([k,v])=>`<div><small style="color:var(--mut)">${k}</small><br><b>${v}</b></div>`).join('')}</div>
  <div class="plgrid" style="margin-top:14px;align-items:start">${groups}</div></dialog>`;
}
function searchTableHtml(){
  const me=club(),ql=q.toLowerCase(),all=[];
  for(const k in G.L)G.L[k].t.forEach((t,i)=>{if(t!==me&&(!flg||flg===k))t.sq.forEach(p=>{if((fpos<0||p.p===fpos)&&(p.n+' '+t.n).toLowerCase().includes(ql))all.push({p,t,k,i})})});
  return tbl(['Player','Pos','Age','OVR','Club','Price',''],all.sort((a,b)=>b.p.r-a.p.r).slice(0,30).map(({p,t,k,i})=>{const c=+(value(p)*1.15).toFixed(1);return`<tr><td data-no-tr>${esc(p.n)}</td><td>${POS[p.p]}</td><td>${p.a}</td><td>${ov(p)}</td><td data-no-tr>${esc(t.n)}</td><td>€${c}M</td><td><button onclick="buy('${k}',${i},${p.id})" ${!open()||G.money<c?'disabled':''}>Buy</button><button onclick="borrow('${k}',${i},${p.id})" ${!open()||G.money<value(p)*.1?'disabled':''}>Loan</button></td></tr>`}).join(''));
}
function updateSearch(){const box=$('mktRes');if(box){box.innerHTML=searchTableHtml();if(LANG!=='en')localize(box)}}
function transferHub(){const me=club(),n=mtab==='hub'?5:30;
  const deals=(G.deals||[]).slice(0,n).map(d=>`<div class="row"><span><b data-no-tr>${esc(d.n)}</b><br><small data-no-tr>${esc(d.from)} → ${esc(d.to)}</small></span><span>${d.type==='Loan'?'Loan':'€'+d.fee+'M'}</span></div>`).join('')||'Nothing yet';
  const exp=me.sq.filter(p=>!p.from).sort((a,b)=>ctEnd(a)-ctEnd(b)||b.r-a.r).slice(0,n).map(p=>`<div class="row"><span><b data-no-tr>${esc(p.n)}</b> ${POS[p.p]} ${p.r} (${ctEnd(p)})</span><button onclick="negotiate(${p.id})">Renew</button></div>`).join('');
  const searchHtml=`<p><select onchange="flg=this.value;updateSearch()"><option value="">All leagues</option>${Object.keys(G.L).map(k=>`<option value="${k}" ${k===flg?'selected':''}>${k}</option>`).join('')}</select><select onchange="fpos=+this.value;updateSearch()"><option value="-1">All</option>${POS.map((n,i)=>`<option value="${i}" ${i===fpos?'selected':''}>${n}</option>`).join('')}</select><input id="mktSearch" placeholder="Search..." oninput="q=this.value;updateSearch()" value="${esc(q)}"></p><div id="mktRes">${searchTableHtml()}</div>`;
  const nav=`<p>${[['hub','Hub'],['search','Search'],['scout','Scout'],['contracts','Contracts']].map(([k,lbl])=>`<button class="${mtab===k?'on':''}" onclick="mtab='${k}';render()">${lbl}</button>`).join('')}</p>`;
  if(mtab==='search')return nav+searchHtml;
  if(mtab==='scout')return nav+scoutView();
  const talkHtml=talk?(()=>{const p=club().sq.find(x=>x.id===talk.id);return p?`<div class="tile" style="grid-column:1/-1"><h2>Contract: <span data-no-tr>${esc(p.n)}</span></h2><p>${esc(talk.msg)}</p><div class="row"><span>Wage (€K)</span><input type="number" min="1" value="${talk.wage}" onchange="talk.wage=Math.max(1,Number.isFinite(+this.value)?+this.value:1)"></div><div class="row"><span>Bonus (€M)</span><input type="number" min="0" step=".5" value="${talk.bonus}" onchange="talk.bonus=Math.max(0,Number.isFinite(+this.value)?+this.value:0)"></div><div><button class="go" onclick="offer()">Send offer</button><button onclick="talk=null;render()">Back</button></div></div>`:''})():'';
  return nav+`<div class="hub">${offersHtml()}${talkHtml}<div class="tile"><h2>Recent transfers</h2>${deals}</div><div class="tile"><h2>Contracts</h2><p>Weekly costs: <b>€${(weekly()/1000).toFixed(2)}M</b> · Season: <b>€${Math.round(weekly()*52/1000)}M</b></p>${exp}</div></div>`;
}

// fade in only when the section changes, not on every click inside it
let shown='';
function fadeSection(){const k=[G?tab:scr,sqMode,mtab,!!lastResult].join();
  if(k===shown)return;shown=k;
  if(ECO||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  // no blur on the main menu: a filter would squeeze its full-screen stage while it runs
  $('view').animate(G||scr!=='menu'?[{opacity:0,filter:'blur(10px)'},{opacity:1,filter:'blur(0)'}]:[{opacity:0},{opacity:1}],{duration:400,easing:'ease-out'})}
let slideSt=null;
function bindSliders(){
  if(!window._slGlobal){
    window._slGlobal=1;
    addEventListener('pointermove',e=>{
      if(!slideSt)return;
      const dx=e.clientX-slideSt.sx;
      if(Math.abs(dx)>5){slideSt.moved=true;slideSt.el.classList.add('dragging')}
      if(slideSt.moved)slideSt.el.scrollLeft=slideSt.sl-dx;
    });
    addEventListener('pointerup',()=>{
      if(!slideSt)return;
      const st=slideSt;slideSt=null;
      st.el.classList.remove('dragging');
      if(st.moved){st.el._skipClick=true;setTimeout(()=>{st.el._skipClick=false},0)}
    });
    addEventListener('pointercancel',()=>{
      if(!slideSt)return;slideSt.el.classList.remove('dragging');slideSt=null;
    });
  }
  document.querySelectorAll('.util,.tac-forms,.fm-strip').forEach(el=>{
    if(el._sl)return;el._sl=1;
    const syncFade=()=>el.classList.toggle('at-end',el.scrollLeft+el.clientWidth>=el.scrollWidth-2);
    if(el.classList.contains('util')){
      if(window._utilScroll)el.scrollLeft=window._utilScroll;
      el.addEventListener('scroll',()=>{window._utilScroll=el.scrollLeft;syncFade()},{passive:true});
      syncFade();
    }
    el.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0)return;slideSt={el,sx:e.clientX,sl:el.scrollLeft,moved:false}});
    el.addEventListener('click',e=>{if(el._skipClick){e.preventDefault();e.stopPropagation();el._skipClick=false}},true);
    el.addEventListener('wheel',e=>{if(el.scrollWidth>el.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){el.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  });
}
function hubView(){
  const me=club(),k=G.me[0],l=G.L[k],ids=G.me[1];
  const tb=table(k),pos=tb.indexOf(me)+1,myPw=power(me);
  const b=board(),trust=G.trust??60;
  const trustClr=trust<35?'var(--bad)':trust<60?'var(--warn)':'var(--good)';
  const crestTxt=n=>n.split(' ').length>1?n.split(' ').map(w=>w[0]).join('').slice(0,3):n.slice(0,3).toUpperCase();
  const monoBadge=(n,big)=>{const hx=CLR[n]||'334155';return`<div class="fc-crest-mini ${big?'big':''}" style="--club:#${hx}" data-no-tr>${esc(crestTxt(n))}</div>`};

  // Next match showcase
  const[mh,ma]=nextGame(),isHome=mh===me,opp=isHome?ma:mh;
  const hPw=power(mh),aPw=power(ma),pwSum=hPw+aPw||1;
  const hPct=Math.max(18,Math.min(82,Math.round(hPw/pwSum*100)));
  const nextEv=(G.calEvents||[]).find(e=>!e.done);
  const waitDays=nextEv?Math.max(0,Math.round((nextEv.ts-G.date)/DAY_MS)):0;
  const nextHero=`<section class="fc-hero">
    <div class="fc-hero-top">
      <span class="fc-pill">${esc(compName())}</span>
      <span class="fc-pill ghost">${isHome?'Home':'Away'} · ${fmtDate(G.date)}</span>
      <span class="fc-pill sky">📅 ${waitDays===0?'Matchday today':waitDays+(waitDays===1?' day until match':' days until match')}</span>
    </div>
    <div class="fc-matchup">
      <div class="fc-side">${monoBadge(mh.n,1)}<b data-no-tr>${esc(mh.n)}</b><small>${say('Sức mạnh','Strength','实力')} ${hPw.toFixed(1)}</small></div>
      <div class="fc-vs"><span>VS</span><small>${G.form}</small></div>
      <div class="fc-side">${monoBadge(ma.n,1)}<b data-no-tr>${esc(ma.n)}</b><small>${say('Sức mạnh','Strength','实力')} ${aPw.toFixed(1)}</small></div>
    </div>
    <div class="fc-powbar" aria-hidden="true"><i style="width:${hPct}%;background:#${CLR[mh.n]||'38bdf8'}"></i><i style="width:${100-hPct}%;background:#${CLR[ma.n]||'f43f5e'}"></i></div>
    <div class="fc-hero-actions">
      <button class="fc-btn primary" onclick="tab='match';play(true)"><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M8 5v14l11-7z"/></svg><span>2D Match Sim</span></button>
      <button class="fc-btn" onclick="tab='match';play(false)"><svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg><span>Quick sim</span></button>
      <button class="fc-btn ghost" onclick="stepOneDay()">Next Day</button>
      <button class="fc-btn ghost" onclick="calOpen=true;render()">Calendar</button>
    </div>
  </section>`;

  // Upcoming fixtures strip
  const fixCards=l.fx.slice(G.round,G.round+4).map((d,i)=>{
    const[h,w]=d.find(m=>m.includes(ids)),home=h===ids,o=l.t[home?w:h].n;
    return`<div class="fc-fix-card ${i?'':'next'}" style="--club:#${CLR[o]||'475569'}">
      <small>MD ${G.round+i+1} · ${home?'H':'A'}</small>
      <b data-no-tr>${esc(o)}</b>
      <span>${home?'Home':'Away'}</span>
    </div>`;
  }).join('');

  // Standings panel
  const thP=LANG==='vi'?'Tr':LANG==='zh'?'场':'P',thW=LANG==='vi'?'T':LANG==='zh'?'胜':'W',thD=LANG==='vi'?'H':LANG==='zh'?'平':'D',thL=LANG==='vi'?'B':LANG==='zh'?'负':'L';
  const standHtml=`<section class="fc-card fc-bxh">
    <div class="fc-card-head">
      <h2>Table</h2>
      <select onchange="tl=this.value;render()">${Object.keys(G.L).map(n=>`<option value="${n}" ${n===(tl||k)?'selected':''}>${n}</option>`).join('')}<option value="UCL" ${tl==='UCL'?'selected':''}>${euName()}</option>${G.kc.map((c,j)=>`<option value="KC${j}" ${tl==='KC'+j?'selected':''}>${c.name}</option>`).join('')}</select>
    </div>
    ${tl.startsWith('KC')?kcPanel(G.kc[+tl[2]]||G.kc[0]):tl==='UCL'?uclPanel():`<table class="stand"><tr><th>Club</th><th data-no-tr>${thP}</th><th class="x" data-no-tr>${thW}</th><th class="x" data-no-tr>${thD}</th><th class="x" data-no-tr>${thL}</th><th>GD</th><th>Pts</th></tr>${table(tl||k).map((t,i)=>`<tr class="${t===me?'mine':''}" style="${tone(t.n)}"><td data-no-tr>${i+1}. ${esc(t.n)}</td><td>${t.P}</td><td class="x">${t.W}</td><td class="x">${t.D}</td><td class="x">${t.Lo}</td><td>${t.F-t.A}</td><td><b>${t.pt}</b></td></tr>`).join('')}</table>`}
  </section>`;

  // Club identity & KPI card
  const avgFit=Math.round(me.sq.reduce((s,p)=>s+fit(p),0)/Math.max(1,me.sq.length));
  const idCard=`<section class="fc-card fc-id">
    <div class="fc-id-top">
      <div class="fc-crest-wrap">${monoBadge(me.n,1)}<div class="fc-lg-badge">${lg(k)}</div></div>
      <div class="fc-id-meta">
        <b data-no-tr>${esc(me.n)}</b>
        <small>${k} · #${pos}</small>
        <div class="fc-kpi-row">
          <div><span>OVR</span><b>${myPw.toFixed(1)}</b></div>
          <div><span>${say('Thể lực','FIT','体能')}</span><b>${avgFit}%</b></div>
          <div><span>${say('Chợ','WND','转会')}</span><b>${open()?'●':'○'}</b></div>
        </div>
      </div>
    </div>
    <div class="fc-trust" onclick="tab='board';render()" role="button" tabindex="0">
      <div class="row"><small>${say('Niềm tin BLĐ','Board trust','董事会信任')}</small><b style="color:${trustClr}">${trust}/100</b></div>
      <div class="fc-bar"><i style="width:${trust}%;background:${trustClr}"></i></div>
    </div>
    <div class="fc-quick-links">
      <button onclick="tab='mail';mailSel=null;render()">✉ <span data-no-tr>${say('Hộp thư','Inbox','收件箱')}${unread()?` (${unread()})`:''}</span></button>
      <button onclick="tab='board';render()">📋 Board</button>
      <button onclick="tab='squad';sqMode='3d';render()">⚡ Tactics</button>
    </div>
  </section>`;

  // Squad snapshot list
  const plist=`<section class="fc-card fc-info">
    <div class="fc-card-head"><h2>Player info</h2><button class="fc-link" onclick="tab='squad';sqMode='list';render()">${say('Tất cả','All','全部')} →</button></div>
    <div id="plist"><div class="prow head"><span>Pos</span><span>Player</span><span>OVR</span></div>${[...me.sq].sort((x,y)=>x.p-y.p||y.r-x.r).map(x=>{
      P[x.id]=x;
      const fc=Math.round(fit(x));
      const fcClr=x.inj?'var(--bad)':fc>75?'var(--good)':fc>55?'var(--warn)':'var(--bad)';
      return`<button class="pl prow" data-i="${x.id}"><span class="fc-pos-pill p${x.p}">${POS[x.p]}</span><span class="fc-pname"><span data-no-tr>${esc(x.n)}</span>${aid(x)}<span class="fc-mini-fit"><i style="width:${fc}%;background:${fcClr}"></i><small>${fitness(x)}</small></span></span><b class="fc-ovr-num">${x.r}</b></button>`;
    }).join('')}</div>
  </section>`;

  const newsStrip=G.news?`<div class="fc-news"><span class="fc-news-tag">NEWS</span><span data-no-tr>${esc(G.news)}</span></div>`:'';

  return`<div class="fc-hub">
    ${standHtml}
    <div class="fc-center">
      ${nextHero}
      <section class="fc-card fc-fix" role="button" tabindex="0" onclick="calOpen=true;render()" onkeydown="if(event.key==='Enter'){calOpen=true;render()}">
        <div class="fc-card-head"><h2>Fixtures 📅</h2><span class="fc-link">Calendar →</span></div>
        <div class="fc-fix-grid">${fixCards}</div>
      </section>
      ${offersHtml()}
      ${newsStrip}
    </div>
    <div class="fc-right">
      ${idCard}
      ${plist}
    </div>
  </div>`;
}

function render(){
  fadeSection();
  document.querySelector('header').hidden=!G&&scr!=='new';
  if(!G&&scr!=='new'){menu();if(LANG!=='en')localize(document.body);return}
  if(!G){chooser();if(LANG!=='en')localize(document.body);return}
  if(G.jobs){
    $('info').innerHTML='';$('nav').innerHTML=`<div class="util"><button id="new">Main menu</button></div>`;
    $('new').onclick=()=>{save();G=null;lastResult=null;scr='menu';render()};
    $('view').innerHTML=jobsView();if(LANG!=='en')localize(document.body);return;
  }
  if(!G.cup)newCup();cupCheck();ensureCalendar();board();pruneOffers();
  const me=club();
  const chip=(k,v)=>`<span class="chip"><small>${k}</small><b>${v}</b></span>`;
  $('info').innerHTML=`<div class="hud"><div class="who"><b data-no-tr>${esc(me.n)}</b><small><span data-no-tr>${esc(G.coach||'Unnamed')}</span> · ${fmtDate(G.date)}</small></div>${chip('Season',G.year+'/'+(G.year+1-2000))}${chip('Matchday',(G.round+1)+'/'+rounds())}${chip('Position',table(G.me[0]).indexOf(me)+1)}${chip('Budget','€'+G.money.toFixed(1)+'M')}${chip('Window',open()?'Open':'Closed')}</div>`;
  $('nav').innerHTML=`<div class="util"><button class="${tab==='hub'?'on':''}" onclick="tab='hub';render()">Hub</button><button class="${tab==='mail'?'on':''}" style="margin-left:auto;margin-right:8px" onclick="tab='mail';mailSel=null;render()">✉ <span data-no-tr>${say('Hộp thư','Inbox','收件箱')}${unread()?` (${unread()})`:''}</span></button><button class="${tab==='board'?'on':''}" style="margin-right:8px" onclick="tab='board';render()">📋 Board</button><button class="${tab==='hist'?'on':''}" style="margin-right:8px" onclick="tab='hist';render()">🏆 Trophies</button><button class="${tab==='set'?'on':''}" style="margin-right:8px" onclick="tab='set';render()">⚙ Settings</button><button id="new">Main menu</button></div>
    <div class="four">${[['match','Match'],['squad','Squad'],['youth','Academy'],['market','Transfers']].map(([k,n],i)=>`<button class="${tab===k?'on':''}" onclick="tab='${k}';render()"><small>${i+1}</small>${n}</button>`).join('')}</div>`;
  $('new').onclick=()=>{save();G=null;scr='menu';render()};

  let v='';
  if(tab==='match'){
    if(lastResult)v=renderResultCard(lastResult)+tacticalBoard(false);
    else{
      const[h,a]=nextGame(),k=G.me[0],venueTxt=h===me?'Home':'Away';
      const nextEv=(G.calEvents||[]).find(e=>!e.done);
      const waitDays=nextEv?Math.max(0,Math.round((nextEv.ts-G.date)/DAY_MS)):0;
      v=`<div class="hub"><div class="tile hero">
        <div>${compName()} · ${venueTxt} · ${fmtDate(G.date)}</div>
        <div class="vs"><div><span data-no-tr>${esc(h.n)}</span><small>Strength ${power(h).toFixed(1)}</small></div><div>vs</div><div><span data-no-tr>${esc(a.n)}</span><small>Strength ${power(a).toFixed(1)}</small></div></div>
        <div class="rest-bar"><span class="rest-pill">📅 ${waitDays===0?'Matchday today':waitDays+(waitDays===1?' day until match':' days until match')}</span><button class="btn-rest" onclick="stepOneDay()">Next Day</button><button class="btn-rest" onclick="tab='hub';calOpen=true;render()">Calendar</button></div>
        <div class="tac-hero-modes">
          <button class="btn-mode primary" onclick="play(true)"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>2D Match Sim</span></button>
          <button class="btn-mode secondary" onclick="play(false)"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg><span>Quick sim</span></button>
        </div>
      </div></div>`+tacticalBoard(false);
    }
  }else if(tab==='youth'){
    v=academyView();
  }else if(tab==='hub'){
    v=hubView();
  }else if(tab==='squad'){
    const bar=`<div class="row" style="margin-bottom:8px"><div><button class="${sqMode==='3d'?'on':''}" onclick="sqMode='3d';render()">3D Pitch</button><button class="${sqMode==='list'?'on':''}" onclick="sqMode='list';render()">List</button><button class="${sqMode==='coach'?'on':''}" onclick="sqMode='coach';render()">Coaches</button></div><button class="btn-rest" onclick="stepOneDay()">Next Day (${fmtDate(G.date)})</button></div>`;
    if(sqMode==='3d')v=bar+tacticalBoard(true);
    else if(sqMode==='coach')v=bar+coachView();
    else{v=bar+tbl(['Pos','Player','OVR','Apps','Goals','Assists','Avg rating','Value'],[...me.sq].sort((a,b)=>a.p-b.p||b.r-a.r).map(p=>`<tr><td>${POS[p.p]}</td><td><button onclick="selP=${p.id};render()" data-no-tr>${esc(p.n)}</button>${aid(p)}</td><td>${ov(p)}</td><td>${p.st?.m||0}</td><td>${p.st?.g||0}</td><td>${p.st?.a||0}</td><td>${p.st?(p.st.sum/p.st.m).toFixed(2):'–'}</td><td>€${value(p)}M</td></tr>`).join(''));
      const sp=me.sq.find(p=>p.id===selP);
      if(sp){v+=playerPanel(sp);queueMicrotask(()=>$('plDlg')?.showModal())}}
  }else if(tab==='market')v=transferHub();
  else if(tab==='mail')v=mailView();
  else if(tab==='board')v=boardView();
  else if(tab==='hist')v=trophyView();
  else v=settings();

  if(tab!=='hub')calOpen=false;
  if(tab!=='squad'||sqMode!=='list')selP=null;
  if(calOpen){v+=`<dialog id="calDlg" onclose="if(this.isConnected){calOpen=false;render()}"><p style="text-align:right;margin:0 0 8px"><button onclick="this.closest('dialog').close()">✕ Close</button></p>${calendarView()}</dialog>`;queueMicrotask(()=>$('calDlg')?.showModal())}
  const ve=$('view');
  ve.classList.remove('view-anim');
  ve.innerHTML=v;
  void ve.offsetWidth;
  ve.classList.add('view-anim');
  if(LANG!=='en')localize(document.body);
  bindBoardDnD();
  bindSliders();
}
render();
applyEco();detectHz();
