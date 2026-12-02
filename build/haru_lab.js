/* ── 조수 하루의 3차원 실험실: 하루가 시범 → 시아·모아가 따라 해 보기 (단계마다 하나) ── */
(function(){
'use strict';
var $=U.$,$$=U.$$,fmt=U.fmt,cssv=U.cssv,S=SM,R=SM.R,D=SM.D;
var NAME={asst:'조수 하루',sia:'인턴 시아',moa:'인턴 모아',doc:'박사'};
var AX=[[[1,0,0],'x','#c9302c'],[[0,1,0],'y','#13733a'],[[0,0,1],'z','#1e55c8']];
function arrow(G,a,b,c,w,lab){var g=G.g,p=G.P(a),q=G.P(b);g.strokeStyle=c;g.lineWidth=w||2.4;g.setLineDash([]);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke();
  var ang=Math.atan2(q[1]-p[1],q[0]-p[0]);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0]-9*Math.cos(ang-0.4),q[1]-9*Math.sin(ang-0.4));g.lineTo(q[0]-9*Math.cos(ang+0.4),q[1]-9*Math.sin(ang+0.4));g.closePath();g.fillStyle=c;g.fill();
  if(lab)U.label(g,q[0]+6,q[1]-4,lab,c);}
function axes(G){AX.forEach(function(a){arrow(G,[0,0,0],a[0].map(function(v){return v*R*1.32;}),a[1]==='x'?'rgba(201,48,44,.75)':a[1]==='y'?'rgba(19,115,58,.75)':'rgba(30,85,200,.75)',1.6,a[1]);});
  var o=G.P([0,0,0]);G.g.beginPath();G.g.arc(o[0],o[1],3,0,7);G.g.fillStyle='#16212b';G.g.fill();}
function drop(G,v,c){/* 점에서 xy 바닥으로 내린 선과 바닥 위 x·y 선: 좌표 세 개가 보이게 */
  G.raw(v,[v[0],v[1],0],c||'rgba(22,33,43,.45)',1.2,[4,3]);G.raw([v[0],0,0],[v[0],v[1],0],'rgba(19,115,58,.55)',1.2,[4,3]);G.raw([0,v[1],0],[v[0],v[1],0],'rgba(201,48,44,.55)',1.2,[4,3]);}
