# GPT 이미지 API 작업 꾸러미(gpt_api/)를 만든다: jobs.jsonl + refs/ + gpt_images.py + 00_안내.txt → zip
# python3 build/make_gpt_api_pack.py <참고 그림 폴더(/tmp/gpt/ref)> <zip 출력 경로>
# 그림 목록·문장은 make_gpt_pack.py(대화형 꾸러미)와 같은 것을 쓴다.
import os,sys,json,zipfile,shutil,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import make_gpt_pack as M
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=sys.argv[1] if len(sys.argv)>1 else '/tmp/gpt/ref'
ZIP=sys.argv[2] if len(sys.argv)>2 else os.path.join(ROOT,'..','sphere_tag_lab_gpt_api_pack.zip')
OUT=os.path.join(ROOT,'gpt_api');RD=os.path.join(OUT,'refs');os.makedirs(RD,exist_ok=True)
# 참고 그림: 영문 이름으로 바꾸고 긴 변 1024 이하 PNG
NAMES={'01':'R01_doctor','02':'R02_haru','03':'R03_fruitfly','04':'R04_jupanbot','05':'R05_sia','06':'R06_moa','07':'R07_x1_ribbon','08':'R08_x2_beret','09':'R09_x3_bell',
 '10':'R10_lineup_heights','11':'R11_current_cover_layout','12':'R12_view_position_xyz','13':'R13_view_three_distances','14':'R14_view_latitude_vs_great_circle',
 '15':'R15_view_triangle','16':'R16_view_three_rings','17':'R17_view_floating_steps','18':'R18_view_duel_trails','19':'R19_view_equal_speed'}
for f in sorted(os.listdir(SRC)):
    n=NAMES[f[:2]]+'.png';im=Image.open(os.path.join(SRC,f));im.thumbnail((1024,1024),Image.LANCZOS)
    if im.mode not in ('RGB','RGBA'):im=im.convert('RGBA')
    im.save(os.path.join(RD,n),optimize=True)
CHAR=[NAMES[k]+'.png' for k in ('01','02','03','04','05','06','07','08','09','10')]
EXTRA={'cover_01':['11'],'coord_lv1':['12'],'coord_lv2':['13'],'coord_lv3':['14'],'coord_lv4':['15'],'coord_lv5':['16'],'coord_lv6':['17'],
 'duel_wide':['18'],'track_pure':['18'],'track_lead':['18'],'track_equal':['19'],'track_zigzag':['19']}
SIZE={'16:9':'1536x864','3:2':'1536x1024'}
REFNOTE=("REFERENCE IMAGES: R01–R09 are the characters (doctor, Haru, fruit fly, AbaBot/jupanbot, Sia, Moa, X1, X2, X3) and R10 shows their relative heights — copy faces, hair, outfits and colors exactly. "
 "R11–R19, when attached, are screenshots of the web page's own views: copy only the layout, the camera angle and the line colors, never the text, numbers or UI frames in them. ")
OUTNOTE="The first attached image (cover_01) is the approved cover of this series: match its pixel-art style, palette and character look exactly. "
SOFT=[(r'\bchases?\b','follows'),(r'\bchasing\b','following'),(r'\bchaser\b','seeker'),(r'\bsprints\b','walks quickly'),(r'\btrapped\b','standing inside'),
 (r'\bcaught\b','found'),(r'\bpursuit\b','follow'),(r'\brunner\b','walker'),(r'\bruns\b','walks'),(r'\bhiding\b','playing hide-and-seek'),(r'\bhide\b','play hide-and-seek')]
STYLE_SHORT=("16-bit RPG style pixel art, rendered at high resolution with small dense pixels, bold dark outline, 2–3 tone shading, bright cheerful daytime, pale blue and white with lavender, mint and pink accents. "
 "A friendly children's science picture-book scene about a game of tag on a tiny round planet. Characters exactly as in the reference images. ")
def soft(scene):
    for a,b in SOFT:scene=re.sub(a,b,scene)
    return STYLE_SHORT+"SCENE: "+scene+" No text, letters or numbers anywhere."
jobs=[]
for k,c,ar,t,use,en,ko in M.IMGS:
    refs=CHAR+[NAMES[x]+'.png' for x in EXTRA.get(k,[])]
    ro=[] if k=='cover_01' else ['cover_01']
    base=(OUTNOTE if ro else '')+REFNOTE
    shape="Wide 16:9 composition." if ar=='16:9' else "Landscape 3:2 composition."
    jobs.append({"key":k,"use":use,"chat":c,"title":t,"alt":ko,"size":SIZE[ar],"refs":refs,"refs_out":ro,"after":None,
      "prompt":base+shape+"\n\n"+M.STYLE+"\n\nSCENE: "+en+"\n\n"+M.RULES,
      "prompt_soft":(OUTNOTE if ro else '')+shape+" "+soft(en)})
