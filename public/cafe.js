{
const $=i=>document.getElementById(i),R=(a=1,b=0)=>b+Math.random()*(a-b),pick=a=>a[Math.random()*a.length|0],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- 十二隻店貓 ---------- */
const CATS=[
{id:'ju',n:'阿橘',coat:'橘虎斑',bio:'十隻橘貓九隻胖，牠是認真經營的那一隻。聽到小魚乾落地一定第一個到。',fav:'fish',kind:'tabby',b:'#f2a044',c:'#d0702a',l:'#9a4a1c',eye:'#7fae3a',w:'#fff1dd',pitch:.9},
{id:'mo',n:'麻糬',coat:'三花',bio:'店裡的大姊頭。願意給你摸，但什麼時候結束由牠決定。',fav:'hand',shy:1,kind:'calico',b:'#fffaf2',c:'#ec9440',c2:'#3a3036',l:'#8d7468',eye:'#d9a12c',pitch:1.15},
{id:'ke',n:'可可',coat:'玳瑁',bio:'毛色像打翻的焦糖和黑巧克力，每一塊都不一樣。喜歡毛線球。',fav:'yarn',kind:'tortie',b:'#3f3034',c:'#d0803a',c2:'#8f5228',l:'#241a1e',eye:'#e0b030',pitch:1.1},
{id:'mm',n:'墨墨',coat:'黑貓',bio:'關燈之後只看得到兩顆眼睛。其實是全店最黏人的一隻。',fav:'hand',kind:'solid',b:'#38343f',l:'#1b1820',eye:'#f2c62f',ear:'#7d6573',pitch:.95},
{id:'xu',n:'雪球',coat:'白貓・異色瞳',bio:'一眼藍、一眼金。整天都在理毛，因為白色很難維持。',fav:'hand',kind:'solid',b:'#ffffff',l:'#9a92a6',eye:'#4c9fdc',eye2:'#e3ab2c',pitch:1.25},
{id:'xi',n:'先生',coat:'賓士',bio:'永遠穿著燕尾服上班。看到桌上有杯子，就想確認它會不會掉下去。',fav:'wand',bad:1,kind:'tux',b:'#35323d',c:'#ffffff',l:'#1b1922',eye:'#8cc152',paw:'#ffffff',ear:'#7d6573',pitch:.85},
{id:'ni',n:'牛奶',coat:'乳牛',bio:'黑白斑塊的過動兒，半夜三點的跑道之王。逗貓棒拿出來就停不下來。',fav:'wand',bad:1,kind:'cow',b:'#ffffff',c:'#37333e',l:'#77707f',eye:'#a8b830',pitch:1.05},
{id:'yi',n:'銀河',coat:'銀虎斑',bio:'身上的花紋像星系的旋臂。喜歡在高處看大家忙。',fav:'yarn',kind:'tabby',b:'#cfd2da',c:'#5d6270',l:'#565a68',eye:'#58a886',w:'#ffffff',pitch:1},
{id:'la',n:'藍莓',coat:'藍貓',bio:'灰藍色的短毛胖臉，表情常駐不滿，但心情通常很好。',fav:'fish',kind:'solid',b:'#8593a8',l:'#4d5a6e',eye:'#ee9f2d',ear:'#c4a4ae',fat:1,pitch:.75},
{id:'na',n:'奶茶',coat:'暹羅',bio:'全店最多話。你說一句，牠回三句。',fav:'wand',kind:'point',b:'#f3e2c8',c:'#5b4038',l:'#8b6a55',eye:'#3f93d8',ear:'#8c6860',pitch:1.4},
{id:'hu',n:'花生',coat:'豹貓',bio:'看起來像小豹，實際上怕吸塵器。跳台最高層是牠的辦公室。',fav:'yarn',kind:'spot',b:'#dfa961',c:'#6b4222',c2:'#b97c3c',l:'#7a4c26',eye:'#6db28b',w:'#fbe9cd',pitch:1.05},
{id:'mi',n:'棉花',coat:'布偶',bio:'抱起來會整隻軟掉，像一條剛烘好的毛巾。',fav:'hug',kind:'rag',b:'#fbf3e8',c:'#8a7263',l:'#a28c7d',eye:'#5aa9e6',ear:'#c79f97',paw:'#ffffff',pitch:1.2},
{id:'li',wild:1,n:'栗子',coat:'棕虎斑',bio:'以前睡在公園的溜滑梯底下。現在每天早上負責巡店一圈。',fav:'fish',kind:'tabby',b:'#b07f4e',c:'#4f3522',l:'#3a2540',eye:'#a8b830',w:'#fff1dd',pitch:.95},
{id:'ng',wild:1,n:'年糕',coat:'橘白',bio:'頭上像蓋了一片橘色瓦片。黏上你就撕不下來。',fav:'hug',kind:'cow',b:'#ffffff',c:'#f0994a',l:'#3a2540',eye:'#d9a12c',pitch:1.1},
{id:'du',wild:1,n:'豆花',coat:'奶油虎斑',bio:'顏色很淡、膽子也很小。熟了之後走路會故意撞你的手。',fav:'hand',kind:'tabby',b:'#f8dfb4',c:'#e3b473',l:'#3a2540',eye:'#6db28b',w:'#ffffff',pitch:1.2},
{id:'yu',wild:1,n:'芋頭',coat:'淡三花',bio:'三花的粉彩版。安靜，但會記得誰欠牠一條小魚乾。',fav:'yarn',shy:1,kind:'calico',b:'#fffaf4',c:'#f0c79a',c2:'#8f8aa6',l:'#3a2540',eye:'#58a886',pitch:1.15},
{id:'hk',wild:1,n:'黑糖',coat:'巧克力',bio:'全身都是深巧克力色，在陽光下會透出一點紅。',fav:'yarn',kind:'solid',b:'#6b4334',l:'#3a2540',eye:'#e8c040',ear:'#a87868',pitch:.85},
{id:'xg',wild:1,n:'灰灰',coat:'灰白賓士',bio:'灰色燕尾服，白襯衫。和先生互看不順眼，因為撞衫。',fav:'wand',bad:1,kind:'tux',b:'#8b91a3',c:'#ffffff',l:'#3a2540',eye:'#f2c62f',paw:'#ffffff',ear:'#c4a4ae',pitch:.9}];
const TOOLS={hand:['摸摸','按住貓咪來回摸，摸到牠呼嚕為止'],hug:['抱抱','抓住貓咪拖著走，可以放到坐墊、紙箱、跳台或窗台上'],wand:['逗貓棒','在店裡揮動，貓會追過來撲'],fish:['小魚乾','點一下地板放小魚乾'],yarn:['毛線球','按住再甩出去，丟得越快滾得越遠']};
const ACC=[['none','不戴',0],['bell','鈴鐺項圈',1],['bow','紅領結',2],['scarf','毛圍巾',3],['hat','聖誕帽',5]];
let save={};try{save=JSON.parse(localStorage.getItem('meow-cafe')||'{}')||{}}catch{}
const store=()=>keep();
const SV=c=>save[c.id]??={love:0,name:'',acc:'none'};
const nameOf=c=>SV(c).name||c.n,hearts=c=>Math.min(5,Math.floor(SV(c).love/20));

styleCats(CATS);
/* ========== 店務：存檔、家具、佈置 ========== */
const today=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const NEW=()=>({v:1,at:0,coins:60,lv:1,open:true,served:0,wall:'brick',floor:'wood',own:['brick','wood'],hol:'auto',gift:'',cats:[],fam:{},rel:{},n:1,
furn:[{id:'c0',k:'cushB',x:.16,y:.3},{id:'c1',k:'cushR',x:.8,y:.82},{id:'box',k:'box',x:.67,y:.33},{id:'mine',k:'mine',x:.3,y:.88},{id:'f1',k:'table',x:.88,y:.52}]});
let G=NEW();try{const g=JSON.parse(localStorage.getItem('meow-cafe-shop')||'null');if(g&&g.v)G={...NEW(),...g}}catch{}
const LV=[null,{ex:1,f:10,t:2,c:14,p:0},{ex:1.1,f:16,t:3,c:16,p:240},{ex:1.2,f:24,t:5,c:18,p:700}],lv=()=>LV[G.lv];
let cloud=null,cloudT=0;
function keep(){if(gone)return;G.at=Date.now();try{localStorage.setItem('meow-cafe-shop',JSON.stringify(G));localStorage.setItem('meow-cafe',JSON.stringify(save))}catch{}if(sync.user&&!sync.dirty){sync.dirty=true;keepS()}if(cloud&&!cloudT)cloudT=setTimeout(push,8000)}
let pushing=false,again=false;
const coin=(n,x,y)=>{G.coins+=n;keep();hud();if(n>0){tone(990,990,.07,'square',.04);tone(1320,1320,.16,'square',.04,.07);if(x!=null)part(`<text text-anchor="middle" font-size="${20/K}" fill="#f2c14e" stroke="#23203f" stroke-width="6" paint-order="stroke">+${n}</text>`,x,y,0,-46,1.5)}};
const COIN='<svg class="co" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true"><path d="M2,0H6V1H7V2H8V6H7V7H6V8H2V7H1V6H0V2H1V1H2Z" fill="#23203f"/><path d="M2,1H6V2H7V6H6V7H2V6H1V2H2Z" fill="#f2c14e"/><path d="M3,2H5V6H3Z" fill="#fff0b0"/></svg>';
const hud=()=>{$('coins').innerHTML=COIN+G.coins};


/* ---------- 貓的畫法 ---------- */
const P={head:'M-45,5C-47,-26 -27,-38 0,-38C27,-38 47,-26 45,5C44,27 25,37 0,37C-25,37 -44,27 -45,5Z',
earL:'M-43,-6C-48,-32 -45,-55 -39,-60C-30,-59 -14,-45 -7,-34Z',earR:'M7,-34C14,-45 30,-59 39,-60C45,-55 48,-32 43,-6Z',
stand:'M-54,-42C-56,-66 -36,-70 -10,-68C14,-68 42,-74 48,-50C52,-26 38,-18 0,-17C-36,-17 -52,-20 -54,-42Z',
sit:'M-32,0C-50,-6 -44,-46 -25,-72C-16,-84 16,-84 25,-72C44,-46 50,-6 32,0Z',
loaf:'M-60,-9C-66,-46 -32,-59 4,-57C42,-55 62,-37 58,-10C56,2 -57,2 -60,-9Z',
hang:'M-22,22C-29,60 -36,112 -27,134C-17,150 17,150 27,134C36,112 29,60 22,22Z'};
const ALLH=P.head+P.earL+P.earR;
const BD=['head','stand','sit','loaf','hang'].map(k=>`<clipPath id="k-${k}"><path d="${k=='head'?ALLH:P[k]}"/></clipPath>`).join('')+
`<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<radialGradient id="gMask"><stop offset=".35" stop-color="#5b4038"/><stop offset="1" stop-color="#5b4038" stop-opacity="0"/></radialGradient>
<radialGradient id="gMask2"><stop offset=".3" stop-color="#8a7263"/><stop offset="1" stop-color="#8a7263" stop-opacity="0"/></radialGradient>`;window.BASEDEF=STY.mono?BD.replace(/#5b4038/g,'#111111').replace(/<radialGradient id="gMask2">.*?<\/radialGradient>/,'<pattern id="gMask2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3" cy="3" r="1.700" fill="#111"/></pattern>').replace('offset=".35"','offset=".96"'):BD;$('D').innerHTML=BASEDEF+XDEF;
function blob(x,y,r,sd,f,sq=1){const n=7,p=[];for(let i=0;i<n;i++){const a=i/n*6.283,q=r*(.82+.3*Math.abs(Math.sin(sd*7.3+i*2.7)));p.push([x+Math.cos(a)*q,y+Math.sin(a)*q*sq])}
let d='';for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];d+=i?`Q${a.map(v=>v.toFixed(1))} ${m.map(v=>v.toFixed(1))}`:`M${m.map(v=>v.toFixed(1))}`}
const a=p[0],b=p[1];d+=`Q${a.map(v=>v.toFixed(1))} ${((a[0]+b[0])/2).toFixed(1)},${((a[1]+b[1])/2).toFixed(1)}Z`;return`<path d="${d}" fill="${f}"/>`}
const EL=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
const el=EL,st=(d,f,w=6)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const spots={stand:[[-38,-54],[-20,-58],[-2,-56],[17,-58],[-30,-36],[-10,-38],[10,-38],[30,-42]],loaf:[[-42,-34],[-24,-46],[-4,-48],[16,-46],[-32,-18],[-12,-26],[8,-24],[38,-20]],sit:[[-27,-48],[27,-48],[-34,-24],[34,-24],[-18,-64],[18,-64]],hang:[[-20,56],[20,60],[-24,84],[24,88],[-26,112],[26,114]]};
function pat(c,k){const C=c.c,D=c.c2,W=c.w;let s='';
switch(c.kind){
case'tabby':
 if(k=='head')s=st('M0,-42V-24M-12,-40L-10,-25M12,-40L10,-25',C,5)+st('M-47,2L-33,5M-46,14L-33,14M47,2L33,5M46,14L33,14',C,4.5);
 if(k=='stand')s=st('M-40,-74Q-34,-58 -40,-44M-22,-74Q-16,-56 -22,-40M-4,-74Q2,-56 -4,-40M14,-74Q20,-58 14,-44',C,7);
 if(k=='loaf')s=st('M-44,-54Q-36,-38 -44,-24M-24,-62Q-16,-44 -24,-28M-4,-64Q4,-46 -4,-30',C,7);
 if(k=='sit')s=st('M-40,-52Q-28,-52 -22,-46M-46,-34Q-32,-34 -26,-28M40,-52Q28,-52 22,-46M46,-34Q32,-34 26,-28',C,6);
 if(k=='hang')s=st('M-36,60Q-22,60 -16,66M-36,82Q-24,82 -18,88M-38,106Q-26,106 -20,110M36,60Q22,60 16,66M36,82Q24,82 18,88M38,106Q26,106 20,110',C,6);break;
case'spot':
 if(k=='head')s=st('M0,-42V-26M-11,-40L-10,-26M11,-40L10,-26',C,4)+st('M-47,4L-34,6M47,4L34,6M-45,15L-34,14M45,15L34,14',C,4);
 else s=spots[k].map(([x,y],i)=>blob(x,y,7.5,i+1,C,.8)+blob(x,y,3.6,i+3,D,.8)).join('');break;
case'calico':
 if(k=='head')s=blob(-30,-30,30,1,C)+blob(32,-32,29,2,D);
 if(k=='stand')s=blob(-38,-62,24,3,D)+blob(2,-64,21,4,C)+blob(38,-34,12,5,D);
 if(k=='loaf')s=blob(-42,-36,24,3,D)+blob(-4,-54,21,4,C)+blob(46,-14,12,5,D);
 if(k=='sit')s=blob(-34,-28,20,3,D)+blob(32,-52,19,4,C);
 if(k=='hang')s=blob(-22,70,18,3,D)+blob(24,104,19,4,C);break;
case'tortie':
 if(k=='head')s=`<path d="M0,-64L0,8Q-14,34 -50,40L-60,-64Z" fill="${C}"/>`+blob(-26,-22,12,2,c.b)+blob(24,-22,11,3,C)+blob(32,20,11,5,D)+blob(-34,20,9,6,D);
 else s=spots[k].map(([x,y],i)=>blob(x,y,i%2?13:10,i*1.7+k.length,i%3==1?D:C,.8)).join('');break;
case'cow':
 if(k=='head')s=`<path d="M-60,-70H60V-6Q40,14 28,0Q10,-14 0,-38Q-10,-14 -26,4Q-42,16 -60,-2Z" fill="${C}"/>`;
 if(k=='stand')s=blob(-32,-58,23,2,C)+blob(16,-60,18,5,C)+blob(-8,-24,10,7,C);
 if(k=='loaf')s=blob(-38,-40,23,2,C)+blob(8,-52,19,5,C);
 if(k=='sit')s=blob(-36,-34,19,2,C)+blob(33,-20,17,5,C)+blob(22,-66,12,3,C);
 if(k=='hang')s=blob(-22,96,20,2,C)+blob(22,60,15,5,C);break;
case'tux':
 if(k=='head')s=`<path d="M0,-22Q7,4 26,13Q32,30 14,42H-14Q-32,30 -26,13Q-7,4 0,-22Z" fill="${C}"/>`;
 if(k=='stand')s=el(44,-34,19,24,C)+el(4,-16,42,8,C);
 if(k=='loaf')s=el(46,-14,20,24,C);
 if(k=='sit')s=`<path d="M-17,-84H17Q20,-54 0,-30Q-20,-54 -17,-84Z" fill="${C}"/>`;
 if(k=='hang')s=el(0,70,14,58,C);break;
case'point':case'rag':
 if(k=='head')s=el(0,8,c.kind=='rag'?48:40,38,`url(#gMask${c.kind=='rag'?2:''})`)+`<path d="${P.earL+P.earR}" fill="${C}"/>`+(c.kind=='rag'?'<path d="M0,-26Q7,4 25,14Q30,30 14,42H-14Q-30,30 -25,14Q-7,4 0,-26Z" fill="#fff"/>':'');
 if(k=='stand')s=el(-52,-46,26,24,C,'opacity=".28"');
 if(k=='loaf')s=el(-54,-24,26,26,C,'opacity=".28"');
 if(k=='sit')s=el(0,2,46,16,C,'opacity=".25"');
 if(k=='hang')s=el(0,146,34,24,C,'opacity=".3"');}
if(W){if(k=='head')s+=el(0,24,21,15,W);if(k=='stand')s+=el(42,-32,15,18,W);if(k=='sit')s+=el(0,-52,14,26,W);if(k=='hang')s+=el(0,86,12,46,W);if(k=='loaf')s+=el(50,-14,14,16,W)}
const sh={head:'M-60,50V8Q-30,38 6,34Q36,30 60,-10V50Z',stand:'M-60,0V-38Q-20,-26 10,-28Q38,-30 60,-52V0Z',sit:'M-60,10V-14Q-6,-2 24,-26Q34,-46 26,-84H60V10Z',loaf:'M-70,10V-22Q-20,-6 20,-12Q50,-18 66,-42V10Z',hang:'M60,0H16Q24,90 10,132Q-6,142 -40,132V160H60Z'}[k];
return s+(STY.clay||STY.mat?'':STY.mono?`<path d="${sh}" fill="url(#ln)" opacity=".5"/>`:`<path d="${sh}" fill="#3a1840" opacity="${STY.px?.2:.09}"/>`)}
const shape=(c,k,d=P[k])=>`<path d="${d}" fill="${c.b}"/><g clip-path="url(#k-${k})">${pat(c,k)}</g>${OV?`<path d="${d}" fill="url(#${OV})"/>`:''}<path d="${d}" fill="none" stroke="${c.l}" stroke-width="2.6" stroke-linejoin="round"/>`;
const legC=c=>c.kind=='point'?c.c:c.kind=='rag'?'#cdbcae':c.b;
const leg=(c,cls,x,y,h,far)=>`<g class="${cls}" data-x="${x}" data-y="${y}" transform="translate(${x},${y})"><path d="M-8,-6V${h-7}Q-9,${h} 0,${h}H5Q12,${h} 10,${h-8}L8,${h-12}V-6Z" fill="${legC(c)}" stroke="${c.l}" stroke-width="2.4"/>${c.paw?`<path d="M-7.6,${h-9}V${h-7}Q-8,${h-1} 0,${h-1}H5Q10.500,${h-1} 9,${h-8}L8,${h-11}Z" fill="${c.paw}"/>`:''}${OV?`<path d="M-8,-6V${h-7}Q-9,${h} 0,${h}H5Q12,${h} 10,${h-8}L8,${h-12}V-6Z" fill="url(#${OV})" opacity=".6"/>`:''}${far?`<path d="M-8,-6V${h-7}Q-9,${h} 0,${h}H5Q12,${h} 10,${h-8}L8,${h-12}V-6Z" fill="#2a1030" opacity=".16"/>`:''}</g>`;
const paw=(c,x,y,a=11,b=7.5)=>el(x,y,a,b,c.paw||legC(c),`stroke="${c.l}" stroke-width="2.4"`)+st(`M${x-3},${y+1}V${y+b-1.5}M${x+3},${y+1}V${y+b-1.5}`,c.l,1.5);
const accSVG=a=>({bell:`<path d="M-27,30Q0,45 27,30" fill="none" stroke="#d93f2b" stroke-width="7" stroke-linecap="round"/><circle cy="42" r="7.5" fill="#ffcf4d" stroke="#a8741a" stroke-width="2"/><path d="M-3.500,43H3.500M0,43V48" stroke="#a8741a" stroke-width="2"/>`,
bow:`<path d="M0,41L-21,30Q-26,42 -21,54ZM0,41L21,30Q26,42 21,54Z" fill="#d93f2b" stroke="#8d1f12" stroke-width="2.4" stroke-linejoin="round"/><circle cy="41" r="6" fill="#ef6a54" stroke="#8d1f12" stroke-width="2.4"/>`,
scarf:`<path d="M12,38L26,72L10,75L2,42Z" fill="#2f61a3" stroke="#1c3f70" stroke-width="2.4"/><path d="M8,58L20,55M11,67L23,64" stroke="#ffd66b" stroke-width="4"/><path d="M-32,24Q0,48 32,24L34,36Q0,60 -34,36Z" fill="#3b74bd" stroke="#1c3f70" stroke-width="2.4" stroke-linejoin="round"/><path d="M-18,36L-20,46M0,41V52M18,36L20,46" stroke="#ffd66b" stroke-width="4"/>`}[a]||'');
const hatSVG='<path d="M-25,-34C-20,-62 0,-82 34,-66C40,-62 42,-52 38,-46C32,-54 24,-54 24,-34Z" fill="#d93f2b" stroke="#8d1f12" stroke-width="2.4"/><rect x="-30" y="-42" width="60" height="13" rx="6.500" fill="#fff" stroke="#b7a9b5" stroke-width="2"/><circle cx="39" cy="-45" r="8" fill="#fff" stroke="#b7a9b5" stroke-width="2"/>';
function headSVG(c){const dark=c.dk,m=dark&&c.kind!='tux'?'#e9b9a8':c.kind=='point'?'#f3d9c6':'#5a3a40',nose=dark&&c.kind!='tux'?'#c98583':c.kind=='point'?'#2f2020':'#e87f7f',er=c.ear||'#f7b6ac',lid=STY.mono?(c.dk&&c.id!='xi'?'#ffffff':c.id=='na'||c.id=='xi'||c.id=='ni'?'#bbbbbb':'#111111'):c.kind=='point'?'#f3d9c6':dark&&c.kind!='tux'?'#f3d3b8':c.kind=='cow'||c.kind=='tux'?'#c8bccb':c.kind=='calico'?'#8d5a3a':'#4a2f38';
const eye=eyeSVG;
return (c.kind=='rag'?`<path d="M-46,14Q-58,26 -46,32Q-50,46 -34,46Q-30,58 -16,52Q0,66 16,52Q30,58 34,46Q50,46 46,32Q58,26 46,14Z" fill="#fff" stroke="${c.l}" stroke-width="2.400"/>`:'')+
`<g class="ac"></g>${shape(c,'head',P.earL)}${''}<path d="${P.earR}" fill="${c.b}"/><path d="${P.head}" fill="${c.b}"/><g clip-path="url(#k-head)">${pat(c,'head')}</g>${OV?`<path d="${P.head}" fill="url(#${OV})"/>`:''}
<path d="M-38,-24C-41,-38 -39,-48 -37,-50C-31,-48 -23,-41 -18,-35ZM38,-24C41,-38 39,-48 37,-50C31,-48 23,-41 18,-35Z" fill="${er}"/>
<path d="M-44,-10C-48,-34 -45,-55 -39,-60C-30,-59 -17,-48 -10,-37Q0,-39 10,-37C17,-48 30,-59 39,-60C45,-55 48,-34 44,-10C47,20 34,37 0,37C-34,37 -47,20 -44,-10Z" fill="none" stroke="${c.l}" stroke-width="2.600" stroke-linejoin="round"/>
<g class="eo">${eye(-20,c.eye)}${eye(20,c.eye2||c.eye)}</g>
<g class="ec" display="none">${st('M-29,6Q-20,-7 -11,6M11,6Q20,-7 29,6',lid,3.600)}</g><g class="es" display="none">${st('M-29,3Q-20,12 -11,3M11,3Q20,12 29,3',lid,3.600)}</g>
${el(-31,17,7,4,'#f0685e','opacity=".32"')}${el(31,17,7,4,'#f0685e','opacity=".32"')}
<path d="M-5,13.500Q0,11.500 5,13.500Q3,19 0,19.500Q-3,19 -5,13.500Z" fill="${nose}"/>
<path class="mo" d="M-9,22Q-5,27.500 0,21.500Q5,27.500 9,22" fill="none" stroke="${m}" stroke-width="2.200" stroke-linecap="round"/><path class="mw" display="none" d="M-7,22.500Q0,20 7,22.500Q6,33 0,33Q-6,33 -7,22.500Z" fill="#a8323a" stroke="${m}" stroke-width="2"/>
<path d="M-34,20L-58,16M-34,25L-57,29M34,20L58,16M34,25L57,29" stroke="${dark?'#cfc6d4':'#8f7f8c'}" stroke-width="1.500" stroke-linecap="round" opacity=".8"/><g class="hat"></g>`}
function bodySVG(c){const tc=c.kind=='point'||c.kind=='rag'?c.c:c.kind=='calico'?c.c2:c.kind=='cow'?c.c:c.b;
const ring=['tabby','spot'].includes(c.kind)?c.c:c.kind=='tortie'?c.c:'';
const ltail=`<path d="M-54,-14Q-62,3 -30,2Q-6,1 10,-3" fill="none" stroke="${c.l}" stroke-width="17" stroke-linecap="round"/><path d="M-54,-14Q-62,3 -30,2Q-6,1 10,-3" fill="none" stroke="${tc}" stroke-width="12.500" stroke-linecap="round"/>${ring?`<path d="M-54,-14Q-62,3 -30,2Q-6,1 6,-2" fill="none" stroke="${ring}" stroke-width="12.500" stroke-dasharray="6 11"/>`:''}`;
return `<g class="tl"><path stroke="${c.l}" stroke-width="16.500" fill="none" stroke-linecap="round"/><path stroke="${tc}" stroke-width="12" fill="none" stroke-linecap="round"/>${ring?`<path stroke="${ring}" stroke-width="12" fill="none" stroke-dasharray="6 9"/>`:''}</g>
<g class="p" data-p="stand">${leg(c,'lg',-30,-28,27,1)}${leg(c,'lg',30,-28,27,1)}${shape(c,'stand')}${leg(c,'lg',-40,-27,27)}${leg(c,'lg',20,-27,27)}</g>
<g class="p" data-p="sit">${shape(c,'sit')}${st('M-34,-4Q-38,-26 -20,-30M34,-4Q38,-26 20,-30',c.l,2)}${`<path d="M-15,-38V-6M15,-38V-6M0,-26V-6" stroke="${c.l}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`}${paw(c,-11,-3)}${paw(c,11,-3)}${paw(c,-32,-2,10,6)}${paw(c,32,-2,10,6)}</g>
<g class="p" data-p="loaf">${shape(c,'loaf')}${ltail}${paw(c,30,-3,11,6)}${paw(c,48,-4,11,6)}</g>
<g class="p" data-p="roll">${shape(c,'loaf')}${el(-6,-34,34,18,c.kind=='solid'&&c.id=='mm'?'#55505e':'#fff6ea','opacity=".85"')}<g class="kk">${[[-36,-44,-16],[-18,-50,-6],[10,-50,8],[24,-44,18]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M-7,8V-14Q-7,-22 0,-22Q7,-22 7,-14V8" fill="${c.paw||legC(c)}" stroke="${c.l}" stroke-width="2.400"/><circle cy="-13" r="3.200" fill="#f0938c"/></g>`).join('')}</g></g>
<g class="p" data-p="hang">${[[-17,138],[17,138]].map(([x,y])=>`<path d="M${x-8},${y-8}V${y+18}Q${x},${y+30} ${x+8},${y+18}V${y-8}" fill="${c.paw||legC(c)}" stroke="${c.l}" stroke-width="2.400"/>`).join('')}${shape(c,'hang')}${[-1,1].map(s=>`<path d="M${s*16},34Q${s*42},40 ${s*46},60Q${s*44},72 ${s*33},66Q${s*30},54 ${s*18},54" fill="${c.paw||legC(c)}" stroke="${c.l}" stroke-width="2.400"/>`).join('')}</g>
<g class="hd">${headSVG(c)}</g><g class="gp" display="none"><path d="M10,-40Q26,-58 16,-78" fill="none" stroke="${c.l}" stroke-width="20" stroke-linecap="round"/><path d="M10,-40Q26,-58 16,-78" fill="none" stroke="${c.paw||legC(c)}" stroke-width="15.500" stroke-linecap="round"/></g>`}
const setAcc=(root,c)=>{const a=SV(c).acc;root.querySelector('.ac').innerHTML=accSVG(a);root.querySelector('.hat').innerHTML=a=='hat'?hatSVG:''};
const HD={stand:[44,-80,0],eat:[60,-36,14],sit:[0,-104,0],loaf:[34,-54,0],sleep:[36,-36,9],roll:[52,-30,112],hang:[0,8,0]};const HEAD=Object.fromEntries(Object.entries(HD).map(([k,v])=>[k,[v[0],v[1]+(k=='roll'?0:(1-STY.hs)*(k=='sit'?44:30)),v[2]]]));

/* ---------- 聲音 ---------- */
let AC,snd=true,purrG;
const au=()=>{if(!snd)return null;try{AC??=new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume().catch(()=>{})}catch{return null}return AC};
function tone(f0,f1,d,type='sine',v=.12,at=0){const a=au();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}
function meow(c){const a=au();if(!a)return;const t=a.currentTime,d=R(.5,.75),f=560*c.pitch*R(.94,1.06),o=a.createOscillator(),b=a.createBiquadFilter(),g=a.createGain();o.type='sawtooth';
o.frequency.setValueAtTime(f*.8,t);o.frequency.linearRampToValueAtTime(f*1.25,t+d*.35);o.frequency.linearRampToValueAtTime(f*.75,t+d);
b.type='bandpass';b.Q.value=3.5;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(2100,t+d*.4);b.frequency.linearRampToValueAtTime(800,t+d);
g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.2,t+d*.2);g.gain.linearRampToValueAtTime(.001,t+d);o.connect(b).connect(g).connect(a.destination);o.start(t);o.stop(t+d);c.mw=d}
function purr(on){if(on&&!purrG){const a=au();if(!a)return;const n=a.createBuffer(1,a.sampleRate,a.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(Math.abs(Math.sin(i/a.sampleRate*Math.PI*25)),2);
const s=a.createBufferSource(),f=a.createBiquadFilter();purrG=a.createGain();s.buffer=n;s.loop=true;f.type='lowpass';f.frequency.value=260;purrG.gain.value=0;s.connect(f).connect(purrG).connect(a.destination);s.start()}
if(purrG)purrG.gain.setTargetAtTime(on&&snd?.5:0,AC.currentTime,.12)}
const crunch=()=>[0,.13,.27].forEach(t=>tone(R(260,340),90,.07,'square',.05,t)),clink=()=>[0,.06,.11].forEach((t,i)=>tone(2300-i*430,900,.25,'triangle',.12,t));

/* ---------- 場景 ---------- */
const S=$('S'),mid=$('mid'),fx=$('fx');let W=1440,H=760,K=1,hz=320,SP=[],props=[],table,built=false;
const NS='http://www.w3.org/2000/svg',mk=(h,par,cls)=>{const g=document.createElementNS(NS,'g');if(cls)g.setAttribute('class',cls);g.innerHTML=h;par.append(g);return g};
const depth=y=>STY.px?1.06:lerp(.88,1.32,cl((y-hz)/(H-hz),0,1)),top0=()=>hz+58,bot0=()=>H-22;
const rc=(x,y,w,h,f,r=0,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${t}/>`;
const plant=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${el(4,0,40,9,'var(--shadow)')}${[[-60,-78,-34],[-34,-122,-16],[4,-138,4],[42,-112,20],[62,-66,40]].map(([a,b,r],i)=>`<path d="M0,-40Q${a*.3},${b*.8} ${a},${b}" fill="none" stroke="var(--leaf2)" stroke-width="4"/><g transform="translate(${a},${b}) rotate(${r})"><path d="M0,26C-34,18 -32,-22 0,-36C32,-22 34,18 0,26Z" fill="var(--leaf${i%2?2:''})"/><path d="M0,24V-28M0,8L-14,0M0,8L14,0M0,-8L-11,-15M0,-8L11,-15" stroke="var(--wall)" stroke-width="2" opacity=".5"/></g>`).join('')}<path d="M-30,-46H30L23,0H-23Z" fill="var(--white)"/><path d="M6,-46H30L23,0H4Z" fill="#3a1840" opacity=".12"/>${rc(-33,-52,66,12,'var(--red)',4)}</g>`;
let BGH='',pt=0,LMP=[];const glass=(x,y,w,h)=>{const C=['#c9503a','#e0a03c','#2f7a68','#2a5f8c','#d9c27a','#8c2f4a','#3f8f7a','#e8c46a'];let s=EL(x+w/2,y+h/2,w/2,h/2,'#0000','');const n=8,m=4,a=w/n,b=h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)s+=`<rect x="${x+i*a}" y="${y+j*b}" width="${a}" height="${b}" fill="${C[(i*3+j*5)%8]}" stroke="#2a1510" stroke-width="3.5"/>`;const cx=x+w/2,cy=y+h/2;for(let k=0;k<8;k++)s+=`<path d="M${cx},${cy}Q${cx+30},${cy-34} ${cx},${cy-h*.46}Q${cx-30},${cy-34} ${cx},${cy}Z" transform="rotate(${k*45} ${cx} ${cy})" fill="${k%2?'#e8b04a':'#c9503a'}" stroke="#2a1510" stroke-width="3.5"/>`;return s+`<circle cx="${cx}" cy="${cy}" r="17" fill="#fbe6a8" stroke="#2a1510" stroke-width="3.5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gFl)" opacity=".5"/>`};
const css=()=>STY.ol.replace(/(^|,)(?=[a-z])/g,'$1.ol ')+NST();
async function paint(){const t=++pt,sc=STY.px?1/STY.u:K*Math.min(2,devicePixelRatio||1);try{const c=await ras(BGH.replace(/<svg x=/g,'<svg x='),0,0,W,H,sc,{css:css(),px:STY.px,wob:STY.ruf});if(t!=pt)return;const g=$('BG');g.width=c.width;g.height=c.height;const x=g.getContext('2d');if(STY.ruf){x.fillStyle=VAR.f1;x.fillRect(0,0,g.width,g.height);x.fillStyle=VAR.wall;x.fillRect(0,0,g.width,g.height*hz/H);x.drawImage(c,-6,-6,c.width+12,c.height+12)}else x.drawImage(c,0,0);if(isN){x.fillStyle='#ffb84d';const u=STY.u,E=(X,Y,a,b,o)=>{x.globalAlpha=o;for(let j=-b;j<=b;j+=u){const w=Math.round(a*Math.sqrt(1-j*j/b/b)/u);x.fillRect(Math.round(X/u)-w,Math.round((Y+j)/u),w*2,1)}x.globalAlpha=1};for(const l of LMP)for(const[r,o]of[[1,.09],[.74,.1],[.48,.12],[.24,.16]])E(l,96,210*r,170*r,o);const f=lerp(hz,H,.56);for(const[r,o]of[[1,.09],[.76,.09],[.5,.1]])E(W/2,f,W*.46*r,(H-hz)*.46*r,o)}}catch(e){console.error('bg',e)}if(t==pt)props.forEach(bake)}
async function bake(o){o.src??=o.html;const n=o.bk=(o.bk||0)+1;const p=mk(o.src,mid),b=p.getBBox();p.remove();if(!b.width)return;const u=STY.px?STY.u:1,q=STY.px?0:10,x=Math.floor((b.x-q)/u-1)*u,y=Math.floor((b.y-q)/u-1)*u,w=Math.ceil((b.width+2*q)/u+2)*u,h=Math.ceil((b.height+2*q)/u+2)*u,tx=/<text[\s\S]*?<\/text>/g;
try{const c=await ras('<g class="ol">'+o.src.replace(tx,'')+'</g>',x,y,w,h,STY.px?1/u:K*Math.min(2,devicePixelRatio||1),{css:o.raw?NST():css(),px:STY.px,wob:STY.ruf});if(o.bk!=n)return;const l=document.createElementNS(NS,'g');l.innerHTML=rsv(o.src);l.querySelectorAll('path,rect,ellipse,circle').forEach(e=>e.getAttribute('fill')!='transparent'&&e.remove());o.el.innerHTML=`<image x="${x}" y="${y}" width="${w}" height="${h}" href="${c.toDataURL()}"/>`+l.innerHTML}catch(e){console.error('prop',e)}}
function build(){const r=$('scene').getBoundingClientRect();if(r.width<10||r.height<10)return;{const k=K;K=cl(Math.sqrt(r.width*r.height/(1440*760)),.4,1.5)/lv().ex;if(k!=K&&STY.px){IMG?.clear();for(const c of cats)c.key=''}}W=r.width/K;H=r.height/K;hz=H*(W<1000?.4:.43);
S.setAttribute('viewBox',`0 0 ${W} ${H}`);const wide=W>1130;STY.u=Math.max(2,Math.round(3*K))/K;let h=STY.wall(W,H,hz,STY.u)+STY.floor(W,H,hz,STY.u)+'<g class="ol">',rc0=rc;
{var rcS=(x,y,w,hh,f,r=0,t='')=>{if(STY.clay)r=Math.max(r,Math.min(w,hh)*.32);if(STY.px)r=0;const o=rc0(x,y,w,hh,f,r,t),ov=STY.clay?'gHi':STY.mat?'gMat':'';return o+(ov&&f!='transparent'&&f[0]!='u'&&Math.min(w,hh)>7&&!t?`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${r}" fill="url(#${ov})" opacity=".99"/>`:'')},elS=(x,y,a,b,f,t='')=>EL(x,y,a,b,f,t)+(OV&&(STY.clay||STY.mat)&&f!='none'&&!t&&f[0]!='u'&&!f.includes('shadow')&&b>7?`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${STY.clay?'gHi':'gMat'})" opacity=".8"/>`:'')}
const wy=hz-96;h+=rcS(0,wy,W,96,'var(--wain)');for(let x=14;x<W;x+=104)h+=rcS(x,wy+18,84,60,'var(--wain2)',6);h+=rcS(0,wy-8,W,12,'var(--rail)')+rcS(0,hz-12,W,12,'var(--rail)');
// 窗
const wx_=W*.045,ww=Math.min(wide?450:370,W*.43),wt=50,wb=wy-10,wh=wb-wt;
h+=rcS(wx_-14,wt-14,ww+28,wh+20,'var(--rail)',8)+(STY.glass?glass(wx_,wt,ww,wh):`<svg x="${wx_}" y="${wt}" width="${ww}" height="${wh}" viewBox="0 0 ${ww} ${wh}">${rc0(0,0,ww,wh,'url(#gSky)')}<g class="sun"><circle cx="${ww*.78}" cy="${wh*.28}" r="26" fill="#ffd66b"/></g><g class="moon"><circle cx="${ww*.78}" cy="${wh*.28}" r="23" fill="#fff3cf"/><circle cx="${ww*.78+10}" cy="${wh*.28-6}" r="20" fill="var(--sky1)"/>${[[.1,.2],[.24,.38],[.4,.14],[.55,.3],[.92,.5]].map(([a,b])=>`<circle cx="${ww*a}" cy="${wh*b}" r="2.200" fill="#fff"/>`).join('')}</g><path d="M0,${wh*.66}Q${ww*.25},${wh*.42} ${ww*.5},${wh*.64}T${ww},${wh*.56}V${wh}H0Z" fill="var(--hill)"/>${[[.05,.42,.13],[.2,.56,.11],[.6,.46,.12],[.75,.6,.17]].map(([a,b,c],i)=>`${rcS(ww*a,wh*b,ww*c,wh,i%2?'var(--bld)':'var(--bld2)')}<path d="M${ww*a-6},${wh*b}L${ww*(a+c/2)},${wh*b-20}L${ww*(a+c)+6},${wh*b}Z" fill="var(--red)"/>${rcS(ww*a+10,wh*b+14,12,15,'#ffe9a8',2)}${rcS(ww*(a+c)-22,wh*b+14,12,15,'#ffe9a8',2)}`).join('')}<path d="M0,${wh}V${wh*.86}Q${ww*.3},${wh*.74} ${ww*.6},${wh*.86}T${ww},${wh*.82}V${wh}Z" fill="var(--hill2)"/><path class="sun" d="M${ww*.12},0H${ww*.3}L${ww*.1},${wh}H${-ww*.08}Z" fill="#fff" opacity=".28"/></svg>`)+(STY.glass?'':'')+rcS(wx_+ww/2-5,wt,10,wh,'var(--rail)')+rcS(wx_,wt+wh*.36,ww,8,'var(--rail)');
const sill=wy-2;h+=rcS(wx_-30,sill,ww+60,16,'var(--wood3)',4)+rcS(wx_-30,sill+11,ww+60,8,'var(--wood2)',3);
// 跳台位置
const tx=W-(wide?170:124),tb=hz+66,tH=Math.min(330,(tb-128)/.93);
// 中間：吧台或菜單板
const mx=wide?W*.4:wx_+ww+40,mw=wide?Math.min(430,tx-170-mx):Math.max(100,tx-134-mx),bx=wide?mx+mw/2-105:mx,bw=wide?210:mw,bt=wide?46:80,bh=wide?Math.min(128,wy-bt-74):150;
let live;h+=`<g>${rcS(bx-7,bt-7,bw+14,bh+14,'var(--wood)',8)}${rcS(bx,bt,bw,bh,STY.k=='showa'?'#1f3b33':'#2c2a3a',4)}</g>`;live=`<g id="board" role="button" tabindex="0" aria-label="看菜單點餐">${rc0(bx-7,bt-7,bw+14,bh+14,'transparent')}<g fill="#fffaf5" font-size="${Math.min(24,bw/5.500)}" text-anchor="middle"><text x="${bx+bw/2}" y="${bt+bh*.27}">今日菜單</text><g font-size="${Math.min(18,bw/6.500)}" fill="#ffd66b"><text x="${bx+bw/2}" y="${bt+bh*.52}">貓臉拿鐵</text><text x="${bx+bw/2}" y="${bt+bh*.7}">抹茶・可可</text><text x="${bx+bw/2}" y="${bt+bh*.88}">肉球布丁</text></g></g></g>`;
SP=[{id:'w1',x:wx_+ww*.24,y:sill+3,sc:.8,sy:hz+2,fx:wx_+ww*.24,pose:'any'},{id:'w2',x:wx_+ww*.76,y:sill+3,sc:.8,sy:hz+2,fx:wx_+ww*.76,pose:'any'}];
if(wide){const cy=hz-84;h+=elS(mx+mw/2,hz+34,mw/2+16,10,'var(--shadow)')+rcS(mx,cy,mw,116,'var(--red)',6);for(let x=mx+12;x+58<mx+mw;x+=70)h+=rcS(x,cy+26,56,76,'var(--red2)',6);h+=rcS(mx-12,cy-6,mw+24,18,'var(--wood3)',6)+rcS(mx-12,cy+7,mw+24,6,'var(--wood2)',3);
const ex=mx+22,ey=cy-6;h+=`<g transform="translate(${ex},${ey})">${rcS(0,-74,108,24,'#e8ecf2',7)}${rcS(6,-52,96,52,'#aab4c4',4)}${rcS(16,-40,76,40,'#5a6478',3)}${rcS(0,-8,108,8,'#e8ecf2',3)}${rcS(44,-40,20,9,'#dfe5ee',2)}${rcS(50,-32,8,8,'#2a2133')}${rcS(42,-23,24,15,'#fff',4)}<circle cx="18" cy="-62" r="5" fill="var(--red)"/><circle cx="34" cy="-62" r="5" fill="#ffd66b"/>${[10,36,62].map(x=>rcS(x,-90,20,16,'#fff',4)).join('')}</g><g transform="translate(${ex+142},${ey})">${rcS(-2,-7,76,7,'#fff',3)}<path d="M6,-8Q8,-34 36,-34T66,-8Z" fill="#f7d38a"/><path d="M6,-18Q14,-38 36,-37T66,-18Q56,-10 50,-19T36,-18T22,-18T6,-18Z" fill="#fff4e8"/><circle cx="36" cy="-40" r="6" fill="var(--red)"/><path d="M2,-7Q0,-56 36,-56T70,-7Z" fill="#fff" opacity=".28"/><circle cx="36" cy="-59" r="5" fill="#fff"/></g>`;
SP.push({id:'bar',x:mx+mw-76,y:cy-1,sc:.8,sy:hz+36,fx:mx+mw-60,pose:'any'})}
// 燈串與吊燈
const lamps=wide?[W*.36,W*.71]:[W*.5];h+=lamps.map(x=>`<g><path d="M${x},0V52" stroke="var(--ink)" stroke-width="3"/><path d="M${x-34},84Q${x-30},50 ${x},50T${x+34},84Z" fill="#ffd66b" stroke="#a8741a" stroke-width="2.500"/><ellipse cx="${x}" cy="85" rx="33" ry="6" fill="#fff6d8"/><path d="M${x+20},86V116" stroke="#8a6a3a" stroke-width="2"/><circle cx="${x+20}" cy="120" r="6" fill="var(--red)"/>${rcS(x-44,0,88,140,'transparent')}</g>`).join('');
h+=plant(wide?34:26,hz+34,.86)+garland()+`<path d="M0,${lerp(top0(),bot0(),.16)-34}H92L78,${lerp(top0(),bot0(),.16)+26}H0Z" fill="#4aa38f"/><path d="M0,${lerp(top0(),bot0(),.16)-22}H76L68,${lerp(top0(),bot0(),.16)+14}H0Z" fill="#f2c14e"/>`;
// 地毯
const ruX=W*.5,ruY=lerp(hz,H,.56),ruR=Math.min(W*.34,360);h+=elS(ruX,ruY,ruR,ruR*.36,'var(--rug)')+(STY.glass?elS(ruX,ruY,ruR*.94,ruR*.335,'#d9a85a')+elS(ruX,ruY,ruR*.9,ruR*.32,'#1f4a52')+elS(ruX,ruY,ruR*.7,ruR*.245,'#d9a85a')+elS(ruX,ruY,ruR*.67,ruR*.235,'#7a2030'):'')+elS(ruX,ruY,ruR*.86,ruR*.3,'none','stroke="var(--rug2)" stroke-width="7" stroke-dasharray="20 14"')+`<g fill="var(--rug2)">${elS(ruX,ruY+ruR*.06,ruR*.2,ruR*.075,'var(--rug2)')}${[-.24,-.09,.09,.24].map((a,i)=>elS(ruX+a*ruR,ruY-ruR*(i%3?.13:.07),ruR*.07,ruR*.04,'var(--rug2)')).join('')}</g>`;
h+=`<g class="gl">${lamps.map(x=>elS(x,150,250,190,'url(#gGlow)')).join('')}${elS(W*.5,ruY,W*.5,(H-hz)*.52,'url(#gGlow)')}</g>`;
h+='</g>';BGH=h;LMP=lamps;live+=lamps.map(x=>`<g class="lamp" role="button" tabindex="0" aria-label="開關燈">${rc0(x-44,0,88,140,'transparent')}</g>`).join('');live=`<g id="winB" role="button" tabindex="0" aria-label="換天氣">${rc0(wx_,wt,ww,wh,'transparent')}</g>`+live;$('back').innerHTML=live;paint();
props.forEach(p=>p.el.remove());props=[];const P2=(sy,html,extra)=>{const o={sy,el:mk(html,mid,'pr'),html,...extra};props.push(o);bake(o);return o};
// 貓跳台
const L=[[tx-46,tb-tH*.3,62],[tx+40,tb-tH*.6,60],[tx-14,tb-tH*.93,64]],post=(x,a,b)=>{let s=rcS(x-12,a,24,b-a,'var(--rope)',3);for(let y=a+6;y<b;y+=9)s+=`<path d="M${x-12},${y}L${x+12},${y+4}" stroke="var(--rope2)" stroke-width="2"/>`;return s};
P2(tb,elS(tx,tb+5,118,16,'var(--shadow)')+post(tx-46,L[0][1],tb-6)+post(tx+44,L[1][1],tb-6)+post(tx-8,L[2][1],tb-6)+rcS(tx-106,tb-14,212,18,'var(--wood)',8)+rcS(tx-106,tb-2,212,6,'var(--wood2)',3)+L.map(([x,y,r])=>rcS(x-r,y,r*2,17,'var(--cloth)',8)+rcS(x-r,y+10,r*2,8,'var(--cloth2)',4)).join('')+`<path d="M${tx+88},${L[1][1]+16}V${L[1][1]+62}" stroke="var(--ink)" stroke-width="2"/><circle cx="${tx+88}" cy="${L[1][1]+68}" r="10" fill="var(--red)"/>`);
L.forEach(([x,y],i)=>SP.push({id:'t'+i,x,y:y+3,sc:.78,sy:tb+1+i*.1,fx:x-20,pose:'loaf'}));
SP.forEach(s=>{s.fy??=top0()+6});furnish();holProp(wide);WIN={x:wx_,y:wt,w:ww,h:wh};setWx(wx);for(const q of guests)for(const k of['w0','w1','sit','joy'])gImg(q,k);mark();frame();
if(cup){cup.el.remove();mid.append(cup.el);cup.sy=table.y+2;drawCup()}
for(const c of cats){if(c.sp){const s=SP.find(q=>q.id==c.sp.id);c.j=null;if(s){c.sp=s;c.x=s.x;c.y=s.y}else{c.sp=null;c.y=top0()+30}}if(!c.sp){const q=built?1:0;if(q){c.x=c.x/oW*W;c.y=lerp(top0(),bot0(),cl((c.y-oT)/(oB-oT),0,1));c.go=c.j=null;if(c.act!='held')rest(c)}}}
oW=W;oT=top0();oB=bot0();built=true;
document.querySelectorAll('.lamp').forEach(l=>act(l,()=>{night(!isN);tone(900,500,.05,'square',.04);say(isN?'關燈了，貓開始想睡':'開店囉')}));act($('board'),openMenu);act($('winB'),nextWx)}
let oW=1,oT=0,oB=1;
const act=(e,f)=>{e.addEventListener('pointerdown',v=>v.stopPropagation());e.addEventListener('click',f);e.addEventListener('keydown',v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();f()}})};
let isN=false;const NST=()=>isN?'.sun,.gl{display:none}':'.moon,.gl{display:none}';const night=v=>{isN=v;setVars(v);if(built)paint();document.documentElement.classList.toggle('night',v);$('nst').textContent=NST()};
{const s=document.createElement('style');s.id='nst';document.head.append(s)}
const dk=matchMedia('(prefers-color-scheme:dark)'),th=()=>{const t=document.documentElement.dataset.theme;night(t?t=='dark':dk.matches)};th();dk.addEventListener('change',th);const thO=new MutationObserver(th);thO.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ---------- 貓的行為 ---------- */
const ALL=CATS,cats=[];let cup=null,items=[],parts=[],tool='hand',ptr={x:0,y:0,on:false,dn:false},held=null,purT=0,T=0;
for(const c of ALL){SV(c);c.el=mk('',mid,'cat');c.rig=STY.px?document.createElementNS(NS,'g'):c.el;c.rig.innerHTML=olw(bodySVG(c));c.el.dataset.id=c.id;c.q={hd:c.rig.querySelector('.hd'),tl:[...c.rig.querySelectorAll('.tl path')],lg:[...c.rig.querySelectorAll('.lg')],ps:[...c.rig.querySelectorAll('.p')],eo:c.rig.querySelector('.eo'),ec:c.rig.querySelector('.ec'),es:c.rig.querySelector('.es'),pu:[...c.rig.querySelectorAll('.pu')],mo:c.rig.querySelector('.mo'),mw:c.rig.querySelector('.mw'),gp:c.rig.querySelector('.gp'),kk:c.rig.querySelector('.kk'),tg:c.rig.querySelector('.tl')};
const sh=document.createElementNS(NS,'ellipse');sh.setAttribute('fill','var(--shadow)');c.rig.prepend(sh);c.q.sh=sh;
Object.assign(c,{x:0,y:0,z:0,dir:R()<.5?1:-1,act:'rest',pose:'sit',t:R(1,7),ph:R(9),hp:null,bl:R(1,5),happy:0,cool:0,pet:0,mw:0,ax:0,ay:0});setAcc(c.rig,c);if(c.wild&&!G.cats.includes(c.id))c.el.remove();else cats.push(c)}
const free=c=>c.act!='held'&&c.act!='jump'&&c.act!='eat',busy=s=>cats.some(c=>c.sp==s||c.want==s);
function rest(c,pose,t){c.act='rest';c.go=null;c.want=null;c.pose=pose||pick(c.sp&&c.sp.pose!='any'?[c.sp.pose]:['sit','sit','loaf','loaf','sleep']);if((isN||wx!='sun'&&R()<.5)&&c.pose=='loaf'&&!t)c.pose='sleep';if(c.sp?.dir)c.dir=c.sp.dir;c.lick=0;c.t=t||R(5,13)*(c.pose=='sleep'?2:1);c.groom=c.pose=='sit'&&R()<.3}
function walk(c,x,y,run,then,want){if(c.act=='held')return;c.want=want||null;x=cl(x,64,W-64);y=cl(y,top0(),bot0());if(c.sp){const s=c.sp;c.sp=null;leap(c,cl(s.fx+R(-30,30),64,W-64),cl(s.fy+10,top0(),bot0()),26,()=>walk(c,x,y,run,then,want));return}c.act='walk';c.pose='stand';c.go={x,y,run,then}}
function leap(c,x,y,h,then,sc){c.act='jump';c.pose='stand';c.go=null;const s0=scOf(c);c.j={x0:c.x,y0:c.y,x,y,h,p:0,d:cl(Math.hypot(x-c.x,y-c.y)/520,.32,.7),then,s0,s1:sc||depth(y),sy:Math.max(c.ssy||0,sc?0:y)};if(Math.abs(x-c.x)>4)c.dir=x>c.x?1:-1}
const scOf=c=>c.j?lerp(c.j.s0,c.j.s1,c.j.p):c.sp?c.sp.sc:depth(c.y);
function hop(c,s,then){c.want=s;leap(c,s.x,s.y,50,()=>{c.sp=s;c.want=null;if(then)then();else rest(c)},s.sc);c.j.sy=Math.max(c.j.sy,s.sy)}
const toSpot=(c,s,then,run)=>walk(c,s.fx,s.fy,run,()=>{if(cats.some(o=>o!=c&&o.sp==s))rest(c,'sit');else hop(c,s,then)},s);
function roam(c){if(calm){rest(c);return}if(c.stray){walk(c,W*.06+R(W*.22),lerp(top0(),bot0(),R(.7)),false,()=>rest(c,'sit',R(8,4)));return}const r=R(),gs=guests.filter(g=>g.st=='sip');if(gs.length&&R()<.22){const g=pick(gs);walk(c,g.x+pick([-1,1])*R(150,115),g.y+R(60,20),false,()=>rest(c,'sit',8));return}if(r<.36){const o=SP.filter(s=>!s.hid&&!busy(s));if(o.length){toSpot(c,pick(o));return}}
if(r<.46&&!c.sp){rest(c,'roll',R(4,7));return}
let b=[c.x,c.y],bd=-1;for(let i=0;i<7;i++){const x=R(W-70,70),y=R(bot0(),top0()),d=Math.min(...cats.map(o=>o==c?900:Math.hypot(o.x-x,(o.y-y)*1.6)));if(d>bd){bd=d;b=[x,y]}}walk(c,b[0],b[1],R()<.15,()=>rest(c))}
function love(c,v){if(c.stray)return;const s=SV(c),a=hearts(c);s.love=cl(s.love+v,0,100);const b=hearts(c);store();if(b>a){const u=ACC.find(x=>x[2]==b);say(`${nameOf(c)}更喜歡你了（${b} 顆心）${u?`，可以戴${u[1]}了`:''}`);for(let i=0;i<9;i++)heart(c);tone(660,660,.12,'triangle',.1);tone(880,880,.2,'triangle',.1,.12)}}
const HP=STY.px?'M-9,-12H-3V-9H3V-12H9V-9H12V-3H9V0H6V3H3V6H-3V3H-6V0H-9V-3H-12V-9H-9Z':'M0,6C-12,-3 -9,-13 -4,-12Q-1,-12 0,-8Q1,-12 4,-12C9,-13 12,-3 0,6Z';
function part(h,x,y,vx,vy,l,g=0){if(parts.length>70)return;const e=mk(h,fx);parts.push({e,x,y,vx,vy,l,L:l,g})}
const heart=c=>part(`<path d="${HP}" fill="#e8472e" stroke="#fff" stroke-width="1.500" transform="scale(${R(1.1,1.9)})"/>`,c.x+R(-34,34),c.y-c.z-90*scOf(c)+R(-20,14),R(-18,18),R(-70,-40),1.3);
function bub(c,t){if(c.bb){c.bb.e.remove();parts=parts.filter(p=>p!=c.bb)}const f=15/K*Math.max(1,Math.min(K,1.15)),w=(t.length*f)+f*1.4,h=f*1.9,o={x:0,y:0,vx:0,vy:0,l:1.9,L:1.9,g:0,c,w,h,e:mk(`<path d="M-7,-1L0,${f*.55}L7,-1Z" fill="var(--card)"/><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="${STY.px||STY.mono?0:h/2}" fill="var(--card)" ${STY.mono?'stroke="#111" stroke-width="3"':STY.px?'stroke="#23203f" stroke-width="4"':''}/><text y="${-h/2+f*.36}" text-anchor="middle" font-size="${f}" fill="var(--ink)">${t}</text>`,fx)};parts.push(c.bb=o)}
const talk=(c,a)=>{bub(c,pick(a));meow(c)};
let toT;const say=t=>{const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toT);toT=setTimeout(()=>e.style.opacity=0,4200)};
function hit(x,y){return cats.filter(c=>{if(!c.key&&!c.im)return false;const s=scOf(c),a=(x-c.x)/s*1,b=(y-c.y+c.z)/s,[w,h]={stand:[66,138],sit:[48,160],loaf:[74,112],sleep:[74,92],roll:[88,84],hang:[50,0]}[c.pose];return Math.abs(a)<w&&b>-h&&b<10}).sort((a,b)=>b.ssy-a.ssy)[0]}
function stroke(c,d,y){if(c.stray){shoo(c);return}if(!free(c))return;if(c.act=='walk'){c.go=null;c.want=null;c.act='rest';c.pose='sit'}if(c.pose=='sleep'&&c.pet>200)c.pose='loaf';c.t=Math.max(c.t,3);c.groom=false;const old=c.pet;c.pet+=d;c.petT=.6;c.happy=.7;purT=.35;
const w=c.fav=='hand'?1.5:1;if((old/70|0)!=(c.pet/70|0)){heart(c);love(c,.9*w)}
if(c.pose=='roll'&&c.shy&&c.pet>260||c.shy&&c.pet>1500){c.pet=0;c.happy=0;talk(c,['夠了喔','哼，下班']);part(st('M-14,-14L-2,14M0,-16L10,12M14,-14L22,8','#d93f2b',4),c.x,c.y-80,0,-10,.5);walk(c,c.x+(c.x>W/2?-1:1)*R(240,380),c.y+R(-60,60),true,()=>rest(c,'sit'));return}
if(old<620&&c.pet>=620&&!c.sp&&SV(c).love>=20&&c.pose!='sleep'){rest(c,'roll',9);bub(c,pick(['肚肚給你摸','翻肚']))}
else if(old<160&&c.pet>=160)talk(c,['呼嚕呼嚕','喵～','再摸一下','這裡這裡'])}
const near=(x,y,n)=>cats.filter(c=>free(c)&&!(c.pose=='sleep'&&R()<.5)).map(c=>[Math.hypot(c.x-x,(c.y-y)*1.3)*(c.k||1),c]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1]);
function dropFish(x,y){y=cl(y,top0(),bot0());x=cl(x,70,W-70);if(items.filter(i=>i.k=='fish').length>=8)items.find(i=>i.k=='fish').dead=1;const s=depth(y),o={k:'fish',x,y,z:120,sy:y,el:mk(`<g transform="scale(${s*1.15})">${el(0,2,24,5,'var(--shadow)')}<path d="M-20,-7Q-6,-18 12,-8L24,-16Q21,-7 24,1L12,-6Q-6,4 -20,-7Z" fill="#8fa3b5" stroke="#4d5f70" stroke-width="2" stroke-linejoin="round"/><circle cx="-12" cy="-8" r="1.800" fill="#22303c"/><path d="M-5,-12Q-2,-7 -5,-3" fill="none" stroke="#4d5f70" stroke-width="1.500"/></g>`,mid),t:0};bakeI(o);items.push(o);tone(500,250,.08,'triangle',.08);lure(o)}
function lure(o){for(const c of cats)c.k=c.stray?.12:c.fav=='fish'?.45:1;for(const c of near(o.x,o.y,2)){const d=c.x<o.x?-1:1;walk(c,o.x+d*62*depth(o.y),o.y,true,()=>{if(o.dead||o.by){rest(c,'sit',3);bub(c,'我的呢？');return}o.by=c;c.dir=-d;c.act='eat';c.pose='stand';c.t=1.7;crunch();c.food=o})}}
function bakeI(o,q){if(!STY.px)return;const e=q?o.el.querySelector(q):o.el,t={el:e,src:e.innerHTML,raw:1};bake(t)}
function ball(x,y){const f=pick([['#e8472e','#b52f1f'],['#3b74bd','#27528c'],['#ffd66b','#d29a2c'],['#f08fb0','#c75f86']]);const bs=items.filter(i=>i.k=='yarn');if(bs.length>=3)bs[0].dead=1;const o={k:'yarn',x,y,z:0,vx:0,vy:0,r:0,t:0,sy:y,el:mk(`${el(0,2,20,5,'var(--shadow)')}<g class="b"><circle cy="-19" r="20" fill="${f[0]}"/><path d="M-18,-26Q0,-12 18,-26M-20,-17Q0,-2 20,-17M-10,-36Q2,-20 -10,-2M2,-39Q16,-20 4,0" fill="none" stroke="${f[1]}" stroke-width="3"/></g>`,mid)};bakeI(o,'.b');items.push(o);return o}