var LABS=[];
window.HaruLab=function(id,spec){var host=$('#'+id);if(!host)return;var st={i:0,pass:{sia:false,moa:false},touched:{},miss:{sia:0,moa:0}};LABS.push({id:id,spec:spec,st:st,check:null});var me=LABS[LABS.length-1];
  host.className='hlab';
  host.innerHTML='<div class="hl-head"><span class="hl-kick">조수 하루의 3차원 실험실 · 실험 0'+spec.no+' · 실험대 '+spec.bench+'</span><h3>'+spec.title+'</h3><p>'+spec.lead+'</p><div class="hl-badges"><span data-b="sia">시아 차례 ○</span><span data-b="moa">모아 차례 ○</span></div></div>'+
    '<div class="hl-grid"><div class="hl-stage"><div class="cwrap globe"><canvas aria-label="3차원 좌표축과 구슬 행성. 끌어서 돌릴 수 있다"></canvas></div><div class="hl-vb vbtns"></div>'+
    '<div class="hl-talk"><img alt="" aria-hidden="true"><div class="hl-bub"><span class="hl-who"></span><span class="hl-say" aria-live="polite"></span><div class="hl-task"></div></div></div>'+
    '<div class="hl-ctrl"><button class="bt" type="button" data-p>◀ 이전</button><div class="hl-dots" role="group" aria-label="파트 고르기"></div><button class="bt primary" type="button" data-n>다음 ▶</button></div></div>'+
    '<div class="hl-side"><div class="hl-card"><h4>계산 노트 — 지금 하는 줄</h4><ol class="hl-note">'+spec.note.map(function(l,i){return '<li data-l="'+i+'">'+l+'</li>';}).join('')+'</ol></div>'+
    (spec.py?'<details class="code"><summary>파이썬으로 쓰면 (몰라도 됩니다)</summary><pre><code>'+spec.py.map(function(l){return l.replace(/&/g,'&amp;').replace(/</g,'&lt;');}).join('\n')+'</code></pre></details>':'')+'</div></div>';
  var cv=$('canvas',host),G=new window.LabGlobe(cv,{yaw:spec.yaw==null?35:spec.yaw,pitch:spec.pitch==null?22:spec.pitch,zoom:0.33,stamp:'실험대 · 반지름 100 m',draw:function(g,G){axes(G);var pt=spec.parts[st.i];if(pt.draw)pt.draw(g,G,{arrow:arrow,drop:drop,st:st});}});
  window.LabVbtns($(".hl-vb",host),G);
  var dots=$('.hl-dots',host);spec.parts.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.who==='sia'?'시아':p.who==='moa'?'모아':String(i+1);b.setAttribute('aria-label',(i+1)+'번 파트: '+p.t);b.onclick=function(){go(i);};dots.appendChild(b);});
  function badge(){['sia','moa'].forEach(function(k){var b=$('[data-b="'+k+'"]',host);b.textContent=(k==='sia'?'시아':'모아')+' 차례 '+(st.pass[k]?'✓':'○');b.classList.toggle('ok',st.pass[k]);});}
  function go(i){st.i=Math.max(0,Math.min(spec.parts.length-1,i));var p=spec.parts[st.i];
    $('.hl-talk img',host).src=U.spr(p.mood);$('.hl-who',host).textContent=NAME[p.who]+' · '+p.t;$('.hl-who',host).style.color=cssv('--c-'+p.who);$('.hl-bub',host).style.borderColor=cssv('--c-'+p.who);
    $('.hl-say',host).innerHTML=p.say;$$('.hl-note li',host).forEach(function(li,k){li.classList.toggle('on',(p.hl||[]).indexOf(k)>=0);});
    $$('button',dots).forEach(function(b,k){b.classList.toggle('on',k===st.i);b.setAttribute('aria-pressed',String(k===st.i));if(spec.parts[k].who!=='asst')b.classList.toggle('ok',!!st.pass[spec.parts[k].who]);});
    var tk=$('.hl-task',host);tk.innerHTML='';if(p.task){var who=p.who;
      tk.innerHTML='<div class="hl-in">'+p.task.fields.map(function(f,k){return '<label>'+f.l+' <input type="number" step="any" inputmode="decimal" data-k="'+k+'" aria-label="'+f.l+'">'+(f.u?' <span>'+f.u+'</span>':'')+'</label>';}).join('')+'<button class="bt primary" type="button" data-c>채점</button></div><div class="hl-fb" aria-live="polite"></div>';
      var check=function(vals){st.touched[who]=true;var bad=[];p.task.fields.forEach(function(f,k){var v=vals[k];if(!(isFinite(v)&&Math.abs(v-f.a)<=(f.tol||0.5)))bad.push(f.l);});
        var fb=$('.hl-fb',tk);if(!bad.length){st.pass[who]=true;fb.className='hl-fb good';fb.innerHTML='<img src="'+U.spr(p.ok[0])+'" alt="" aria-hidden="true"><span><b>'+NAME[p.who]+'</b> '+p.ok[1]+'<br><b>조수 하루</b> '+p.ok[2]+'</span>';$('.hl-talk img',host).src=U.spr(p.ok[0]);}
        else{st.miss[who]++;fb.className='hl-fb bad';fb.innerHTML='<img src="'+U.spr('asst_e09')+'" alt="" aria-hidden="true"><span><b>조수 하루</b> '+bad.join(', ')+'을(를) 다시 볼까요? '+p.task.hint+(st.miss[who]>=2?' <button class="bt" type="button" data-show>정답 넣어 보기</button> <small>여기서 오래 걸려도 괜찮아요. 정답을 넣고 계산 노트를 한 줄씩 따라가 보세요.</small>':'')+'</span>';var sh=$('[data-show]',fb);if(sh)sh.onclick=function(){$$('input',tk).forEach(function(x,k){x.value=p.task.fields[k].a;});$$('input',tk)[0].focus();};}
        badge();$$('button',dots).forEach(function(b,k){if(spec.parts[k].who!=='asst')b.classList.toggle('ok',!!st.pass[spec.parts[k].who]);});G.dirty=true;return !bad.length;};
      me.check=check;$('[data-c]',tk).onclick=function(){check($$('input',tk).map(function(x){return x.value===''?NaN:+x.value;}));};
      $$('input',tk).forEach(function(x){x.onkeydown=function(e){if(e.key==='Enter')$('[data-c]',tk).click();};});
      if(st.pass[who]){var fb=$('.hl-fb',tk);fb.className='hl-fb good';fb.innerHTML='<img src="'+U.spr(p.ok[0])+'" alt="" aria-hidden="true"><span><b>'+NAME[p.who]+'</b> '+p.ok[1]+'</span>';$$('input',tk).forEach(function(x,k){x.value=p.task.fields[k].a;});}}
    $('[data-p]',host).disabled=st.i===0;$('[data-n]',host).disabled=st.i===spec.parts.length-1;G.dirty=true;}
  $('[data-p]',host).onclick=function(){go(st.i-1);};$('[data-n]',host).onclick=function(){go(st.i+1);};
  me.go=go;go(0);badge();};
window.__hlab={labs:LABS,solve:function(n,who,vals){var L=LABS[n];var k=L.spec.parts.findIndex(function(p){return p.who===who;});L.go(k);return L.check(vals||L.spec.parts[k].task.fields.map(function(f){return f.a;}));},
  state:function(){return LABS.map(function(L){return {sia:L.st.pass.sia,moa:L.st.pass.moa};});}};
})();

