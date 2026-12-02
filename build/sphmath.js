// 구슬 행성 계산 모듈 (페이지와 검산 스크립트가 함께 쓴다). 외부 라이브러리 없음.
(function(root){
'use strict';
var R=100, D=Math.PI/180;
function xyz(lat,lon,r){r=r==null?R:r;var a=lat*D,b=lon*D;return [r*Math.cos(a)*Math.cos(b), r*Math.cos(a)*Math.sin(b), r*Math.sin(a)];}
function unit(v){var n=Math.hypot(v[0],v[1],v[2]);return [v[0]/n,v[1]/n,v[2]/n];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function add(a,b,k){k=k==null?1:k;return [a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]];}
function scl(a,k){return [a[0]*k,a[1]*k,a[2]*k];}
function latlon(v){var u=unit(v);return [Math.asin(Math.max(-1,Math.min(1,u[2])))/D, Math.atan2(u[1],u[0])/D];}
function wrap(dl){dl=((dl+180)%360+360)%360-180;return dl;}
// 중심각(도): 구면 코사인 법칙 cos c = sinφ1 sinφ2 + cosφ1 cosφ2 cosΔλ
function cosC(p,q){return Math.sin(p[0]*D)*Math.sin(q[0]*D)+Math.cos(p[0]*D)*Math.cos(q[0]*D)*Math.cos((q[1]-p[1])*D);}
function angle(p,q){return Math.acos(Math.max(-1,Math.min(1,cosC(p,q))))/D;}
function gc(p,q){return R*angle(p,q)*D;}                 // 땅 위 최단 거리 (큰 원)
function chord(p,q){return 2*R*Math.sin(angle(p,q)*D/2);} // 땅속 직선
function mapd(p,q){var dp=q[0]-p[0],dl=wrap(q[1]-p[1]);return R*D*Math.hypot(dp,dl);} // 위도·경도를 그대로 편 지도 위 자
function parallel(lat,dl){return R*Math.cos(lat*D)*Math.abs(dl)*D;} // 같은 위도 따라가기
// 큰 원 위 점들 (slerp)
function path(p,q,n){var a=unit(xyz(p[0],p[1])),b=unit(xyz(q[0],q[1])),w=Math.acos(Math.max(-1,Math.min(1,dot(a,b)))),o=[];n=n||60;
  for(var i=0;i<=n;i++){var t=i/n,s=Math.sin(w);var v=s<1e-9?a:add(scl(a,Math.sin((1-t)*w)/s),b,Math.sin(t*w)/s);o.push(latlon(v));}return o;}
// 구면 삼각형: 세 꼭짓점의 각(도), 각의 합, 넓이(= (합 − 180°) × R²)
function triAngles(A,B,C){function ang(P,Q,S){var p=unit(xyz(P[0],P[1])),q=unit(xyz(Q[0],Q[1])),s=unit(xyz(S[0],S[1]));
  var t1=unit(add(q,p,-dot(p,q))),t2=unit(add(s,p,-dot(p,s)));return Math.acos(Math.max(-1,Math.min(1,dot(t1,t2))))/D;}
  var a=ang(A,B,C),b=ang(B,C,A),c=ang(C,A,B),sum=a+b+c;return {A:a,B:b,C:c,sum:sum,excess:sum-180,area:(sum-180)*D*R*R};}
// 반지름 r(땅 위 거리)인 원의 둘레: 평평 2πr, 공 2πR sin(r/R), 안장(휘어짐 반지름 R) 2πR sinh(r/R)
function circ(r){return {flat:2*Math.PI*r, sphere:2*Math.PI*R*Math.sin(r/R), saddle:2*Math.PI*R*Math.sinh(r/R)};}
// 세 사람의 거리로 위치 찾기: p·aᵢ = R² cos(dᵢ/R) 세 식을 푼다 (크라메르)
function trilat(A,dA){var a=A.map(function(x){return xyz(x[0],x[1]);}),c=dA.map(function(d){return R*R*Math.cos(d/R);});
  function det(m){return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);}
  var M=a,d0=det(M);if(Math.abs(d0)<1e-9)return null;var out=[];for(var k=0;k<3;k++){var m=M.map(function(row,i){var r=row.slice();r[k]=c[i];return r;});out.push(det(m)/d0);}return latlon(out);}
// 접평면 한 걸음: 목표 쪽 단위 접선 u, 걸음 s. 붙이기(retract)면 큰 원을 따라 정확히 s만큼, 아니면 접평면으로 곧게(땅에서 뜬다)
function tangentToward(p,q){var P=unit(p),Q=unit(q);var t=add(Q,P,-dot(P,Q));var n=Math.hypot(t[0],t[1],t[2]);return n<1e-12?null:scl(t,1/n);}
function stepFlat(p,q,s){var u=tangentToward(p,q);return u?add(p,u,s):p;}           // p, q: 3D 좌표(반지름 포함)
function retract(p){var n=Math.hypot(p[0],p[1],p[2]);return scl(p,R/n);}
function stepGeo(p,q,s){var u=tangentToward(p,q);if(!u)return p;var P=unit(p),w=s/R;return scl(add(scl(P,Math.cos(w)),u,Math.sin(w)),R);}
function dist3(p,q){var P=unit(p),Q=unit(q);return R*Math.acos(Math.max(-1,Math.min(1,dot(P,Q))));}
// 도망자: 시작점에서 방향(방위각, 북쪽 0°·동쪽 90°)으로 큰 원을 따라 달린다
function headingTangent(lat,lon,brg){var a=lat*D,b=lon*D,B=brg*D;var east=[-Math.sin(b),Math.cos(b),0],north=[-Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)];return add(scl(north,Math.cos(B)),east,Math.sin(B));}
function runner(lat,lon,brg,v){var P=unit(xyz(lat,lon)),T=headingTangent(lat,lon,brg);return function(t){var w=v*t/R;return scl(add(scl(P,Math.cos(w)),T,Math.sin(w)),R);};}
// 쫓기 시뮬레이션: mode 'pure'(지금 보이는 곳) | 'lead'(갈 곳을 예측해 앞질러 겨냥)
function chase(o){var P=xyz(o.from[0],o.from[1]),E=runner(o.ev[0],o.ev[1],o.ev[2],o.ve),dt=o.dt||0.1,tmax=o.tmax||600,cap=o.cap||2,t=0,trail=[P],et=[E(0)];
  while(t<tmax){var e=E(t);if(dist3(P,e)<=cap)return {caught:true,t:t,trail:trail,et:et,P:P};
    var aim=e;if(o.mode==='lead'){var lo=0,hi=null;for(var k=1;k<=4000;k++){var tt=k*0.25;if(dist3(P,E(t+tt))<=o.vp*tt){hi=tt;lo=(k-1)*0.25;break;}}
      if(hi!=null){for(var j=0;j<30;j++){var mid=(lo+hi)/2;if(dist3(P,E(t+mid))<=o.vp*mid)hi=mid;else lo=mid;}aim=E(t+hi);}}
    P=stepGeo(P,aim,Math.min(o.vp*dt,dist3(P,aim)));t+=dt;if(Math.round(t/dt)%5===0){trail.push(P);et.push(E(t));}}
  return {caught:false,t:t,trail:trail,et:et,P:P,gap:dist3(P,E(t))};}