/* ---------- 飲料 ---------- */
const MENU=[['latte','貓臉拿鐵','拉花是店貓的臉','#c98d5b','#fff3e0'],['matcha','抹茶歐蕾','苦一點，甜一點','#8fb35c','#f7fbe6'],['cocoa','熱可可','浮著肉球棉花糖','#7b4a35','#ffe3dc'],['pudding','肉球布丁','會晃，請小心貓']];
const drinkTop=m=>m[0]=='pudding'?`<svg viewBox="0 0 130 110">${el(65,92,56,13,'#fff','stroke="#d9c7c0" stroke-width="2"')}<path d="M34,40H96L108,86Q65,102 22,86Z" fill="#ffd66b"/><path d="M34,40H96L99,54Q88,64 80,54T62,56T44,56T31,53Z" fill="#8a4a22"/>${el(65,40,31,8,'#a65c2e')}<g fill="#ffe3dc">${el(65,42,8,4,'#ffe3dc')}${el(54,37,3.500,2,'#ffe3dc')}${el(62,34.500,3.500,2,'#ffe3dc')}${el(70,34.500,3.500,2,'#ffe3dc')}${el(77,37,3.500,2,'#ffe3dc')}</g></svg>`
:`<svg viewBox="0 0 130 110">${el(65,57,54,50,'#fff','stroke="#d9c7c0" stroke-width="2"')}<path d="M106,40Q128,36 126,54T104,66" fill="none" stroke="#fff" stroke-width="9"/><circle cx="65" cy="55" r="40" fill="#fff" stroke="#d9c7c0" stroke-width="2"/><circle cx="65" cy="55" r="35" fill="${m[3]}"/>${m[0]=='cocoa'?`<g fill="${m[4]}">${el(65,64,14,11,m[4])}${[[45,51],[57,41],[73,41],[85,51]].map(p=>el(p[0],p[1],6,7,m[4])).join('')}</g>`:`<g transform="translate(65,60) scale(.56)"><path d="${ALLH}" fill="${m[4]}"/>${st('M-27,4Q-19,-7 -11,4M11,4Q19,-7 27,4M-9,18Q-4,25 0,17Q4,25 9,18',m[3],4)}${m[0]=='matcha'?el(-28,16,6,4,m[3],'opacity=".5"')+el(28,16,6,4,m[3],'opacity=".5"'):''}</g>`}</svg>`;
$('menu').innerHTML=MENU.map(m=>`<button data-m="${m[0]}">${drinkTop(m)}<b>${m[1]}</b><span>${m[2]}</span></button>`).join('');
document.querySelectorAll('#menu svg').forEach(e=>pxSvg(e,48));function openMenu(){$('dMenu').showModal()}
function drawCup(){drawC();if(STY.px&&!cup.fall)bake({el:cup.el,src:cup.el.innerHTML,raw:1})}
function drawC(){cup.el.setAttribute('transform',`translate(${cup.x??table.cx},${cup.y??table.cy}) rotate(${cup.r||0})`);cup.el.innerHTML=cupArt(cup.m,cup.left)+rc(-44,-74,88,84,'transparent')}
const cupArt=(m,left)=>{const l=left/3;return m[0]=='pudding'?`${el(0,0,38,9,'#fff','stroke="#c9b5b0" stroke-width="2"')}${l>0?`<g transform="translate(0,-2) scale(${.5+l*.5})"><path d="M-18,-34H18L25,-2Q0,6 -25,-2Z" fill="#ffd66b" stroke="#c08a2c" stroke-width="2"/><path d="M-18,-34H18L20,-25Q12,-18 6,-25T-8,-24T-20,-25Z" fill="#8a4a22"/></g>`:''}`
:`${el(0,0,38,9,'#fff','stroke="#c9b5b0" stroke-width="2"')}<path d="M22,-30Q42,-32 38,-18T18,-10" fill="none" stroke="#c9b5b0" stroke-width="8"/><path d="M22,-30Q42,-32 38,-18T18,-10" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M-26,-38Q-24,-2 0,-2T26,-38Z" fill="#fff" stroke="#c9b5b0" stroke-width="2"/>${el(0,-38,26,9,'#fff','stroke="#c9b5b0" stroke-width="2"')}${l>0?el(0,-37,21,6.500,m[3])+el(0,-37,10,3.200,m[4]):''}<path d="${HP}" transform="translate(0,-17)" fill="#e8472e"/>${l>0?'<path d="M-8,-52Q-14,-60 -8,-68M7,-52Q1,-60 7,-68" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".7"/>':''}`};
function serve(id){const m=MENU.find(a=>a[0]==id);if(cup)cup.el.remove();cup={m,left:3,t:R(14,22),sy:table.y+2,el:mk('',mid)};cup.el.setAttribute('role','button');cup.el.setAttribute('tabindex','0');cup.el.setAttribute('aria-label',m[1]);drawCup();clink();say(`${m[1]}來了。點一下就能享用，記得顧好它`);
act(cup.el,()=>{if(!cup||cup.fall||!cup.left)return;cup.left--;cup.t=R(12,20);tone(300,180,.15,'sine',.12);drawCup();if(!cup.left){say(`${m[1]}享用完畢`);const o=cup;setTimeout(()=>{if(cup==o){o.el.remove();cup=null}},1800)}else say(['剩最後一口','還有大半，慢慢來'][cup.left-1])})}
function prank(){if(mode!='play')return;const o=cats.filter(c=>c.bad&&!c.stray&&free(c)),c=pick(o.length?o:cats.filter(c=>free(c)&&!c.stray)),s=SP.find(s=>s.id=='tab');if(!c||busy(s))return;const u=cup;toSpot(c,s,()=>{rest(c,'sit',9);c.dir=1;bub(c,'盯…');setTimeout(()=>{if(cup!=u||c.sp?.id!='tab')return;bub(c,'推');u.fall={vx:120,vy:-120};c.swat=.5},1700)})}