/* ── 실험 여섯 개 (숫자는 code/check_numbers.js에서 검산) ── */
window.HARU_SPECS=function(){
var S=SM,cssv=U.cssv,fmt=U.fmt;
function pt(G,v,c,txt,r){G.dot(v,c,r||6,txt);}
var AM=function(){return cssv('--amber');},GC=function(){return cssv('--gc');},MC=function(){return cssv('--stain');};
function vec(G,h,v,c,lab){h.arrow(G,[0,0,0],v,c,2.6,lab);}

/* 실험 1 — 위도·경도 → (x, y, z) */
HaruLab('hl1',{no:1,bench:'적도 심판석 (100, 0, 0)',title:'두 각을 세 숫자로 — 자리를 좌표로 바꾸기',lead:'하루가 한 번 보여 주면, 시아와 모아가 같은 방법으로 자기 자리를 계산합니다. 숫자 상자에 답을 넣고 채점을 누르세요(소수 첫째 자리까지면 충분).',
 note:['① 높이 z = 100 × sin(위도)','② 옆으로 간 몫 = 100 × cos(위도)','③ x = 옆 몫 × cos(경도)','④ y = 옆 몫 × sin(경도)','⑤ 검산: x² + y² + z² = 100² (= 10,000)'],
 py:['import numpy as np','def xyz(lat, lon, R=100):','    a, b = np.radians(lat), np.radians(lon)','    return R*np.cos(a)*np.cos(b), R*np.cos(a)*np.sin(b), R*np.sin(a)','print(xyz(30, 90))   # (0.0, 86.6, 50.0)'],
 parts:[
  {who:'asst',mood:'asst_e07',t:'시범 1',hl:[],say:'실험대는 박사님 심판석이에요. 위도 0°, 경도 0°라서 중심에서 앞(x)으로 100 m, 좌표는 (100, 0, 0)이에요. 빨강 x, 초록 y, 파랑 z 축을 끌어서 돌려 보세요.',draw:function(g,G,h){var v=S.xyz(0,0);vec(G,h,v,AM(),'(100, 0, 0)');}},
  {who:'asst',mood:'asst_e07',t:'시범 2',hl:[0,1],say:'북쪽으로 30° 올라가요. 높이 z = 100 × sin 30° = 50, 옆으로 간 몫은 100 × cos 30° = 86.6. 경도가 0°라 옆 몫이 전부 x로 가서 (86.6, 0, 50)이에요.',draw:function(g,G,h){var v=S.xyz(30,0);vec(G,h,v,AM(),'(86.6, 0, 50)');h.drop(G,v);}},
  {who:'asst',mood:'asst_e19',t:'시범 3',hl:[2,3,4],say:'이번엔 경도를 90°로 돌려요. 옆 몫 86.6이 이제 전부 y로 가요: x = 86.6 × cos 90° = 0, y = 86.6 × sin 90° = 86.6. 답 (0, 86.6, 50). 검산 86.6² + 50² = 10,000, 땅 위 맞아요!',draw:function(g,G,h){var v=S.xyz(30,90);vec(G,h,v,AM(),'(0, 86.6, 50)');h.drop(G,v);}},
  {who:'sia',mood:'sia_e07',t:'시아 차례',hl:[0,1,2,3],say:'제 자리는 북쪽 언덕, 위도 60°, 경도 0°입니다. 하루가 한 대로 해 보겠습니다. sin 60° ≈ 0.866, cos 60° = 0.5예요.',
   task:{fields:[{l:'x',a:50,tol:0.3},{l:'y',a:0,tol:0.3},{l:'z',a:86.6,tol:0.3}],hint:'경도가 0°면 옆 몫이 전부 x로 가요. 높이는 sin, 옆 몫은 cos.'},ok:['sia_e10','(50, 0, 86.6). 시범 2와 같은 방법이네요.','정답! 50² + 86.6² = 10,000, 땅 위에 있어요.'],
   draw:function(g,G,h){G.who('sia',null,'시아 (60°, 0°)',26);if(h.st.pass.sia){var v=S.xyz(60,0);vec(G,h,v,cssv('--c-sia'),'(50, 0, 86.6)');h.drop(G,v);}}},
  {who:'moa',mood:'moa_e09',t:'모아 차례',hl:[0,1,2,3,4],say:'저는 하루를 따라 위도 45°, 경도 45°에 서 볼게요. cos 45° = sin 45° ≈ 0.7071. 옆 몫을 x와 y가 똑같이 나눠 가지겠죠?',
   task:{fields:[{l:'x',a:50,tol:0.3},{l:'y',a:50,tol:0.3},{l:'z',a:70.71,tol:0.3}],hint:'옆 몫 = 100 × 0.7071 = 70.71. 그걸 다시 0.7071씩 곱하면 x와 y.'},ok:['moa_e19','(50, 50, 70.71)! x와 y가 똑같아요.','맞아요. 50² + 50² + 70.71² = 10,000이에요.'],
   draw:function(g,G,h){var v=S.xyz(45,45);pt(G,v,cssv('--c-moa'),'모아 (45°, 45°)');if(h.st.pass.moa){vec(G,h,v,cssv('--c-moa'),'(50, 50, 70.7)');h.drop(G,v);}}}]});

/* 실험 2 — 내적으로 거리 */
HaruLab('hl2',{no:2,bench:'박사 (100, 0, 0) · 주판봇 (0, 100, 0)',title:'곱해 더하면 각이 나온다 — 내적으로 땅 위 거리 재기',lead:'두 사람의 좌표를 같은 자리끼리 곱해 더하고(내적), 100²으로 나누면 cos(중심각). 각을 알면 땅 위 거리 = 100 × 각(라디안).',
 note:['① 내적 = x₁x₂ + y₁y₂ + z₁z₂','② cos θ = 내적 ÷ 10,000','③ θ = cos⁻¹(…) (도)','④ 땅 위 거리 = 100 × θ × π ÷ 180','⑤ (비교) 땅속 직선 = 2 × 100 × sin(θ ÷ 2)'],
 py:['import numpy as np','a, b = np.array([100, 0, 0]), np.array([0, 100, 0])','th = np.arccos(a @ b / 100**2)        # 라디안','print(np.degrees(th), 100 * th)        # 90.0, 157.08'],
 parts:[
  {who:'asst',mood:'asst_e07',t:'시범 1',hl:[0],say:'박사님 (100, 0, 0)과 주판봇 (0, 100, 0). 같은 자리끼리 곱해 더하면 100×0 + 0×100 + 0×0 = 0이에요.',draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,[0,100,0],cssv('--c-robo'),'주판봇');}},
  {who:'asst',mood:'asst_e09',t:'시범 2',hl:[1,2],say:'cos θ = 0 ÷ 10,000 = 0, 그래서 θ = 90°. 두 화살표가 직각이에요.',draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,[0,100,0],cssv('--c-robo'),'주판봇');}},
  {who:'asst',mood:'asst_e19',t:'시범 3',hl:[3,4],say:'땅 위 거리 = 100 × 1.5708 = 157.1 m. 땅속 직선은 2 × 100 × sin 45° = 141.4 m로 더 짧지만, 땅을 파고 갈 순 없죠. 초록 호가 술래가 뛸 길이에요.',draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,[0,100,0],cssv('--c-robo'),'주판봇');G.ll(S.path([0,0],[0,90],60),GC(),3.4);G.raw([100,0,0],[0,100,0],cssv('--chord'),1.8,[5,4]);}},
  {who:'sia',mood:'sia_e09',t:'시아 차례',hl:[0,1,2,3],say:'박사님 (100, 0, 0)과 제 자리 (50, 0, 86.6)으로 해 보겠습니다. 내적, 각, 땅 위 거리 순서로요.',
   task:{fields:[{l:'내적',a:5000,tol:5},{l:'θ',a:60,tol:0.3,u:'°'},{l:'땅 위 거리',a:104.7,tol:0.3,u:'m'}],hint:'내적은 100 × 50 + 0 × 0 + 0 × 86.6. cos θ = 0.5인 각은 60°.'},ok:['sia_e10','내적 5,000 → cos θ = 0.5 → 60° → 104.7 m입니다.','정확해요! ③ 곧은 길의 104.7 m와 같은 숫자예요.'],
   draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,S.xyz(60,0),cssv('--c-sia'),'시아');if(h.st.pass.sia)G.ll(S.path([0,0],[60,0],60),GC(),3.4);}},
  {who:'moa',mood:'moa_e04',t:'모아 차례',hl:[0,1,2,3],say:'저는 실험 1의 제 자리 (50, 50, 70.71)과 하루의 북극 (0, 0, 100)이요. 어, 앞 두 자리는 0을 곱하니까…',
   task:{fields:[{l:'내적',a:7071,tol:8},{l:'θ',a:45,tol:0.3,u:'°'},{l:'땅 위 거리',a:78.5,tol:0.3,u:'m'}],hint:'북극은 z만 100이라 내적 = 70.71 × 100. cos θ = 0.7071인 각은 45°.'},ok:['moa_e19','7,071 → 45° → 78.5 m! 북극까지 금방이네요.','맞아요. 북극에서는 내적이 z × 100이라 계산이 제일 쉬워요.'],
   draw:function(g,G,h){vec(G,h,S.xyz(45,45),cssv('--c-moa'),'모아');vec(G,h,[0,0,100],cssv('--c-asst'),'하루');if(h.st.pass.moa)G.ll(S.path([45,45],[90,45],60),GC(),3.4);}}]});

