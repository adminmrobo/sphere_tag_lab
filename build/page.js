(function(){
'use strict';
var $=U.$,$$=U.$$,fmt=U.fmt,cssv=U.cssv,clamp=U.clamp,S=SM,R=SM.R,D=SM.D;

/* ── 사람과 자리 (설명용 예시값) ── */
var P={asst:[90,0],doc:[0,0],sia:[60,0],moa:[35,-100],robo:[0,90],fly:[-30,-60],x1:[75,180],x2:[20,45],x3:[-20,120]};
var ORDER=['asst','doc','sia','moa','robo','fly','x1','x2','x3'];
var SHORT={asst:'하루',doc:'박사',sia:'시아',moa:'모아',robo:'주판봇',fly:'초파리',x1:'X1',x2:'X2',x3:'X3'};
var FACE={asst:'asst_e13',doc:'doc_e07',sia:'sia_e13',moa:'moa_e13',robo:'robo_e01',fly:'fly_e09',x1:'x1_e13',x2:'x2_e13',x3:'x3_e13'};
function col(k){return cssv(k.charAt(0)==='x'?'--c-x':'--c-'+k);}
function m(x,d){return fmt(x,d==null?1:d)+' m';}
var IMG={};function img(k){if(!IMG[k]){var i=new Image();i.onload=function(){U.drawAll();};i.src=U.spr(k);IMG[k]=i;}return IMG[k];}

/* ── 돌려 보는 행성 (정사영). o.draw(g,G) 로 덧그린다 ── */
function Globe(cv,o){var G=this;G.cv=cv;G.o=o||{};G.yaw=(G.o.yaw==null?0:G.o.yaw)*D;G.pitch=(G.o.pitch==null?25:G.o.pitch)*D;G.home=[G.yaw,G.pitch];G.dirty=true;G.zoom=G.o.zoom||0.40;
  var drag=null;
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId);}catch(_){}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;G.yaw-=dx*0.01;G.pitch=clamp(G.pitch+dy*0.01,-1.45,1.45);G.dirty=true;});
  function up(){drag=null;cv.style.cursor='grab';}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  U.reg(cv,function(dt){if(G.dirty||dt===0){G.render();G.dirty=false;}});}
Globe.prototype.P=function(v){var a=this.yaw,b=this.pitch,x1=v[0]*Math.cos(a)+v[1]*Math.sin(a),y1=-v[0]*Math.sin(a)+v[1]*Math.cos(a),z1=v[2],
  x2=x1*Math.cos(b)+z1*Math.sin(b),z2=-x1*Math.sin(b)+z1*Math.cos(b);var vis=x2>=-1e-6||Math.hypot(y1,z2)>R*1.001;return [this.cx+this.k*y1,this.cy-this.k*z2,vis,x2];};
Globe.prototype.render=function(){var G=this,r=U.setup(G.cv),g=r.g;G.w=r.w;G.h=r.h;G.cx=r.w/2;G.cy=r.h/2+4;G.k=Math.min(r.w,r.h)*G.zoom/R;G.g=g;
  var rad=G.k*R,gr=g.createRadialGradient(G.cx-rad*.35,G.cy-rad*.4,rad*.1,G.cx,G.cy,rad);gr.addColorStop(0,'#fbfdff');gr.addColorStop(1,'#e2ebf9');
  g.beginPath();g.arc(G.cx,G.cy,rad,0,7);g.fillStyle=gr;g.fill();g.lineWidth=1.4;g.strokeStyle='rgba(30,85,200,.55)';g.stroke();
  var lat,lon,i,pts;for(lat=-60;lat<=60;lat+=30){pts=[];for(lon=-180;lon<=180;lon+=5)pts.push(S.xyz(lat,lon));G.line(pts,lat===0?'rgba(30,85,200,.45)':'rgba(30,85,200,.2)',lat===0?1.4:1,true);}
  for(lon=-180;lon<180;lon+=30){pts=[];for(lat=-90;lat<=90;lat+=5)pts.push(S.xyz(lat,lon));G.line(pts,lon===0?'rgba(30,85,200,.45)':'rgba(30,85,200,.2)',lon===0?1.4:1,true);}
  var np=G.P([0,0,R]);if(np[2]){g.fillStyle='rgba(30,85,200,.6)';g.font='600 11px '+cssv('--font');g.textAlign='center';g.fillText('북극',np[0],np[1]-6);}
  if(G.o.draw)G.o.draw(g,G);if(G.o.stamp!==false)U.stamp(g,r.w,G.o.stamp||'설명용 모형 · 반지름 100 m');};
/* 선: 앞은 실선, 뒤는 옅은 점선 */
Globe.prototype.line=function(pts,c,wd,thin){var G=this,g=G.g,prev=null;for(var i=0;i<pts.length;i++){var q=G.P(pts[i]);if(prev){g.beginPath();g.moveTo(prev[0],prev[1]);g.lineTo(q[0],q[1]);
    var front=prev[2]&&q[2];g.strokeStyle=c;g.globalAlpha=front?1:(thin?0.35:0.3);g.lineWidth=front?wd:Math.max(1,wd*0.7);g.setLineDash(front?[]:[4,4]);g.stroke();}prev=q;}g.globalAlpha=1;g.setLineDash([]);};
Globe.prototype.ll=function(list,c,wd){this.line(list.map(function(p){return S.xyz(p[0],p[1]);}),c,wd);};
Globe.prototype.raw=function(a,b,c,wd,dash){var G=this,g=G.g,p=G.P(a),q=G.P(b);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.strokeStyle=c;g.lineWidth=wd||1.5;g.setLineDash(dash||[]);g.stroke();g.setLineDash([]);};
Globe.prototype.dot=function(v,c,r,txt){var G=this,g=G.g,q=G.P(v);g.globalAlpha=q[2]?1:0.35;g.beginPath();g.arc(q[0],q[1],r||5,0,7);g.fillStyle=c;g.fill();g.lineWidth=1.6;g.strokeStyle='#fff';g.stroke();g.globalAlpha=1;
  if(txt)U.label(g,q[0]+(r||5)+5,q[1]-1,txt,c);return q;};