/* ---------- 指標操作 ---------- */
const pos=e=>{const r=S.getBoundingClientRect();return[(e.clientX-r.left)/K,(e.clientY-r.top)/K]};let last=null,yb=null,wandEl=null;
S.addEventListener('pointerdown',e=>{if(ptr.dn||e.button)return;const[x,y]=pos(e);try{S.setPointerCapture(e.pointerId)}catch{}S.classList.add('dn');Object.assign(ptr,{x,y,on:true,dn:true,vx:0,vy:0});au();if(mode=='deco'){dDown(x,y);return}if(mode=='photo'){fr.x=x/W;fr.y=y/H;frame();return}{const g=gHit(x,y);if(g){ptr.dn=false;S.classList.remove('dn');openMake(g);return}}const c=hit(x,y);
if(tool=='hand'){if(c){last=c;stroke(c,36,y)}}
if(tool=='hug'&&c&&c.stray)shoo(c);else if(tool=='hug'&&c&&c.act!='held'){held=c;c.sp=c.want=c.go=c.j=null;c.act='held';c.pose='hang';c.hp=null;c.str=0;c.sw=0;c.gx=x;c.gy=y;talk(c,c.fav=='hug'?['軟掉了','抱緊一點']:['喵？','欸欸欸','好高'])}
if(tool=='fish')dropFish(x,y);
if(tool=='yarn')yb=ball(x,Math.max(y,20))});
S.addEventListener('pointermove',e=>{const[x,y]=pos(e),d=Math.hypot(x-ptr.x,y-ptr.y),now=performance.now(),dt=Math.max(8,now-(ptr.at||0))/1000;if(ptr.dn){ptr.vx=lerp(ptr.vx||0,(x-ptr.x)/dt,.4);ptr.vy=lerp(ptr.vy||0,(y-ptr.y)/dt,.4)}Object.assign(ptr,{x,y,on:true,at:now});if(mode!='play'){if(ptr.dn){if(mode=='deco')dMove(x,y);else{fr.x=x/W;fr.y=y/H;frame()}}return}if(tool=='hand'&&ptr.dn){const c=hit(x,y);if(c){last=c;stroke(c,Math.min(d,60),y)}}});
const up=e=>{if(!ptr.dn)return;ptr.dn=false;S.classList.remove('dn');if(e.pointerType!='mouse')ptr.on=false;const old=performance.now()-(ptr.at||0)>90;if(mode=='deco'){dUp();return}
if(held){const c=held;held=null;c.y=c.y+110*c.hs;const near=SP.filter(s=>!s.hid&&!cats.some(o=>o.sp==s)).map(s=>[Math.hypot(s.x-c.x,s.y-c.y),s]).sort((a,b)=>a[0]-b[0])[0];c.ssy=0;c.act='rest';love(c,c.fav=='hug'?5:2);if(near&&near[0]<120){hop(c,near[1],()=>{rest(c,near[1].pose=='any'?pick(['sit','loaf']):near[1].pose,12);bub(c,'這裡不錯')})}else leap(c,cl(c.x,64,W-64),cl(c.y,top0(),bot0()),10,()=>rest(c,'sit'))}
if(yb){const b=yb;yb=null;b.free=1;b.vx=old?R(-120,120):cl(ptr.vx,-1100,1100);b.vy=old?R(20,80):cl(ptr.vy,-800,800);if(Math.hypot(b.vx,b.vy)<60){b.vx=R()<.5?-260:260;b.vy=60}tone(320,520,.1,'sine',.08);for(const c of cats)c.k=c.fav=='yarn'?.5:1;b.ch=near(b.x,b.y,3)}};
S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);S.addEventListener('pointerleave',()=>{if(!ptr.dn)ptr.on=false});
const fe={x:0,y:0,vx:0,vy:0};
function wand(dt){const on=tool=='wand'&&ptr.on&&mode=='play';if(!on){if(wandEl){wandEl.remove();wandEl=null}return}if(!wandEl){wandEl=mk('<path class="s" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path class="r" fill="none" stroke="#fff" stroke-width="2.500"/><g class="f"><path d="M0,0Q-22,14 -16,46Q-2,34 0,0Z" fill="#ffd66b"/><path d="M0,0Q22,14 18,46Q3,34 0,0Z" fill="#3b74bd"/><path d="M0,0Q-11,26 1,58Q12,28 0,0Z" fill="#e8472e"/><circle r="6" fill="#ffcf4d" stroke="#a8741a" stroke-width="2"/></g>',fx,'wd');bakeI({el:wandEl},'.f');fe.x=ptr.x;fe.y=ptr.y+70}
const tx=ptr.x,ty=ptr.y+64;for(let i=0;i<2;i++){const h=dt/2;fe.vx+=((tx-fe.x)*70-fe.vx*7)*h;fe.vy+=((ty-fe.y)*90-fe.vy*8)*h;fe.x+=fe.vx*h;fe.y+=fe.vy*h}
const q=s=>wandEl.querySelector(s);q('.s').setAttribute('d',`M${ptr.x},${ptr.y}L${ptr.x+110},${ptr.y+76}`);q('.r').setAttribute('d',`M${ptr.x},${ptr.y}Q${ptr.x},${(ptr.y+fe.y)/2+10} ${fe.x},${fe.y}`);q('.f').setAttribute('transform',`translate(${fe.x},${fe.y}) rotate(${cl(fe.vx*-.06,-70,70)})`);
wt-=dt;if(wt<0){wt=.35;for(const c of cats)c.k=c.fav=='wand'?.4:c.act=='chase'?.8:1;let i=0;for(const c of near(fe.x,fe.y+40,5)){i++;if(c.cool>0)continue;const s=depth(cl(fe.y+60,top0(),bot0())),d=Math.hypot(c.x-fe.x,(c.y-60-fe.y)*.7);if(d<130*s&&!c.sp){c.cool=R(1.1,2.4);const gy=cl(Math.max(c.y-20,fe.y+50),top0(),bot0());leap(c,cl(fe.x,64,W-64),gy,cl(gy-fe.y-20,40,170),()=>{love(c,c.fav=='wand'?2.5:1.5);heart(c);if(R()<.4)talk(c,['抓到了','再來','喝！']);rest(c,'sit',R(1.2,2.5));c.watch=2});tone(400,800,.09,'sine',.05)}else walk(c,fe.x+(i%2?-1:1)*(25+i*32),fe.y+50+(i*47%5)*32,true,()=>{rest(c,'sit',1.2);c.watch=2})}}}
let wt=0;