var SM={R:R,D:D,xyz:xyz,unit:unit,dot:dot,cross:cross,latlon:latlon,wrap:wrap,cosC:cosC,angle:angle,gc:gc,chord:chord,mapd:mapd,parallel:parallel,path:path,
  triAngles:triAngles,circ:circ,trilat:trilat,stepFlat:stepFlat,stepGeo:stepGeo,retract:retract,dist3:dist3,runner:runner,chase:chase,headingTangent:headingTangent};
if(typeof module!=='undefined')module.exports=SM;else root.SM=SM;
})(this);
// 지그재그 도망자: period초마다 방위를 brg±turn으로 번갈아 바꾼다 (0.05초 간격으로 미리 계산)
(function(){var S=(typeof module!=='undefined')?module.exports:this.SM;
S.zigzag=function(lat,lon,brg,v,period,turn,T){var dt=0.05,p=S.xyz(lat,lon),arr=[];T=T||900;
  for(var k=0;k<=T/dt;k++){arr.push(p);var ll=S.latlon(p),seg=Math.floor(k*dt/period),bb=brg+((seg%2)?turn:-turn),uu=S.headingTangent(ll[0],ll[1],bb),w=v*dt/S.R,P=S.unit(p);
    p=[0,1,2].map(function(i){return S.R*(P[i]*Math.cos(w)+uu[i]*Math.sin(w));});}
  return function(t){return arr[Math.max(0,Math.min(arr.length-1,Math.round(t/dt)))];};};
// 멀어지는 방위: 도망자 자리에서 술래 반대쪽
S.awayBearing=function(ev,from){var P=S.unit(S.xyz(ev[0],ev[1])),Q=S.unit(S.xyz(from[0],from[1])),d=S.dot(P,Q),t=[Q[0]-P[0]*d,Q[1]-P[1]*d,Q[2]-P[2]*d],a=ev[0]*S.D,b=ev[1]*S.D;
  var east=[-Math.sin(b),Math.cos(b),0],north=[-Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)];return Math.atan2(S.dot(t,east),S.dot(t,north))/S.D+180;};
// 쫓기 (도망자 함수 E를 받는 판): 예측은 1초 간격으로 훑고 이분법으로 좁힌다
S.chaseE=function(from,E,vp,mode,tmax,cap){var P=S.xyz(from[0],from[1]),t=0,dt=0.1,trail=[P],et=[E(0)],gaps=[[0,S.dist3(P,E(0))]];cap=cap||2;tmax=tmax||600;
  while(t<tmax-1e-9){var e=E(t),g=S.dist3(P,e);if(g<=cap)return {caught:true,t:t,trail:trail,et:et,gaps:gaps};var aim=e;
    if(mode==='lead'){var hi=null,lo=0;for(var k=1;k<=1200;k++){if(S.dist3(P,E(t+k))<=vp*k){hi=k;lo=k-1;break;}}
      if(hi!=null){for(var j=0;j<22;j++){var m=(lo+hi)/2;if(S.dist3(P,E(t+m))<=vp*m)hi=m;else lo=m;}aim=E(t+hi);}}
    P=S.stepGeo(P,aim,Math.min(vp*dt,S.dist3(P,aim)));t+=dt;var n=Math.round(t/dt);if(n%10===0){trail.push(P);et.push(E(t));gaps.push([t,S.dist3(P,E(t))]);}}
  return {caught:false,t:tmax,trail:trail,et:et,gaps:gaps,gap:S.dist3(P,E(tmax))};};
})();
