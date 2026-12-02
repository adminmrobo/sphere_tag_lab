// 페이지의 "숫자로 한 번 해 보기"·대결·미션 숫자 검산: node code/check_numbers.js
const S=require('../build/sphmath.js');let bad=0;
function eq(name,got,want,tol){const ok=Math.abs(got-want)<=tol;if(!ok)bad++;console.log((ok?'OK  ':'FAIL')+' '+name+' = '+got.toFixed(4)+' (기대 '+want+')');}
const P={asst:[90,0],doc:[0,0],sia:[60,0],moa:[35,-100],robo:[0,90],fly:[-30,-60],x1:[75,180],x2:[20,45],x3:[-20,120]};
const v=S.xyz(30,60);eq('① x',v[0],43.30,0.005);eq('① y',v[1],75.00,0.005);eq('① z',v[2],50,1e-9);
eq('② 시아-X1 큰 원',S.gc(P.sia,P.x1),78.5,0.05);eq('② 시아-X1 지도',S.mapd(P.sia,P.x1),315.2,0.05);eq('② 시아-X1 현',S.chord(P.sia,P.x1),76.5,0.05);
eq('② 시아-X2 큰 원',S.gc(P.sia,P.x2),89.1,0.05);eq('② 시아-X2 지도',S.mapd(P.sia,P.x2),105.1,0.05);eq('② 하루-X1 큰 원',S.gc(P.asst,P.x1),26.2,0.05);
eq('③ 위도선 60°·180°',S.parallel(60,180),157.1,0.05);eq('③ 큰 원 60°·180°',S.gc([60,0],[60,180]),104.7,0.05);
eq('③ 위도선 60°·10°',S.parallel(60,10),8.727,0.0005);eq('③ 큰 원 60°·10°',S.gc([60,0],[60,10]),8.718,0.0005);
const T=S.triAngles(P.doc,P.robo,P.asst);eq('④ 각의 합',T.sum,270,1e-6);eq('④ 넓이',T.area,15708,0.5);
const t5=S.triAngles([0,0],[0,5],[5,0]);eq('④ s=5° 각의 합',t5.sum,180.22,0.005);
const c=S.circ(100);eq('④ 평평 둘레',c.flat,628.3,0.05);eq('④ 공 둘레',c.sphere,528.7,0.05);eq('④ 안장 둘레',c.saddle,738.4,0.05);
const d=['asst','doc','robo'].map(k=>S.gc(P[k],P.x3));eq('⑤ 하루 거리',d[0],192.0,0.05);eq('⑤ 박사 거리',d[1],206.0,0.05);eq('⑤ 주판봇 거리',d[2],62.0,0.05);
const f=S.trilat([P.asst,P.doc,P.robo],d);eq('⑤ 찾은 위도',f[0],-20,1e-6);eq('⑤ 찾은 경도',f[1],120,1e-6);
eq('⑥ 한 걸음 붙이기',100*Math.atan(0.1),9.967,0.0005);let p=S.xyz(60,0),q=S.xyz(-20,120);for(let i=0;i<20;i++)p=S.stepFlat(p,q,10);eq('⑥ 20걸음 반지름',Math.hypot(...p),109.54,0.005);
eq('⑥ 코사인 유사도',0.6*0.8+0.8*0.6,0.96,1e-9);eq('⑥ 사이각',Math.acos(0.96)/S.D,16.26,0.005);
const E=S.runner(-20,120,90,1);eq('대결 보이는 곳',S.chaseE(P.sia,E,1.5,'pure',600).t,257.3,0.05);eq('대결 앞질러',S.chaseE(P.sia,E,1.5,'lead',600).t,139.8,0.05);
const e1p=S.chaseE(P.sia,E,1.0,'pure',600);if(e1p.caught){bad++;console.log('FAIL 같은 속도 보이는 곳 쫓기가 잡음');}else console.log('OK   같은 속도 보이는 곳 쫓기: 600초 안에 못 잡음');
eq('같은 속도 앞질러',S.chaseE(P.sia,E,1.0,'lead',600).t,183.6,0.05);
const Z=S.zigzag(-20,120,90,1,15,60,900);eq('지그재그 1.5배 보이는 곳',S.chaseE(P.sia,Z,1.5,'pure',600).t,179.8,0.05);eq('지그재그 1.5배 앞질러',S.chaseE(P.sia,Z,1.5,'lead',600).t,156.6,0.05);
const K=Object.keys(P);let mg=0,mm=0,pg='',pm='';for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){const g=S.gc(P[K[i]],P[K[j]]),m=S.mapd(P[K[i]],P[K[j]]);if(g>mg){mg=g;pg=K[i]+'-'+K[j];}if(m>mm){mm=m;pm=K[i]+'-'+K[j];}}
console.log((pg!==pm?'OK  ':'FAIL')+' 실제로 가장 먼 짝 '+pg+' '+mg.toFixed(1)+' ≠ 지도로 가장 먼 짝 '+pm+' '+mm.toFixed(1));if(pg===pm)bad++;
const H=[35,150];eq('관제실 숨은 자리 복원 위도',S.trilat([P.asst,P.doc,P.robo],[P.asst,P.doc,P.robo].map(x=>S.gc(x,H)))[0],35,1e-6);
// 조수 하루의 3차원 실험실 정답
{const L=v=>Math.hypot(...v);const a=S.xyz(60,0),b=S.xyz(45,45);eq('실험1 시아 x',a[0],50,0.005);eq('실험1 시아 z',a[2],86.6,0.01);eq('실험1 모아 x',b[0],50,0.005);eq('실험1 모아 z',b[2],70.71,0.005);
 eq('실험2 시아 거리',100*Math.acos(5000/1e4),104.7,0.05);eq('실험2 모아 각',Math.acos(b[2]/100)/S.D,45,1e-6);eq('실험2 모아 거리',100*Math.acos(b[2]/100),78.5,0.05);
 const s3=[0,0,2*S.xyz(60,90)[2]];eq('실험3 시아 합 z',s3[2],173.2,0.01);const m3=[100,0,100].map(v=>v*100/L([100,0,100]));eq('실험3 모아 가운데 x',m3[0],70.71,0.005);
 eq('실험4 시아 넓이',Math.PI/3*1e4,10472,0.5);eq('실험4 모아 넓이',2*Math.PI/3*1e4,20944,0.5);
 const q=S.xyz(30,60);eq('실험5 시아 하루 거리',100*Math.acos(q[2]/100),104.72,0.005);eq('실험5 시아 박사 거리',100*Math.acos(q[0]/100),112.30,0.005);eq('실험5 시아 주판봇 거리',100*Math.acos(q[1]/100),72.27,0.005);
 eq('실험5 시아 x 복원',100*Math.cos(1.1230),43.3,0.02);eq('실험5 모아 y 복원',100*Math.cos(2.3562),-70.71,0.01);
 eq('실험6 시아 길이',L([100,0,20]),101.98,0.005);eq('실험6 시아 붙인 x',100*100/L([100,0,20]),98.06,0.005);eq('실험6 시아 붙인 z',20*100/L([100,0,20]),19.61,0.005);
 eq('실험6 모아 유사도',8/9,0.889,0.0005);eq('실험6 모아 사이각',Math.acos(8/9)/S.D,27.27,0.005);}
console.log(bad?bad+'개 틀림':'모두 맞음');process.exit(bad?1:0);