/* ---------- 每一格 ---------- */
const attr=(e,k,v)=>{const m=e._a??={};if(m[k]!==v){m[k]=v;e.setAttribute(k,v)}},shw=(e,v)=>attr(e,'display',v?'inline':'none');
function step(c,dt){c.cool-=dt;c.happy-=dt;c.mw-=dt;c.watch=(c.watch||0)-dt;c.swat=(c.swat||0)-dt;if((c.petT=(c.petT||0)-dt)<-3)c.pet=0;
if(c.act=='rest'){if(c.petT<0)c.t-=dt;if(c.t<=0)c.sp&&R()<.35?rest(c):roam(c);if(c.fav=='wand'&&c.id=='na'&&R()<dt*.012)bub(c,pick(['喵喵喵','我跟你說','喵！喵！']))}
if(c.act=='eat'){c.t-=dt;if(c.t<=0){c.food.dead=1;if(c.stray){heart(c);crunch();fed(c)}else{love(c,c.fav=='fish'?7:4);heart(c);heart(c);c.happy=1.6;talk(c,['好吃','還有嗎？','嗝']);rest(c,'sit',4)}}}
if(c.act=='walk'&&c.go){const g=c.go,dx=g.x-c.x,dy=g.y-c.y,d=Math.hypot(dx,dy),v=(g.run?330:88)*depth(c.y),m=v*dt;if(d<=m||d<3){c.x=g.x;c.y=g.y;c.go=null;c.act='rest';g.then?g.then():rest(c)}else{c.x+=dx/d*m;c.y+=dy/d*m;if(Math.abs(dx)>6)c.dir=dx>0?1:-1;c.ph+=m*(g.run?.052:.085)}}
if(c.act=='jump'){const j=c.j;j.p=Math.min(1,j.p+dt/j.d);c.x=lerp(j.x0,j.x,j.p);c.y=lerp(j.y0,j.y,j.p);c.z=Math.sin(j.p*Math.PI)*j.h;if(j.p>=1){c.z=0;c.j=null;c.act='rest';c.sq=.18;j.then?j.then():rest(c)}}
if(c.act=='held'){c.hs=lerp(.9,1.2,.5);const vx=ptr.x-c.gx;c.gx=ptr.x;c.sw=lerp(c.sw,cl(vx*2.2,-38,38),.14);c.x=ptr.x;c.y=ptr.y;c.str=lerp(c.str,1,dt*1.6)}
c.sq=Math.max(0,(c.sq||0)-dt)}
function draw(c,dt){const X_=STY.px,T_=T;{const T=X_?Math.floor(T_*4)/4:T_;const ph=X_?Math.round(c.ph*4/Math.PI)*Math.PI/4:c.ph;const q=c.q,p=c.pose,s=c.act=='held'?c.hs:scOf(c),sl=p=='sleep',body=sl?'loaf':p;for(const e of q.ps)shw(e,e.dataset.p==body);
c.ssy=c.act=='held'?1e5:c.j?Math.max(c.j.sy,c.y):c.sp?c.sp.sy:c.y;
const br=calm||X_?0:Math.sin(T*(sl?1.6:2.6)+c.ph)*(sl?.022:.012),run=c.go?.run,mv=c.act=='walk',bob=mv&&!X_?Math.abs(Math.sin(c.ph))*(run?7:2.500):0;
let tilt=0;if(X_);else if(c.j)tilt=lerp(-24,20,c.j.p)*c.dir;if(c.act=='held'&&!X_)tilt=c.sw;
const fat=c.fat?1.07:1;if(X_){const u=STY.u,sn=v=>(Math.round(v/u)*u).toFixed(2);attr(c.el,'transform',`translate(${sn(c.x)},${sn(c.y-c.z)}) scale(${c.dir},1)`)}else attr(c.el,'transform',`translate(${c.x.toFixed(1)},${(c.y-c.z-bob).toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${(s*c.dir*fat).toFixed(3)},${(s*(1+br-c.sq*.9)).toFixed(3)})`);
shw(q.sh,c.act!='held');attr(q.sh,'cx',p=='sit'?2:0);attr(q.sh,'cy',((c.z+bob)/s+1).toFixed(1));attr(q.sh,'rx',body=='sit'?46:62);attr(q.sh,'ry',c.sp?5:10);if(c.j)shw(q.sh,false);
if(p=='stand')q.lg.forEach((e,i)=>{const a=c.j?(i%2?-52:48):mv?Math.sin(ph*2+[0,Math.PI,Math.PI,0][i])*(run?44:24):0;attr(e,'transform',`translate(${e.dataset.x},${e.dataset.y}) rotate(${a.toFixed(1)})`)});
// 頭
const k=c.act=='eat'?'eat':p,h=HEAD[k];c.hp??=h.slice();for(let i=0;i<3;i++)c.hp[i]=lerp(c.hp[i],h[i],X_?1:Math.min(1,dt*11));let[hx,hy,hr]=c.hp;if(c.act=='eat')hy+=(X_?Math.sign(Math.sin(T_*14)):Math.sin(T*16))*4;c.lick=(c.lick||0)-dt;const gr=(c.groom||c.lick>0)&&c.act=='rest'&&p=='sit'&&c.petT<0&&c.watch<0;if(gr){hy+=X_?0:Math.sin(T*7)*3;hr+=12}if(c.happy>0&&p!='roll'&&!X_)hr+=Math.sin(T*6)*5;if(c.swat>0)hr+=10;shw(q.gp,gr||c.swat>0);
attr(q.gp,'transform',c.swat>0?'translate(34,-6) rotate(34)':gr?`translate(0,${((X_?Math.sign(Math.sin(T_*6)):Math.sin(T*7))*4-6).toFixed(1)})`:'');
attr(q.hd,'transform',`translate(${hx.toFixed(1)},${hy.toFixed(1)}) rotate(${hr.toFixed(1)}) scale(${STY.hs})`);
if(p=='roll')attr(q.kk,'transform',`rotate(${calm||X_?0:(Math.sin(T*3+c.ph)*3).toFixed(1)})`);
// 眼睛
c.bl-=dt;if(c.bl<-.13)c.bl=R(2,6);const hap=c.happy>0||c.act=='eat'||gr,z=sl&&c.happy<=0;shw(q.eo,!hap&&!z&&c.bl>0);shw(q.ec,hap&&!z);shw(q.es,z||!hap&&c.bl<=0);shw(q.mw,c.mw>0);shw(q.mo,!(c.mw>0));
if(!z&&!hap){const ax=tool=='wand'&&ptr.on?fe.x:ptr.x,ay=tool=='wand'&&ptr.on?fe.y:ptr.y,X=ptr.on?ax-c.x:0,Y=ptr.on?ay-(c.y+hy*s):0,d=Math.hypot(X,Y)||1;c.ax=lerp(c.ax,X/d*3*c.dir,dt*8);c.ay=lerp(c.ay,Y/d*2.5,dt*8);const t=`translate(${ptr.on?X_?Math.round(c.ax/2)*3:c.ax.toFixed(1):0},${ptr.on?X_?0:c.ay.toFixed(1):0})`;q.pu.forEach(e=>attr(e,'transform',t))}
// 尾巴
shw(q.tg,body!='loaf'&&body!='roll');if(p=='stand'||p=='sit'||p=='hang'){const w=calm?0:X_?Math.round(Math.sin(T*2.2+c.ph)):Math.sin(T*(run?9:2.200)+c.ph),v=calm?0:X_?w:Math.sin(T*2.200+c.ph-1),d=p=='stand'?`M-46,-52C-72,-52 ${-74+w*5},-84 ${-66+w*9},-${100+v*3}`+`S${-60+w*20},-122 ${-70+v*18},-126`:p=='sit'?`M24,-9C54,2 ${68+w*4},-14 ${62+w*5},-34S${58+w*12},-56 ${70+v*10},-62`:`M0,138C4,164 ${w*12},178 ${w*20},${196}S${v*22+w*8},208 ${v*26+12},214`;q.tl.forEach(e=>attr(e,'d',d))}
if(z&&!calm&&R()<dt*.35)part(`<text font-size="${22}" fill="var(--white)" stroke="var(--wain)" stroke-width="4" paint-order="stroke">z</text>`,c.x+c.dir*44*s,c.y-70*s,8,-26,1.8);if(X_)sprite(c)}}
const IMG=new Map;function sprite(c){const q=c.q,g=e=>e._a?.transform||'',v=e=>e._a?.display||'',s=c.id+[c.act=='eat'?'e':'',c.pose,...(c.pose=='stand'?q.lg.map(g):[]),q.tl[0]._a?.d,g(q.hd),v(q.eo),v(q.ec),v(q.es),v(q.mw),v(q.gp),v(q.gp)=='inline'?g(q.gp):'',v(q.eo)=='inline'?g(q.pu[0]):'',v(q.sh),SV(c).acc].join('|');
if(c.key==s)return;const h=IMG.get(s),u=STY.u,x=-Math.ceil(120/u)*u,y=-Math.ceil(222/u)*u,w=-2*x,H=Math.ceil(470/u)*u;if(h&&h!==1){c.key=s;if(!c.im){c.im=document.createElementNS(NS,'image');c.el.append(c.im)}const m=c.im;m.setAttribute('x',x);m.setAttribute('y',y);m.setAttribute('width',w);m.setAttribute('height',H);m.setAttribute('href',h);return}
if(!h&&busyR<6){busyR++;IMG.set(s,1);const U=u;ras(`<g transform="scale(1.06)">${c.rig.innerHTML}</g>`,x,y,w,H,1/u,{px:1}).then(k=>{if(STY.u==U)IMG.set(s,k.toDataURL())}).catch(()=>IMG.delete(s)).finally(()=>busyR--)}}
let busyR=0;
let pv=performance.now(),ord='';
function loop(now){const dt=Math.min(.05,(now-pv)/1000);pv=now;if(!built){requestAnimationFrame(loop);return}T+=dt;wand(dt);for(const c of [...cats]){step(c,dt);if(cats.includes(c))draw(c,dt)}people(dt);social(dt);strays(dt);env(dt);
purT-=dt;if(purrG||purT>0)purr(purT>0);
for(const o of items){o.t+=dt;if(o.k=='fish'){o.z=Math.max(0,o.z-dt*520);attr(o.el,'transform',`translate(${o.x},${o.y-o.z})`);if(o.t>9&&!o.by&&!o.dead){o.t=0;lure(o)}}
else{if(o==yb){o.x=ptr.x;o.y=ptr.y+18;o.sy=1e5}else{if(o.y<top0()){o.vy=Math.max(o.vy,0)+1500*dt}else if(o.y>bot0()){o.y=bot0();o.vy*=-.6}else{const f=Math.exp(-dt*1.05);o.vx*=f;o.vy*=Math.exp(-dt*2.6)}if(o.y<top0()&&o.y+o.vy*dt>=top0()){o.vy*=.25}o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<30||o.x>W-30){o.x=cl(o.x,30,W-30);o.vx*=-.8}o.sy=o.y;o.ct=(o.ct||0)-dt;
if(o.ct<0&&o.t<16){o.ct=.3;for(const c of o.ch||[]){if(!free(c))continue;const s=depth(o.y);if(!c.sp&&Math.hypot(c.x-o.x,c.y-o.y)<74*s&&c.cool<=0){c.cool=1;const a=R(6.28);o.vx=Math.cos(a)*R(260,560);o.vy=Math.sin(a)*R(80,200);love(c,c.fav=='yarn'?2:1);if(R()<.4)heart(c);tone(260,420,.07,'sine',.06);c.go=null;rest(c,'sit',.8);c.watch=1}else if(c.cool<=.4)walk(c,o.x+o.vx*.25,o.y,true,()=>{rest(c,'sit',1.500)})}}if(o.t>24)o.dead=1}
const s=depth(o.y);o.r+=o.vx*dt/20*57/s;attr(o.el,'transform',`translate(${o.x.toFixed(1)},${o.y.toFixed(1)}) scale(${s})`);attr(o.el.querySelector('.b'),'transform',`rotate(${(o.r%360).toFixed(0)} 0 -19)`)}
if(o.dead)o.el.remove()}
items=items.filter(o=>!o.dead);
if(cup){if(cup.fall){cup.x??=table.cx;cup.y??=table.cy;cup.r=(cup.r||0)+dt*320;cup.fall.vy+=900*dt;cup.x+=cup.fall.vx*dt;cup.y+=cup.fall.vy*dt;drawCup();if(cup.y>table.y+8){clink();const u=cup;cup=null;u.el.remove();const s=table.s;part(el(0,0,56*s,14*s,u.m[3]||'#ffd66b')+el(-60*s,-4,9*s,4*s,u.m[3]||'#ffd66b'),u.x,u.y+4,0,0,4);for(let i=0;i<7;i++)part(`<path d="M-7,-5L6,-7L4,6Z" fill="#fff" stroke="#c9b5b0" stroke-width="1.500"/>`,u.x,u.y,R(-130,130),R(-190,-60),.7,600);say(`${u.m[1]}被貓推下桌了。貓看起來毫無悔意，再點一份吧`)}}
else if(cup.left&&!calm&&(cup.t-=dt)<0){cup.t=16;prank()}}
for(const p of parts){p.l-=dt;if(p.c){const s=scOf(p.c),hd=p.c.act=='held';p.x=cl(p.c.x,p.w/2+8,W-p.w/2-8);p.y=Math.max(p.h+30,hd?p.c.y-64:p.c.y-p.c.z-({sit:172,stand:148,loaf:122,sleep:104,roll:92,g:200}[p.c.pose]||150)*s)}else{p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}p.e.setAttribute('transform',`translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`);p.e.setAttribute('opacity',cl(p.l/p.L*3,0,1));if(p.l<=0)p.e.remove()}
parts=parts.filter(p=>p.l>0);
// 前後順序
const all=[...props.map(p=>[p.sy,p.el]),...cats.map(c=>[c.ssy,c.el]),...guests.map(g=>[g.y+(g.st=='in'||g.st=='out'?30:0),g.el]),...guests.filter(g=>g.cup).map(g=>[g.csy,g.cup]),...items.map(i=>[i.sy,i.el]),...(cup?[[cup.sy,cup.el]]:[])].sort((a,b)=>a[0]-b[0]);let n=mid.firstChild;for(const[,e]of all){if(e===n)n=n.nextSibling;else mid.insertBefore(e,n)}
requestAnimationFrame(loop)}

