# 픽셀 표지 cover_01을 코드로 그린다 (16비트 픽셀풍 · 원래 격자 800×450 → NEAREST ×2 = 1600×900, 그림 한 점 = 화면 2점)
# python3 build/make_cover.py <ahnboat_lab_explainer 경로>
# 결과: img/cover_01.webp (1600×900), img/og_cover.png (1200×630), img/thumb_01.webp (600×400), img/cover_01_grid800.png (원래 격자)
import sys,os,math
from PIL import Image,ImageDraw
PACK=sys.argv[1] if len(sys.argv)>1 else '../../adminmrobo/ahnboat_lab_explainer'
CP=os.path.join(PACK,'packs/character/character_pack/webp/192')
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(R,'img');os.makedirs(OUT,exist_ok=True)
W,H=800,450
im=Image.new('RGB',(W,H),(246,248,250));d=ImageDraw.Draw(im)
# 벽 무늬 · 바닥
for y in range(0,330,6):d.line([(0,y),(W,y)],fill=(240,243,247))
for y in range(330,H):
    for x in range(0,W,2):
        c=(222,228,236) if ((x//16)+(y//16))%2 else (232,236,242);d.point((x,y),c);d.point((x+1,y),c)
d.rectangle([0,328,W,331],fill=(190,198,208))
# 큰 창 (낮 하늘)
wx0,wy0,wx1,wy1=210,24,590,316
d.rectangle([wx0-6,wy0-6,wx1+6,wy1+6],fill=(150,160,176));d.rectangle([wx0,wy0,wx1,wy1],fill=(196,224,250))
for i,yy in enumerate(range(wy0,wy1,8)):d.rectangle([wx0,yy,wx1,yy+3],fill=(186,216,246) if i%2 else (204,230,252))
for cx,cy,rr in ((260,70,10),(282,66,14),(305,72,10),(520,90,9),(540,84,13),(560,92,9)):d.ellipse([cx-rr,cy-rr//2,cx+rr,cy+rr//2],fill=(250,252,255))
# 행성 (구슬 행성) — 픽셀 명암 3단계
PX,PY,PR=400,170,112
def sph(lat,lon,yaw=-25,pitch=22):
    a,b=math.radians(lat),math.radians(lon);x,y,z=math.cos(a)*math.cos(b),math.cos(a)*math.sin(b),math.sin(a)
    A,Bp=math.radians(yaw),math.radians(pitch);x1=x*math.cos(A)+y*math.sin(A);y1=-x*math.sin(A)+y*math.cos(A)
    x2=x1*math.cos(Bp)+z*math.sin(Bp);z2=-x1*math.sin(Bp)+z*math.cos(Bp);return (PX+PR*y1,PY-PR*z2,x2)
for yy in range(PY-PR,PY+PR+1):
    for xx in range(PX-PR,PX+PR+1):
        dx,dy=(xx-PX)/PR,(yy-PY)/PR;q=dx*dx+dy*dy
        if q<=1:
            l=(1-q)**0.5*0.6+(-dx*0.45-dy*0.55)*0.5
            c=(226,238,252) if l>0.62 else (196,218,246) if l>0.35 else (160,190,236) if l>0.12 else (126,158,214)
            if (xx+yy)%2==0 and 0.33<l<0.37:c=(178,204,240)
            im.putpixel((xx,yy),c)
d.ellipse([PX-PR,PY-PR,PX+PR,PY+PR],outline=(40,72,150),width=2)
def poly(pts,col,w=1,front_only=True,dash=0):
    for i in range(len(pts)-1):
        a,b=pts[i],pts[i+1]
        if front_only and (a[2]<0 or b[2]<0):continue
        if dash and (i//dash)%2:continue
        d.line([a[:2],b[:2]],fill=col,width=w)
for lat in (-60,-30,0,30,60):poly([sph(lat,l) for l in range(-180,181,4)],(110,140,200) if lat else (70,105,180))
for lon in range(-180,180,30):poly([sph(la,lon) for la in range(-90,91,4)],(110,140,200))
# 큰 원 길(초록) vs 평평한 지도 길(빨간 점선)
def slerp(p,q,n=60):
    def v(lat,lon):a,b=math.radians(lat),math.radians(lon);return (math.cos(a)*math.cos(b),math.cos(a)*math.sin(b),math.sin(a))
    A,Bv=v(*p),v(*q);w=math.acos(sum(i*j for i,j in zip(A,Bv)));o=[]
    for i in range(n+1):
        t=i/n;s=math.sin(w);u=[(math.sin((1-t)*w)*A[k]+math.sin(t*w)*Bv[k])/s for k in range(3)]
        o.append(sph(math.degrees(math.asin(u[2])),math.degrees(math.atan2(u[1],u[0]))))
    return o
poly([sph(50,-60+i*1.5) for i in range(81)],(201,48,44),2,dash=3)
poly(slerp((50,-60),(50,60)),(19,115,58),3)
# 캐릭터 (캐릭터 팩 192px → 축소·색 줄이기)
def char(key,h,flip=False):
    c=Image.open(os.path.join(CP,key.split('_')[0],key+'.webp')).convert('RGBA');bb=c.getbbox();c=c.crop(bb)
    s=h/c.size[1];c=c.resize((max(1,round(c.size[0]*s)),h),Image.BOX)
    a=c.getchannel('A').point(lambda v:255 if v>120 else 0);rgb=c.convert('RGB').quantize(40,method=Image.MEDIANCUT).convert('RGB');rgb.putalpha(a)
    return rgb.transpose(Image.FLIP_LEFT_RIGHT) if flip else rgb
def put(c,cx,base):im.paste(c,(int(cx-c.size[0]/2),int(base-c.size[1])),c)
# 행성 위 작은 식구들: 시아(술래), X1·X2·X3(숨는 쪽)
for key,(la,lo),h in (('sia_e07',(50,-60),30),('x1_e09',(62,40),24),('x2_e16',(18,40),24),('x3_e13',(-25,10),22)):
    x,y,z=sph(la,lo);put(char(key,h),x,y+4)
# 관제 책상과 모니터 (하루)
d.rectangle([604,214,764,300],fill=(60,66,80));d.rectangle([610,220,758,294],fill=(18,40,52))
for i in range(6):d.line([(616,232+i*10),(616+18+i*14,232+i*10)],fill=(91,239,165))
d.ellipse([690,232,742,284],outline=(91,239,165),width=2);d.line([(694,258),(738,258)],fill=(91,239,165));d.arc([700,236,732,280],270,90,fill=(91,239,165))
d.rectangle([672,300,690,320],fill=(90,96,110));d.rectangle([590,318,790,328],fill=(170,140,110));d.rectangle([590,328,790,334],fill=(140,110,84))
# 왼쪽 선반(초파리)
d.rectangle([92,256,214,264],fill=(170,140,110));d.rectangle([92,264,214,268],fill=(140,110,84))
for x0 in (100,120,190):d.rectangle([x0,236,x0+10,256],fill=(155,63,181) if x0==100 else (19,115,58) if x0==120 else (241,200,74))
# 바닥 그림자
for cx,w2 in ((300,70),(470,60),(640,62),(735,46)):d.ellipse([cx-w2,428,cx+w2,442],fill=(205,211,219))
put(char('fly_e07',78,flip=True),160,258)          # 초파리: 왼쪽에서 오른쪽을 본다
put(char('doc_e08',176),300,438)                   # 박사: 가운데 앞
put(char('moa_e19',138),470,440)                   # 모아
put(char('asst_e07',158),632,442)                  # 하루: 관제 책상 앞
put(char('robo_e16',118),738,436)                  # 주판봇: 오른쪽에서 왼쪽
im.save(os.path.join(OUT,'cover_01_grid800.png'))
big=im.resize((W*2,H*2),Image.NEAREST)
for q in (90,86,82,78,74,70):
    big.save(os.path.join(OUT,'cover_01.webp'),'WEBP',quality=q,method=6)
    if os.path.getsize(os.path.join(OUT,'cover_01.webp'))<=220*1024:break
# 공유 미리보기 1200×630 (1.905:1), 썸네일 600×400 (3:2)
ch=round(800/1.905);og=im.crop((0,(H-ch)//2,800,(H-ch)//2+ch)).resize((1200,630),Image.NEAREST);og.save(os.path.join(OUT,'og_cover.png'),optimize=True)
tw=round(H*1.5);th=im.crop(((W-tw)//2,0,(W-tw)//2+tw,H)).resize((600,400),Image.LANCZOS);th.save(os.path.join(OUT,'thumb_01.webp'),'WEBP',quality=86)
print({f:os.path.getsize(os.path.join(OUT,f))//1024 for f in os.listdir(OUT)},'KB')