with open(os.path.join(OUT,'jobs.jsonl'),'w',encoding='utf-8') as f:
    for j in jobs:f.write(json.dumps(j,ensure_ascii=False)+'\n')
os.makedirs(os.path.join(OUT,'out'),exist_ok=True)
open(os.path.join(OUT,'out','여기에_그림이_생깁니다.txt'),'w').write('python gpt_images.py . 를 실행하면 이 폴더에 <키>.webp 그림이 생깁니다. 다 되면 이 out 폴더를 zip으로 묶어 보내 주세요.\n')
guide="""구슬 행성 술래잡기 — GPT 이미지 API 작업 꾸러미

그림 %d장 (표지 1 · 와이드 2 · 이야기 장면 8 · 3D 좌표 일러스트 6 · 3D 추적 일러스트 4 · 실험실·아웃트로 3). 참고 그림 %d장.
들어 있는 것: gpt_images.py(실행 파일) · jobs.jsonl(그림 %d장의 지시문) · refs/(참고 그림) · out/(결과가 생기는 폴더)

1) 한 번만:  pip install openai pillow
   API 키는 환경 변수로만 넣습니다(파일·대화·저장소에 적지 않기).
     macOS/Linux:  export OPENAI_API_KEY="키"
     Windows(PowerShell):  $env:OPENAI_API_KEY="키"
2) 이 zip을 푼 폴더에서:
     python gpt_images.py . --dry-run              장수와 어림 비용 보기
     python gpt_images.py . --only cover_01        표지 1장만 먼저 → out/cover_01.webp 확인
     (표지가 마음에 안 들면 out/cover_01.webp를 지우고 다시 실행)
     python gpt_images.py . --limit 5              다음 5장 시험
     python gpt_images.py . --budget 15            나머지(15달러 넘으면 멈춤, 다시 실행하면 이어서)
     API 없이 흐름만 시험:  python gpt_images.py . --fake --limit 3   (흰 그림이 생김 — 시험 뒤 out/ 의 흰 그림은 지우세요)
3) 다 되면 out/ 폴더를 zip으로 묶어 보내 주세요. 파일 이름(키.webp)은 그대로 둡니다. log.csv도 함께 주시면 막힌 그림을 고쳐 드립니다.

- 표지(cover_01)가 먼저 만들어지고, 나머지 23장은 그 표지를 첫 참고 그림으로 함께 보내 그림체를 맞춥니다(refs_out).
  표지가 없거나 막히면 나머지는 '건너뜀'으로 남습니다.
- 모델 기본값 gpt-image-2.6-flare, 품질 medium, moderation=low (앞선 꾸러미와 같음). 바꾸려면 --model, --quality.
- 막힌 그림(moderation_blocked)은 같은 문장으로 다시 보내지 않고, 더 짧은 판(prompt_soft)으로 한 번만 더 시도합니다.
- 3D 좌표·추적 그림에는 페이지 화면 캡처(R12~R19)를 함께 보내 구도와 선 색을 맞춥니다. 캡처 속 글자는 따라 그리지 말라고 지시문에 적어 두었습니다.
- 크기: 16:9 그림은 1536x864, 3:2 그림은 1536x1024. 페이지에는 표지 1600×900, 나머지 1200×800 WebP로 바꿔 넣습니다.
- refs/ 의 캐릭터 그림은 저작권자 안상선의 자료입니다. 이 zip을 공개 저장소나 다른 곳에 올리지 마세요.
"""%(len(jobs),len(os.listdir(RD)),len(jobs))
open(os.path.join(OUT,'00_안내.txt'),'w').write(guide)
z=zipfile.ZipFile(ZIP,'w',zipfile.ZIP_DEFLATED)
for base,_,fs in os.walk(OUT):
    for f in fs:
        p=os.path.join(base,f);rel=os.path.relpath(p,OUT)
        if rel.startswith('out'+os.sep) and not f.endswith('.txt'):continue
        if rel=='log.csv':continue
        z.write(p,os.path.join('sphere_tag_lab_gpt_api',rel))
z.close();print(len(jobs),'jobs',os.path.getsize(ZIP)//1024,'KB')