/* ---------- 介面 ---------- */
const IC={hand:'<path d="M12,22V12Q12,8 15,8T18,12V7Q18,3 21,3T24,7V12Q24,8 27,8T30,12V16Q30,13 33,13T36,17V26Q36,37 25,37Q17,37 13,30L7,22Q5,18 8,17T12,22Z" fill="#ffd9c4" stroke="#8d4a3a" stroke-width="2" stroke-linejoin="round"/>',
hug:'<path d="M22,35C2,22 6,6 15,7Q20,8 22,13Q24,8 29,7C38,6 42,22 22,35Z" fill="#f08fb0" stroke="#8f3358" stroke-width="2"/><path d="M14,20Q17,16 20,20M24,20Q27,16 30,20M19,24Q22,28 25,24" fill="none" stroke="#8f3358" stroke-width="2" stroke-linecap="round"/>',
wand:'<path d="M38,36L13,9" stroke="#8a5a2c" stroke-width="4" stroke-linecap="round"/><path d="M13,9Q2,14 5,29Q12,23 13,9Z" fill="#ffd66b" stroke="#a8741a" stroke-width="1.500"/><path d="M13,9Q24,16 20,31Q13,24 13,9Z" fill="#3b74bd" stroke="#1c3f70" stroke-width="1.500"/><path d="M13,9Q7,22 13,35Q18,22 13,9Z" fill="#f2694f" stroke="#8d1f12" stroke-width="1.500"/>',
fish:'<path d="M4,20Q16,6 31,18L41,10Q38,20 41,30L31,22Q16,34 4,20Z" fill="#a9bccb" stroke="#44576a" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="18" r="2" fill="#22303c"/><path d="M19,13Q22,20 19,27M25,15Q27,20 25,25" fill="none" stroke="#44576a" stroke-width="1.800"/>',
yarn:'<circle cx="21" cy="19" r="15" fill="#ffd66b" stroke="#a8741a" stroke-width="2"/><path d="M8,13Q21,24 34,13M7,21Q21,32 35,21M14,6Q24,18 15,32M23,4Q34,18 25,33" fill="none" stroke="#c78f27" stroke-width="2"/><path d="M32,30Q36,38 42,34" fill="none" stroke="#a8741a" stroke-width="2.500" stroke-linecap="round"/>'};
$('tools').innerHTML=Object.entries(TOOLS).map(([k,v])=>`<button id="t-${k}" data-t="${k}" aria-pressed="${k==tool}"><svg viewBox="0 0 44 40" aria-hidden="true">${IC[k]}</svg>${v[0]}</button>`).join('');document.querySelectorAll('#tools svg').forEach(e=>pxSvg(e,22));
$('tools').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tool=b.dataset.t;S.setAttribute('class','t-'+tool);document.querySelectorAll('#tools button').forEach(x=>x.setAttribute('aria-pressed',x==b));say(TOOLS[tool][1])});
const HT=c=>{const n=hearts(c);return`<span class="ht" role="img" aria-label="好感度 ${n} 顆心，滿分 5">${[0,1,2,3,4].map(i=>`<svg viewBox="-13 -15 26 24"><path d="${HP}" fill="${i<n?'#e8472e':'none'}" stroke="#e8472e" stroke-width="2"/></svg>`).join('')}</span>`};
const esc=s=>s.replace(/[&<>"']/g,m=>`&#${m.charCodeAt(0)};`);
function roster(){$('cats').innerHTML=cats.filter(c=>!c.stray).map(c=>`<button data-c="${c.id}"><svg viewBox="-62 -84 124 142" aria-hidden="true">${olw(headSVG(c))}</svg><b>${esc(nameOf(c))}</b><span>${c.coat}</span>${HT(c)}</button>`).join('')+ALL.filter(c=>!cats.includes(c)||c.stray).map(c=>`<button class="un" disabled><svg viewBox="-62 -84 124 142" aria-hidden="true">${olw(headSVG(c))}</svg><b>？？？</b><span>${G.fam[c.id]?`${c.coat}，信任 ${G.fam[c.id]}／3`:'還沒住下來'}</span></button>`).join('');document.querySelectorAll('#cats .un svg').forEach(e=>pxSvg(e,40));document.querySelectorAll('#cats button:not(.un)').forEach(b=>{setAcc(b,cats.find(c=>c.id==b.dataset.c));pxSvg(b.querySelector('svg'),40)})}
let cur;const pals=c=>{const o=cats.filter(x=>x!=c&&!x.stray).map(x=>[rel(c,x),x]).sort((a,b)=>b[0]-a[0]),n=a=>esc(a.map(x=>nameOf(x[1])).join('、')),f=o.filter(x=>x[0]>=30).slice(0,3),e=o.filter(x=>x[0]<=-22).slice(-2);return`好朋友：${f.length?n(f):'還在觀察'}<br>死對頭：${e.length?n(e):'沒有'}`};
function one(c){cur=c;const s=SV(c);$('oneH').textContent=nameOf(c);$('one').innerHTML=`<div class="pic"><svg viewBox="-100 -196 200 216" aria-hidden="true">${el(0,2,70,12,'var(--shadow)')}<g>${olw(bodySVG(c))}</g></svg></div><div><label for="nm">名字（可以改）</label><input id="nm" maxlength="8" autocomplete="off" value="${esc(nameOf(c))}"><p>${c.coat}　${HT(c)}</p><p>${c.bio}</p><p>最喜歡：${TOOLS[c.fav][0]}<br>${pals(c)}</p><div class="row">${ACC.map(a=>`<button class="b" data-a="${a[0]}" aria-pressed="${s.acc==a[0]}" ${hearts(c)<a[2]?'disabled':''}>${a[1]}${hearts(c)<a[2]?`（${a[2]} 顆心）`:''}</button>`).join('')}</div><div class="row" style="margin:0"><button class="b go" data-do="call">叫牠過來</button><button class="b" data-do="pet">摸摸牠</button><button class="b" data-do="feed">餵小魚乾</button></div></div>`;
const g=$('one').querySelector('.pic g');g.querySelectorAll('.p').forEach(p=>p.dataset.p!='sit'&&p.remove());g.querySelector('.hd').setAttribute('transform',`translate(0,${HEAD.sit[1]}) scale(${STY.hs})`);g.querySelectorAll('.tl path').forEach(p=>p.setAttribute('d','M24,-9C54,2 70,-14 64,-34S62,-56 74,-62'));setAcc(g,c);pxSvg($('one').querySelector('.pic svg'),64);
$('nm').addEventListener('input',e=>{s.name=e.target.value.trim();if(s.name==c.n)s.name='';store();$('oneH').textContent=nameOf(c)})}
$('one').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=cur;if(b.dataset.a){SV(c).acc=b.dataset.a;store();setAcc(c.rig,c);const a=b.dataset.a;one(c);$('one').querySelector(`[data-a=${a}]`).focus();return}
$('dOne').close();if(c.act=='held'||c.act=='jump')return;if(b.dataset.do=='call')walk(c,W/2+R(-60,60),lerp(top0(),bot0(),.72),true,()=>{rest(c,'sit',9);talk(c,['來了','叫我？','喵'])});
if(b.dataset.do=='pet'){if(c.act!='walk'||!c.sp)for(let i=0;i<5;i++)setTimeout(()=>stroke(c,60,0),i*260)}
if(b.dataset.do=='feed'){const y=c.sp?lerp(top0(),bot0(),.6):c.y,x=cl(c.x+c.dir*120,90,W-90);const o={};dropFish(x,y);const f=items[items.length-1];walk(c,f.x-Math.sign(f.x-c.x||1)*62*depth(f.y),f.y,true,()=>{if(f.dead||f.by){dropFish(c.x+60,c.y);return}f.by=c;c.dir=f.x>c.x?1:-1;c.act='eat';c.t=1.7;c.food=f;crunch()})}});
$('cats').addEventListener('click',e=>{const b=e.target.closest('button');if(b){$('dCats').close();one(cats.find(c=>c.id==b.dataset.c));$('dOne').showModal()}});
$('bCats').onclick=()=>{roster();$('dCats').showModal()};$('bBack').onclick=()=>{$('dOne').close();roster();$('dCats').showModal()};$('bMenu').onclick=openMenu;
$('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(b){$('dMenu').close();serve(b.dataset.m)}});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-x]'))d.close()}));
$('bSnd').onclick=e=>{snd=!snd;e.target.textContent=snd?'聲音開':'聲音關';e.target.setAttribute('aria-pressed',snd);if(!snd)purr(false);else au()};

/* 壁紙與地板 */
const RR=(x,y,w,h,f)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}"/>`;
const WALLS={brick:{n:'青磚牆',p:0,v:{wall:'#3e8f9c',wall2:'#357f8e',wain:'#274b69',wain2:'#1d3a57'},f:STY.wall},
stripe:{n:'草莓條紋',p:60,v:{wall:'#f3a6b4',wall2:'#ee93a5',wain:'#a8476a',wain2:'#8f3558'},f:(W,H,hz,u)=>{let s=RR(0,0,W,hz,'var(--wall)');for(let x=0;x<W;x+=u*20)s+=RR(x,0,u*9,hz,'var(--wall2)')+RR(x+u*14,0,u,hz,'#ffd3d9');return s}},
star:{n:'星空夜藍',p:80,v:{wall:'#34386e',wall2:'#2b2e5e',wain:'#6b4a86',wain2:'#573a72'},f:(W,H,hz,u)=>{let s=RR(0,0,W,hz,'var(--wall)');for(let j=0,y=u*8;y<hz;y+=u*17,j++)for(let i=0,x=(j%2)*u*14+u*6;x<W;x+=u*28,i++)s+=(i*5+j*3)%4==0?RR(x-u*2,y,u*5,u,'#f2c14e')+RR(x,y-u*2,u,u*5,'#f2c14e'):RR(x,y,u,u,'#b8b4e8');return s}},
plank:{n:'山屋木牆',p:80,v:{wall:'#b9824f',wall2:'#a06d3f',wain:'#5f7a4a',wain2:'#4b6339'},f:(W,H,hz,u)=>{let s=RR(0,0,W,hz,'var(--wall)');for(let x=0,i=0;x<W;x+=u*14,i++){s+=RR(x,0,u,hz,'var(--wall2)');for(let k=0;k<3;k++)s+=RR(x+u*(4+(i*3+k*5)%7),hz*((i*.37+k*.31)%1),u,u*(6+i%5),'var(--wall2)')}return s}},
sakura:{n:'櫻花和紙',p:100,v:{wall:'#f8e9d6',wall2:'#f3dcc4',wain:'#7d9c7a',wain2:'#678664'},f:(W,H,hz,u)=>{let s=RR(0,0,W,hz,'var(--wall)');for(let j=0,y=u*9;y<hz;y+=u*18,j++)for(let i=0,x=(j%2)*u*15+u*8;x<W;x+=u*30,i++)s+=(i+j)%3==2?RR(x,y,u*2,u,'#f6b3bf'):[[0,-2],[2,0],[-2,0],[1,2],[-1,2]].map(a=>RR(x+a[0]*u,y+a[1]*u,u*2,u*2,'#f29db0')).join('')+RR(x,y,u*2,u*2,'#f2c14e');return s}}};
const FLOORS={wood:{n:'木地板',p:0,v:{f1:'#d99a5b',f2:'#e8b574',f3:'#c4834a',shadow:'#7a4a2c'},f:STY.floor},
check:{n:'紅白棋盤',p:60,v:{f1:'#e58a7a',f2:'#fbe9d8',f3:'#d9786a',shadow:'#8a4a48'},f:(W,H,hz,u)=>{let s=RR(0,hz,W,H-hz,'var(--f2)');const w=u*26,h=u*15;for(let j=0,y=hz;y<H;y+=h,j++)for(let x=(j%2)*w;x<W;x+=w*2)s+=RR(x,y,w,h,'var(--f1)');return s}},
tatami:{n:'榻榻米',p:80,v:{f1:'#c2c47c',f2:'#cfd08a',f3:'#4f6b45',shadow:'#6b6a3c'},f:(W,H,hz,u)=>{let s=RR(0,hz,W,H-hz,'var(--f2)');const w=u*84,h=u*34;for(let j=0,y=hz;y<H;y+=h,j++){for(let k=u*3;k<h;k+=u*3)s+=RR(0,y+k,W,u,'var(--f1)');s+=RR(0,y,W,u*2,'var(--f3)');for(let x=(j%2)*w/2;x<W;x+=w)s+=RR(x,y,u*2,h,'var(--f3)')}return s}},
stone:{n:'石板路',p:70,v:{f1:'#a9a7b5',f2:'#bdbbc7',f3:'#8f8c9e',shadow:'#5f5c70'},f:(W,H,hz,u)=>{let s=RR(0,hz,W,H-hz,'var(--f3)');const h=u*14;for(let j=0,y=hz;y<H;y+=h,j++){let x=-((j*13)%20)*u,i=0;while(x<W){const w=u*(18+((i*7+j*11)%5)*5);s+=RR(x+u,y+u,w-u,h-u,(i+j)%3?'var(--f2)':'var(--f1)');x+=w;i++}}return s}}};
function dress(){const w=WALLS[G.wall]||WALLS.brick,f=FLOORS[G.floor]||FLOORS.wood;Object.assign(STY.v,w.v,f.v);STY.wall=w.f;STY.floor=f.f;setVars(isN)}