Globe.prototype.who=function(k,v,txt,sz){var G=this,g=G.g,q=G.P(v||S.xyz(P[k][0],P[k][1])),s=(sz||30)*(q[2]?1:0.75),im=img(FACE[k]);g.save();g.globalAlpha=q[2]?1:0.38;
  g.beginPath();g.arc(q[0],q[1]-s*0.55,s/2+2,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=2;g.strokeStyle=col(k);g.stroke();
  g.beginPath();g.arc(q[0],q[1]-s*0.55,s/2,0,7);g.clip();if(im.complete&&im.naturalWidth)g.drawImage(im,q[0]-s/2,q[1]-s*1.05,s,s);g.restore();
  g.globalAlpha=q[2]?1:0.38;g.beginPath();g.arc(q[0],q[1],3,0,7);g.fillStyle=col(k);g.fill();g.globalAlpha=1;
  if(txt!==false&&q[2])U.label(g,q[0]+s/2+4,q[1]-s*0.55,txt||SHORT[k],col(k));return q;};
Globe.prototype.view=function(y,p){this.yaw=y*D;this.pitch=p*D;this.dirty=true;};
function vbtns(host,G,list){host.innerHTML='';[['⟲ 서쪽으로',function(){G.yaw-=Math.PI/6;}],['동쪽으로 ⟳',function(){G.yaw+=Math.PI/6;}],['북극 위에서',function(){G.pitch=1.4;}],['처음 각도',function(){G.yaw=G.home[0];G.pitch=G.home[1];}]].concat(list||[]).forEach(function(b){
  var e=document.createElement('button');e.type='button';e.className='bt';e.textContent=b[0];e.onclick=function(){b[1]();G.dirty=true;};host.appendChild(e);});}

window.LabGlobe=Globe;window.LabVbtns=vbtns;

/* ── 평평한 지도 (위도·경도를 그대로 편 등장방형 지도) ── */
function FlatMap(cv,draw){var o={cv:cv,dirty:true};U.reg(cv,function(dt){if(o.dirty||dt===0){var r=U.setup(cv),g=r.g,w=r.w,h=r.h,pad=22,W=w-pad*2,H=Math.min(h-40,W/2);
    var x0=pad,y0=(h-H)/2;o.X=function(lon){return x0+(lon+180)/360*W;};o.Y=function(lat){return y0+(90-lat)/180*H;};o.g=g;
    g.fillStyle='#f6f9ff';g.fillRect(x0,y0,W,H);g.strokeStyle='rgba(30,85,200,.5)';g.lineWidth=1;g.strokeRect(x0+.5,y0+.5,W,H);
    for(var lat=-60;lat<=60;lat+=30){g.strokeStyle=lat===0?'rgba(30,85,200,.45)':'rgba(30,85,200,.18)';g.beginPath();g.moveTo(x0,o.Y(lat));g.lineTo(x0+W,o.Y(lat));g.stroke();}
    for(var lon=-150;lon<180;lon+=30){g.strokeStyle=lon===0?'rgba(30,85,200,.45)':'rgba(30,85,200,.18)';g.beginPath();g.moveTo(o.X(lon),y0);g.lineTo(o.X(lon),y0+H);g.stroke();}
    g.fillStyle=cssv('--muted');g.font='11px '+cssv('--font');g.textAlign='center';g.fillText('북극 (지도 맨 위 줄 전체가 한 점)',x0+W/2,y0-6);g.fillText('남극',x0+W/2,y0+H+14);
    g.textAlign='left';g.fillText('경도 −180°',x0,y0+H+14);g.textAlign='right';g.fillText('180°',x0+W,y0+H+14);
    draw(g,o);U.stamp(g,w,'평평하게 편 지도 · 1° = 1.745 m');o.dirty=false;}});return o;}
function mapLine(o,list,c,wd,dash){var g=o.g;g.strokeStyle=c;g.lineWidth=wd||2;g.setLineDash(dash||[]);g.beginPath();var prev=null;list.forEach(function(p){var x=o.X(p[1]),y=o.Y(p[0]);if(prev&&Math.abs(p[1]-prev[1])>180){g.moveTo(x,y);}else if(prev)g.lineTo(x,y);else g.moveTo(x,y);prev=p;});g.stroke();g.setLineDash([]);}
function mapRuler(o,a,b,c){var dl=S.wrap(b[1]-a[1]),n=60,list=[];for(var i=0;i<=n;i++){var t=i/n,lon=a[1]+dl*t;lon=((lon+180)%360+360)%360-180;list.push([a[0]+(b[0]-a[0])*t,lon]);}mapLine(o,list,c,2.5);}
function mapWho(o,k,txt){var g=o.g,x=o.X(P[k][1]),y=o.Y(P[k][0]);g.beginPath();g.arc(x,y,4.5,0,7);g.fillStyle=col(k);g.fill();g.strokeStyle='#fff';g.lineWidth=1.4;g.stroke();if(txt!==false)U.label(g,x+7,y-1,txt||SHORT[k],col(k));}

function chips(host,keys,on,cur,multi){host.innerHTML='';keys.forEach(function(k){var b=document.createElement('button');b.type='button';b.className='bt';b.dataset.k=k;
  b.innerHTML='<img src="'+U.spr(FACE[k])+'" alt="" aria-hidden="true">'+SHORT[k];b.setAttribute('aria-pressed',String(multi?(cur.indexOf(k)>=0):k===cur));
  b.onclick=function(){if(!multi){$$('.bt',host).forEach(function(x){x.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed','true');}else b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));on(k,b);};host.appendChild(b);});}
function rng(id,vid,fv,cb){var r=$('#'+id);r.oninput=function(){$('#'+vid).textContent=fv(+r.value);cb(+r.value);};$('#'+vid).textContent=fv(+r.value);return +r.value;}
function setR(id,vid,v,fv){$('#'+id).value=v;$('#'+vid).textContent=fv(v);}

/* ── 대사 ── */
var DLG={
 pro:[["doc","doc_e07","오늘 놀이터는 반지름 100 m짜리 공 모양 행성, 구슬 행성이에요. 한 바퀴가 628 m라 걸어서도 돌 수 있죠."],
   ["asst","asst_e07","저는 북극 관제탑에서 계산을 맡아요. 누가 어디 있는지, 서로 몇 m인지, 어느 쪽으로 뛰면 빠른지 바로바로 알려 드릴게요."],
   ["sia","sia_e07","첫 술래는 저, 시아입니다. 순서대로 한 명씩 찾겠습니다."],
   ["x1","x1_e16","(반짝) 우리 셋은 행성 곳곳에 흩어져 숨을게요. 땅이 둥글면 지도로는 못 찾을걸요?"],
   ["moa","moa_e19","저는 시아를 도울게요! 근데 둥근 땅에서 \"가까운 사람\"은 어떻게 알아요?"]],
 map:[["doc","doc_e08","배송 기사를 고를 때 \"가장 가까운 사람\"은 어떻게 정할까요? 술래잡기도 똑같아요. 자리 → 거리 → 길 → 휘어짐 → 찾기 → 쫓기, 여섯 단계로 가 봅시다."],
   ["fly","fly_e07","단계마다 \"평평한 지도로 하면 어디서 틀리나\"를 짚어 볼 거야. 그 틀린 곳이 다음 단계의 이유야."]],
 l1a:[["doc","doc_e08","공 위에는 모서리가 없어요. 운동장처럼 \"왼쪽 아래 구석에서 몇 m\"라고 말할 수가 없죠. 그럼 자리를 어떻게 말할까요?"],
   ["sia","sia_e09","지구본처럼 가로줄과 세로줄을 쓰면 되지 않을까요? 위도와 경도요."],
   ["asst","asst_e09","맞아요. 그런데 관제탑 컴퓨터는 각 두 개보다 \"중심에서 앞·옆·위로 몇 m\" 세 숫자를 더 좋아해요."]],
 l1t:[["doc","doc_e09","위도 슬라이더를 90°까지 올려 보세요. 경도를 바꾸면 자리가 움직이나요?"],
   ["robo","robo_e16","경도는 언제나 동서 위치야. 경도 차 180°면 언제나 지구 반 바퀴 떨어진 거지!"],
   ["fly","fly_e09","정말? 위도 90°에서 경도를 −180°부터 180°까지 끝까지 밀어 봐. x, y, z가 바뀌나?"],
   ["asst","asst_e24","하나도 안 바뀌어요! 북극에서는 모든 경도가 한 점에 모여요. 경도만 보고 거리를 판단하면 안 되겠네요."]],
 l1z:[["doc","doc_e16","업무 말로 바꾸면 \"위치 데이터는 각 두 개로 받고, 계산은 좌표 세 개로 한다\"입니다. 여기서 한 번 멈춰도 괜찮아요. cos·sin이 낯설면 30초 복습만 다시 봐도 충분합니다."]],
 l2a:[["doc","doc_e08","술래 시아가 가장 가까운 사람부터 잡으려 합니다. 누가 가장 가까울까요?"],
   ["robo","robo_e07","지도를 펴서 자로 재면 끝! X2가 105.1 m로 제일 가까워. 계산 끝났으니 출발!"],
   ["moa","moa_e09","근데 X1은 북극 너머예요. 지도에선 맨 끝인데… 진짜로 먼 걸까요?"]],
 l2t:[["doc","doc_e09","첫 번째 사람은 하루, 두 번째 사람은 X1로 골라 보세요. 지도 자와 땅 위 거리가 어떻게 다른가요?"],
   ["robo","robo_e16","지도로 315.2 m! 둘이 제일 먼 짝이야."],
   ["fly","fly_e09","행성 반 바퀴가 314.2 m인데 그보다 멀다고? 행성 그림에서 둘 사이 초록 길을 봐."],
   ["asst","asst_e04","땅 위로는 26.2 m예요! 북극에 서 있는 제 바로 옆이에요. 지도의 맨 위 줄이 실제로는 한 점이라서 생긴 일이에요."]],
 l2z:[["doc","doc_e16","업무 말로는 \"거리 공식이 틀리면 순위가 뒤집힌다\"입니다. 계산이 빠른 것보다 공식이 맞는 게 먼저예요. 처음엔 다들 내적에서 오래 머뭅니다. 괜찮아요."]],
 l3a:[["doc","doc_e08","모아가 같은 위도의 반대편 친구에게 가려고 합니다. 위도선을 따라 옆으로 갈까요, 북쪽으로 휘어 갈까요?"],
   ["moa","moa_e04","당연히 옆으로 곧장… 어? 하루가 북쪽으로 가라고 해요!"],
   ["x1","x1_e09","(…) 북극을 넘어오면 금방인데."]],
 l3t:[["doc","doc_e09","위도를 0°, 30°, 60°, 80°로 차례로 바꿔 보세요. 아끼는 몫이 어떻게 변하나요?"],
   ["robo","robo_e01","같은 위도면 위도선이 곧은 길이야. 지도에서 가로로 쭉 곧잖아!"],
   ["fly","fly_e09","지도에서 곧다고 땅에서도 곧을까? 위도 60°, 경도 차 180°에 두고 두 길이를 비교해 봐."],
   ["asst","asst_e01","위도선 157.1 m, 큰 원 104.7 m예요. 큰 원이 33% 짧아요. 적도(0°)에서는 둘이 똑같고요."]],
 l3z:[["doc","doc_e16","업무 말로 바꾸면 \"멀고 북쪽일수록 지도 직선을 믿지 말라\"입니다. 가까운 거리는 평평하게 계산해도 차이가 아주 작아요(경도 차 10°에서 0.1%)."]],
 l4a:[["doc","doc_e08","하루·박사·주판봇이 큰 원 세 개로 X2를 둘러쌌습니다. 이 포위망 삼각형의 세 각을 더하면 얼마일까요?"],
   ["sia","sia_e09","삼각형이니까 180°… 아닌가요?"],
   ["x2","x2_e04","(놀람) 각이 다 90°짜리 삼각형이라니, 빠져나갈 틈이 없잖아요."]],
 l4t:[["doc","doc_e09","삼각형 크기 s를 90°에서 5°까지 줄여 보세요. 각의 합이 어디로 가나요?"],
   ["robo","robo_e07","삼각형 각의 합은 180°로 정해져 있어. 270°는 측정 오류야. 다시 재 보자."],
   ["fly","fly_e09","오류일까? s를 5°로 줄이면 몇이 나오는지 봐."],
   ["asst","asst_e19","s = 5°면 180.22°, s = 90°면 270°예요. 작을수록 180°에 가까워지고, 클수록 땅이 휜 만큼 넘쳐요."]],
 l4z:[["doc","doc_e16","업무 말로는 \"좁은 구역은 평평하게, 넓은 구역은 휘어짐을 넣어서\"입니다. 넘친 각은 땅에 서서 휘어짐을 재는 방법이에요. 지라르 정리가 낯설어도 괜찮아요. \"크면 많이 넘친다\"만 기억하세요."]],
 l5a:[["doc","doc_e08","X3가 동굴에 숨었습니다. 보이지 않지만, 소리 신호로 \"몇 m 떨어졌는지\"는 잴 수 있어요. 몇 명의 거리가 있어야 자리를 정할 수 있을까요?"],
   ["x3","x3_e13","(…)"],
   ["moa","moa_e09","한 명이면 원 위 어디든… 두 명이면? 세 명이면요?"]],
 l5t:[["doc","doc_e09","하루의 신호만 켜 보세요. 그다음 주판봇, 그다음 박사를 켜 봅니다. X3가 있을 수 있는 곳이 어떻게 줄어드나요?"],
   ["robo","robo_e16","신호 두 개면 충분해! 두 원이 만나는 곳이 X3야."],
   ["fly","fly_e09","두 원은 보통 두 군데서 만나. 행성 뒤쪽도 돌려 봐."],
   ["asst","asst_e10","두 개일 땐 후보가 두 곳이에요. 세 번째 신호를 켜니 (−20°, 120°) 한 곳만 남았어요."]],
 l5z:[["doc","doc_e16","업무 말로 바꾸면 \"기준점 셋이면 자리가 하나로 정해진다, 단 기준점이 고르게 퍼져 있을 때\"입니다. 실제 GPS가 위성 넷 이상을 쓰는 이유는 시계 오차까지 함께 풀기 때문이에요."]],
 l6a:[["doc","doc_e08","컴퓨터는 휘어진 땅을 한 번에 걷지 못해요. 평평한 판 위로 한 걸음, 그다음 어떻게 해야 할까요?"],
   ["sia","sia_e07","X3 쪽으로 10 m씩 20걸음 가 보겠습니다. 하루가 방향을 불러 주세요."],
   ["asst","asst_e07","판 위로 한 걸음 가고, 중심 쪽으로 당겨 땅에 붙이세요. 그게 둥근 땅 위 최적화의 한 걸음이에요."]],
 l6t:[["doc","doc_e09","걷는 방법을 \"평평하게만\"으로 두고 20걸음을 눌러 보세요. 시아는 지금 어디 있나요?"],
   ["robo","robo_e12","판 위 직선이 제일 계산하기 쉽지! 붙이기는 시간 낭비야."],
   ["fly","fly_e09","높이 숫자를 봐. 9.5 m 떠 있으면 X3를 잡을 수 있을까?"],
   ["asst","asst_e04","평평하게만 걸으면 시아가 공중에 떠요! 붙이면 땅 위로 돌아오고, 한 걸음에 9.967 m씩 가요. 큰 원 걸음은 정확히 10 m고요."]],
 l6z:[["doc","doc_e16","업무 말로는 \"조건이 있는 값은 고칠 때마다 조건에 다시 맞춘다\"입니다. 길이 1인 AI 임베딩, 로봇 자세가 모두 그래요. 여기까지 왔으면 쉼표 ②예요. 잠시 쉬어도 좋습니다."]],
 duel0:[["doc","doc_e08","들킨 X3가 동쪽으로 달아납니다. 같은 속도의 두 술래가 다른 방법으로 쫓아요. 누가 먼저 잡을까요?"],
   ["fly","fly_e07","난 지금 보이는 곳만 쫓아. 예측은 틀릴 수 있거든."],
   ["robo","robo_e16","하루한테 X3가 갈 곳을 계산시켜서 앞질러 간다. 계산에 투자하면 남는 장사지."]],
 pr0:[["doc","doc_e08","이제 여러분이 관제탑의 하루 자리에 앉습니다. 거리표, 숨은 사람, 쫓기, 세 화면에서 미션을 풀어 보세요."],
   ["asst","asst_e16","제가 하던 계산을 버튼 하나로 맡길 수도 있어요. 그래도 먼저 직접 해 보면 AI가 무엇을 대신해 주는지 더 잘 보여요."]],
 outro:[["doc","doc_e16","오늘 배운 것 세 줄. ① 둥근 땅의 거리는 큰 원으로 잰다. ② 거리 셋이면 숨은 자리가 한 점으로 정해진다. ③ AI는 이 계산을 매 순간 다시 해 주지만, 가정이 맞는지는 사람이 묻는다."],
   ["robo","robo_e12","앞질러 가기로 이겼지만, 관제실에서 지그재그 X3한테는 차이가 줄었어. 다음엔 예측이 틀릴 때까지 계산에 넣을게."],
   ["fly","fly_e10","지도 자로 재던 첫 보고는 순위가 뒤집혔잖아. 빠른 계산도 공식부터 확인하는 거야."],
   ["asst","asst_e19","오늘 관제탑에서 36쌍 거리를 몇 번이나 다시 계산했는지 몰라요. 그래도 X3, 다음엔 숨지 말고 같이 놀아요!"]]
};
U.dialogues(DLG);
var CAST=[["asst","asst_e13","조수 하루 · 북극 관제탑","계산 담당(AI 역할). 거리·길·숨은 자리를 계산해 발표하고, 수식이 나오면 대신 물어요."],
 ["doc","doc_e07","박사 · 적도 심판석","심판이자 선생님. 상황 질문으로 시작하고 해석으로 마무리해요."],
 ["sia","sia_e13","인턴 시아 · 첫 술래","\"왜요?\"를 묻는 인턴. 순서대로 한 명씩 찾아요."],
 ["moa","moa_e13","인턴 모아 · 술래 도우미","\"어디에 써요?\"를 묻는 인턴. 응원 담당."],
 ["robo","robo_e01","주판봇 · 빠른 계산","평평한 지도로 빨리 계산하고 확신해요. AI 판단 코너의 재료."],
 ["fly","fly_e09","초파리 연구원 · 의심 담당","\"그거 둥근 땅에서도 맞아?\"를 묻고, 확인할 버튼을 알려 줘요."],
 ["x1","x1_e13","미공개 X1 · 리본","도망자. 북극 너머(75°, 180°)에 숨어요."],
 ["x2","x2_e13","미공개 X2 · 모자","도망자. 동쪽 들판(20°, 45°)에 숨어요."],
 ["x3","x3_e13","미공개 X3 · 꼬마","숨기 담당. 남동쪽 동굴(−20°, 120°)에 숨고, 들키면 달아나요."]];
$('#castgrid').innerHTML=CAST.map(function(c){var cc=c[0].charAt(0)==='x'?'var(--c-x)':'var(--c-'+c[0]+')';return '<div class="castc" style="--cc:'+cc+'"><img src="'+U.spr(c[1])+'" alt="" aria-hidden="true"><div><b>'+c[2]+'</b><p>'+c[3]+'</p></div></div>';}).join('');
U.fillImgs();

/* ── ① 자리 ── */
(function(){var lat=30,lon=60;
  var G=new Globe($('#cv1'),{yaw:30,pitch:22,draw:function(g,G){ORDER.forEach(function(k){G.who(k,null,null,24);});
    var p=S.xyz(lat,lon),o=[0,0,0],e=S.xyz(0,lon,R*Math.cos(lat*D));G.raw(o,p,cssv('--stain'),2);G.raw([0,0,0],[e[0],e[1],0],'rgba(22,33,43,.45)',1.2,[4,3]);G.raw([e[0],e[1],0],p,'rgba(19,115,58,.8)',1.5,[4,3]);
    G.dot(o,'#16212b',3);G.dot(p,cssv('--amber'),7,'('+lat+'°, '+lon+'°)');}});
  vbtns($('#vb1'),G);
  function upd(){var v=S.xyz(lat,lon);$('#m1x').textContent=fmt(v[0],2);$('#m1y').textContent=fmt(v[1],2);$('#m1z').textContent=fmt(v[2],2);$('#m1r').textContent=m(Math.hypot(v[0],v[1],v[2]),2);
    var who=ORDER.filter(function(k){return P[k][0]===lat&&(P[k][1]===lon||Math.abs(lat)===90);});
    U.ins($('#i1'),[['a','노란 점 ('+lat+'°, '+lon+'°) → x = '+fmt(v[0],2)+', y = '+fmt(v[1],2)+', z = '+fmt(v[2],2)+'. 세 수의 제곱을 더하면 '+fmt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2],0)+' = 100²이라 늘 땅 위에 있습니다.'+(who.length?' 이 자리에는 '+who.map(function(k){return SHORT[k];}).join('·')+'가 있어요.':'')],
      [Math.abs(lat)===90?'r':'g',Math.abs(lat)===90?'위도 ±90°(극)에서는 경도를 아무리 바꿔도 x = y = 0입니다. 극에서는 경도가 뜻이 없어요. ② 거리에서 이것이 지도의 함정이 됩니다.':'보라 선은 중심에서 노란 점까지(길이 100 m), 초록 점선은 위로 간 높이 z, 회색 점선은 옆으로 간 몫 R cos φ = '+fmt(R*Math.cos(lat*D),2)+' m입니다.']]);G.dirty=true;}
  rng('r1a','v1a',function(v){return v+'°';},function(v){lat=v;upd();});rng('r1b','v1b',function(v){return v+'°';},function(v){lon=v;upd();});
  chips($('#ch1'),ORDER,function(k){lat=P[k][0];lon=P[k][1];setR('r1a','v1a',lat,function(v){return v+'°';});setR('r1b','v1b',lon,function(v){return v+'°';});upd();},'');
  upd();})();

/* ── ② 거리 ── */
(function(){var A='sia',B='x1';
  var G=new Globe($('#cv2'),{yaw:20,pitch:40,draw:function(g,G){ORDER.forEach(function(k){if(k!==A&&k!==B)G.who(k,null,false,18);});
    var a=S.xyz(P[A][0],P[A][1]),b=S.xyz(P[B][0],P[B][1]);G.raw(a,b,cssv('--chord'),2,[5,4]);G.ll(S.path(P[A],P[B],80),cssv('--gc'),3.2);G.who(A);G.who(B);}});
  vbtns($('#vb2'),G);
  var M=FlatMap($('#cv2m'),function(g,o){ORDER.forEach(function(k){mapWho(o,k,k===A||k===B?null:false);});mapLine(o,S.path(P[A],P[B],120),cssv('--gc'),1.6,[3,3]);mapRuler(o,P[A],P[B],cssv('--mapc'));});
  function upd(){var md=S.mapd(P[A],P[B]),gd=S.gc(P[A],P[B]),ch=S.chord(P[A],P[B]),th=S.angle(P[A],P[B]);
    $('#m2a').textContent=m(md);$('#m2b').textContent=m(ch);$('#m2c').textContent=m(gd);$('#m2d').textContent=fmt(th,2)+'°';
    var pole=[A,B].some(function(k){return Math.abs(P[k][0])===90;});
    U.ins($('#i2'),A===B?[['a','두 번째 사람을 다르게 골라 보세요.']]:[[md>gd*1.5?'r':'a','지도 위 자 '+m(md)+'는 땅 위 최단 '+m(gd)+'의 '+fmt(md/gd,2)+'배입니다.'+(pole?' 한 사람이 북극에 있어서 지도 맨 위 줄 전체가 한 점이라는 함정에 걸렸어요.':'')],
      ['g','땅 위 최단 = 100 × '+fmt(th*D,4)+'라디안 = '+m(gd)+'. 땅속 직선(현)은 '+m(ch)+'로 늘 가장 짧지만, 땅을 파고 갈 수는 없으니 술래가 쓸 수 있는 건 초록 길입니다.']]);G.dirty=true;M.dirty=true;}
  function cA(k){A=k;upd();}function cB(k){B=k;upd();}
  chips($('#ch2a'),ORDER,cA,A);chips($('#ch2b'),ORDER,cB,B);
  $('#ch2a').insertAdjacentHTML('afterbegin','<span class="glabel" style="align-self:center">첫 번째</span>');$('#ch2b').insertAdjacentHTML('afterbegin','<span class="glabel" style="align-self:center">두 번째</span>');
  var others=ORDER.filter(function(k){return ['sia','asst','doc'].indexOf(k)<0;}),rows=others.map(function(k){return {k:k,md:S.mapd(P.sia,P[k]),gd:S.gc(P.sia,P[k])};});
  var byM=rows.slice().sort(function(a,b){return a.md-b.md;}),byG=rows.slice().sort(function(a,b){return a.gd-b.gd;});
  $('#t2 tbody').innerHTML=byG.map(function(r){var rm=byM.indexOf(r)+1,rg=byG.indexOf(r)+1;return '<tr'+(rm!==rg?' style="background:var(--eye-soft)"':'')+'><td>'+SHORT[r.k]+'</td><td>'+m(r.md)+'</td><td>'+rm+'위</td><td><b>'+m(r.gd)+'</b></td><td><b>'+rg+'위</b></td></tr>';}).join('');
  upd();})();

/* ── ③ 곧은 길 ── */
(function(){var lat=60,dl=180,anti=false;
  function pts(){return anti?[[0,0],[0,180]]:[[lat,-dl/2],[lat,dl/2]];}
  function par(){var a=pts(),o=[];for(var i=0;i<=90;i++)o.push([a[0][0],a[0][1]+(a[1][1]-a[0][1])*i/90]);return o;}
  function antiPaths(){var o=[];for(var t=0;t<180;t+=30){var l=[];for(var s=0;s<=60;s++){var w=Math.PI*s/60,c=t*D;l.push(S.latlon([Math.cos(w),Math.sin(w)*Math.cos(c),Math.sin(w)*Math.sin(c)]));}o.push(l);}return o;}
  var G=new Globe($('#cv3'),{yaw:0,pitch:35,draw:function(g,G){var a=pts();
    if(anti){antiPaths().forEach(function(l){G.ll(l,cssv('--gc'),2.4);});}else{G.ll(par(),cssv('--par'),3);G.ll(S.path(a[0],a[1],90),cssv('--gc'),3.2);}
    G.who('moa',S.xyz(a[0][0],a[0][1]),'모아',26);G.who('x1',S.xyz(a[1][0],a[1][1]),'X1',26);}});
  vbtns($('#vb3'),G);
  var M=FlatMap($('#cv3m'),function(g,o){var a=pts();if(anti){antiPaths().forEach(function(l){mapLine(o,l,cssv('--gc'),2);});}else{mapLine(o,par(),cssv('--par'),3);mapLine(o,S.path(a[0],a[1],120),cssv('--gc'),3);}
    a.forEach(function(p,i){var x=o.X(p[1]),y=o.Y(p[0]);g.beginPath();g.arc(x,y,5,0,7);g.fillStyle=i?cssv('--c-x'):cssv('--c-moa');g.fill();});});
  function upd(){var a=pts(),pl=anti?Math.PI*R:S.parallel(lat,dl),gd=S.gc(a[0],a[1]),mx=anti?90:Math.max.apply(null,S.path(a[0],a[1],180).map(function(p){return p[0];}));
    $('#m3a').textContent=anti?'—':m(pl);$('#m3b').textContent=m(gd);$('#m3c').textContent=anti?'0%':fmt((1-gd/pl)*100,1)+'%';$('#m3d').textContent=anti?'어디로든':fmt(mx,1)+'°';
    U.ins($('#i3'),anti?[['g','적도의 정반대 두 점(대척점)입니다. 북극을 넘든, 남극을 넘든, 비스듬히 가든 모든 큰 원 반 바퀴가 똑같이 '+m(gd)+'. 가장 짧은 길이 끝없이 많아요. 이럴 때 술래는 "어느 쪽으로 출발해도 같다".'],['a','원자료 그림 3의 "끝은 없지만 넓이는 정해진 땅"이 바로 이 모습입니다. 어느 쪽으로 가도 결국 반대편에 닿아요.']]:
      [[lat===0?'a':'g',lat===0?'적도에서는 위도선이 곧 큰 원이라 두 길이 같습니다 ('+m(gd)+').':'위도선 '+m(pl)+' vs 큰 원 '+m(gd)+'. 큰 원은 북쪽으로 휘어 위도 '+fmt(mx,1)+'°까지 올라갔다 내려옵니다.'],
       ['a','오른쪽 평평한 지도에서는 위도선(노랑)이 곧고 큰 원(초록)이 휘어 보입니다. 땅 위에서는 반대로 큰 원이 곧은 길이에요.'+(dl<=20&&lat>0?' 경도 차가 작으면 둘의 차이는 '+fmt((pl-gd)*100,1)+' cm뿐입니다.':'')]]);G.dirty=true;M.dirty=true;}
  rng('r3a','v3a',function(v){return v+'°';},function(v){lat=v;anti=false;upd();});rng('r3b','v3b',function(v){return v+'°';},function(v){dl=v;anti=false;upd();});
  $('#b3anti').onclick=function(){anti=!anti;this.setAttribute('aria-pressed',String(anti));upd();};upd();})();

/* ── ④ 휘어짐 ── */
(function(){var mode='tri',s=90,r=100;
  function tri(){return [[0,0],[0,s],[s,0]];}
  var G=new Globe($('#cv4'),{yaw:45,pitch:30,draw:function(g,G){if(mode==='tri'){var t=tri(),T=S.triAngles(t[0],t[1],t[2]);
      G.ll(S.path(t[0],t[1],60),cssv('--gc'),3);G.ll(S.path(t[1],t[2],60),cssv('--gc'),3);G.ll(S.path(t[2],t[0],60),cssv('--gc'),3);
      G.who('doc',S.xyz(t[0][0],t[0][1]),'박사 '+fmt(T.A,1)+'°',24);G.who('robo',S.xyz(t[1][0],t[1][1]),'주판봇 '+fmt(T.B,1)+'°',24);G.who('asst',S.xyz(t[2][0],t[2][1]),'하루 '+fmt(T.C,1)+'°',24);
      var c=S.latlon(S.xyz(s/3,s/3));G.who('x2',S.xyz(c[0],c[1]),false,18);}
    else{var th=r/R/D,l=[];for(var lo=-180;lo<=180;lo+=4)l.push([90-th,lo]);G.ll(l,cssv('--terrain'),3);G.ll([[90,0],[90-th,0]],cssv('--amber'),2.4);G.who('asst',null,'하루 (원의 중심)',24);}}});
  vbtns($('#vb4'),G);
  var cv4b=$('#cv4b');U.reg(cv4b,function(dt){if(dt>0&&!cv4b._d)return;cv4b._d=false;
    if(mode==='tri'){var pts=[];for(var k=5;k<=90;k++){var t=[[0,0],[0,k],[k,0]];pts.push([k,S.triAngles(t[0],t[1],t[2]).sum]);}var cur=S.triAngles.apply(null,tri()).sum;
      var o=U.plot(cv4b,{xr:[0,90],yr:[170,280],xt:[0,15,30,45,60,75,90],yt:[180,200,220,240,260,280],xf:function(v){return v+'°';},yf:function(v){return v+'°';},xl:'삼각형 크기 s',yl:'각의 합',
        hlines:[{y:180,color:cssv('--muted'),label:'평평한 땅 180°',left:true}],series:[{pts:pts,color:cssv('--gc'),width:2.5}],stamp:'설명용 모형',aria:'삼각형 크기에 따른 각의 합'});
      o.g.beginPath();o.g.arc(o.X(s),o.Y(cur),6,0,7);o.g.fillStyle=cssv('--amber');o.g.fill();}
    else{var f=[],sp=[],sd=[];for(var x=0;x<=300;x+=5){var c=S.circ(x);f.push([x,c.flat]);sp.push([x,c.sphere]);sd.push([x,c.saddle]);}
      var c2=S.circ(r);var o2=U.plot(cv4b,{xr:[0,300],yr:[0,2000],xt:[0,100,200,300],yt:[0,500,1000,1500,2000],xl:'땅 위 반지름 r (m)',yl:'원 둘레 (m)',
        vlines:[{x:r,color:cssv('--amber'),label:'r = '+r+' m'}],series:[{pts:f,color:cssv('--muted'),width:2,name:'평평'},{pts:sp,color:cssv('--terrain'),width:2.5,name:'공'},{pts:sd,color:cssv('--stain'),width:2.5,name:'안장'}],stamp:'설명용 모형',aria:'세 놀이터의 원 둘레'});}});
  function minis(list){$('#mn4').innerHTML=list.map(function(x){return '<div class="mini '+x[0]+'"><span>'+x[1]+'</span><b>'+x[2]+'</b></div>';}).join('');}
  function upd(){if(mode==='tri'){var T=S.triAngles.apply(null,tri());minis([['m','세 각',fmt(T.A,1)+' · '+fmt(T.B,1)+' · '+fmt(T.C,1)],['g','각의 합',fmt(T.sum,2)+'°'],['a','넘친 각',fmt(T.excess,2)+'°'],['r','넓이 = 넘친 각 × R²',Math.round(T.area).toLocaleString('ko-KR')+' m²']]);
      U.ins($('#i4'),[['g','s = '+s+'°: 세 각의 합 '+fmt(T.sum,2)+'°, 넘친 각 '+fmt(T.excess,2)+'° = '+fmt(T.excess*D,4)+'라디안. × 100² = '+fmt(T.area,0)+' m²로 삼각형 넓이와 같습니다.'],['a',s===90?'박사·주판봇은 적도에서 둘 다 북쪽으로 똑바로 걸어 북극의 하루에게서 만납니다. 출발할 때는 나란했는데 만나요. 둥근 땅에는 평행선이 없습니다.':'삼각형이 작을수록 넘친 각이 0에 가까워져 평평한 땅처럼 보입니다.']]);}
    else{var c=S.circ(r);minis([['m','평평한 땅',m(c.flat)],['g','구슬 행성',m(c.sphere)],['r','안장 놀이터',m(c.saddle)],['a','공 ÷ 평평',fmt(c.sphere/c.flat,3)]]);
      U.ins($('#i4'),[['g','하루를 중심으로 땅 위 반지름 '+r+' m 원을 그리면 둘레가 '+m(c.sphere)+'. 평평한 땅(2πr = '+m(c.flat)+')보다 짧습니다. 공 위에서는 원이 바깥으로 갈수록 오므라들어요.'+(r>=300?' r = 300 m면 남극 근처라 둘레가 '+m(c.sphere)+'까지 줄어듭니다.':'')],
        ['a','안장 놀이터에서는 같은 반지름 원의 둘레가 '+m(c.saddle)+'. 바깥으로 갈수록 자리가 폭발적으로 넓어져, 가지가 두 배씩 늘어나는 나무 같은 자료를 담기 좋습니다.']]);}
    G.dirty=true;cv4b._d=true;}
  U.btns($('#tab4'),[['tri','(가) 삼각형 각의 합'],['circ','(나) 세 놀이터의 원 둘레']],mode,function(v){mode=v;$('#ctl4a').hidden=v!=='tri';$('#ctl4b').hidden=v==='tri';upd();});
  rng('r4a','v4a',function(v){return v+'°';},function(v){s=v;upd();});rng('r4b','v4b',function(v){return v+' m';},function(v){r=v;upd();});upd();})();

/* ── ⑤ 찾기 ── */
var SEEK=['asst','robo','doc'];
function circleAround(c,dist){var th=dist/R,a=S.unit(S.xyz(c[0],c[1])),t1=Math.abs(a[2])>0.9?S.unit(S.cross(a,[1,0,0])):S.unit(S.cross(a,[0,0,1])),t2=S.cross(a,t1),o=[];
  for(var i=0;i<=120;i++){var w=i/120*2*Math.PI;o.push([0,1,2].map(function(j){return R*(a[j]*Math.cos(th)+Math.sin(th)*(t1[j]*Math.cos(w)+t2[j]*Math.sin(w)));}));}return o;}
function twoCircles(c1,d1,c2,d2){var a=S.unit(S.xyz(c1[0],c1[1])),b=S.unit(S.xyz(c2[0],c2[1])),g=S.dot(a,b),k1=Math.cos(d1/R),k2=Math.cos(d2/R),al=(k1-k2*g)/(1-g*g),be=(k2-k1*g)/(1-g*g),
  base=[0,1,2].map(function(i){return al*a[i]+be*b[i];}),n=S.cross(a,b),q=1-(al*al+be*be+2*al*be*g);if(q<0)return [];var ga=Math.sqrt(q/(1-g*g));
  return [1,-1].map(function(sg){return S.latlon([0,1,2].map(function(i){return base[i]+sg*ga*n[i];}));});}
window.circleAround=circleAround;
(function(){var hide=P.x3,on=[],dist={};SEEK.forEach(function(k){dist[k]=S.gc(P[k],hide);});
  function cand(){if(on.length===0)return null;if(on.length===1)return 'ring';if(on.length===2)return twoCircles(P[on[0]],dist[on[0]],P[on[1]],dist[on[1]]);return [S.trilat(on.map(function(k){return P[k];}),on.map(function(k){return dist[k];}))];}
  var G=new Globe($('#cv5'),{yaw:80,pitch:15,draw:function(g,G){on.forEach(function(k){G.line(circleAround(P[k],dist[k]),col(k),2.4);});SEEK.forEach(function(k){G.who(k,null,null,24);});
    var c=cand();if(c&&c!=='ring'){c.forEach(function(p){if(on.length===3)G.who('x3',S.xyz(p[0],p[1]),'X3 찾았다!',30);else G.dot(S.xyz(p[0],p[1]),cssv('--amber'),7,'후보 ?');});}}});
  vbtns($('#vb5'),G,[['X3 쪽 보기',function(){G.yaw=110*D;G.pitch=-10*D;}]]);
  function upd(){var c=cand();$('#m5a').textContent=on.length+'개';$('#m5b').textContent=!c?'어디든':c==='ring'?'원 위 어디든':c.length+'곳';
    $('#m5c').textContent=on.length===3?fmt(c[0][0],1)+'°':'—';$('#m5d').textContent=on.length===3?fmt(c[0][1],1)+'°':'—';
    U.ins($('#i5'),[[on.length===3?'g':'a',!c?'위의 단추로 하루·주판봇·박사의 거리 신호를 하나씩 켜 보세요. 신호 = "X3와 몇 m 떨어졌나".':c==='ring'?SHORT[on[0]]+'의 신호 '+m(dist[on[0]])+': X3는 '+SHORT[on[0]]+'를 중심으로 한 이 원 위 어디든 있을 수 있습니다.':
      on.length===2?'원 두 개는 두 곳에서 만납니다: ('+c.map(function(p){return fmt(p[0],1)+'°, '+fmt(p[1],1)+'°';}).join(') 과 (')+'). 하나는 행성 뒤쪽일 수 있으니 돌려 보세요.':'세 원이 (−20°, 120°) 한 점에서 만납니다. X3를 찾았어요! 하루가 푼 것은 일차식 세 개짜리 연립방정식입니다.'],
      ['a','신호: '+SEEK.map(function(k){return SHORT[k]+' '+m(dist[k]);}).join(' · ')]]);G.dirty=true;}
  chips($('#ch5'),SEEK,function(k,b){var i=on.indexOf(k);if(i>=0)on.splice(i,1);else on.push(k);upd();},[],true);upd();})();

/* ── ⑥ 쫓기 ── */
(function(){var mode='flat',st=10,pos=[],timer=null,tgt=S.xyz(P.x3[0],P.x3[1]);
  function reset(){pos=[S.xyz(P.sia[0],P.sia[1])];stopT();upd();}
  function stopT(){if(timer){clearInterval(timer);timer=null;}}
  function step(){if(pos.length>30)return;var p=pos[pos.length-1],q;if(mode==='flat')q=S.stepFlat(p,tgt,st);else if(mode==='ret')q=S.retract(S.stepFlat(p,tgt,st));else q=S.stepGeo(p,tgt,st);pos.push(q);}
  function hgt(p){return Math.hypot(p[0],p[1],p[2])-R;}
  var G=new Globe($('#cv6'),{yaw:18.5,pitch:-28.7,zoom:0.36,draw:function(g,G){G.ll(S.path(P.sia,P.x3,80),'rgba(19,115,58,.35)',1.5);G.who('x3',null,'X3 (멈춰 있음)',26);
    pos.forEach(function(p,i){var h=hgt(p);if(h>0.05)G.raw(S.retract(p),p,'rgba(201,48,44,.6)',1.2,[3,3]);if(i>0)G.raw(pos[i-1],p,cssv(mode==='flat'?'--mapc':mode==='ret'?'--terrain':'--gc'),2.4);G.dot(p,cssv(mode==='flat'?'--mapc':mode==='ret'?'--terrain':'--gc'),i===pos.length-1?5:3);});
    G.who('sia',pos[pos.length-1],'시아',26);}});
  vbtns($('#vb6'),G,[['비스듬히 보기',function(){G.yaw=60*D;G.pitch=30*D;}]]);
  var cvb=$('#cv6b');U.reg(cvb,function(dt){if(dt>0&&!cvb._d)return;cvb._d=false;var curve=pos.map(function(p,i){return [i,hgt(p)];}),
    ideal=[];for(var i=0;i<=20;i++)ideal.push([i,Math.sqrt(R*R+i*st*st)-R]);
    U.plot(cvb,{xr:[0,20],yr:[0,Math.max(10,Math.sqrt(R*R+20*400)-R)],xt:[0,5,10,15,20],yt:[0,5,10,15,20],xl:'걸음 수',yl:'땅에서 높이 (m)',
      series:[{pts:ideal,color:'rgba(201,48,44,.35)',width:1.5,dash:[4,4],name:'평평하게만 (예상)'},{pts:curve,color:cssv(mode==='flat'?'--mapc':mode==='ret'?'--terrain':'--gc'),width:2.6,dots:3}],stamp:'설명용 모형',aria:'걸음 수에 따른 땅에서의 높이'});});
  function upd(){var p=pos[pos.length-1],n=pos.length-1,h=hgt(p),rem=S.dist3(p,tgt),last=n?S.dist3(pos[n-1],p):0;
    $('#m6a').textContent=n+'걸음';$('#m6b').textContent=m(h,2);$('#m6c').textContent=m(rem);$('#m6d').textContent=n?m(last,3):'—';
    U.ins($('#i6'),[[mode==='flat'&&n?'r':'g',mode==='flat'?(n?'판 위로만 '+n+'걸음: 중심에서 '+m(R+h,2)+', 땅에서 '+m(h,2)+' 떠 있습니다. 예상값 √(100² + '+n+' × '+st+'²) − 100 = '+m(Math.sqrt(R*R+n*st*st)-R,2)+'와 같아요.':'"한 걸음"이나 "20걸음"을 눌러 보세요. 판 위로만 걸으면 어떻게 될까요?'):
      mode==='ret'?'판 위로 한 걸음 + 붙이기: 높이는 늘 0. 한 걸음에 땅 위로 실제 간 거리는 100 × tan⁻¹('+st+' ÷ 100) = '+m(R*Math.atan(st/R),3)+'로 '+st+' m보다 조금 짧습니다.':'큰 원 걸음: 큰 원을 따라 정확히 '+st+' m씩 갑니다. 높이 0, 가장 정확하지만 cos·sin 계산이 한 번 더 듭니다.'],
      ['a','X3까지 땅 위 거리는 처음 '+m(S.gc(P.sia,P.x3))+'. 20걸음 뒤 남은 거리: 평평+붙이기 '+m(S.gc(P.sia,P.x3)-20*R*Math.atan(st/R))+' · 큰 원 '+m(S.gc(P.sia,P.x3)-20*st)+'.']]);G.dirty=true;cvb._d=true;}
  U.btns($('#tab6'),[['flat','평평하게만'],['ret','평평 + 땅에 붙이기'],['geo','큰 원 걸음']],mode,function(v){mode=v;reset();});
  rng('r6','v6',function(v){return v+' m';},function(v){st=v;reset();});
  $('#b6one').onclick=function(){stopT();step();upd();};
  $('#b6all').onclick=function(){stopT();if(U.reduce){while(pos.length<21)step();upd();return;}timer=setInterval(function(){if(pos.length>=21){stopT();return;}step();upd();},120);};
  $('#b6r').onclick=reset;reset();})();

/* ── 대결 ── */
var DU={from:P.sia,vp:1.5,ve:1,brg:90};
function duelRun(){var E=S.runner(P.x3[0],P.x3[1],DU.brg,DU.ve);return {pure:S.chaseE(DU.from,E,DU.vp,'pure',600),lead:S.chaseE(DU.from,E,DU.vp,'lead',600)};}
var DR=duelRun();$('#kd').textContent=fmt(DR.pure.t,1)+'초 vs '+fmt(DR.lead.t,1)+'초';
(function(){var anim=1,G=new Globe($('#cvd'),{yaw:60,pitch:5,zoom:0.38,draw:function(g,G){var a=DR.pure,b=DR.lead,mL=Math.max(a.trail.length,b.trail.length),nA=Math.min(a.trail.length,Math.max(1,Math.round(mL*anim))),nB=Math.min(b.trail.length,Math.max(1,Math.round(mL*anim)));
    G.line(a.et.slice(0,nA),cssv('--c-x'),2,true);G.line(b.et.slice(0,nB),cssv('--c-x'),2,true);G.line(a.trail.slice(0,nA),cssv('--c-fly'),2.8);G.line(b.trail.slice(0,nB),cssv('--c-robo'),2.8);
    G.who('fly',a.trail[nA-1],'초파리',24);G.who('robo',b.trail[nB-1],'주판봇',24);G.who('x3',a.et[nA-1],false,20);G.who('x3',b.et[nB-1],false,20);
    U.label(g,12,20,'초파리 '+fmt(Math.min(a.t,(nA-1)),0)+'초'+(nA>=a.trail.length?' · 잡음':''),cssv('--c-fly'));U.label(g,12,42,'주판봇 '+fmt(Math.min(b.t,(nB-1)),0)+'초'+(nB>=b.trail.length?' · 잡음':''),cssv('--c-robo'));}});
  vbtns($('#vbd'),G);
  var timer=null;
  U.Duel({el:'#duel',run:function(){return DR;},show:function(r,pred){anim=U.reduce?1:0;if(timer)clearInterval(timer);if(!U.reduce)timer=setInterval(function(){anim=Math.min(1,anim+0.008);G.dirty=true;if(anim>=1)clearInterval(timer);},50);G.dirty=true;setTimeout(function(){U.drawAll();},30);
      var mx=Math.max(r.pure.t,r.lead.t);$('#d-vf').textContent=fmt(r.pure.t,1)+'초';$('#d-vr').textContent=fmt(r.lead.t,1)+'초';$('#d-bf').style.width=(r.pure.t/mx*100)+'%';$('#d-br').style.width=(r.lead.t/mx*100)+'%';
      var robo=r.lead.t<r.pure.t;U.setMood($('#d-fly'),robo?'fly_e02':'fly_e12');U.setMood($('#d-robo'),robo?'robo_e12':'robo_e02');
      $('#d-say').innerHTML=[U.say('asst','asst_e01','보이는 곳 쫓기는 '+fmt(r.pure.t,1)+'초, 앞질러 가기는 '+fmt(r.lead.t,1)+'초에 잡았어요. 앞질러 가기가 '+fmt(r.pure.t-r.lead.t,1)+'초 빨라요.'),
        U.say('doc','doc_e10','갈 곳을 계산할 수 있으면 앞질러 가는 편이 빠르다. 주판봇 승.',true),
        U.say('fly','fly_e02','…X3가 옆으로 곧게 달리는 동안엔 내가 늘 뒤를 쫓았네. 인정. 그래도 X3가 방향을 바꾸면 어떨지는 관제실에서 확인해 봐.')].join('');
      $('#d-score').textContent='승자: 주판봇 (걸린 시간 '+fmt(r.lead.t,1)+'초 < '+fmt(r.pure.t,1)+'초)';$('#d-pred').textContent=pred?(pred==='robo'?'예측 적중!':'예측 빗나감 — 계산이 앞을 볼 수 있을 때의 힘이에요'):'예측 없이 결과를 봤어요';},
    reset:function(){U.setMood($('#d-fly'),'fly_e09');U.setMood($('#d-robo'),'robo_e16');}});})();

/* ── 실전 연습장: 북극 관제실 ── */
(function(){var tab='tbl',PASS={m1:false,m2:false,m3:false},touched={tbl:false,hide:false,run:false};
  var pairs=[];for(var i=0;i<ORDER.length;i++)for(var j=i+1;j<ORDER.length;j++){var a=ORDER[i],b=ORDER[j];pairs.push({a:a,b:b,md:S.mapd(P[a],P[b]),gd:S.gc(P[a],P[b])});}
  var maxG=pairs.reduce(function(x,y){return y.gd>x.gd?y:x;}),maxM=pairs.reduce(function(x,y){return y.md>x.md?y:x;});
  var t0=performance.now(),rep=2000;for(var k=0;k<rep;k++)for(var q=0;q<pairs.length;q++)S.gc(P[pairs[q].a],P[pairs[q].b]);var tPer=(performance.now()-t0)/rep;
  var sel=null,sortBy='md',HIDE=[35,150],H={lat:10,lon:60},HD={};SEEK.forEach(function(k){HD[k]=S.gc(P[k],HIDE);});
  var RUN={vr:1.5,strat:'lead',ev:'side'},RES=null,ZIG=null;
  function evader(kind){if(kind==='zig'){if(!ZIG)ZIG=S.zigzag(P.x3[0],P.x3[1],90,1,15,60,900);return ZIG;}return S.runner(P.x3[0],P.x3[1],kind==='side'?90:S.awayBearing(P.x3,P.sia),1);}
  function runSim(){var E=evader(RUN.ev);RES={me:S.chaseE(P.sia,E,RUN.vr,RUN.strat,600),other:S.chaseE(P.sia,E,RUN.vr,RUN.strat==='lead'?'pure':'lead',600)};}
  var G=new Globe($('#cv7'),{yaw:30,pitch:30,zoom:0.38,draw:function(g,G){
    if(tab==='tbl'){ORDER.forEach(function(k){G.who(k,null,null,20);});if(sel){G.raw(S.xyz(P[sel.a][0],P[sel.a][1]),S.xyz(P[sel.b][0],P[sel.b][1]),cssv('--chord'),1.6,[5,4]);G.ll(S.path(P[sel.a],P[sel.b],80),cssv('--gc'),3.2);}}
    else if(tab==='hide'){SEEK.forEach(function(k){G.line(circleAround(P[k],HD[k]),col(k),2.2);G.who(k,null,null,22);});G.dot(S.xyz(H.lat,H.lon),cssv('--amber'),7,'내 추측');if(PASS.m2)G.who('x3',S.xyz(HIDE[0],HIDE[1]),'X3',26);}
    else if(RES){var a=RES.me;G.line(a.et,cssv('--c-x'),2,true);G.line(a.trail,RUN.strat==='lead'?cssv('--c-robo'):cssv('--c-fly'),2.8);G.who('sia',a.trail[a.trail.length-1],'술래',24);G.who('x3',a.et[a.et.length-1],'X3',22);}}});
  vbtns($('#vb7'),G);
  var cvb=$('#cv7b');U.reg(cvb,function(dt){if(dt>0&&!cvb._d)return;cvb._d=false;
    if(tab==='tbl'){var o=U.plot(cvb,{xr:[0,360],yr:[0,360],xt:[0,100,200,300],yt:[0,100,200,300],xl:'지도 위 자 (m)',yl:'땅 위 최단 (m)',series:[{pts:[[0,0],[340,340]],color:cssv('--muted'),width:1,dash:[4,4],name:'같으면 이 선'}],hlines:[{y:Math.PI*R,color:cssv('--amber'),label:'반 바퀴 314.2 m',left:true}],stamp:'예시값',aria:'36쌍의 지도 위 자와 땅 위 최단 거리 산점도'});
      pairs.forEach(function(p){o.g.beginPath();o.g.arc(o.X(p.md),o.Y(p.gd),p===sel?7:4,0,7);o.g.fillStyle=p===sel?cssv('--amber'):'rgba(30,85,200,.55)';o.g.fill();});}
    else if(tab==='hide'){var e=SEEK.map(function(k){return Math.abs(S.gc(P[k],[H.lat,H.lon])-HD[k]);});var R2=U.setup(cvb),g=R2.g,w=R2.w,h=R2.h,mx=Math.max(20,Math.max.apply(null,e));
      g.font='600 13px '+cssv('--font');SEEK.forEach(function(k,i){var y=40+i*((h-70)/3),bw=(w-150)*Math.min(1,e[i]/mx);g.fillStyle=col(k);g.fillText(SHORT[k]+' 원과 어긋남',12,y+12);g.fillStyle='#e3e8f0';g.fillRect(12,y+20,w-150,16);g.fillStyle=col(k);g.fillRect(12,y+20,bw,16);g.fillStyle=cssv('--text');g.fillText(m(e[i]),w-130,y+33);});
      g.fillStyle=cssv('--muted');g.font='12px '+cssv('--font');g.fillText('세 막대가 모두 0에 가까우면 세 원이 만나는 곳입니다.',12,h-10);U.stamp(g,w,'예시값');}
    else if(RES){var a=RES.me.gaps,b=RES.other.gaps,mx2=Math.max(a[0][1],b[0][1]);U.plot(cvb,{xr:[0,600],yr:[0,Math.ceil(mx2/50)*50],xt:[0,150,300,450,600],yt:[0,100,200,300],xl:'시간 (초)',yl:'술래–X3 거리 (m)',
      series:[{pts:b,color:'rgba(91,104,116,.55)',width:1.6,dash:[4,4],name:RUN.strat==='lead'?'보이는 곳 쫓기':'앞질러 가기'},{pts:a,color:RUN.strat==='lead'?cssv('--c-robo'):cssv('--c-fly'),width:2.6,name:RUN.strat==='lead'?'앞질러 가기 (나)':'보이는 곳 쫓기 (나)'}],stamp:'설명용 모형',aria:'시간에 따른 술래와 X3 사이 거리'});}});
  var MIS=[['m1','거리표','<b>함정 찾기</b> — 36쌍 중 <b>실제로</b> 가장 먼 짝을 표에서 골라 보세요.','지도 자 순으로 1등인 짝을 고르면 틀립니다. 정렬을 바꿔 보세요.'],
    ['m2','숨은 사람','<b>가장 그럴듯한 곳</b> — 추측 점을 세 원이 만나는 곳으로 옮겨, X3에게서 2 m 안으로.','세 막대(원과 어긋남)가 모두 0에 가까워지게 위도·경도를 조금씩.'],
    ['m3','쫓기','<b>조건 바꾸기</b> — 술래 속도 1.0배(X3와 같은 속도)에서, 곧게 달리는 X3(옆으로 또는 멀어지게)를 600초 안에 잡아 보세요.','보이는 곳 쫓기로는 거리가 줄지 않습니다. 둥근 땅에서 곧게 달리면 어디로 가게 될까요?']];
  function drawMis(){$('#mis7').innerHTML=MIS.map(function(x){return '<li class="'+(PASS[x[0]]?'pass':'')+'"><span class="ck">'+(PASS[x[0]]?'✓':'')+'</span><div>['+x[1]+'] '+x[2]+'<small>'+(PASS[x[0]]?'통과!':'힌트: '+x[3])+'</small></div></li>';}).join('');}
  function minis(l){$('#mn7').innerHTML=l.map(function(x){return '<div class="mini '+x[0]+'"><span>'+x[1]+'</span><b'+(x[3]?' style="font-size:16px"':'')+'>'+x[2]+'</b></div>';}).join('');}
  function says(l){$('#say7').innerHTML=l.map(function(x,i){return U.say(x[0],x[1],x[2],i%2===1);}).join('');}
  function ctrl(){var c=$('#c7');
    if(tab==='tbl'){c.innerHTML='<div class="group"><span class="glabel">정렬</span><span id="srt"></span></div>';U.btns($('#srt'),[['md','지도 위 자가 먼 순'],['gd','땅 위 최단이 먼 순 (하루 계산)']],sortBy,function(v){sortBy=v;touched.tbl=true;upd();});}
    else if(tab==='hide'){c.innerHTML='<div class="group"><label class="glabel" for="r7a">추측 위도</label><input type="range" id="r7a" min="-90" max="90" step="0.5" value="'+H.lat+'"><span class="val" id="v7a"></span></div><div class="group"><label class="glabel" for="r7b">추측 경도</label><input type="range" id="r7b" min="-180" max="180" step="0.5" value="'+H.lon+'"><span class="val" id="v7b"></span></div><div class="group"><button class="bt" type="button" id="b7ai">하루에게 맡기기 (AI 계산)</button></div>';
      rng('r7a','v7a',function(v){return v+'°';},function(v){H.lat=v;touched.hide=true;upd();});rng('r7b','v7b',function(v){return v+'°';},function(v){H.lon=v;touched.hide=true;upd();});
      $('#b7ai').onclick=function(){var t=performance.now(),p=S.trilat(SEEK.map(function(k){return P[k];}),SEEK.map(function(k){return HD[k];}));H.aiMs=performance.now()-t;H.lat=Math.round(p[0]*2)/2;H.lon=Math.round(p[1]*2)/2;setR('r7a','v7a',H.lat,function(v){return v+'°';});setR('r7b','v7b',H.lon,function(v){return v+'°';});touched.hide=true;H.ai=true;upd();};}
    else{c.innerHTML='<div class="group"><label class="glabel" for="r7c">술래 속도 (X3의 몇 배)</label><input type="range" id="r7c" min="1" max="2" step="0.1" value="'+RUN.vr+'"><span class="val" id="v7c"></span></div><div class="group"><span class="glabel">겨냥</span><span id="b7s"></span></div><div class="group"><span class="glabel">X3 달리기</span><span id="b7e"></span></div>';
      rng('r7c','v7c',function(v){return fmt(v,1)+'배';},function(v){RUN.vr=Math.round(v*10)/10;touched.run=true;runSim();upd();});
      U.btns($('#b7s'),[['pure','보이는 곳 쫓기'],['lead','앞질러 가기']],RUN.strat,function(v){RUN.strat=v;touched.run=true;runSim();upd();});
      U.btns($('#b7e'),[['side','옆으로 곧게'],['away','멀어지게 곧게'],['zig','지그재그']],RUN.ev,function(v){RUN.ev=v;touched.run=true;runSim();upd();});}}
  function upd(){
    if(tab==='tbl'){var list=pairs.slice().sort(function(x,y){return y[sortBy]-x[sortBy];});
      $('#x7').innerHTML='<div class="tblwrap" style="max-height:300px;overflow:auto;margin:8px 0"><table class="cmp num pairtbl"><thead><tr><th>짝</th><th>지도 위 자</th><th>땅 위 최단</th><th>지도 ÷ 실제</th></tr></thead><tbody>'+list.map(function(p){var id=pairs.indexOf(p);return '<tr tabindex="0" data-i="'+id+'"'+(p===sel?' class="sel"':'')+'><td>'+SHORT[p.a]+' – '+SHORT[p.b]+'</td><td>'+m(p.md)+'</td><td>'+m(p.gd)+'</td><td>'+fmt(p.md/p.gd,2)+'</td></tr>';}).join('')+'</tbody></table></div>';
      $$('#x7 tr[data-i]').forEach(function(tr){function pick(){sel=pairs[+tr.dataset.i];touched.tbl=true;if(sel===maxG)PASS.m1=true;upd();}tr.onclick=pick;tr.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();}};});
      minis([['r','고른 짝 · 지도 위 자',sel?m(sel.md):'—'],['g','고른 짝 · 땅 위 최단',sel?m(sel.gd):'—'],['m','하루의 36쌍 계산 시간',fmt(tPer*1000,1)+' µs',1],['a','지도로 가장 먼 짝',SHORT[maxM.a]+' – '+SHORT[maxM.b],1]]);
      says(!sel?[['robo','robo_e16','지도 자로 1등인 박사–X1이 제일 먼 짝이지! 340.3 m야.'],['fly','fly_e09','지도 ÷ 실제 열을 봐. 1보다 한참 큰 짝이 있지?']]:
        sel===maxG?[['doc','doc_e10','맞습니다. 실제로 가장 먼 짝은 '+SHORT[sel.a]+'–'+SHORT[sel.b]+' '+m(sel.gd)+'. 지도로 1등이던 박사–X1은 실제 '+m(maxM.gd)+'입니다.'],['asst','asst_e01','36쌍을 '+fmt(tPer*1000,1)+'마이크로초에 다시 계산했어요. 손으로 한 쌍 하는 동안 수백만 번이에요.']]:
        sel===maxM?[['robo','robo_e14','어라, 지도로 1등이었는데 실제로는 '+m(sel.gd)+'뿐이네…'],['fly','fly_e07','X1이 북극 너머라 지도에서만 멀어. 땅 위 최단 순으로 정렬해 봐.']]:
        [['asst','asst_e10',SHORT[sel.a]+'–'+SHORT[sel.b]+': 지도 '+m(sel.md)+', 실제 '+m(sel.gd)+'.'],['robo','robo_e07','더 먼 짝이 있을걸? 정렬을 바꿔 보자.']]);}
    else if(tab==='hide'){$('#x7').innerHTML='';var e=SEEK.map(function(k){return Math.abs(S.gc(P[k],[H.lat,H.lon])-HD[k]);}),tot=e[0]+e[1]+e[2],err=S.gc([H.lat,H.lon],HIDE);if(touched.hide&&err<=2)PASS.m2=true;
      minis([['a','신호 (하루 · 주판봇 · 박사)',SEEK.map(function(k){return fmt(HD[k],1);}).join(' · ')+' m',1],['m','어긋남 합계',m(tot)],['g','추측 자리',fmt(H.lat,1)+'°, '+fmt(H.lon,1)+'°',1],['r','결과',PASS.m2?'X3 발견!':'아직',1]]);
      says(PASS.m2?[['doc','doc_e10','세 원이 만나는 ('+HIDE[0]+'°, '+HIDE[1]+'°)에서 X3를 찾았습니다.'],['asst','asst_e19',H.ai?'연립방정식을 푸는 데 '+fmt((H.aiMs||0)*1000,0)+'마이크로초 걸렸어요. 슬라이더로 찾을 때와 비교해 보세요.':'손으로 찾았네요! 같은 일을 저는 연립방정식 한 번으로 풀어요. "하루에게 맡기기"도 눌러 보세요.']]:
        [['moa','moa_e09','막대 셋이 동시에 줄어드는 쪽으로 조금씩 옮겨 볼게요.'],['robo','robo_e16','하루한테 맡기면 한 번에 끝나. 그래도 먼저 손으로 해 봐야 고마운 줄 알지!']]);}
    else{if(!RES)runSim();var me=RES.me,ot=RES.other;$('#x7').innerHTML='';if(touched.run&&RUN.vr===1&&RUN.ev!=='zig'&&me.caught)PASS.m3=true;
      minis([[RUN.strat==='lead'?'g':'r','나의 결과',me.caught?fmt(me.t,1)+'초에 잡음':'600초 안에 못 잡음',1],['m','다른 겨냥이었다면',ot.caught?fmt(ot.t,1)+'초':'못 잡음',1],['a','차이',me.caught&&ot.caught?fmt(Math.abs(me.t-ot.t),1)+'초':'—'],['r','설정',fmt(RUN.vr,1)+'배 · '+{side:'옆으로 곧게',away:'멀어지게 곧게',zig:'지그재그'}[RUN.ev],1]]);
      var L=[];if(RUN.vr===1&&RUN.strat==='pure'&&RUN.ev!=='zig')L=[['fly','fly_e04','같은 속도로 뒤만 쫓으면 거리가 안 줄어. 평평한 땅이면 여기서 끝이지.'],['doc','doc_e09','그런데 여기는 둥근 땅이에요. X3가 큰 원을 따라 곧게 달리면 멀어지기만 할 수 없고, 언젠가 다시 이쪽으로 다가옵니다. 멀어지게 달리면 정반대 점(대척점)을 지나 돌아오죠. 앞질러 가기로 바꿔 보세요.']];
      else if(RUN.vr===1&&me.caught&&RUN.ev!=='zig')L=[['asst','asst_e24','같은 속도인데 잡았어요! X3가 큰 원을 따라 다시 다가오는 길목으로 미리 갔어요.'],['doc','doc_e16','끝은 없지만 넓이는 정해진 땅이라 가능한 일입니다. 평평한 땅이었다면 같은 속도로는 못 잡아요.']];
      else if(RUN.ev==='zig')L=[['fly','fly_e10','지그재그면 예측이 자꾸 빗나가. 앞질러 가기의 이점이 '+(me.caught&&ot.caught?fmt(Math.abs(me.t-ot.t),1)+'초':'')+'로 줄었지?'],['robo','robo_e15','…예측은 "곧게 달린다"는 가정에 투자한 거였구나. 가정이 깨지면 수익도 준다.']];
      else L=[['robo','robo_e12','앞질러 가기면 늘 이긴다! 예측에 올인!'],['fly','fly_e09','속도를 2.0배로 올려 봐. 차이가 커져, 줄어?'],['asst','asst_e10','지금 설정에서 나는 '+(me.caught?fmt(me.t,1)+'초':'못 잡음')+', 다른 겨냥은 '+(ot.caught?fmt(ot.t,1)+'초':'못 잡음')+'예요.']];
      says(L);}
    drawMis();G.dirty=true;cvb._d=true;}
  var DESC={tbl:'아홉 명 36쌍의 거리표입니다. 초록 조작(데이터)은 정렬 기준, 파란 결정은 "어느 짝을 고를까". 행성 그림에 고른 짝의 큰 원이 그려집니다.',hide:'X3가 새 자리로 숨었습니다. 하루·주판봇·박사의 거리 신호(원 세 개)를 보고, 추측 점을 원들이 만나는 곳으로 옮기세요.',run:'술래(시아 자리 출발)가 달리는 X3를 쫓습니다. 환경 조건(X3가 달리는 방식)과 내 결정(속도·겨냥)을 바꿔 보세요. 0.1초 간격, 2 m 안이면 잡힘.'};
  U.btns($('#tab7'),[['tbl','거리표'],['hide','숨은 사람'],['run','쫓기']],tab,function(v){tab=v;$('#desc7').textContent=DESC[v];$('#pt7').textContent='상황 — '+{tbl:'거리표: 36쌍을 다시 매기기',hide:'숨은 사람: 원 세 개가 만나는 곳',run:'쫓기: 같은 속도에서도 잡을 수 있을까'}[v];ctrl();upd();});
  $('#desc7').textContent=DESC[tab];$('#pt7').textContent='상황 — 거리표: 36쌍을 다시 매기기';ctrl();upd();
  window.__lab7={set:function(o){if(o.tab){tab=o.tab;ctrl();}if(o.sel!=null){sel=pairs[o.sel];touched.tbl=true;if(sel===maxG)PASS.m1=true;}if(o.lat!=null){H.lat=o.lat;H.lon=o.lon;touched.hide=true;}if(o.vr!=null){RUN.vr=o.vr;RUN.strat=o.strat;RUN.ev=o.ev;touched.run=true;runSim();}upd();return {PASS:PASS,res:RES?{me:RES.me.caught?RES.me.t:null,other:RES.other.caught?RES.other.t:null}:null};},pairs:pairs,maxG:pairs.indexOf(maxG),maxM:pairs.indexOf(maxM)};})();

/* ── 조수 하루의 3차원 실험실 ── */
if(window.HARU_SPECS)HARU_SPECS();

/* ── 용어·퀴즈 ── */
U.Gloss({
 '위도':['위도 (latitude, φ)','기하','적도에서 북쪽(+)·남쪽(−)으로 몇 도인가. 극에서 ±90°.'],
 '경도':['경도 (longitude, λ)','기하','기준선에서 동쪽(+)·서쪽(−)으로 몇 도인가. 극에서는 모든 경도가 한 점에 모인다.'],
 '중심각':['중심각 (θ)','기하','행성 중심에서 두 점을 바라본 각. 땅 위 거리 = 반지름 × 중심각(라디안).'],
 '큰 원':['큰 원 (대원, great circle)','기하','행성 중심을 지나는 평면이 땅을 자른 원. 둥근 땅의 곧은 길이자 가장 짧은 길.'],
 '대척점':['대척점 (antipode)','기하','행성의 정반대 쪽 점. 두 점 사이 가장 짧은 길이 끝없이 많다.'],
 '등장방형 지도':['등장방형 지도 (equirectangular)','지도','위도·경도를 그대로 가로세로 눈금으로 편 지도. 극 쪽으로 갈수록 가로가 늘어난다.'],
 '넘친 각':['넘친 각 (구면 잉여, spherical excess)','기하','삼각형 세 각의 합 − 180°. 공 위에서는 넘친 각(라디안) × R² = 삼각형 넓이.'],
 '삼변측량':['삼변측량 (trilateration)','측위','기준점 여럿까지의 거리를 겹쳐 자리를 정하는 방법. GPS의 바탕.'],
 '접평면':['접평면 (tangent plane)','기하','곡면의 한 점에 살짝 닿는 평평한 판. 그 위에서는 평평한 계산을 쓸 수 있다.'],
 '코사인 유사도':['코사인 유사도 (cosine similarity)','AI','두 화살표 사이 각의 cos 값. 길이 1로 맞춘 화살표에서는 곱해 더한 값(내적)과 같다.'],
 '임베딩':['임베딩 (embedding)','AI','문장·그림 같은 자료를 숫자 화살표로 바꾼 것. 가까운 뜻은 가까운 화살표가 된다.'],
 '리만 최적화':['리만 최적화 (Riemannian optimization)','AI','조건이 있는 휘어진 공간 위에서 최적값을 찾는 방법. 접평면 한 걸음 + 다시 붙이기를 되풀이한다.']
},['위도','경도','중심각','큰 원','대척점','등장방형 지도','넘친 각','삼변측량','접평면','코사인 유사도','임베딩']);
U.Study({quiz:{
 l1:[{q:'위도 0°, 경도 90°(주판봇 자리)의 3차원 좌표는?',o:['(0, 100, 0)','(100, 0, 0)','(0, 0, 100)'],a:0,why:'cos 0° = 1이라 옆 몫이 100 전부, 그것을 경도 90°로 나누면 x = 100 × cos 90° = 0, y = 100 × sin 90° = 100, 높이 z = 0.',hint:'x = R cos φ cos λ, y = R cos φ sin λ, z = R sin φ.'},
     {q:'북극(위도 90°)에서 경도를 0°에서 180°로 바꾸면 자리는?',o:['그대로다','반 바퀴 옮겨 간다','남극으로 간다'],a:0,why:'cos 90° = 0이라 x = y = 0, z = 100. 극에서는 경도가 무엇이든 같은 한 점입니다.',hint:'슬라이더로 위도 90°를 두고 경도를 움직여 보세요.'}],
 l2:[{q:'반지름 100 m 행성에서 중심각이 90°인 두 사람의 땅 위 최단 거리는? (π ≈ 3.14)',o:['약 157 m','약 141 m','90 m'],a:0,why:'90° = π/2 ≈ 1.571라디안, 100 × 1.571 = 157.1 m. 141.4 m는 땅속 직선(현) 2 × 100 × sin 45°입니다.',hint:'땅 위 거리 = R × θ(라디안).'},
     {q:'주판봇이 지도 위 자로 "시아에게 가장 가까운 사람은 X2"라고 했다. 가장 먼저 의심할 것은?',o:['위도가 높을수록 지도 가로가 늘어난다는 점','시아의 위치 입력','X2의 속도'],a:0,why:'위도 60° 줄의 한 바퀴는 적도의 절반인데 지도에서는 같은 폭으로 그려집니다. 실제로는 X1이 78.5 m로 더 가깝습니다.',hint:'AI 판단 코너의 질문 1.'}],
 l3:[{q:'위도 60°, 경도 차 180°의 두 점. 큰 원 길은 어디를 지나나?',o:['북극','적도','위도 60° 선'],a:0,why:'두 점이 경도 0°·180° 같은 큰 원 위에 있어 북극을 넘는 길(중심각 60°, 104.7 m)이 가장 짧습니다.',hint:'③의 "큰 원이 닿는 가장 북쪽" 숫자.'},
     {q:'평평한 지도에서 큰 원 항로가 북쪽으로 휜 곡선으로 보이는 이유는?',o:['둥근 땅을 펴면서 북쪽이 가로로 늘어났기 때문','비행기가 바람을 피해서','큰 원이 실제로 더 길어서'],a:0,why:'땅 위에서는 큰 원이 곧은 길입니다. 휘어 보이는 것은 지도를 펴는 방식 때문이에요.',hint:'③ 오른쪽 평평한 지도.'}],
 l4:[{q:'구슬 행성에서 세 각이 모두 90°인 삼각형의 넓이는? (R = 100 m)',o:['약 15,708 m²','5,000 m²','0 m²'],a:0,why:'넘친 각 = 270° − 180° = 90° = 1.571라디안, × 100² = 15,708 m². 행성 겉넓이의 8분의 1입니다.',hint:'넓이 = 넘친 각(라디안) × R².'},
     {q:'안장 놀이터에서 같은 반지름 원의 둘레가 평평한 땅보다 긴 것이 AI에 쓸모 있는 이유는?',o:['바깥으로 갈수록 자리가 많아 가지가 늘어나는 자료를 담기 좋다','계산이 더 빠르다','지도 그리기가 쉽다'],a:0,why:'가지가 두 배씩 늘어나는 나무 구조를 적은 차원에 덜 찌그러지게 담을 수 있다는 연구가 있습니다[7].',hint:'④ (나) 원 둘레와 AI 상자.'}],
 l5:[{q:'거리 신호 두 개만 켰을 때 X3가 있을 수 있는 곳은 보통 몇 곳?',o:['두 곳','한 곳','원 위 어디든'],a:0,why:'원 두 개는 보통 두 점에서 만납니다. 세 번째 신호가 둘 중 하나를 고릅니다.',hint:'⑤ 패널에서 신호를 두 개만 켜 보세요.'},
     {q:'실제 GPS가 위성을 넷 이상 쓰는 가장 큰 이유는?',o:['휴대폰 시계의 오차까지 함께 풀어야 해서','위성이 서로 가려서','지구가 평평해서'],a:0,why:'거리는 신호가 걸린 시간으로 재는데, 수신기 시계가 조금만 틀려도 거리가 크게 틀립니다. 그 오차를 네 번째 미지수로 함께 풉니다[5][6].',hint:'⑤ 일상으로 치면.'}],
 l6:[{q:'판 위로만 10 m씩 20걸음 걸으면 중심에서 거리는? (R = 100 m)',o:['약 109.5 m','100 m','120 m'],a:0,why:'한 걸음마다 거리 제곱이 10² = 100씩 늘어 √(10,000 + 2,000) ≈ 109.54 m. 땅에서 9.5 m 떠 있습니다.',hint:'피타고라스: 판 위 걸음은 반지름과 직각.'},
     {q:'길이 1로 맞춘 두 임베딩 (0.6, 0.8, 0)과 (0.8, 0.6, 0)의 코사인 유사도는?',o:['0.96','0.48','1.4'],a:0,why:'0.6 × 0.8 + 0.8 × 0.6 + 0 = 0.96 = cos 16.26°. 1에 가까울수록 뜻이 가깝습니다.',hint:'길이 1이면 곱해 더한 값 = cos(사이각).'}],
 duel:[{q:'대결에서 "앞질러 가기"가 이긴 조건으로 가장 알맞은 것은?',o:['X3가 방향을 바꾸지 않고 곧게 달렸다','술래가 X3보다 느렸다','땅이 평평했다'],a:0,why:'예측은 "곧게 달린다"는 가정 위의 계산입니다. 관제실 쫓기에서 지그재그로 바꾸면 이점이 줄어듭니다.',hint:'대결 조건 상자.'}]
}});
U.start();
})();