/* 실험 3 — 큰 원의 가운데 점 */
HaruLab('hl3',{no:3,bench:'위도 60° 두 점 (0, −50, 86.6) · (0, 50, 86.6)',title:'더해서 늘리기 — 큰 원 길의 한가운데 찾기',lead:'두 좌표를 더한 화살표는 두 사람 사이 한가운데를 가리킵니다. 길이를 100으로 늘리면(땅에 붙이면) 큰 원 길의 정확한 가운데 점이 나옵니다.',
 note:['① 합 = (x₁ + x₂, y₁ + y₂, z₁ + z₂)','② 합의 길이 = √(x² + y² + z²)','③ 가운데 점 = 합 × 100 ÷ 길이','④ 위도 = sin⁻¹(z ÷ 100)'],
 py:['import numpy as np','a, b = np.array([100, 0, 0]), np.array([0, 100, 0])','m = a + b','print(m * 100 / np.linalg.norm(m))     # [70.71 70.71 0.]'],
 parts:[
  {who:'asst',mood:'asst_e07',t:'시범 1',hl:[0],say:'박사님 (100, 0, 0)과 주판봇 (0, 100, 0)을 더하면 (100, 100, 0). 둘 사이 한가운데를 가리키지만 땅속이에요.',draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,[0,100,0],cssv('--c-robo'),'주판봇');h.arrow(G,[0,0,0],[100,100,0],'rgba(22,33,43,.5)',1.6,'합');}},
  {who:'asst',mood:'asst_e09',t:'시범 2',hl:[1,2],say:'길이는 √(100² + 100²) = 141.4. 100 ÷ 141.4를 곱해 늘리면 (70.71, 70.71, 0), 적도 위 경도 45°예요. 둘 사이 큰 원 길의 한가운데죠.',draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,[0,100,0],cssv('--c-robo'),'주판봇');G.ll(S.path([0,0],[0,90],60),GC(),3);vec(G,h,[70.71,70.71,0],AM(),'가운데 (70.7, 70.7, 0)');}},
  {who:'asst',mood:'asst_e24',t:'시범 3',hl:[0,1,2,3],say:'지도에서 위도 60° 두 점의 가운데는 그냥 위도 60°예요. 그런데 이 방법으로 계산하면 다르게 나와요. 시아가 직접 해 볼래요?',draw:function(g,G,h){var a=S.xyz(60,-90),b=S.xyz(60,90);pt(G,a,cssv('--c-moa'),'(0, −50, 86.6)');pt(G,b,cssv('--c-x'),'(0, 50, 86.6)');var l=[];for(var lo=-90;lo<=90;lo+=3)l.push([60,lo]);G.ll(l,cssv('--par'),2.4);}},
  {who:'sia',mood:'sia_e09',t:'시아 차례',hl:[0,1,2,3],say:'(0, −50, 86.6)과 (0, 50, 86.6)을 더하고, 길이를 100으로 맞춰서 위도까지 구하겠습니다.',
   task:{fields:[{l:'합의 z',a:173.2,tol:0.3},{l:'합의 길이',a:173.2,tol:0.3},{l:'가운데 점의 위도',a:90,tol:0.5,u:'°'}],hint:'x는 0 + 0, y는 −50 + 50 = 0. 남는 건 z뿐이라 길이도 z와 같아요.'},ok:['sia_e24','가운데가 북극이라니… 큰 원 길은 북극을 넘어가는군요.','네! ③ 곧은 길에서 큰 원이 위도 90°까지 올라간 이유예요.'],
   draw:function(g,G,h){var a=S.xyz(60,-90),b=S.xyz(60,90);pt(G,a,cssv('--c-moa'),'');pt(G,b,cssv('--c-x'),'');if(h.st.pass.sia){G.ll(S.path([60,-90],[60,90],80),GC(),3.2);vec(G,h,[0,0,100],AM(),'가운데 = 북극');}}},
  {who:'moa',mood:'moa_e09',t:'모아 차례',hl:[0,1,2,3],say:'저는 박사님 (100, 0, 0)과 하루 (0, 0, 100) 사이 한가운데를 찾을게요.',
   task:{fields:[{l:'가운데 x',a:70.71,tol:0.3},{l:'가운데 z',a:70.71,tol:0.3},{l:'위도',a:45,tol:0.5,u:'°'}],hint:'합은 (100, 0, 100), 길이는 141.4. 100 ÷ 141.4 ≈ 0.7071을 곱해요.'},ok:['moa_e01','(70.71, 0, 70.71), 위도 45°! 적도와 북극의 딱 중간이에요.','맞아요. 이 "길이를 100으로 맞추기"가 ⑥ 쫓기의 땅에 붙이기예요.'],
   draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,[0,0,100],cssv('--c-asst'),'하루');if(h.st.pass.moa){G.ll(S.path([0,0],[90,0],60),GC(),3);vec(G,h,[70.71,0,70.71],AM(),'가운데 (70.7, 0, 70.7)');}}}]});

