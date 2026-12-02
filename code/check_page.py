# 브라우저 검사: python3 code/check_page.py  (playwright + Chrome)
# 390·1280px 가로 넘침, 콘솔 오류, 빈 캐릭터 그림, 하루의 실험실 6개(조작 전 미통과 · 틀린 답 미통과 · 정답 통과), 미션 판정(조작 전 미통과 → 정답 조작 후 통과), 지식 색인, 대결 결과를 확인한다.
import asyncio,sys,os
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT='--shot' in sys.argv
async def main():
    bad=0
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
        for W in (390,1280):
            pg=await b.new_page(viewport={'width':W,'height':900});errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'fonts' not in m.text and 'ERR_FAILED' not in m.text and 'ERR_FILE_NOT_FOUND' not in m.text else None)
            await pg.route('**/fonts.*/**',lambda r:r.abort())
            await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_timeout(1200)
            sw=await pg.evaluate('document.documentElement.scrollWidth')
            emp=await pg.evaluate("[...document.querySelectorAll('img')].filter(i=>!i.getAttribute('src')).length")
            pre=await pg.evaluate("document.querySelectorAll('#mis7 li.pass').length")
            r=await pg.evaluate("""()=>{const L=window.__lab7,o=[];
              o.push(L.set({tab:'tbl',sel:L.maxM}).PASS.m1?1:0);
              o.push(L.set({sel:L.maxG}).PASS.m1?1:0);
              o.push(L.set({tab:'hide',lat:10,lon:60}).PASS.m2?1:0);
              o.push(L.set({lat:35,lon:150}).PASS.m2?1:0);
              const a=L.set({tab:'run',vr:1,strat:'pure',ev:'side'});o.push(a.PASS.m3?1:0);
              const c=L.set({vr:1,strat:'lead',ev:'side'});o.push(c.PASS.m3?1:0);return [o,a.res,c.res]}""")
            hl=await pg.evaluate("""()=>{const H=window.__hlab,pre=H.state().some(x=>x.sia||x.moa);const wrong=H.solve(0,'sia',[1,2,3]);
              const r=[];for(let i=0;i<6;i++){r.push(H.solve(i,'sia')&&H.solve(i,'moa'));}return {n:H.labs.length,pre:pre,wrong:wrong,ok:r.every(Boolean)&&H.state().every(x=>x.sia&&x.moa)}}""")
            kg=await pg.evaluate("!!document.querySelector('#kg-mount')&&document.querySelector('#kg-mount').children.length>0")
            kd=await pg.evaluate("document.querySelector('#kd').textContent")
            await pg.click('#duel [data-go]');await pg.wait_for_timeout(300)
            dv=await pg.evaluate("[document.querySelector('#d-vf').textContent,document.querySelector('#d-vr').textContent]")
            if SHOT:
                await pg.wait_for_timeout(3000)
                for sid in ['cover','top','lv1','lv2','lv3','lv4','lv5','lv6','duel','practice','sum','kg']:
                    el=await pg.query_selector('#'+sid)
                    if el: await el.screenshot(path='/tmp/shot_%d_%s.png'%(W,sid))
            ok=hl['n']==6 and not hl['pre'] and not hl['wrong'] and hl['ok'] and sw<=W and not errs and emp==0 and pre==0 and r[0]==[0,1,0,1,0,1] and kg
            bad+=0 if ok else 1
            print(('OK  ' if ok else 'FAIL'),W,'px · 가로',sw,'· 오류',errs[:3],'· 빈 그림',emp,'· 조작 전 통과',pre,'· 미션',r,'· 실험실',hl,'· 색인',kg,'· 대결',kd,dv)
        await b.close()
    sys.exit(1 if bad else 0)
asyncio.run(main())
