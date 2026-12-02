# 캐릭터 팩(ahnboat_lab_explainer/packs/character/character_pack/webp/96)에서 이 페이지가 쓰는 표정만 골라 build/sprites96.js를 만든다.
# python3 build/make_sprites.py <ahnboat_lab_explainer 경로>
import sys,base64,json,os
PACK=sys.argv[1] if len(sys.argv)>1 else '../../adminmrobo/ahnboat_lab_explainer'
D=os.path.join(PACK,'packs/character/character_pack/webp/96')
PICK={'doc':['e07','e08','e09','e10','e16','e01','e04','e12'],
      'asst':['e04','e07','e09','e13','e19','e24','e01','e16','e10'],
      'fly':['e09','e07','e10','e13','e12','e04','e02'],
      'robo':['e01','e16','e15','e14','e07','e04','e09','e12','e02'],
      'sia':['e04','e09','e13','e07','e24','e10','e19'],
      'moa':['e04','e13','e19','e24','e01','e09','e12'],
      'x1':['e13','e16','e09','e01','e04','e15','e24'],'x2':['e13','e16','e09','e01','e04','e15','e24'],'x3':['e13','e16','e09','e01','e04','e15','e24']}
S={}
for who,ids in PICK.items():
  for i in ids:
    p=os.path.join(D,who,'%s_%s.webp'%(who,i))
    S['%s_%s'%(who,i)]='data:image/webp;base64,'+base64.b64encode(open(p,'rb').read()).decode()
meta=json.load(open(os.path.join(PACK,'manifest.json')))['packs'][0]['assets']
js='/* 캐릭터 팩 lab4 %s (adminmrobo/fruitfly-lab-expressions @ %s), 96px, %d장 */\nvar SPRITE=%s;\n'%(meta['version'],meta['commit'],len(S),json.dumps(S))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sprites96.js'),'w').write(js)
print(len(S),'sprites',round(len(js)/1024),'KB')