/* 실험 4 — 각의 합과 넓이 */
HaruLab('hl4',{no:4,bench:'북극 (0, 0, 100) · 적도 (100, 0, 0)',title:'꼭짓점의 각을 좌표로 — 넘친 각과 삼각형 넓이',lead:'북극에서 적도의 두 사람을 잇는 큰 원 삼각형. 적도 쪽 두 각은 언제나 90°이고, 북극의 각은 두 사람 화살표의 내적으로 구합니다.',
 note:['① 적도 쪽 두 각 = 90° + 90°','② 북극의 각 = 두 적도 화살표 사이 각 (내적 ÷ 10,000 → cos⁻¹)','③ 각의 합 = 180° + 북극의 각','④ 넘친 각 = 합 − 180° → 라디안 (× π ÷ 180)','⑤ 넓이 = 넘친 각(라디안) × 100²'],
 py:['import numpy as np','A = np.degrees(np.arccos(np.array([100, 0, 0]) @ [0, 100, 0] / 100**2))','excess = np.radians(90 + 90 + A - 180)','print(A, excess * 100**2)               # 90.0, 15707.96'],
 parts:[
  {who:'asst',mood:'asst_e07',t:'시범 1',hl:[0],say:'박사님 (100, 0, 0)과 주판봇 (0, 100, 0)에서 북극으로 가는 길은 경선이라 적도와 직각으로 만나요. 두 각이 90°씩.',draw:function(g,G,h){[[0,0],[0,90]].forEach(function(p){G.ll(S.path(p,[90,0],40),GC(),2.6);});G.ll(S.path([0,0],[0,90],40),GC(),2.6);pt(G,[100,0,0],cssv('--c-doc'),'90°');pt(G,[0,100,0],cssv('--c-robo'),'90°');}},
  {who:'asst',mood:'asst_e09',t:'시범 2',hl:[1,2],say:'북극의 각은 두 화살표 (100, 0, 0)과 (0, 100, 0) 사이 각과 같아요. 내적 0 → 90°. 합은 270°예요.',draw:function(g,G,h){[[0,0],[0,90]].forEach(function(p){G.ll(S.path(p,[90,0],40),GC(),2.6);});G.ll(S.path([0,0],[0,90],40),GC(),2.6);vec(G,h,[100,0,0],cssv('--c-doc'),'');vec(G,h,[0,100,0],cssv('--c-robo'),'');pt(G,[0,0,100],cssv('--c-asst'),'90°');}},
  {who:'asst',mood:'asst_e19',t:'시범 3',hl:[3,4],say:'넘친 각 90° = 1.5708라디안. × 10,000 = 15,708 m². 행성 겉넓이의 8분의 1이에요.',draw:function(g,G,h){[[0,0],[0,90]].forEach(function(p){G.ll(S.path(p,[90,0],40),GC(),2.6);});G.ll(S.path([0,0],[0,90],40),GC(),2.6);pt(G,[0,0,100],cssv('--c-asst'),'넓이 15,708 m²');}},
  {who:'sia',mood:'sia_e09',t:'시아 차례',hl:[1,2,3,4],say:'적도 두 점을 박사님 (100, 0, 0)과 (50, 86.6, 0)으로 좁히겠습니다. 북극의 각부터요.',
   task:{fields:[{l:'북극의 각',a:60,tol:0.3,u:'°'},{l:'각의 합',a:240,tol:0.3,u:'°'},{l:'넓이',a:10472,tol:15,u:'m²'}],hint:'내적 = 100 × 50 = 5,000 → cos = 0.5 → 60°. 넘친 각 60° = 1.0472라디안.'},ok:['sia_e10','60°, 합 240°, 넓이 10,472 m²입니다.','완벽해요. 북극의 각만큼 정확히 넘쳤어요.'],
   draw:function(g,G,h){G.ll(S.path([0,0],[90,0],40),GC(),2.6);G.ll(S.path([0,60],[90,0],40),GC(),2.6);G.ll(S.path([0,0],[0,60],40),GC(),2.6);pt(G,[100,0,0],cssv('--c-doc'),'');pt(G,S.xyz(0,60),cssv('--c-sia'),'(50, 86.6, 0)');}},
  {who:'moa',mood:'moa_e04',t:'모아 차례',hl:[1,2,3,4],say:'저는 반대로 넓혀 볼게요. 박사님 (100, 0, 0)과 (−50, 86.6, 0)! 내적이 음수가 되네요?',
   task:{fields:[{l:'북극의 각',a:120,tol:0.3,u:'°'},{l:'각의 합',a:300,tol:0.3,u:'°'},{l:'넓이',a:20944,tol:20,u:'m²'}],hint:'내적 = −5,000 → cos = −0.5 → 120°. 넘친 각 120° = 2.0944라디안.'},ok:['moa_e19','120°, 300°, 20,944 m²! 삼각형이 클수록 많이 넘쳐요.','맞아요. 넓을수록 휘어짐이 크게 드러나요.'],
   draw:function(g,G,h){G.ll(S.path([0,0],[90,0],40),GC(),2.6);G.ll(S.path([0,120],[90,0],40),GC(),2.6);G.ll(S.path([0,0],[0,120],40),GC(),2.6);pt(G,[100,0,0],cssv('--c-doc'),'');pt(G,S.xyz(0,120),cssv('--c-moa'),'(−50, 86.6, 0)');}}]});

