# GPT로 받은 그림(out/*.webp)을 페이지 크기로 바꿔 img/에 넣고, p0.src.html의 자리 표시(<!--IMG:키-->)에 그림 상자를 끼운다.
# python3 build/place_images.py <out 폴더>
# 표지: LANCZOS 1600×900 손실 WebP 220 KB 이하 + og 1200×630 + 썸네일 600×400
# 나머지: 3:2 → 1200×800, 16:9 → 1200×675, 손실 WebP 140 KB 이하(품질을 낮춰 가며 맞춤), loading="lazy"
import os,sys,io,re,json
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import make_gpt_pack as M
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));IMG=os.path.join(ROOT,'img')
SRC=sys.argv[1]
INFO={i[0]:i for i in M.IMGS}
CAP={'map_overview':'여섯 정거장 놀이판 — 자리 → 거리 → 곧은 길 → 휘어짐 → 찾기 → 쫓기',
 'duel_wide':'두 술래의 전략 — 지금 자리를 쫓을까, 갈 곳을 앞질러 갈까',
 'scene_prologue':'구슬 행성 도착','scene_lv1':'① 모두 제자리에 — 핀 하나가 숫자 셋이 된다','scene_lv2':'② 평평한 지도 위 자 vs 지구본 위 실',
 'scene_lv3':'③ 같은 위도로 옆걸음? 북극을 넘는 초록 길이 더 짧다','scene_lv4':'④ 직각 세 개짜리 포위망','scene_lv5':'⑤ 세 원이 만나는 곳에 X3가','scene_lv6':'⑥ 판 위 한 걸음, 다시 땅에 붙이기',
 'scene_practice':'북극 관제실 — 이제 여러분 차례','scene_outro':'해 질 녘 구슬 행성',
 'coord_lv1':'3D 좌표로 보기 — 핀에서 바닥과 x·y 축으로 내린 점선이 (x, y, z)','coord_lv2':'3D 좌표로 보기 — 중심각, 땅 위 큰 원(초록)과 땅속 직선(보라), 평평한 지도 위 자(빨강)',
 'coord_lv3':'3D 좌표로 보기 — 큰 원은 중심을 지나는 평면(초록), 위도선은 중심을 비껴가는 평면(노랑)','coord_lv4':'3D 좌표로 보기 — 직각 세 개짜리 삼각형은 행성의 8분의 1, 평평한 종이 삼각형과 비교',
 'coord_lv5':'3D 좌표로 보기 — z·x·y 축 끝의 세 사람, 세 원이 만나는 한 점','coord_lv6':'3D 좌표로 보기 — 평평한 판 위 걸음(빨강)을 중심 쪽(파랑)으로 다시 땅에, 오른쪽은 임베딩 두 화살표',
 'track_pure':'추적 ① 보이는 곳 쫓기 — 늘 지금 자리를 겨냥해 뒤따라 휘는 길','track_lead':'추적 ② 앞질러 가기 — 만날 곳(노란 표시)으로 큰 원 하나',
 'track_equal':'추적 ③ 같은 속도라도 — 멀어지던 X3가 정반대 점을 지나 다시 다가오는 길목','track_zigzag':'추적 ④ 지그재그 — 예측 표시가 자꾸 빗나간다',
 'lab_intro':'조수 하루의 3차원 실험실 — 하루가 시범, 시아·모아가 따라 하기','lab_success':'실험 성공!'}
def save(im,path,W,H,cap):
    r=im.convert('RGB').resize((W,H),Image.LANCZOS)
    for q in (85,80,76,72,68,64,60,56,52):
        b=io.BytesIO();r.save(b,'WEBP',quality=q,method=6)
        if len(b.getvalue())<=cap*1024:break
    open(path,'wb').write(b.getvalue());return len(b.getvalue())//1024,q
rep={}
for k in INFO:
    p=os.path.join(SRC,k+'.webp')
    if not os.path.exists(p):continue
    im=Image.open(p)
    if k=='cover_01':
        rep[k]=save(im,os.path.join(IMG,'cover_01.webp'),1600,900,220)
        c=im.convert('RGB').resize((1600,900),Image.LANCZOS);h=round(1600/1.905);og=c.crop((0,(900-h)//2,1600,(900-h)//2+h)).resize((1200,630),Image.LANCZOS);og.save(os.path.join(IMG,'og_cover.png'),optimize=True)
        tw=1350;th=c.crop(((1600-tw)//2,0,(1600-tw)//2+tw,900)).resize((600,400),Image.LANCZOS);th.save(os.path.join(IMG,'thumb_01.webp'),'WEBP',quality=84)
    else:
        W,H=(1200,675) if INFO[k][2]=='16:9' else (1200,800)
        rep[k]=save(im,os.path.join(IMG,k+'.webp'),W,H,140)
# HTML 자리 표시 채우기
f=os.path.join(ROOT,'build','p0.src.html');h=open(f).read()
def fig(k):
    W,H=(1200,675) if INFO[k][2]=='16:9' else (1200,800)
    return ('<figure class="scene" data-img="%s"><img src="img/%s.webp" width="%d" height="%d" alt="%s" loading="lazy" decoding="async"><figcaption>%s</figcaption></figure>'%(k,k,W,H,INFO[k][6].replace('"','&quot;'),CAP[k]))
def sub(m):
    keys=m.group(1).split(',');body=''.join(fig(k) for k in keys if os.path.exists(os.path.join(IMG,k+'.webp')))
    cls='figrow' if len(keys)>1 else 'figone'
    return '<!--IMG:%s--><div class="%s">%s</div><!--/IMG-->'%(m.group(1),cls,body)
h=re.sub(r'<!--IMG:([a-z0-9_,]+)-->(?:.*?<!--/IMG-->)?',sub,h,flags=re.S)
# 표지 대체 글
h=re.sub(r'(<img class="art" src="img/cover_01.webp"[^>]*alt=")[^"]*(")',lambda m:m.group(1)+INFO['cover_01'][6]+m.group(2),h)
open(f,'w').write(h)
tot=sum(v[0] for v in rep.values())
print(json.dumps(rep,ensure_ascii=False));print('합계',tot,'KB · 표지',rep.get('cover_01'))