/* 家具：原點在底部中央 */
const Rc=(x,y,w,h,f,t='')=>rc(x,y,w,h,f,0,t),sha=(w,h=13)=>el(3,1,w,h,'var(--shadow)');
const cushion=(a,b)=>[[-20,sha(88,18)+`<path d="M-84,-8Q-88,12 0,13T84,-8Z" fill="${b}"/>${el(0,-9,84,20,a)}${el(0,-10,58,12,b,'opacity=".6"')}`]];
const roundT=(a,b,c)=>sha(66)+Rc(-8,-72,16,68,b)+`<path d="M-40,2Q-36,-12 0,-12T40,2Z" fill="${b}"/><path d="M-94,-78Q-94,-54 0,-54T94,-78Z" fill="${b}"/>${el(0,-80,94,22,a)}${el(-6,-82,80,16,c)}`;
const FN={
mine:{n:'你的桌子',p:0,w:94,h:104,d:()=>[[0,roundT('var(--wood)','var(--wood2)','var(--wood3)')]],s:[]},
table:{n:'客桌',p:40,w:88,h:150,d:()=>[[-34,Rc(-30,-134,60,10,'var(--wood2)')+Rc(-30,-124,8,120,'var(--wood2)')+Rc(22,-124,8,120,'var(--wood2)')+Rc(-14,-124,6,70,'var(--wood)')+Rc(6,-124,6,70,'var(--wood)')],[0,sha(62)+Rc(-7,-66,14,62,'#5a6b8c')+`<path d="M-34,2Q-30,-10 0,-10T34,2Z" fill="#5a6b8c"/><path d="M-80,-70Q-80,-50 0,-50T80,-70Z" fill="#c9bfae"/>${el(0,-72,80,19,'#fffaf0')}`]],s:[]},
cushR:{n:'粉紅坐墊',p:15,w:84,h:32,d:()=>cushion('var(--cloth)','var(--cloth2)'),s:[[0,-5,'any']]},
cushB:{n:'藍色坐墊',p:15,w:84,h:32,d:()=>cushion('#3b74bd','#2a5894'),s:[[0,-5,'any']]},
box:{n:'紙箱',p:10,w:70,h:60,d:()=>[[-24,el(4,1,84,14,'var(--shadow)')+'<path d="M-62,-56H62V-6H-62Z" fill="var(--wood2)"/><path d="M-62,-56L-92,-40L-84,-32L-62,-46ZM62,-56L92,-40L84,-32L62,-46Z" fill="var(--wood3)"/>'],[1,'<path d="M-68,-46H68L64,2H-64Z" fill="var(--wood)"/><path d="M-68,-46L-74,-26H-10L-4,-46Z" fill="var(--wood3)"/><text x="26" y="-14" text-anchor="middle" font-size="18" fill="var(--white)">貓專用</text>']],s:[[0,-14,'sit']]},
plant:{n:'龜背芋',p:20,w:50,h:150,d:()=>[[0,plant(0,0,.86)]],s:[]},
lamp:{n:'立燈',p:35,w:36,h:196,d:()=>[[0,sha(34,9)+Rc(-4,-150,8,146,'#4a4560')+el(0,-4,28,8,'#4a4560')+'<path d="M-24,-192H24L38,-144H-38Z" fill="#ffd66b"/><path d="M-30,-160H30L34,-150H-34Z" fill="#e89a3a"/>']],s:[]},
post:{n:'貓抓柱',p:45,w:52,h:136,d:()=>[[0,sha(54)+Rc(-13,-112,26,104,'var(--rope)')+[0,1,2,3,4,5,6,7].map(i=>`<path d="M-13,${-104+i*12}H13" stroke="var(--rope2)" stroke-width="4"/>`).join('')+Rc(-50,-14,100,16,'var(--wood)')+Rc(-50,-126,100,16,'#4aa38f')+'<path d="M42,-110V-78" stroke="#23203f" stroke-width="3"/><circle cx="42" cy="-70" r="9" fill="var(--red)"/>']],s:[[0,-124,'loaf']]},
shelf:{n:'書櫃',p:70,w:70,h:186,d:()=>{let b='';const C=['#e4433f','#3b74bd','#f2c14e','#4aa352','#e76f8a','#7b5fb5','#fff6dc'];for(let r=0;r<3;r++)for(let i=0,x=-54;x<44;i++){const w=11+(i*5+r*3)%7,h=30+(i*7+r*5)%12;b+=Rc(x,-124+r*52-h+8,w,h,C[(i*3+r*2)%7]);x+=w}return[[0,sha(74)+Rc(-68,-182,136,182,'var(--wood)')+Rc(-58,-170,116,156,'var(--wood2)')+[0,1,2].map(r=>Rc(-58,-116+r*52,116,8,'var(--wood)')).join('')+b]]},s:[[0,-180,'any']]},
sofa:{n:'雙人沙發',p:85,w:118,h:100,d:()=>[[-14,sha(120,16)+Rc(-108,-98,216,80,'#c0504d')+Rc(-100,-88,96,46,'#d9695f')+Rc(4,-88,96,46,'#d9695f')+Rc(-102,-46,204,40,'#a83f42')+Rc(-96,-52,94,20,'#e88176')+Rc(2,-52,94,20,'#e88176')],[2,Rc(-122,-66,26,64,'#c0504d')+Rc(96,-66,26,64,'#c0504d')]],s:[[-48,-36,'any'],[48,-36,'any']]},
tank:{n:'水族箱',p:120,w:84,h:146,d:()=>[[0,sha(84)+Rc(-78,-58,156,58,'var(--wood2)')+Rc(-68,-48,62,38,'var(--wood)')+Rc(6,-48,62,38,'var(--wood)')+Rc(-80,-142,160,84,'#4fb6e0')+Rc(-80,-142,160,10,'#23203f')+Rc(-74,-70,148,10,'#f0d49a')+'<path d="M-52,-70Q-62,-92 -50,-112Q-42,-90 -46,-70ZM46,-70Q38,-88 48,-104Q56,-88 52,-70Z" fill="#4aa352"/><path d="M-20,-100Q-6,-112 8,-100L18,-108V-92L8,-100Q-6,-88 -20,-100Z" fill="#f28a3a"/><path d="M30,-122Q20,-130 12,-122L6,-127V-117L12,-122Q20,-114 30,-122Z" fill="#f2c14e"/><circle cx="-34" cy="-120" r="4" fill="#d8f3ff"/><circle cx="-28" cy="-108" r="3" fill="#d8f3ff"/>']],s:[[-96,8,'sit',1],[96,8,'sit',-1]]},
kota:{n:'暖桌',p:150,w:112,h:74,d:()=>[[0,sha(120,20)+'<path d="M-84,-52L-118,2Q0,18 118,2L84,-52Z" fill="#d9574f"/><path d="M-58,-44L-78,8L-54,10L-38,-44ZM-10,-44L-12,12H14L12,-44ZM58,-44L78,8L54,10L38,-44Z" fill="#f2c14e"/>'+Rc(-92,-66,184,18,'var(--wood)')+Rc(-86,-70,172,8,'var(--wood3)')+el(-20,-74,20,6,'#fff')+'<circle cx="-28" cy="-80" r="8" fill="#f28a3a"/><circle cx="-13" cy="-80" r="8" fill="#f28a3a"/><circle cx="-20" cy="-91" r="8" fill="#f28a3a"/>']],s:[[-82,12,'loaf',1],[82,12,'loaf',-1]]}};
const placed=()=>G.furn.filter(f=>!f.st&&FN[f.k]);
const fxy=f=>({x:cl(f.x*W,FN[f.k].w*.7,W-FN[f.k].w*.7),y:lerp(top0(),bot0(),f.y)});
function furnish(){props=props.filter(p=>!p.f||p.el.remove());SP=SP.filter(s=>!s.f);const Z=1.06;
for(const f of placed()){const D=FN[f.k],{x,y}=fxy(f);for(const[dy,h]of D.d()){const html=`<g transform="translate(${x},${y}) scale(${Z})">${h}</g>`,o={sy:y+dy,el:mk(html,mid,'pr'),html,f};props.push(o);bake(o)}
D.s.forEach(([a,b,pose,dir],i)=>SP.push({id:f.id+(i?'_'+i:''),f,x:x+a*Z,y:y+b*Z,sc:Z,sy:f.k=='box'?y:y+1,fx:cl(x+a*Z,64,W-64),fy:cl(y+22,top0(),bot0()),pose,dir}));
if(f.k=='mine'){table={x,y,s:Z,cx:x+44*Z,cy:y-78*Z};SP.push({id:'tab',f,x:x-34*Z,y:y-72*Z,sc:.9,sy:y+1,fx:cl(x-60*Z,64,W-64),fy:cl(y+4,top0(),bot0()),pose:'sit',hid:1});if(cup){delete cup.x;delete cup.y;cup.sy=y+2;drawCup()}}}
for(const c of cats)if(c.sp){const s=SP.find(q=>q.id==c.sp.id);if(s){c.sp=s;c.x=s.x;c.y=s.y}else{c.sp=null;c.y=cl(c.y,top0(),bot0());rest(c,'sit')}}else if(c.want){const s=SP.find(q=>q.id==c.want.id);if(s!=c.want){c.go=null;if(c.act!='jump'&&c.act!='held')rest(c,'sit')}}
for(const g of guests){if(!G.furn.includes(g.f)||g.f.st){if(g.st!='out')bye(g,'座位不見了');continue}const p=fxy(g.f);if(g.st=='in'){g.tx=p.x;g.ty=p.y-30}else if(g.st!='out'){g.x=p.x;g.y=p.y-30}}}