/* 실험 5 — 축 위 세 사람의 거리로 x, y, z */
HaruLab('hl5',{no:5,bench:'하루 (0, 0, 100) · 박사 (100, 0, 0) · 주판봇 (0, 100, 0)',title:'축 위의 세 사람 — 거리 하나가 좌표 하나',lead:'하루·박사·주판봇은 마침 z·x·y 축 끝에 서 있습니다. 그래서 내적 식이 아주 간단해져, 각자의 거리가 좌표 하나씩을 바로 알려 줍니다.',
 note:['① 하루와의 거리 d₁ → z = 100 × cos(d₁ ÷ 100)','② 박사와의 거리 d₂ → x = 100 × cos(d₂ ÷ 100)','③ 주판봇과의 거리 d₃ → y = 100 × cos(d₃ ÷ 100)','④ 검산: x² + y² + z² = 10,000','(cos 안의 값은 라디안)'],
 py:['import numpy as np','d = {"haru": 192.0, "doc": 206.0, "robo": 62.0}      # m','z, x, y = (100 * np.cos(d[k] / 100) for k in ("haru", "doc", "robo"))','print(round(x, 1), round(y, 1), round(z, 1))    # -47.0 81.4 -34.2'],
 parts:[
  {who:'asst',mood:'asst_e07',t:'시범 1',hl:[0],say:'X3에게서 온 신호: 하루 192.0 m. 하루는 (0, 0, 100)이라 내적이 100 × z예요. z = 100 × cos 1.920 = −34.2. 남쪽이네요.',draw:function(g,G,h){vec(G,h,[0,0,100],cssv('--c-asst'),'하루');G.line(circleAround([90,0],192),cssv('--c-asst'),2.2);}},
  {who:'asst',mood:'asst_e09',t:'시범 2',hl:[1,2],say:'박사님 206.0 m → x = 100 × cos 2.060 = −47.0. 주판봇 62.0 m → y = 100 × cos 0.620 = 81.4.',draw:function(g,G,h){vec(G,h,[100,0,0],cssv('--c-doc'),'박사');vec(G,h,[0,100,0],cssv('--c-robo'),'주판봇');G.line(circleAround([0,0],206),cssv('--c-doc'),2);G.line(circleAround([0,90],62),cssv('--c-robo'),2);}},
  {who:'asst',mood:'asst_e19',t:'시범 3',hl:[3],say:'(−47.0, 81.4, −34.2). 검산: 47² + 81.4² + 34.2² ≈ 10,000. X3 동굴(−20°, 120°)이에요!',draw:function(g,G,h){var v=S.xyz(-20,120);G.who('x3',v,'X3 (−47.0, 81.4, −34.2)',26);h.drop(G,v);}},
  {who:'sia',mood:'sia_e07',t:'시아 차례',hl:[0,1,2],say:'이번엔 X2가 숨었습니다. 신호: 하루 104.72 m, 박사님 112.30 m, 주판봇 72.27 m. 계산기에서 각도 단위를 라디안으로 두고 해 보겠습니다.',
   task:{fields:[{l:'x',a:43.3,tol:0.3},{l:'y',a:75,tol:0.3},{l:'z',a:50,tol:0.3}],hint:'계산기가 없으면 이 값을 쓰세요: cos 1.0472 = 0.5, cos 1.1230 ≈ 0.433, cos 0.7227 ≈ 0.75. z는 하루, x는 박사님, y는 주판봇 거리로.'},ok:['sia_e10','(43.3, 75, 50). 실험 1의 숫자로 보면 위도 30°, 경도 60°입니다.','찾았어요! ① 자리의 "숫자로 한 번 해 보기" 자리예요.'],
   draw:function(g,G,h){[[90,0,104.72,'asst'],[0,0,112.30,'doc'],[0,90,72.27,'robo']].forEach(function(c){G.line(circleAround([c[0],c[1]],c[2]),cssv('--c-'+c[3]),2);});if(h.st.pass.sia){var v=S.xyz(30,60);G.who('x2',v,'X2',26);h.drop(G,v);}}},
  {who:'moa',mood:'moa_e09',t:'모아 차례',hl:[0,1,2,3],say:'저는 X1을 찾을게요. 하루 235.62 m, 박사님 157.08 m, 주판봇 235.62 m. 박사님 거리는 딱 4분의 1바퀴네요?',
   task:{fields:[{l:'x',a:0,tol:0.3},{l:'y',a:-70.71,tol:0.3},{l:'z',a:-70.71,tol:0.3}],hint:'157.08 ÷ 100 = π/2 → cos = 0. 235.62 ÷ 100 = 3π/4 → cos ≈ −0.7071.'},ok:['moa_e01','(0, −70.71, −70.71)! 남쪽 아래 서쪽이에요.','맞아요. 위도 −45°, 경도 −90°예요. 신호만 맞으면 어디 숨어도 찾아요.'],
   draw:function(g,G,h){[[90,0,235.62,'asst'],[0,0,157.08,'doc'],[0,90,235.62,'robo']].forEach(function(c){G.line(circleAround([c[0],c[1]],c[2]),cssv('--c-'+c[3]),2);});if(h.st.pass.moa){var v=S.xyz(-45,-90);G.who('x1',v,'X1',26);h.drop(G,v);}}}]});