/* ========== 節日 ========== */
const HOL={none:{n:'不佈置'},
xmas:{n:'聖誕節',c:['#e4433f','#f2c14e','#4aa352','#6cc9f2'],b:(x,y,c)=>`<circle cx="${x}" cy="${y+12}" r="9" fill="${c}"/>`,gift:'聖誕禮物',d:()=>sha(74,15)+Rc(-10,-34,20,32,'var(--wood2)')+[[-34,72,62],[-86,60,62],[-134,46,58]].map(([y,w,h],i)=>`<path d="M${-w},${y}L0,${y-h-14}L${w},${y}Q${w/2},${y+12} 0,${y+4}T${-w},${y}Z" fill="${i%2?'#3f9450':'#2f7d45'}"/>`).join('')+[[-40,-44,0],[4,-52,1],[38,-42,3],[-24,-92,1],[24,-98,0],[-6,-142,3],[14,-134,1]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="8" fill="${['#e4433f','#f2c14e','','#6cc9f2'][a[2]]}"/>`).join('')+'<path d="M0,-232L7,-214L26,-213L11,-201L17,-183L0,-193L-17,-183L-11,-201L-26,-213L-7,-214Z" fill="#f2c14e"/>'},
ny:{n:'新年',c:['#e4433f','#e4433f'],b:(x,y)=>`<path d="M${x},${y}V${y+8}" stroke="#23203f" stroke-width="3"/>${el(x,y+26,17,16,'#e4433f')}${Rc(x-8,y+8,16,5,'#f2c14e')}${Rc(x-8,y+40,16,5,'#f2c14e')}`,gift:'紅包',d:()=>sha(54)+'<path d="M-34,-48H34L26,0H-26Z" fill="#e4433f"/>'+Rc(-38,-56,76,12,'#f2c14e')+'<path d="M-56,-70Q-60,-150 0,-166Q60,-150 56,-70Q0,-50 -56,-70Z" fill="#3f9450"/>'+[[-34,-84],[-8,-76],[24,-86],[-24,-116],[8,-112],[36,-118],[-6,-146],[18,-142]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="9" fill="#f28a3a"/>`).join('')},
heart:{n:'情人節',c:['#e76f8a','#e4433f','#fff6dc'],b:(x,y,c)=>`<path d="${HP}" transform="translate(${x},${y+16}) scale(1.2)" fill="${c}"/>`,gift:'巧克力',d:()=>sha(46)+Rc(-4,-90,8,40,'#4aa352')+'<path d="M-30,-54H30L22,0H-22Z" fill="#fff6dc"/>'+Rc(-28,-36,56,10,'#e4433f')+[[-24,-92],[22,-94],[0,-116],[-34,-120],[34,-124],[0,-146]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="16" fill="#e4433f"/><circle cx="${a[0]}" cy="${a[1]}" r="6" fill="#a8283a"/>`).join('')},
moon:{n:'中秋節',c:['#f2c14e','#f28a3a'],b:(x,y,c)=>`<path d="M${x},${y}V${y+8}" stroke="#23203f" stroke-width="3"/>${el(x,y+22,14,14,c)}`,gift:'月餅',d:()=>sha(60)+Rc(-50,-46,100,46,'var(--wood)')+Rc(-58,-54,116,12,'var(--wood3)')+[[-26,0],[26,0],[0,-20]].map(a=>`${el(a[0],-66+a[1],25,12,'#c4793a')}${el(a[0],-71+a[1],25,10,'#e8a860')}`).join('')+`<circle cx="0" cy="-136" r="34" fill="#fff0b0"/><path d="M-8,-128V-150M4,-128V-150" stroke="#f2c14e" stroke-width="7"/>${el(-2,-126,15,11,'#f2c14e')}`},
hallo:{n:'萬聖節',c:['#f28a3a','#7b5fb5'],b:(x,y,c)=>`<path d="M${x-13},${y+2}H${x+13}L${x},${y+28}Z" fill="${c}"/>`,gift:'糖果',d:()=>sha(62)+el(0,-42,60,44,'#f28a3a')+el(0,-42,28,44,'#f7a659')+Rc(-6,-100,12,20,'#4aa352')+'<path d="M-34,-52L-16,-52L-25,-68ZM34,-52L16,-52L25,-68ZM-36,-34L-24,-28L-14,-34L0,-26L14,-34L24,-28L36,-34Q24,-10 0,-10T-36,-34Z" fill="#23203f"/>'}};
const dnum=(m,d)=>m*100+d;
function holAuto(){const n=new Date,y=n.getFullYear(),d=dnum(n.getMonth()+1,n.getDate()),near=(s,a,b)=>{if(!s)return false;const t=(new Date(y,n.getMonth(),n.getDate())-new Date(y,s[0]-1,s[1]))/864e5;return t>=a-.1&&t<=b+.1};
if(d>=1201&&d<=1231)return'xmas';if(d<=103||near({2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3]}[y],-3,14))return'ny';if(d>=210&&d<=214)return'heart';if(near({2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12]}[y],-5,1))return'moon';if(d>=1024&&d<=1031)return'hallo';return'none'}
const holK=()=>HOL[G.hol]?G.hol:holAuto();
function garland(){const o=HOL[holK()];if(!o.b)return'';let s='';const seg=150,n=Math.ceil(W/seg);for(let i=0;i<n;i++){const a=i*seg;s+=`<path d="M${a},4Q${a+seg/2},34 ${a+seg},4" fill="none" stroke="#23203f" stroke-width="4"/>`;[.22,.5,.78].forEach((t,j)=>s+=o.b(a+seg*t,4+60*t*(1-t),o.c[(i*3+j)%o.c.length]))}return s}
function holProp(wide,wx,ww){props=props.filter(p=>!p.hol||p.el.remove());const k=holK(),o=HOL[k];if(!o.d)return;const x=wide?W*.4-46:W*.47,y=hz+(wide?56:44),got=G.gift==today();
const add=(sy,html,cls)=>{const p={sy,el:mk(html,mid,'pr'),html,hol:1};props.push(p);bake(p);return p};add(y,`<g transform="translate(${x},${y}) scale(${wide?1:.9})">${o.d()}</g>`);
if(!got){const p=add(y+3,`<g transform="translate(${x+58},${y+8})">${sha(28,7)}${Rc(-24,-36,48,36,'#7b5fb5')}${Rc(-28,-44,56,12,'#9a7fd0')}${Rc(-5,-44,10,44,'#f2c14e')}<path d="M0,-44Q-22,-64 -20,-46ZM0,-44Q22,-64 20,-46Z" fill="#f2c14e"/></g>`);p.el.setAttribute('role','button');p.el.setAttribute('tabindex','0');p.el.setAttribute('aria-label','打開今天的'+o.gift);act(p.el,()=>{if(G.gift==today())return;G.gift=today();const v=30+(R(31)|0);coin(v,x+58,y-60);say(`今天的${o.gift}打開了，裡面有 ${v} 枚金幣`);p.el.remove();props=props.filter(q=>q!=p)})}}

/* ========== 天氣 ========== */
let WIN=null,wx='sun',wxT=150,wxEl=null;const WXN={sun:'放晴了',rain:'下雨了，貓變得懶洋洋',snow:'下雪了，貓都想窩著'};
const cold=()=>[12,1,2].includes(new Date().getMonth()+1);
function setWx(k){wx=k;wxT=R(260,150);const g=$('wx');g.innerHTML='';wxEl=null;if(!WIN||k=='sun')return;const{x,y,w,h}=WIN,u=STY.u,mx=x+w/2,my=y+h*.36,pane=[[x,y,w/2-5-u,h*.36-u],[mx+5+u,y,w/2-5-u,h*.36-u],[x,my+8+u,w/2-5-u,h*.64-8-u],[mx+5+u,my+8+u,w/2-5-u,h*.64-8-u]];
let d='';const n=k=='rain'?34:30;for(let i=0;i<n;i++){const a=x+((i*61.8)%100)/100*w,b=((i*37.7)%100)/100*h;for(const o of[0,h])d+=k=='rain'?RR(a,b+o,u,u*4,i%3?'#cfeaf7':'#8fc4e0'):RR(a,b+o,u*(i%3?1:2),u*(i%3?1:2),'#ffffff')}
g.innerHTML=`<clipPath id="k-win">${pane.map(p=>`<rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}"/>`).join('')}</clipPath><g clip-path="url(#k-win)">${RR(x,y,w,h,k=='rain'?'#2f4768':'#dfe9f5').replace('/>',` opacity="${k=='rain'?.5:.35}"/>`)}${k=='snow'?RR(x,y+h*.93,w,h*.07,'#ffffff')+[...Array(12)].map((_,i)=>RR(x+i*w/12,y+h*(.9+.02*(i%3)),w/12,h*.05,'#ffffff')).join(''):''}<g class="dr">${d}</g></g>`;wxEl=g.querySelector('.dr')}
let rainG;function rainS(on){const a=on?AC:null;if(on&&a&&!rainG){const n=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource(),f=a.createBiquadFilter();rainG=a.createGain();s.buffer=n;s.loop=true;f.type='lowpass';f.frequency.value=900;rainG.gain.value=0;s.connect(f).connect(rainG).connect(a.destination);s.start()}if(rainG)rainG.gain.setTargetAtTime(on?.035:0,AC.currentTime,.5)}
const nextWx=()=>{const o=['sun','rain','snow'];setWx(o[(o.indexOf(wx)+1)%3]);say(WXN[wx])};
function env(dt){if(wxEl&&!calm){const h=WIN.h,p=(T*(wx=='rain'?190:26))%h,sw=wx=='snow'?Math.sin(T*.7)*8:0;const u=STY.u;wxEl.setAttribute('transform',`translate(${Math.round(sw/u)*u},${Math.round((p-h)/u)*u})`)}if((wxT-=dt)<0){const r=R();setWx(r<.45?'sun':cold()?(r<.85?'snow':'rain'):r<.97?'rain':'sun')}const on=wx=='rain'&&snd;if(on!=env.on){if(!on||AC){rainS(on);env.on=on}}}

/* ========== 客人 ========== */
let guests=[],gT=7,ask=null;const MAXP=48,TOP=['#e4433f','#3b74bd','#4aa352','#f2c14e','#7b5fb5','#e76f8a','#f4f0e6','#5a6b8c'],HAIR=['#2b2333','#5a3724','#8a5a2c','#c98a3c','#6b6a7a','#a8465a'],SKIN=['#ffd9b8','#f5c39a','#d99a6c','#a86f48'];
const PRICE={latte:12,matcha:14,cocoa:13,pudding:16};
function person(g,k){const{sk,ha,to,st}=g,sit=k=='sit'||k=='joy',a=k=='w1'?6:0;let s='';if(!sit)s+=Rc(-22,-46-a,18,46,'#3a4668')+Rc(4,-46-(6-a),18,46,'#3a4668')+Rc(-26,-8-a,24,10,'#23203f')+Rc(4,-8-(6-a),24,10,'#23203f');
if(st==1)s+=`<path d="M-44,-150Q-46,-90 -36,-70H36Q46,-90 44,-150Z" fill="${ha}"/>`;
s+=`<path d="M-32,-106Q-34,-40 -30,-38H30Q34,-40 32,-106Q0,-116 -32,-106Z" fill="${to}"/>`+(st==2?Rc(-24,-82,48,44,'#fff6dc'):'')+(k=='joy'?`<path d="M-30,-100Q-56,-110 -50,-134L-36,-132Q-38,-114 -22,-108ZM30,-100Q56,-110 50,-134L36,-132Q38,-114 22,-108Z" fill="${to}"/>`:`<path d="M-32,-102Q-46,-84 -40,-58H-26V-92ZM32,-102Q46,-84 40,-58H26V-92Z" fill="${to}"/><circle cx="-33" cy="-56" r="8" fill="${sk}"/><circle cx="33" cy="-56" r="8" fill="${sk}"/>`);
s+=`<path d="M-38,-144C-40,-176 -22,-184 0,-184C22,-184 40,-176 38,-144C37,-120 22,-108 0,-108C-22,-108 -37,-120 -38,-144Z" fill="${sk}"/>`;
s+=st==0?`<path d="M-42,-146Q-46,-192 0,-194Q46,-192 42,-146L34,-160Q10,-158 -6,-172Q-14,-158 -34,-156Z" fill="${ha}"/>`:st==1?`<path d="M-44,-136Q-48,-194 0,-196Q48,-194 44,-136L34,-158Q0,-160 -34,-158Z" fill="${ha}"/>`:st==2?`<path d="M-42,-150Q-44,-190 0,-192Q44,-190 42,-150Q0,-166 -42,-150Z" fill="${ha}"/><circle cx="0" cy="-200" r="15" fill="${ha}"/>`:`<path d="M-44,-154Q-42,-196 0,-196Q42,-196 44,-154Z" fill="${to}"/><path d="M-48,-158H60V-148H-48Z" fill="${to}"/>`;
s+=k=='joy'?'<path d="M-22,-138Q-15,-148 -8,-138M8,-138Q15,-148 22,-138" fill="none" stroke="#23203f" stroke-width="5"/><path d="M-9,-128H9Q8,-116 0,-116T-9,-128Z" fill="#a8323a"/>':'<rect x="-19" y="-148" width="8" height="13" fill="#23203f"/><rect x="11" y="-148" width="8" height="13" fill="#23203f"/><path d="M-6,-124H6" stroke="#8a3a3a" stroke-width="4"/>';
return s+'<circle cx="-26" cy="-128" r="5" fill="#f29d8a" stroke="#f29d8a"/><circle cx="26" cy="-128" r="5" fill="#f29d8a" stroke="#f29d8a"/>'}
function spawn(){const used=guests.map(g=>g.f),t=placed().filter(f=>f.k=='table'&&!used.includes(f)).slice(0,lv().t);if(!t.length)return;const f=pick(t),p=fxy(f),me=cats.filter(c=>!c.stray);
const m=wx!='sun'&&R()<.5?MENU[2]:pick(MENU),g={f,m,cat:pick(me),st:'in',x:-60,y:lerp(top0(),bot0(),.16),tx:p.x,ty:p.y-30,ph:0,dir:1,pt:MAXP,sk:pick(SKIN),ha:pick(HAIR),to:pick(TOP),hs:0,st_:0,im:{},el:mk('<g class="pp"></g><g class="bb"></g>',mid,'gu')};g.sty=R(4)|0;const s0=g.sty;g.look={sk:g.sk,ha:g.ha,to:g.to,st:s0};guests.push(g);
for(const k of['w0','w1','sit','joy'])gImg(g,k)}
async function gImg(g,k){const u=STY.u,x=-Math.ceil(66/u)*u,y=-Math.ceil(228/u)*u,w=-2*x,h=Math.ceil(240/u)*u;try{const c=await ras(`<g class="ol">${person(g.look,k)}</g>`,x,y,w,h,1/u,{css:css(),px:1});g.im[k]=`<image x="${x}" y="${y}" width="${w}" height="${h}" href="${c.toDataURL()}"/>`;g.cur=null}catch(e){console.error(e)}}
const inner=(svg,x,y,w,h)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
function gBub(g,html){const e=g.el.querySelector('.bb');e.innerHTML='';if(!html)return;const src=`<path d="M-40,-300H40V-226H10L0,-212L-10,-226H-40Z" fill="#fff6dc" stroke="#23203f" stroke-width="5"/>${html}`;bake({el:e,src,raw:1,html:src})}
function tickets(){$('orders').innerHTML=guests.filter(g=>g.st=='wait').map(g=>`<button data-g="${guests.indexOf(g)}"><svg viewBox="0 0 130 110" aria-hidden="true">${drinkTop(g.m).replace(/<\/?svg[^>]*>/g,'')}</svg><span>${g.m[1]}<i><u></u></i></span></button>`).join('');$('orders').querySelectorAll('svg').forEach(e=>pxSvg(e,30));bars()}
const bars=()=>$('orders').querySelectorAll('button').forEach(b=>{const g=guests[b.dataset.g];if(g)b.querySelector('u').style.width=Math.max(0,g.pt/MAXP*100)+'%'});
function openMake(g){if(!g||g.st!='wait')return;ask=g;$('make').hidden=false;$('makeT').textContent=`客人想要${g.m[1]}，要做哪一份？`;$('makeB').querySelector('button').focus({preventScroll:true})}
const closeMake=()=>{ask=null;$('make').hidden=true};
function bye(g,t){if(t)gsay(g,t);g.st='out';g.tx=-70;g.ty=lerp(top0(),bot0(),.16);gBub(g);if(ask==g)closeMake();tickets()}
const gsay=(g,t)=>bub({get x(){return g.x},get y(){return g.y},z:0,pose:'g',act:'',j:null,sp:null,g:1},t);
function make(id){const g=ask;if(!g||g.st!='wait')return closeMake();if(id!=g.m[0]){g.pt-=10;tone(180,120,.2,'square',.06);say(`不是這個，客人點的是${g.m[1]}`);return}
closeMake();g.st='brew';g.t=1.4;gBub(g,'<text y="-250" text-anchor="middle" font-size="30" fill="#23203f">…</text>');tickets();tone(240,420,.5,'sawtooth',.025);say(`正在做${g.m[1]}`)}
function gHit(x,y){return guests.find(g=>g.st=='wait'&&Math.abs(x-g.x)<46&&y>g.y-310&&y<g.y-60)}
function people(dt){if(mode=='play'&&G.open&&(gT-=dt)<0){gT=R(24,11)*(wx=='sun'?1:1.3);spawn()}
for(const g of guests){if(g.st=='in'||g.st=='out'){const dx=g.tx-g.x,dy=g.ty-g.y,d=Math.hypot(dx,dy),m=130*dt;if(d<=m){g.x=g.tx;g.y=g.ty;if(g.st=='out')g.gone=1;else{g.st='wait';gBub(g,inner(drinkTop(g.m),-34,-296,68,60));tickets();tone(700,700,.08,'triangle',.07);tone(930,930,.12,'triangle',.07,.09)}}else{g.x+=dx/d*m;g.y+=dy/d*m;g.dir=dx<0?-1:1;g.ph+=dt*5}}
else if(g.st=='wait'){if(ask!=g&&mode=='play')g.pt-=dt;if(g.pt<=0){bye(g,'下次再來好了');say('客人等太久，先離開了')}}
else if(g.st=='brew'){if((g.t-=dt)<0){g.st='sip';g.t=20;g.tip=Math.round(g.pt/MAXP*4);clink();const c=g.cat;const p=fxy(g.f);g.cup=mk('',mid);const m=g.m;const src=`<g transform="translate(${p.x+30},${p.y-74}) scale(.8)">${cupArt(m,3)}</g>`;bake({el:g.cup,src,html:src,raw:1});g.csy=p.y+1;
gBub(g,`<svg x="-36" y="-300" width="72" height="72" viewBox="-62 -76 124 124">${olw(headSVG(c))}</svg>`);say(`客人想和${nameOf(c)}玩，抱過去會多給小費`);if(R()<.25&&free(c))walk(c,g.x+(R()<.5?-1:1)*130,g.y+34,false,()=>rest(c,'sit',9))}}
else if(g.st=='sip'){g.t-=dt;const n=cats.filter(c=>c.act!='held'&&!c.stray&&Math.hypot(c.x-g.x,(c.y-g.y-30))<190);if(!g.met&&n.includes(g.cat)){g.met=1;g.joy=1;g.tip+=12;g.t=Math.min(g.t,6);gBub(g,`<path d="${HP}" transform="translate(0,-262) scale(2.200)" fill="#e4433f"/>`);gsay(g,pick(['好軟！','牠看我了！','太可愛了']));love(g.cat,3);g.cat.happy=3;talk(g.cat,['喵～']);for(let i=0;i<4;i++)heart(g.cat)}else if(!g.pat&&n.length){g.pat=1;g.tip+=4;gsay(g,'有貓來了')}
if(g.t<0){const v=PRICE[g.m[0]]+g.tip;coin(v,g.x,g.y-220);G.served++;keep();g.cup.remove();g.cup=null;bye(g,g.met?'一定再來！':'謝謝招待');say(`收到 ${v} 枚金幣${g.tip>4?`，其中 ${g.tip} 枚是小費`:''}`)}}
const k=g.st=='in'||g.st=='out'?(calm?'w0':Math.floor(g.ph)%2?'w1':'w0'):g.joy?'joy':'sit';if(g.cur!=k&&g.im[k]){g.cur=k;g.el.querySelector('.pp').innerHTML=g.im[k]}
const u=STY.u;attr(g.el,'transform',`translate(${Math.round(g.x/u)*u},${Math.round(g.y/u)*u})`)}
if(guests.some(g=>g.gone)){guests=guests.filter(g=>!g.gone||(g.el.remove(),g.cup?.remove(),0));tickets()}if((people.b=(people.b||0)-dt)<0){people.b=.5;bars()}}

/* ========== 流浪貓 ========== */
let sT=40;const inRoom=()=>cats.filter(c=>!c.stray).length;
function visit(){const o=ALL.filter(c=>c.wild&&!G.cats.includes(c.id));if(!o.length||cats.some(c=>c.stray))return;const c=o.find(c=>G.fam[c.id])||pick(o);c.stray=1;c.sp=c.j=c.go=c.want=null;c.x=40;c.y=lerp(top0(),bot0(),.2);c.stay=85;cats.push(c);mid.append(c.el);c.act='rest';walk(c,W*.12+R(60),lerp(top0(),bot0(),R(.5,.15)),false,()=>rest(c,'sit',6));say(`門口來了一隻${c.coat}流浪貓，放小魚乾給牠吧`);meow(c)}
function shoo(c){if(c.cool>0)return;c.cool=2;bub(c,'！');say('牠還怕生，先在旁邊放小魚乾');walk(c,R(150,90),lerp(top0(),bot0(),R(.6,.05)),true,()=>rest(c,'sit',6))}
function fed(c){const n=G.fam[c.id]=Math.min(3,(G.fam[c.id]||0)+1);c.stay=70;keep();if(n<3){say(`${c.coat}流浪貓吃了，信任 ${n}／3`);bub(c,['再一條？','…好吃'][n-1]);rest(c,'sit',5);return}
if(inRoom()>=lv().c){say('牠想住下來，但店裡住滿了，先到商店擴店吧');rest(c,'loaf',8);return}
c.stray=0;G.cats.push(c.id);SV(c).love=Math.max(SV(c).love,20);keep();for(let i=0;i<12;i++)heart(c);[523,659,784,1047].forEach((f,i)=>tone(f,f,.16,'square',.05,i*.11));bub(c,'我要住這裡');say(`${nameOf(c)}（${c.coat}）住下來了！到名冊看看牠`);rest(c,'loaf',9);sT=R(240,150)}
function strays(dt){const c=cats.find(c=>c.stray);if(!c){if(mode=='play'&&(sT-=dt)<0){sT=R(200,120);visit()}return}if(c.act!='eat'&&(c.stay-=dt)<0&&!c.lv){c.lv=1;walk(c,64,lerp(top0(),bot0(),.16),false,()=>{c.lv=0;c.stray=0;cats.splice(cats.indexOf(c),1);c.el.remove();say('流浪貓先走了，之後還會再來');sT=R(150,90)})}}

/* ========== 貓的關係 ========== */
const REL0={'ju|la':60,'mi|xu':55,'mm|yi':50,'ke|na':40,'hu|ju':35,'mo|ni':-55,'hu|xi':-45,'la|na':-35,'mo|xi':-25},rk=(a,b)=>[a.id,b.id].sort().join('|');
const rel=(a,b)=>{const k=rk(a,b);if(G.rel[k]!=null)return G.rel[k];if(REL0[k]!=null)return REL0[k];let h=0;for(const x of k)h=(h*31+x.charCodeAt(0))%997;return h%61-24};
const bond=(a,b,v)=>{G.rel[rk(a,b)]=cl(rel(a,b)+v,-100,100);keep()};
let soT=9,F=null;const calmC=c=>c.act=='rest'&&!c.stray&&!c.fgt&&c.petT<0&&c.watch<0;
function social(dt){if(F){F.t-=dt;const{a,b}=F,stop=[a,b].find(c=>c.petT>0||c.act=='held');if(stop||items.some(i=>i.k=='fish'&&!i.by&&i.t<.5)){a.fgt=b.fgt=0;F=null;bond(a,b,8);say(`勸架成功，${nameOf(a)}和${nameOf(b)}冷靜下來了`);[a,b].forEach(c=>c.act!='held'&&rest(c,'sit',5));return}
if(a.act!='rest'||b.act!='rest'){a.fgt=b.fgt=0;F=null;return}
if(F.t<2.4&&!F.d){F.d=1;bub(a,'哈——！');meow(a)}if(F.t<1.6){a.swat=.2;b.swat=Math.sin(T*14)>0?.2:0;if((F.p-=dt)<0){F.p=.09;part(`<path d="M-9,-6H-3V-9H6V-6H9V3H6V6H-6V3H-9Z" fill="#fff6dc" stroke="#8a7a72" stroke-width="2" transform="scale(${R(2.2,1.1)})"/>`,(a.x+b.x)/2+R(-44,44),a.y-60+R(-44,34),R(-60,60),R(-70,-10),.5);if(R()<.3)tone(R(300,700),200,.06,'sawtooth',.03)}}
if(F.t<0){a.fgt=b.fgt=0;F=null;const l=pick([a,b]),w=l==a?b:a;bond(a,b,-3);rest(w,'sit',6);bub(w,'哼');const d=l.x<w.x?-1:1;walk(l,l.x+d*R(420,260),l.y+R(-80,80),true,()=>rest(l,'loaf',8))}return}
if(calm||(soT-=dt)>0)return;soT=R(15,8);const o=cats.filter(c=>calmC(c)&&!c.sp&&c.pose!='roll');if(o.length<2)return;let best=null,bs=-1;for(let i=0;i<8;i++){const a=pick(o),b=pick(o);if(a==b)continue;const r=rel(a,b),s=Math.abs(r)+R(110)-Math.hypot(a.x-b.x,a.y-b.y)/20;if(s>bs){bs=s;best=[a,b]}}if(!best)return;const[a,b]=best,r=rel(a,b);
if(r<-18){const sd=a.x<b.x?-1:1,tx=b.x+sd*104;if(tx<70||tx>W-70)return;b.t=12;b.groom=false;walk(a,tx,b.y,false,()=>{if(!calmC(b)||Math.abs(b.x-a.x)>150){rest(a);return}a.pose=b.pose='stand';a.act='rest';a.t=b.t=9;a.dir=-sd;b.dir=sd;a.fgt=b.fgt=1;F={a,b,t:3.8,p:0};bub(b,'嘶…');say(`${nameOf(a)}和${nameOf(b)}吵起來了，摸摸牠們可以勸架`)});return}
meet(a,b,r)}
function meet(a,b,r){const nap=r>15&&(b.pose=='sleep'||wx!='sun'||isN||R()<.5),sd=(a.x<b.x?-1:1)*(b.x<190?-1:b.x>W-190?1:1)*(b.x<190&&a.x<b.x||b.x>W-190&&a.x>b.x?1:1),x=cl(b.x+sd*(nap?92:86),70,W-70);b.t=Math.max(b.t,14);walk(a,x,b.y+3,false,()=>{if(b.act!='rest'||b.sp||Math.abs(b.x-a.x)>150){rest(a);return}const d=b.x>a.x?1:-1;a.dir=d;if(nap){rest(a,'sleep',24);rest(b,'sleep',24);a.dir=d;b.dir=-d;bond(a,b,3);heart(a);heart(b)}else if(r>5){rest(a,'sit',7);a.dir=d;a.lick=6;a.happy=6;rest(b,'loaf',8);b.happy=6;bond(a,b,3);bub(a,'舔舔');heart(b)}else{rest(a,'sit',3);bub(a,'玩嗎？');bond(a,b,2);setTimeout(()=>{if(!calmC(b)||b.sp)return;walk(b,cl(b.x+d*300,70,W-70),b.y+R(-90,90),true,()=>rest(b,'sit',4));if(calmC(a))walk(a,cl(a.x+d*260,70,W-70),a.y+R(-60,60),true,()=>rest(a,'sit',4))},900)}})}

/* ========== 佈置模式 ========== */
let mode='play',sel=null,dg=null;
function setMode(m){mode=m;sel=dg=null;$('tools').hidden=m!='play';$('deco').hidden=m!='deco';$('shoot').hidden=m!='photo';$('orders').hidden=m!='play';closeMake();mark();frame();S.classList.toggle('deco',m!='play');if(m=='deco')say('拖曳家具到想放的位置');if(m=='photo')say('拖曳取景框，對準貓再按拍照')}
let mk_=null;function mark(){mk_?.remove();mk_=null;$('dStore').disabled=!sel||sel.k=='mine';$('dSel').textContent=sel?FN[sel.k].n:'點一件家具';if(!sel)return;const D=FN[sel.k],{x,y}=fxy(sel),a=D.w*1.1,h=D.h*1.1;mk_=mk(`<rect x="${x-a}" y="${y-h}" width="${a*2}" height="${h+20}" fill="none" stroke="#fff6dc" stroke-width="${3/K}" stroke-dasharray="${8/K} ${6/K}"/>`,fx)}
const fHit=(x,y)=>placed().filter(f=>{const p=fxy(f),D=FN[f.k];return Math.abs(x-p.x)<D.w*1.06&&y<p.y+16&&y>p.y-D.h*1.06}).sort((a,b)=>b.y-a.y)[0];
function dDown(x,y){sel=fHit(x,y)||null;mark();if(!sel)return;const p=fxy(sel);dg={ox:x-p.x,oy:y-p.y,x0:p.x,y0:p.y};for(const c of cats)if(c.sp?.f==sel){const s=c.sp;c.sp=null;leap(c,cl(c.x+R(-90,90),64,W-64),cl(p.y+50,top0(),bot0()),30,()=>rest(c,'sit'))}}
function dMove(x,y){if(!dg)return;const D=FN[sel.k];sel.x=cl((x-dg.ox)/W,D.w*.7/W,1-D.w*.7/W);sel.y=cl((y-dg.oy-top0())/(bot0()-top0()),0,1);const p=fxy(sel),u=STY.u,dx=Math.round((p.x-dg.x0)/u)*u,dy=Math.round((p.y-dg.y0)/u)*u;for(const o of props)if(o.f==sel){o.el.setAttribute('transform',`translate(${dx},${dy})`);o.s0??=o.sy;o.sy=o.s0+dy}mark()}
function dUp(){if(!dg)return;dg=null;furnish();mark();keep()}
$('dStore').onclick=()=>{if(!sel||sel.k=='mine')return;sel.st=1;say(`${FN[sel.k].n}收進倉庫了`);sel=null;furnish();mark();keep()};$('dDone').onclick=()=>setMode('play');$('dShop').onclick=()=>openShop('furn');

/* ========== 商店 ========== */
let tab='furn';function openShop(t){tab=t||tab;shop();if(!$('dShopD').open)$('dShopD').showModal()}
const price=p=>`<em>${COIN}${p}</em>`;
function shop(){$('shopC').innerHTML=COIN+G.coins;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));const B=$('goods');B.className=tab=='more'?'more':'';
if(tab=='furn'){const st=G.furn.filter(f=>f.st),n=placed().length,L=lv();$('shopN').textContent=`店裡放了 ${n}／${L.f} 件，客桌最多 ${L.t} 張。`;
B.innerHTML=[...new Set(st.map(f=>f.k))].map(k=>`<button data-put="${k}">${fPic(k)}<b>${FN[k].n}</b><span>倉庫有 ${st.filter(f=>f.k==k).length} 件，點一下擺出來</span></button>`).join('')+Object.entries(FN).filter(([k])=>k!='mine').map(([k,d])=>`<button data-buy="${k}" ${G.coins<d.p?'disabled':''}>${fPic(k)}<b>${d.n}</b>${price(d.p)}</button>`).join('')}
else if(tab=='wall'||tab=='floor'){const A=tab=='wall'?WALLS:FLOORS;$('shopN').textContent=tab=='wall'?'壁紙買過就能隨時換。':'地板買過就能隨時換。';B.innerHTML=Object.entries(A).map(([k,d])=>{const o=G.own.includes(k),on=G[tab]==k;return`<button data-${tab}="${k}" aria-pressed="${on}" ${!o&&G.coins<d.p?'disabled':''}><svg viewBox="0 0 150 90">${d.f(150,90,tab=='wall'?90:0,2.5).replace(/var\(--(\w+)\)/g,(m,v)=>d.v[v]||m)}</svg><b>${d.n}</b>${on?'<span>使用中</span>':o?'<span>換成這個</span>':price(d.p)}</button>`}).join('')}
else{const N=LV[G.lv+1];$('shopN').textContent=`累計招待 ${G.served} 位客人。${cloud?'進度已同步到你的帳號。':'進度目前只存在這個瀏覽器，登入後會存進資料庫。'}`;
B.innerHTML=`<section><h3>擴店</h3><p>目前 Lv.${G.lv}：家具 ${lv().f} 件、客桌 ${lv().t} 張、住 ${lv().c} 隻貓。</p>${N?`<p>Lv.${G.lv+1}：店面變大，家具 ${N.f} 件、客桌 ${N.t} 張、住 ${N.c} 隻貓。</p><button class="b go" data-up ${G.coins<N.p?'disabled':''}>擴店 ${price(N.p)}</button>`:'<p>已經是最大的店面了。</p>'}</section>
<section><h3>營業</h3><p>想專心陪貓的時候可以先休息，客人就不會上門。</p><button class="b" data-open>${G.open?'改成休息中':'開始營業'}</button></section>
<section><h3>節日佈置</h3><div class="row">${[['auto','跟著日期'],...Object.entries(HOL).map(([k,h])=>[k,h.n])].map(a=>`<button class="b" data-hol="${a[0]}" aria-pressed="${G.hol==a[0]}">${a[1]}</button>`).join('')}</div></section>
<section><h3>天氣</h3><p>天氣會自己變，也可以點店裡的窗戶換。</p><div class="row">${[['sun','晴天'],['rain','下雨'],['snow','下雪']].map(a=>`<button class="b" data-wx="${a[0]}" aria-pressed="${wx==a[0]}">${a[1]}</button>`).join('')}</div></section>`+ioV()}
B.querySelectorAll('svg:not(.co)').forEach(e=>e.dataset.p?pxSvg(e,e.dataset.p,1):pxSvg(e,60))}
const fPic=k=>{const D=FN[k],a=Math.max(D.w*1.35,D.h*.86,60);return`<svg data-p="${Math.round(a*2/3.2)}" viewBox="${-a} ${-D.h/2-a*.62} ${a*2} ${a*1.3}">${D.d().map(p=>p[1].replace(/<text[\s\S]*?<\/text>/g,'')).join('')}</svg>`};
const refocus=q=>$('goods').querySelector(q)?.focus();
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tab=b.dataset.tab;shop()}});
function put(f){const L=lv();if(placed().length-(f.st?0:1)>=L.f){$('shopN').textContent='店裡放滿了，先收起幾件或擴店。';return false}if(f.k=='table'&&placed().filter(x=>x!=f&&x.k=='table').length>=L.t){$('shopN').textContent=`Lv.${G.lv} 最多放 ${L.t} 張客桌，擴店後可以再加。`;return false}
let b=[.5,.5],bd=-1;for(let i=0;i<40;i++){const x=R(.9,.1),y=R(.95,.1),d=Math.min(9,...placed().filter(q=>q!=f).map(q=>Math.hypot((q.x-x)*W,(q.y-y)*(bot0()-top0())*1.3)));if(d>bd||bd==9){bd=d;b=[x,y]}}f.x=b[0];f.y=b[1];delete f.st;return true}
$('goods').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.buy||d.put){let f;if(d.put)f=G.furn.find(q=>q.k==d.put&&q.st);else f={id:'f'+(++G.n)+Date.now().toString(36).slice(-3),k:d.buy,x:.5,y:.5,st:1};if(!f)return;if(d.buy&&G.coins<FN[d.buy].p)return;if(!put(f))return;if(d.buy){G.furn.push(f);coin(-FN[d.buy].p);tone(660,880,.12,'square',.05)}furnish();keep();$('dShopD').close();setMode('deco');sel=f;mark();say(`${FN[f.k].n}擺好了，拖曳可以換位置`);return}
for(const t of['wall','floor'])if(d[t]){const A=t=='wall'?WALLS:FLOORS,k=d[t];if(!G.own.includes(k)){if(G.coins<A[k].p)return;G.own.push(k);coin(-A[k].p)}G[t]=k;keep();dress();build();shop();refocus(`[data-${t}=${k}]`);return}
if('up'in d){const N=LV[G.lv+1];if(!N||G.coins<N.p)return;G.lv++;coin(-N.p);build();shop();[523,659,784,1047].forEach((f,i)=>tone(f,f,.18,'square',.05,i*.12));$('dShopD').close();say(`擴店完成，現在是 Lv.${G.lv}`);return}
if('open'in d){G.open=!G.open;keep();shop();refocus('[data-open]')}if(d.hol){G.hol=d.hol;keep();build();shop();refocus(`[data-hol=${d.hol}]`)}if(d.wx){setWx(d.wx);shop();refocus(`[data-wx=${d.wx}]`)}});

/* ========== 拍照與相簿 ========== */
let album=[],fr={x:.5,y:.62},frEl=null,dl=null,view=null;try{album=JSON.parse(localStorage.getItem('meow-cafe-photos')||'[]')}catch{}
const keepA=()=>{try{localStorage.setItem('meow-cafe-photos',JSON.stringify(album))}catch{}};
const frBox=()=>{const u=STY.u,w=Math.round(Math.min(W*.8,560)/u)*u,h=Math.round(w*.72/u)*u;return{w,h,x:Math.round(cl(fr.x*W-w/2,0,W-w)/u)*u,y:Math.round(cl(fr.y*H-h/2,0,H-h)/u)*u}};
function frame(){frEl?.remove();frEl=null;if(mode!='photo')return;const b=frBox(),t=4/K,l=34/K;frEl=mk(`<path d="M0,0H${W}V${H}H0ZM${b.x},${b.y}V${b.y+b.h}H${b.x+b.w}V${b.y}Z" fill="#23203f" opacity=".55"/><path d="M${b.x},${b.y+l}V${b.y}H${b.x+l}M${b.x+b.w-l},${b.y}H${b.x+b.w}V${b.y+l}M${b.x+b.w},${b.y+b.h-l}V${b.y+b.h}H${b.x+b.w-l}M${b.x+l},${b.y+b.h}H${b.x}V${b.y+b.h-l}" fill="none" stroke="#fff" stroke-width="${t}"/>`,fx)}
async function snap(){if(album.length>=24){say('相簿滿了（24 張），先刪掉幾張');return}const b=frBox(),u=STY.u,w=Math.round(W/u),h=Math.round(H/u),X=new XMLSerializer,ns=s=>rsv(X.serializeToString(s));$('snapB').disabled=true;
try{const src=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w*u} ${h*u}"><style>image{image-rendering:pixelated}</style>${ns($('wx'))}${ns(mid)}</svg>`,im=new Image;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);await im.decode();
const c=document.createElement('canvas');c.width=Math.round(b.w/u);c.height=Math.round(b.h/u);const g=c.getContext('2d');g.imageSmoothingEnabled=false;const ox=-Math.round(b.x/u),oy=-Math.round(b.y/u);g.drawImage($('BG'),ox,oy);g.drawImage(im,ox,oy,w,h);
const who=cats.filter(q=>q.x>b.x-20&&q.x<b.x+b.w+20&&q.y>b.y+30&&q.y-60<b.y+b.h).map(q=>q.stray?'流浪貓':nameOf(q)).slice(0,4),p={id:'p'+Date.now(),d:today(),src:c.toDataURL('image/png'),cap:who.length?who.join('、'):'店裡一角'};album.unshift(p);keepA();upP(p);const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');tone(1800,900,.05,'square',.05);tone(1200,500,.07,'square',.05,.08);say(`拍好了：${p.cap}`);$('albN').textContent=album.length}catch(e){console.error(e);say('這張沒拍成功，再試一次')}$('snapB').disabled=false}
function openAlbum(){view=null;albumV();if(!$('dAlb').open)$('dAlb').showModal()}
function albumV(){const B=$('alb');$('albB').hidden=!view;if(view){const p=view;B.className='v';B.innerHTML=`<img alt=""><p></p><div class="row">${dl?'<button class="b go" data-dl>下載照片</button>':''}<button class="b" data-del>刪除</button></div>`;B.querySelector('img').src=p.src;B.querySelector('p').textContent=`${p.d}　${p.cap}`;return}
B.className='';B.innerHTML=album.length?'':'<p>還沒有照片。按「拍照」替貓拍第一張吧。</p>';for(const p of album){const b=document.createElement('button');b.dataset.p=p.id;const i=new Image;i.alt='';i.src=p.src;const s=document.createElement('span');s.textContent=p.cap;b.append(i,s);B.append(b)}}
async function save1(p){const im=new Image;im.src=p.src;await im.decode();const z=6,m=36,c=document.createElement('canvas');c.width=im.width*z+m*2;c.height=im.height*z+m*2+76;const g=c.getContext('2d');g.fillStyle='#fff6dc';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;g.drawImage(im,m,m,im.width*z,im.height*z);g.fillStyle='#23203f';g.font='30px DotGothic16, sans-serif';g.textBaseline='middle';g.fillText(p.cap,m,c.height-52,c.width*.6);g.textAlign='right';g.fillText('喵日咖啡 '+p.d,c.width-m,c.height-52);const bl=await new Promise(r=>c.toBlob(r,'image/png'));await dl.save({filename:`meow-cafe-${p.d}.png`,data:bl})}
$('alb').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p){view=album.find(p=>p.id==b.dataset.p);albumV()}else if('del'in b.dataset){const p=view;album=album.filter(q=>q!=p);keepA();if(cloud&&p.s)cloud.doc(p.id).delete().catch(()=>{});view=null;albumV();$('albN').textContent=album.length}else if('dl'in b.dataset){b.disabled=true;try{await save1(view);b.textContent='已下載'}catch{b.textContent='沒有下載，再試一次'}b.disabled=false}});
$('albB').onclick=()=>{view=null;albumV()};$('snapB').onclick=snap;$('albO').onclick=openAlbum;$('phDone').onclick=()=>setMode('play');
async function upP(p){if(!cloud)return;try{await cloud.doc(p.id).set({d:p.d,src:p.src,cap:p.cap});p.s=1;keepA()}catch(e){console.warn('photo',e)}}

/* ========== 套用存檔 ========== */
/* 存檔來自檔案或資料庫，套用前只留下認得的欄位和合理的值 */
function clean(d){const J=v=>typeof v=='string'?JSON.parse(v):v,g=J(d.shop),s=J(d.cats),O=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{},A=v=>Array.isArray(v)?v:[],N=(v,a,b,z)=>Number.isFinite(v)?cl(v,a,b):z,n=NEW();
if(!g||typeof g!='object'||!g.v)throw new Error('not a save');const id=new Set(ALL.map(c=>c.id)),wild=new Set(ALL.filter(c=>c.wild).map(c=>c.id)),fi=new Set,own=A(g.own).filter(k=>Object.hasOwn(WALLS,k)||Object.hasOwn(FLOORS,k));
const o={v:1,at:N(g.at,0,Date.now(),0),coins:Math.floor(N(g.coins,0,9999999,n.coins)),lv:Math.floor(N(g.lv,1,LV.length-1,1)),open:g.open!==false,served:Math.floor(N(g.served,0,9999999,0)),own:[...new Set([...n.own,...own])],hol:g.hol=='auto'||Object.hasOwn(HOL,g.hol)?g.hol:'auto',gift:String(g.gift??'').slice(0,10),cats:[...new Set(A(g.cats).filter(k=>wild.has(k)))],fam:{},rel:{},n:Math.floor(N(g.n,1,1e6,1))};
o.wall=o.own.includes(g.wall)&&Object.hasOwn(WALLS,g.wall)?g.wall:n.wall;o.floor=o.own.includes(g.floor)&&Object.hasOwn(FLOORS,g.floor)?g.floor:n.floor;
for(const[k,v]of Object.entries(O(g.fam)))if(wild.has(k))o.fam[k]=Math.floor(N(v,0,3,0));for(const[k,v]of Object.entries(O(g.rel)))if(k.split('|').length==2&&k.split('|').every(q=>id.has(q)))o.rel[k]=N(v,-100,100,0);
o.furn=Array.isArray(g.furn)?g.furn.filter(f=>f&&typeof f.id=='string'&&/^\w{1,20}$/.test(f.id)&&!fi.has(f.id)&&fi.add(f.id)&&Object.hasOwn(FN,f.k)).slice(0,300).map(f=>({id:f.id,k:f.k,x:N(f.x,0,1,.5),y:N(f.y,0,1,.5),...(f.st?{st:1}:{})})):n.furn;
const cats={};for(const[k,v]of Object.entries(O(s)))if(id.has(k)&&v)cats[k]={love:N(v.love,0,100,0),name:typeof v.name=='string'?v.name.slice(0,8):'',acc:ACC.some(a=>a[0]==v.acc)?v.acc:'none'};return{shop:o,cats}}
function adopt(d){try{const{shop:g,cats:s}=clean(d);G=g;for(const k in save)delete save[k];Object.assign(save,s);try{localStorage.setItem('meow-cafe-shop',JSON.stringify(g));localStorage.setItem('meow-cafe',JSON.stringify(s))}catch{}
for(const g of guests){g.el.remove();g.cup?.remove()}guests=[];F=null;tickets();closeMake();for(const c of ALL){c.stray=0;SV(c);setAcc(c.rig,c);c.key='';const on=!c.wild||G.cats.includes(c.id),i=cats.indexOf(c);if(on&&i<0){cats.push(c);c.x=W*R(.8,.2);c.y=lerp(top0(),bot0(),R());mid.append(c.el);rest(c)}if(!on&&i>=0){cats.splice(i,1);c.el.remove()}}hud();dress();build();return true}catch(e){console.error('adopt',e);return false}}

/* ========== 帳號與雲端存檔（/api，資料在 Postgres） ========== */
let me=null,needCode=false,paused=false,gone=false,signup=false;
let sync={user:'',rev:0,dirty:false,sent:0};try{sync={...sync,...JSON.parse(localStorage.getItem('meow-cafe-sync')||'{}')}}catch{}
const keepS=()=>{if(!gone)try{localStorage.setItem('meow-cafe-sync',JSON.stringify(sync))}catch{}};
async function api(method,path,body,opt){
  let r;try{r=await fetch('/api/'+path,{method,headers:body?{'content-type':'application/json'}:{},body:body&&JSON.stringify(body),...opt})}catch{throw Object.assign(new Error('連不上伺服器，請稍後再試'),{status:0})}
  const j=await r.json().catch(()=>null);
  if(!r.ok||!j)throw Object.assign(new Error(j?.error||'伺服器沒有正常回應，請稍後再試'),{status:r.ok?500:r.status,data:j||{}});
  return j}
/* 回傳 true 代表資料庫裡已經是最新的 */
async function push(opt){
  clearTimeout(cloudT);cloudT=0;if(!cloud||paused||gone)return false;if(pushing){again=true;return false}
  pushing=true;const at=G.at;sync.sent=at;keepS();let ok=false;
  try{const r=await api('PUT','save',{rev:sync.rev,at,shop:G,cats:save},opt);sync.rev=r.rev;if(G.at==at)sync.dirty=false;keepS();ok=true}
  catch(e){if(e.status==401)expired();else if(e.status==409)reconcile(e.data.save);else{console.warn('save',e.message);cloudT=setTimeout(push,20000)}}
  pushing=false;if(again){again=false;return push()}
  return ok}
function expired(){me=null;cloud=null;accBtn();say('登入已過期，進度先存在這個瀏覽器')}
const played=()=>G.served>0||G.lv>1||G.own.length>2||G.cats.length>0||G.furn.length!=5||Object.values(save).some(s=>s.love>=20);
/* s 是資料庫裡的存檔。決定要用哪一份；兩邊都有新進度時問玩家 */
function reconcile(s){
  const mine=sync.user==me.name;
  if(!s){sync={user:me.name,rev:0,dirty:true,sent:0};keepS();setTimeout(push);return}
  if(mine&&(s.rev==sync.rev||s.at==sync.sent)){sync.rev=s.rev;sync.dirty=G.at!=s.at;keepS();if(sync.dirty)setTimeout(push);return}
  if(mine?!sync.dirty:!played())return take(s);
  paused=true;const g=clean(s).shop,f=x=>`Lv.${x.lv}，${x.coins} 金幣，招待過 ${x.served} 位客人`,when=t=>t?new Date(t).toLocaleString('zh-TW',{dateStyle:'medium',timeStyle:'short'}):'';
  $('pkA').textContent=`${f(g)}。${when(s.at)}`;$('pkB').textContent=`${f(G)}。${when(G.at)}`;
  $('pkAcc').onclick=()=>{paused=false;$('dPick').close();take(s)};
  $('pkHere').onclick=()=>{paused=false;$('dPick').close();sync={user:me.name,rev:s.rev,dirty:true,sent:0};keepS();push()};
  if(!$('dPick').open)$('dPick').showModal()}
function take(s){adopt(s);clearTimeout(cloudT);cloudT=0;sync={user:me.name,rev:s.rev,dirty:false,sent:0};keepS();if($('dShopD').open)shop()}
async function pull(){if(!cloud||paused||pushing)return;try{const{save:s}=await api('GET','save');if(cloud&&!paused&&!pushing)reconcile(s)}catch(e){if(e.status==401)expired()}}
async function start(){
  const{save:s}=await api('GET','save');
  cloud={doc:id=>({set:v=>api('PUT','photos',{id,...v}),delete:()=>api('DELETE','photos',{id})})};
  accBtn();reconcile(s);
  const ph=(await api('GET','photos')).photos.map(p=>({...p,s:1})),ids=new Set(ph.map(p=>p.id)),mine=album.filter(p=>!ids.has(p.id)&&!p.s);
  album=[...ph,...mine].sort((a,b)=>b.id<a.id?-1:1);keepA();for(const p of mine)await upP(p);
  $('albN').textContent=album.length;if($('dAlb').open&&!view)albumV()}
async function link(n=0){
  dl={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};
  try{const r=await api('GET','me');me=r.user;needCode=r.code;accBtn();if(me)await start()}
  catch(e){console.warn('account',e.message);if(e.status==401)expired();else if(n<3)setTimeout(()=>{if(!cloud)link(n+1)},10000*(n+1))}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')pull();else if(sync.dirty)push({keepalive:true})});
$('dPick').addEventListener('cancel',e=>e.preventDefault());

/* ---------- 帳號視窗 ---------- */
const accBtn=()=>{$('bAcc').textContent=me?'帳號':'登入'};
function accV(msg=''){
  $('accH').textContent=me?me.name:signup?'開新帳號':'登入';
  $('accIn').hidden=!!me;$('accMe').hidden=!me;$('accMsg').textContent=msg;
  $('accCodeW').hidden=!(signup&&needCode);$('accGo').textContent=signup?'開新帳號':'登入';$('accSw').textContent=signup?'我已經有帳號':'開新帳號';
  $('accHint').textContent=signup?'密碼至少 8 個字。這裡沒有寄信功能，忘記密碼要請站長重設。':'登入後，進度和照片會存進資料庫，換裝置也能接著玩。';
  $('accPw').autocomplete=signup?'new-password':'current-password'}
$('bAcc').onclick=()=>{signup=false;$('accF').reset();$('pwF').reset();accV();$('dAcc').showModal()};
$('accSw').onclick=()=>{signup=!signup;accV()};
const working=async(f,fn)=>{const bs=f.querySelectorAll('button');bs.forEach(b=>b.disabled=true);$('accMsg').textContent='';try{await fn()}catch(e){$('accMsg').textContent=e.message}bs.forEach(b=>b.disabled=false)};
$('accF').addEventListener('submit',e=>{e.preventDefault();working($('accF'),async()=>{
  const r=await api('POST','auth',{action:signup?'signup':'login',name:$('accNm').value,password:$('accPw').value,code:$('accCode').value});
  me=r.user;accBtn();$('accF').reset();$('dAcc').close();say(`${me.name}，歡迎光臨`);await start().catch(e=>{console.warn(e.message);say('登入了，但還沒讀到存檔，重新整理再試一次')})})});
$('pwF').addEventListener('submit',e=>{e.preventDefault();working($('pwF'),async()=>{
  await api('POST','auth',{action:'password',old:$('pwOld').value,password:$('pwNew').value});$('pwF').reset();$('accMsg').textContent='密碼改好了，其他裝置需要重新登入。'})});
$('accOut').onclick=()=>working($('accMe'),async()=>{
  if(cloud){while(pushing)await new Promise(r=>setTimeout(r,100));if(sync.dirty&&!await push())throw new Error('最新的進度還沒存好，請稍後再登出')}
  await api('POST','auth',{action:'logout'});gone=true;
  for(const k of['meow-cafe','meow-cafe-shop','meow-cafe-photos','meow-cafe-sync'])localStorage.removeItem(k);location.reload()});

/* ---------- 匯出、匯入 ---------- */
let imp=null;
const ioV=()=>`<section><h3>搬家</h3>${imp?`<p>檔案裡是 Lv.${imp.shop.lv}、${imp.shop.coins} 金幣、${imp.photos.length} 張照片。匯入後會取代現在的店，照片會加進相簿。</p><div class="row"><button class="b go" data-imp="1">用這份進度</button><button class="b" data-imp="0">取消</button></div>`:'<p>把店、貓和照片存成一個檔案，再到別的地方匯入。</p><div class="row">'+(dl?'<button class="b" data-exp>匯出進度</button>':'')+'<button class="b" data-pick>匯入進度</button></div>'}</section>`;
async function expo(){await dl.save({filename:`meow-cafe-save-${today()}.json`,data:new Blob([JSON.stringify({app:'meow-cafe',shop:G,cats:save,photos:album.map(({id,d,src,cap})=>({id,d,src,cap}))})],{type:'application/json'})})}
const impF=document.createElement('input');impF.type='file';impF.accept='.json,application/json';
impF.onchange=async()=>{const f=impF.files[0];impF.value='';if(!f)return;try{if(f.size>8e6)throw 0;const j=JSON.parse(await f.text());if(j.app!='meow-cafe')throw 0;const ids=new Set;
imp={...clean(j),photos:(Array.isArray(j.photos)?j.photos:[]).filter(p=>p&&/^p\d{1,16}$/.test(p.id)&&!ids.has(p.id)&&ids.add(p.id)&&/^\d{4}-\d\d-\d\d$/.test(p.d)&&typeof p.src=='string'&&/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(p.src)).slice(0,24).map(p=>({id:p.id,d:p.d,src:p.src,cap:String(p.cap??'').slice(0,120)}))};shop()}catch{imp=null;shop();$('shopN').textContent='這個檔案不是喵日咖啡的進度檔。'}};
function impGo(){const d=imp;imp=null;if(!adopt(d))return say('匯入沒有成功，進度沒有變');const have=new Set(album.map(p=>p.id)),add=d.photos.filter(p=>!have.has(p.id)).slice(0,Math.max(0,24-album.length));album=[...album,...add].sort((a,b)=>b.id<a.id?-1:1);keepA();$('albN').textContent=album.length;keep();(async()=>{for(const p of add)await upP(p)})();$('dShopD').close();say('進度匯入好了')}
$('goods').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('pick'in d)impF.click();else if(d.imp=='1')impGo();else if(d.imp=='0'){imp=null;shop()}else if('exp'in d){b.disabled=true;try{await expo();b.textContent='已匯出'}catch{b.textContent='沒有匯出，再試一次'}b.disabled=false}});
$('orders').addEventListener('click',e=>{const b=e.target.closest('button');if(b)openMake(guests[b.dataset.g])});
$('makeB').innerHTML=MENU.map(m=>`<button data-m="${m[0]}">${drinkTop(m).replace('<svg','<svg aria-hidden="true"')}${m[1]}</button>`).join('');$('makeB').querySelectorAll('svg').forEach(e=>pxSvg(e,34));
$('makeB').addEventListener('click',e=>{const b=e.target.closest('button');if(b)make(b.dataset.m)});$('makeX').onclick=closeMake;
$('bShop').onclick=()=>openShop();$('bDeco').onclick=()=>{$('dShopD').close();setMode('deco')};$('bCam').onclick=()=>setMode(mode=='photo'?'play':'photo');

dress();hud();$('albN').textContent=album.length;
/* ---------- 開店 ---------- */
build();const ro=new ResizeObserver(()=>build());ro.observe($('scene'));
{const seat={hu:'t2',yi:'t0',la:'c0',mi:'c1',xu:'w1',ke:'box',mm:'w2'};const o=cats.filter(c=>!seat[c.id]);const at=W>1130?[[.5,.62],[.41,.3],[.13,.72],[.62,.86],[.5,.98]]:[[.5,.5],[.24,.12],[.14,.52],[.62,.72],[.58,.98]];
cats.forEach((c,ci)=>{const s=SP.find(s=>s.id==seat[c.id]);if(s){c.sp=s;c.x=s.x;c.y=s.y;rest(c,s.pose=='any'?({mm:'loaf',la:'sleep',mi:'loaf'}[c.id]||'sit'):s.pose,R(8,20))}else{const[a,b]=at[o.indexOf(c)]||[.15+(ci*.23)%.7,.2+(ci*.37)%.7];c.x=a*W;c.y=lerp(top0(),bot0(),b);rest(c,{na:'roll'}[c.id]||'sit',R(4,12));c.groom=false}})}
requestAnimationFrame(loop);link();
}