/* 실험 6 — 땅에 붙이기와 코사인 유사도 */
HaruLab('hl6',{no:6,bench:'박사 (100, 0, 0)에서 북쪽으로',title:'한 걸음 → 길이 맞추기, 그리고 AI의 코사인 유사도',lead:'평평한 판 위로 걸은 점의 길이를 재고, 100이 되게 줄이면 땅에 붙습니다. 같은 "길이 맞추기"로 AI 임베딩의 코사인 유사도도 계산합니다.',
 note:['① 판 위 한 걸음: (100, 0, 0) + s × (0, 0, 1) = (100, 0, s)','② 길이 = √(100² + s²) → 떠오른 높이 = 길이 − 100','③ 붙인 점 = 각 숫자 × 100 ÷ 길이','④ (AI) 화살표 길이 = √(a² + b² + c²), 길이 1로: 각 숫자 ÷ 길이','⑤ 코사인 유사도 = 길이 1 화살표끼리의 내적'],
 py:['import numpy as np','p = np.array([100, 0, 0]) + 10 * np.array([0, 0, 1])','print(np.linalg.norm(p), p * 100 / np.linalg.norm(p))   # 100.50, [99.50 0 9.95]','u, v = np.array([1, 2, 2]) / 3, np.array([2, 1, 2]) / 3','print(u @ v)                                          # 0.889'],
 parts:[
  {who:'asst',mood:'asst_e07',t:'시범 1',hl:[0,1],say:'박사님 자리에서 북쪽으로 판 위 10 m: (100, 0, 10). 길이는 √10,100 = 100.50, 0.5 m 떠올랐어요.',draw:function(g,G,h){h.arrow(G,[100,0,0],[100,0,10],cssv('--mapc'),2.4,'판 위 10 m');pt(G,[100,0,0],cssv('--c-doc'),'');pt(G,[100,0,10],cssv('--mapc'),'(100, 0, 10)',5);}},
  {who:'asst',mood:'asst_e19',t:'시범 2',hl:[2],say:'100 ÷ 100.50을 곱해 줄이면 (99.50, 0, 9.95). 다시 땅 위예요. 실험 3의 "늘리기"와 같은 계산이죠.',draw:function(g,G,h){h.arrow(G,[100,0,0],[100,0,10],cssv('--mapc'),2,'');vec(G,h,[99.50,0,9.95],cssv('--terrain'),'붙인 점 (99.5, 0, 9.95)');}},
  {who:'asst',mood:'asst_e07',t:'시범 3',hl:[3,4],say:'AI 임베딩도 같아요. (3, 4, 0)은 길이 5 → (0.6, 0.8, 0). (4, 3, 0) → (0.8, 0.6, 0). 내적 0.96이 코사인 유사도예요.',draw:function(g,G,h){vec(G,h,[60,80,0],cssv('--c-sia'),'(0.6, 0.8, 0)');vec(G,h,[80,60,0],cssv('--c-moa'),'(0.8, 0.6, 0)');}},
  {who:'sia',mood:'sia_e07',t:'시아 차례',hl:[0,1,2],say:'저는 보폭을 20 m로 늘려 보겠습니다. (100, 0, 20)이 되겠죠.',
   task:{fields:[{l:'길이',a:101.98,tol:0.1},{l:'붙인 x',a:98.06,tol:0.1},{l:'붙인 z',a:19.61,tol:0.1}],hint:'√(10,000 + 400) = √10,400. 100 ÷ 101.98을 100과 20에 각각 곱해요.'},ok:['sia_e24','1.98 m나 떠올랐습니다. 붙이면 (98.06, 0, 19.61).','맞아요. 보폭이 두 배면 떠오름은 네 배 가까이 커져요. 그래서 짧게 걷고 자주 붙여요.'],
   draw:function(g,G,h){h.arrow(G,[100,0,0],[100,0,20],cssv('--mapc'),2.4,'판 위 20 m');if(h.st.pass.sia)vec(G,h,[98.06,0,19.61],cssv('--terrain'),'붙인 점');}},
  {who:'moa',mood:'moa_e09',t:'모아 차례',hl:[3,4],say:'저는 AI 쪽! 문장 두 개를 (1, 2, 2)와 (2, 1, 2)로 바꿨대요. 얼마나 비슷한지 재 볼게요.',
   task:{fields:[{l:'각 화살표 길이',a:3,tol:0.05},{l:'코사인 유사도',a:0.889,tol:0.005},{l:'사이각',a:27.27,tol:0.3,u:'°'}],hint:'길이 √(1 + 4 + 4) = 3. 3으로 나눈 뒤 곱해 더하면 (2 + 2 + 4) ÷ 9.'},ok:['moa_e19','길이 3, 유사도 0.889, 사이각 27.3°! 꽤 비슷한 문장이에요.','정답이에요. 검색 AI는 이 각이 가장 작은 문서를 찾아요. 구슬 행성 술래잡기와 똑같죠.'],
   draw:function(g,G,h){vec(G,h,[33.3,66.7,66.7],cssv('--c-sia'),'(1, 2, 2) ÷ 3');vec(G,h,[66.7,33.3,66.7],cssv('--c-moa'),'(2, 1, 2) ÷ 3');}}]});
};
