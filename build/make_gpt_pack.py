# ChatGPT(GPT 이미지)용 그림 요청 꾸러미를 만든다: gpt/ 폴더(요청서·대화별 붙여 넣기 파일·체크리스트) + zip
# python3 build/make_gpt_pack.py <참고 그림 폴더> <zip 출력 경로>
import os,sys,zipfile,csv,io
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF=sys.argv[1] if len(sys.argv)>1 and __name__=='__main__' else '/tmp/gpt/ref'
ZIP=sys.argv[2] if len(sys.argv)>2 and __name__=='__main__' else os.path.join(ROOT,'..','sphere_tag_lab_gpt_pack.zip')
OUT=os.path.join(ROOT,'gpt')

STYLE="""ART STYLE (required for every image): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks). Rich detail in faces, hair, hands, clothes and props. Bold dark outline, 2–3 tone shading, small highlights. No smooth gradients, no painterly, vector, watercolor, anime-cel or 3D-render look.
WORLD: "Marble Planet" — a small pale-blue planet only about 200 meters across, like a round playground floating in a bright sky, covered with a soft latitude-longitude grid drawn like chalk lines. A tiny white control tower with a pink flag stands on its north pole. Bright, cheerful daytime; white and pale-blue palette with lavender, mint, pink and amber accents.
COLOR CODE (keep it consistent in every image): x axis = red arrow, y axis = green arrow, z axis = blue arrow, all starting from the planet's center. Shortest path on the planet (great circle) = glowing green line. Flat-map ruler line = red dashed line. Same-latitude path = yellow dotted line. Straight line through the ground (chord) = purple dashed line. Chaser's trail = the chaser's own color. Runner's trail = dark navy dotted line.
CHARACTERS (match the uploaded reference images exactly, drawn in this pixel style; height order: scientist ≥ pink-haired girl > robot > fruit fly):
- DOCTOR: chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie (referee and teacher)
- HARU: girl researcher, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans (the calculating assistant in the control tower)
- FLY: anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings (the doubter)
- ROBO: boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus (the confident fast calculator)
- SIA: calm girl maid intern, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron (the first chaser, "it" in tag)
- MOA: gentle girl maid intern, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt (the chaser's helper)
- X1, X2, X3: cute solid dark navy-black silhouettes with a thin purple rim light, two round white dot eyes, pink blush pixels, never scary. X1 has a pink ribbon on a side ponytail, X2 a beret and teal-glinting glasses, X3 a cat-ear hood and a small yellow bell (the hiders/runners)
Do not mirror DOCTOR, HARU, SIA, MOA (their hair streaks and ribbon stay on the same side as the references)."""
RULES="""HARD RULES: absolutely no text, no letters, no numbers, no symbols, no labels, no speech-bubble text, no watermark, no logo anywhere in the image (monitors, signs, maps and diagrams stay wordless — captions are added later on the web page). No weapons, no blood, no scary mood, no real brands or flags. Keep every face and hand away from the edges; keep the bottom-left corner plain and simple."""

# (키, 대화, 비율, 제목, 쓰는 곳, 영어 장면, 한국어 대체 글)
IMGS=[
 ('cover_01',1,'16:9','표지','페이지 맨 위 표지',
  "Website cover. A bright laboratory with a large window; outside floats Marble Planet with its grid. On the planet a glowing green great-circle arc bends up over the north pole while a red dashed flat-map line runs along the same latitude below it. Tiny SIA stands on the planet as the chaser, tiny X1, X2, X3 hide at three different spots. Inside: DOCTOR center foreground presenting the planet with an open palm; HARU at a control desk on the right with a wordless monitor showing a small green globe, raising one index finger; MOA between them with sparkling eyes; FLY on a wall shelf on the left, facing right, holding a magnifying glass, suspicious; ROBO on the far right facing left, confident, holding its abacus. Mood: curious, friendly rivalry, the moment before the chase.",
  "낮의 연구실 창밖에 구슬 행성이 떠 있고, 초록 큰 원 길과 빨간 점선 지도 길이 그려져 있다. 행성 위에 술래 시아와 숨은 X1·X2·X3, 앞쪽에 박사·모아·하루·주판봇, 왼쪽 선반에 초파리 연구원."),
 ('map_overview',2,'16:9','큰 그림 — 여섯 단계 놀이 지도','큰 그림 섹션',
  "A board-game style overview of the whole adventure on Marble Planet, seen from above at an angle: six small stations placed around the planet connected by a winding green path. Station 1: a pin with three thin red, green and blue rays from the planet's center. Station 2: a string pulled taut between two pins. Station 3: a green arc bending over the pole next to a yellow dotted circle. Station 4: three ropes forming a fat triangle. Station 5: three glowing rings crossing over a cave. Station 6: a transparent flat board touching the planet with footprints lifting off. Each station has one or two small characters acting it out (HARU, SIA, MOA, DOCTOR, ROBO, FLY, X1-X3 spread across stations). Wordless, like a cheerful game map.",
  "구슬 행성 둘레에 여섯 정거장(자리·거리·곧은 길·휘어짐·찾기·쫓기)이 초록 길로 이어진 놀이판 지도."),
 ('duel_wide',2,'16:9','대결 와이드 — 두 추적 전략','대결 섹션 위',
  "Wide action scene on Marble Planet seen from space, the whole sphere visible with its grid and faint red, green, blue axes through the center. Two copies of X3 run east along the same glowing green great circle, leaving navy dotted trails. FLY sprints from the upper-left directly toward where the runner is now, its pink-red trail curving behind the runner (a pursuit curve). ROBO rolls on its treads along a straight green arc toward a glowing amber target mark ahead of the runner, guided by a thin dotted beam from HARU's north-pole tower. DOCTOR holds a referee flag at the side, MOA cheers. Both chasers look equally confident; nobody has won yet.",
  "행성 위에서 달리는 X3 둘을 초파리 연구원은 뒤따라 휘는 길로, 주판봇은 앞쪽 표시 지점으로 곧게 쫓는다. 북극 탑의 하루가 빛줄기로 표시 지점을 알려 준다."),
 ('scene_prologue',3,'3:2','프롤로그','프롤로그 섹션',
  "Arrival on Marble Planet: a small round shuttle has just landed near the equator. DOCTOR steps out first with a referee whistle and points at the planet's grid lines on the ground; HARU climbs the north-pole tower in the distance waving; SIA ties her apron strings, ready to be the chaser; MOA looks around in wonder; X1, X2 and X3 giggle and scatter to hide; ROBO unrolls a flat paper map; FLY touches the curved ground with a gloved hand, suspicious. The planet curves away visibly at the horizon.",
  "작은 셔틀이 구슬 행성 적도에 내리고, 박사가 땅의 격자선을 가리킨다. 시아는 술래 준비, X1·X2·X3는 흩어져 숨고, 주판봇은 평평한 지도를, 초파리 연구원은 둥근 땅을 만져 본다."),
 ('scene_lv1',3,'3:2','① 자리 — 모두 제자리에','① 자리',
  "Close-up of Marble Planet like a round playground. All nine characters stand at their own spots on the curved surface: HARU on the north-pole tower balcony, DOCTOR on the equator with a whistle, SIA near the top stretching, MOA on the west side, ROBO on the east side of the equator, FLY in a small swamp to the southwest, X1, X2, X3 at scattered spots (one peeking over the pole). One glowing amber pin marks a crossing of a latitude line and a longitude line, with three thin rays (red, green, blue) from the planet's center showing the pin becoming three coordinates.",
  "격자가 그려진 행성 위에 아홉 식구가 각자 자리에 서 있고, 노란 핀 하나에서 행성 중심으로 빨강·초록·파랑 빛줄기 세 개가 이어진다."),
 ('scene_lv2',3,'3:2','② 거리 — 지도 자 vs 지구본 위 실','② 거리',
  "Inside the bright lab. On the left ROBO proudly lays a flat paper world map on a table and measures with a long straight ruler; the map's top edge is visibly stretched wide. On the right FLY, facing left, pulls a taut green string between two pins on a desk globe; the string arcs over the north pole. Between them SIA looks back and forth, puzzled, holding a whistle. In the background HARU at a wordless monitor raises a finger, about to announce the real distance. The ruler line is long and red; the string on the globe is short and green.",
  "주판봇이 평평한 지도에 자를 대고, 초파리 연구원은 지구본 위에 초록 실을 당겨 북극을 넘는 짧은 길을 보여 준다. 가운데서 시아가 고개를 갸웃한다."),
 ('scene_lv3',3,'3:2','③ 곧은 길 — 북쪽으로 휜 길','③ 곧은 길',
  "On Marble Planet near the north. MOA starts to walk sideways along a yellow dotted latitude circle, but stops in surprise as a glowing green path curves up over the north pole to X1 waiting on the far side. A tiny pixel airplane flies along the same green arc above. HARU on the north-pole tower points along the green arc; X1 waves.",
  "모아가 노란 위도선을 따라가려다 북극을 넘어 휘는 초록 길을 보고 놀란다. 작은 비행기가 초록 길 위를 난다."),
 ('scene_lv4',4,'3:2','④ 휘어짐 — 세 술래의 포위망','④ 휘어짐',
  "Marble Planet seen from slightly above. Three glowing green ropes along great circles form a big rounded triangle: HARU holds one corner at the north pole, DOCTOR a corner on the equator, ROBO the third corner on the equator a quarter turn away. Each corner shows a perfect right-angle bend glowing softly (three right angles). Inside the triangle X2 looks around, surprised and trapped. SIA watches from the side, thinking with a finger on her chin.",
  "하루·박사·주판봇이 초록 줄로 행성 위에 직각 세 개짜리 큰 삼각형을 만들고, 안에 갇힌 X2가 두리번거린다."),
 ('scene_lv5',4,'3:2','⑤ 찾기 — 세 사람의 소리 신호','⑤ 찾기',
  "Marble Planet. Three soft glowing rings spread over the ground like ripples, each centered on one character: a pink ring from HARU on the north-pole tower, a purple ring from DOCTOR on the equator, a teal ring from ROBO. The three rings cross at exactly one point above a small cave entrance, where X3 (cat-ear hood, yellow bell) peeks out, caught. MOA points at the crossing point excitedly; SIA runs toward it.",
  "하루·박사·주판봇에게서 퍼진 빛의 원 세 개가 동굴 위 한 점에서 만나고, 동굴의 X3가 들킨 얼굴로 내다본다."),
 ('scene_lv6',4,'3:2','⑥ 쫓기 — 판 위 한 걸음, 다시 땅에','⑥ 쫓기',
  "Side view of the curved planet surface. SIA steps forward on a transparent flat glass board touching the planet at one point; because the board is flat, her next steps float slightly above the curved ground (a row of faint footprints rising off the surface). HARU gently pulls her back down with a soft pink ribbon of light pointing toward the planet's center. Far ahead X3 waits. DOCTOR nods, a small purple spark in his hand.",
  "시아가 행성에 닿은 투명한 판 위로 걸어 땅에서 조금씩 떠오르고, 하루가 분홍 빛 리본으로 시아를 다시 땅에 붙인다."),
 ('scene_practice',4,'3:2','북극 관제실','실전 연습장',
  "Inside a cozy round control room at the top of the north-pole tower, a big window showing the curve of Marble Planet below. Three wordless monitors: one shows a grid of small colored dots like a table of pairs, one shows three overlapping rings on a globe, one shows two curved chase trails on a globe. An empty swivel chair faces the monitors, inviting the viewer to sit. HARU stands beside the chair gesturing 'your turn'; ROBO and FLY lean in from either side; SIA holds a clipboard.",
  "북극 탑 꼭대기 관제실, 글자 없는 모니터 세 개와 빈 의자 옆에서 하루가 \"이제 여러분 차례\"라고 손짓한다."),
 ('coord_lv1',5,'3:2','3D 좌표 ① — 핀 하나, 숫자 셋','① 자리 패널 옆',
  "Clean pixel-art infographic, no characters except a tiny HARU in the corner pointing. A large transparent Marble Planet with its grid; red x, green y and blue z axis arrows from the center. One amber pin on the surface at mid-northern latitude. From the pin: a dashed line straight down to the equator plane, then two dashed lines along the floor to the x and y axes, forming a clear box-corner construction that shows the pin's three coordinates. A small right triangle inside the planet (center, floor point, pin) highlighted in soft amber.",
  "투명한 행성과 빨강 x·초록 y·파랑 z 축, 표면의 노란 핀에서 바닥 평면과 x·y 축으로 내린 점선이 상자 모서리처럼 좌표 셋을 보여 준다."),
 ('coord_lv2',5,'3:2','3D 좌표 ② — 세 가지 거리','② 거리 패널 옆',
  "Clean pixel-art infographic. Left two-thirds: transparent Marble Planet with red, green, blue axes; two arrows from the center to two people on the surface (tiny SIA and tiny X1); between their heads a glowing green arc on the surface (great circle) and a purple dashed straight line through the inside of the planet (chord); a small amber angle wedge at the center between the two arrows. Right third: the same two people on a flat unrolled rectangle map, connected by a long red dashed ruler line, the map's top band visibly stretched. Tiny ROBO next to the flat map, tiny FLY next to the globe.",
  "왼쪽 투명한 행성에서 중심 화살표 둘 사이의 각, 표면의 초록 큰 원과 땅속 보라 점선. 오른쪽 평평한 지도 위 긴 빨간 점선 자."),
 ('coord_lv3',5,'3:2','3D 좌표 ③ — 위도선 vs 큰 원','③ 곧은 길 패널 옆',
  "Clean pixel-art infographic. Transparent Marble Planet with axes. Two points on the same northern latitude on opposite sides. A yellow dotted latitude circle connects them the long way around; a glowing green great-circle arc connects them over the north pole. A translucent green plane slices through the planet's center along the green arc, showing that a great circle lies in a plane through the center; a smaller translucent yellow plane slices above the center along the latitude circle. Tiny MOA at one point, tiny X1 at the other.",
  "같은 위도 두 점을 잇는 노란 위도선(중심을 지나지 않는 평면)과 북극을 넘는 초록 큰 원(중심을 지나는 평면)."),
 ('coord_lv4',6,'3:2','3D 좌표 ④ — 직각 세 개짜리 삼각형','④ 휘어짐 패널 옆',
  "Clean pixel-art infographic. Transparent Marble Planet with axes seen from slightly above. A spherical triangle drawn in glowing green: north pole to a point on the equator on the red x axis, along the equator a quarter turn to a point on the green y axis, back up to the north pole. All three corners marked with small glowing square right-angle marks. The triangle's area is softly filled with pale mint, exactly one eighth of the sphere. Next to the planet, a small flat paper triangle with its three corners folded together into a straight line (the flat world rule) for comparison. Tiny HARU, DOCTOR and ROBO stand at the three corners.",
  "북극·x축 끝·y축 끝을 잇는 직각 세 개짜리 구면 삼각형(행성 8분의 1)과 옆의 평평한 종이 삼각형 비교."),
 ('coord_lv5',6,'3:2','3D 좌표 ⑤ — 축 끝의 세 사람','⑤ 찾기 패널 옆',
  "Clean pixel-art infographic. Transparent Marble Planet with axes. HARU stands at the tip of the blue z axis (north pole), DOCTOR at the tip of the red x axis, ROBO at the tip of the green y axis, all on the surface. From each, a glowing ring on the surface (pink, purple, teal) at different sizes; the three rings meet at one point on the far lower side where tiny X3 hides. From that point, three thin dashed lines drop perpendicular onto the three axes, showing that each person's distance tells one coordinate.",
  "z·x·y 축 끝에 선 하루·박사·주판봇, 세 사람의 빛 원이 한 점에서 만나고 그 점에서 세 축으로 점선이 내려간다."),
 ('coord_lv6',6,'3:2','3D 좌표 ⑥ — 접평면과 붙이기','⑥ 쫓기 패널 옆',
  "Clean pixel-art infographic, side cut-away view of Marble Planet's upper part with axes. A transparent flat board (tangent plane) touches the surface at SIA's starting point. A red arrow goes straight along the board and ends slightly above the ground (a gap clearly visible between the arrow tip and the surface). A blue arrow from the planet's center through that tip shows it being pulled back down onto the surface (the retraction). A green arc on the surface shows the true step along the ground. Inset on the right: two arrows from a common origin on a small sphere with an amber angle between them, standing for AI embeddings and cosine similarity; tiny MOA points at it.",
  "행성에 닿은 투명한 판 위 빨간 걸음이 땅에서 뜨고, 중심 쪽 파란 화살표로 다시 땅에 붙는다. 오른쪽에 임베딩 두 화살표와 사이각."),
 ('track_pure',7,'3:2','추적 ① — 보이는 곳 쫓기','대결 결과 아래',
  "Pixel-art tracking diagram on Marble Planet seen from space with faint axes. X3 runs along a straight green great circle leaving a navy dotted trail with evenly spaced footprints. FLY chases by always aiming at where X3 is right now: FLY's pink-red trail is a long curve that bends around and ends up following behind X3 (a classic pursuit curve). Small arrows along FLY's trail always point at X3's current position. Mood: determined but a bit late.",
  "초파리 연구원이 X3의 지금 자리만 겨냥해 뒤따라 휘는 추적 곡선."),
 ('track_lead',7,'3:2','추적 ② — 앞질러 가기','대결 결과 아래',
  "Pixel-art tracking diagram on Marble Planet seen from space with faint axes. X3 runs along a green great circle leaving a navy dotted trail. ROBO goes along a single short straight great-circle arc (teal) to a glowing amber X-mark ahead of X3 where both arrive at the same moment. A thin dotted beam from HARU's north-pole tower to the amber mark shows the predicted meeting point. Ghost images of X3 at equal time steps show the prediction.",
  "주판봇이 하루가 계산한 만남 지점(노란 표시)까지 큰 원 하나로 곧게 가서 X3를 앞지른다."),
 ('track_equal',7,'3:2','추적 ③ — 같은 속도에서도 잡힌다','관제실 쫓기',
  "Pixel-art tracking diagram on Marble Planet seen from space with faint axes. X3 runs straight away from SIA along a glowing green great circle (navy dotted trail with footprints). The trail goes over the far side of the planet, past the point exactly opposite SIA's start (mark that point with a small pale star), and then starts curving back toward SIA's side. SIA has walked a short teal arc in the other direction and calmly waits at the meeting point on that same great circle. DOCTOR on the side gives a thumbs up. Mood: clever surprise — on a round world you cannot run away forever.",
  "X3가 시아에게서 큰 원을 따라 곧게 멀어지지만 정반대 점을 지나 다시 다가오고, 시아는 짧은 길로 그 길목에 먼저 가서 기다린다."),
 ('track_zigzag',7,'3:2','추적 ④ — 지그재그 도망','관제실 AI 판단 코너',
  "Pixel-art tracking diagram on Marble Planet. X3 runs in a zigzag pattern of alternating diagonal segments on the surface (navy dotted trail). ROBO's predicted amber target marks keep appearing in the wrong place and fading, his teal trail bends several times; FLY's pink-red trail follows closely behind. ROBO's screen face looks flustered, FLY smirks. Shows that prediction depends on the runner keeping a straight course.",
  "지그재그로 달리는 X3 때문에 주판봇의 예측 표시가 자꾸 빗나가고, 초파리 연구원이 바짝 뒤따른다."),
 ('lab_intro',8,'3:2','조수 하루의 3차원 실험실','실험실 안내(히어로 아래)',
  "A cozy lab bench with a large floating holographic grid showing a transparent sphere with red, green and blue axes (wordless). HARU stands at the bench demonstrating, pointing at a glowing pin on the sphere with one hand and holding a small calculator in the other. SIA and MOA stand beside her copying the same pose with their own calculators and notebooks, concentrating. On the bench: a desk globe, a ruler, a ball of green string. Warm, encouraging mood.",
  "하루가 홀로그램 좌표축 앞에서 시범을 보이고, 시아와 모아가 계산기를 들고 똑같이 따라 한다."),
 ('lab_success',8,'3:2','실험 성공','실험실 끝 맺음 그림',
  "The same lab bench. SIA and MOA high-five each other, their calculators glowing; HARU claps happily with sparkle effects; on the hologram the sphere shows a green check-like glow of light (no symbols, just a soft green burst). X1, X2, X3 peek from behind the bench, cheering. ROBO gives a thumbs up with his gray arm.",
  "시아와 모아가 하이파이브하고 하루가 박수를 친다. 미공개 셋이 실험대 뒤에서 응원한다."),
 ('scene_outro',8,'3:2','아웃트로 — 해 질 녘 구슬 행성','아웃트로',
  "Early evening glow (still bright, warm peach sky, not night) over Marble Planet. All nine sit together on the curved hill near the north pole: DOCTOR in the middle with a satisfied smile; ROBO cheering with arms raised (it won the chase); FLY sipping a small coffee, calmly accepting; HARU waving happily to X1, X2, X3 who come out of hiding to join; SIA dozing with a small yawn; MOA pouring tea from a pink teapot. Faint green great-circle lines glow on the ground like the day's memories.",
  "저녁노을 아래 아홉 식구가 북극 언덕에 모여 앉고, 숨어 있던 X1·X2·X3가 나와 함께한다."),
]
SIZE={'16:9':'Output: landscape 1536x1024. Keep everything important inside the central 16:9 band (top and bottom 8% may be cropped later).','3:2':'Output: landscape 1536x1024 (3:2).'}
CHATS={1:('표지 (16:9 띠)','01~11'),2:('큰 그림·대결 와이드 (16:9 띠)','01~11 + 받은 표지'),3:('이야기 장면 1','01~10 + 받은 표지'),4:('이야기 장면 2','01~10 + 받은 표지'),
 5:('3D 좌표 일러스트 1','01~10 + 받은 표지 + 12·13·14'),6:('3D 좌표 일러스트 2','01~10 + 받은 표지 + 15·16·17'),7:('3D 추적 일러스트','01~10 + 받은 표지 + 18·19'),8:('실험실·아웃트로','01~10 + 받은 표지')}

def prompt(i):
    k,c,ar,t,use,en,ko=i
    return f"[{k}] {t}\nCreate one image.\n{SIZE[ar]}\n\n{STYLE}\n\nSCENE: {en}\n\n{RULES}\n"
INTRO="""이 대화에서는 웹페이지 「구슬 행성 술래잡기」에 넣을 그림을 차례로 만든다.
- 첨부한 참고 그림의 캐릭터(박사, 조수 하루, 초파리 연구원, 주판봇, 인턴 시아, 인턴 모아, 미공개 X1·X2·X3)를 같은 얼굴·머리색·옷으로 그린다.
- 12번 이후 참고 그림(행성 좌표 화면 캡처)은 구도·선 색만 참고하고, 그 안의 글자와 숫자는 따라 그리지 않는다.
- 그림체는 반드시 16비트 RPG풍 픽셀아트(작고 촘촘한 픽셀). 그림 안에 글자·숫자·기호를 절대 넣지 않는다.
- 한 번에 한 장씩. 내가 "다음"이라고 하면 아래 목록의 다음 그림을 만든다.
아래 영어 프롬프트를 그대로 써 줘.
"""
def main():
    os.makedirs(os.path.join(OUT,'prompts'),exist_ok=True)
    files=[]
    for c,(name,refs) in CHATS.items():
        items=[i for i in IMGS if i[1]==c]
        body=f"# 대화 {c} — {name}\n# 함께 올릴 참고 그림: ref {refs}\n# 그림 {len(items)}장: "+', '.join(i[0] for i in items)+"\n\n"+INTRO+"\n"+"\n----------\n\n".join(prompt(i) for i in items)
        fn=f"prompts/대화{c}_{name.replace(':','x').replace(' ','_').replace('(','').replace(')','').replace('·','_').replace('/','_')}.txt"
        open(os.path.join(OUT,fn),'w').write(body);files.append(fn)
    FIX="""# 고칠 때 (같은 대화에서 붙여 넣기)
    - 공통: Same characters, same 16-bit pixel-art style and composition. Change only: {고칠 점}. Still pixel art, still no text.
    - 큰 네모 블록(해상도 낮은 픽셀)일 때: Render natively at high resolution with small, dense pixels; do not upscale a small image.
    - 글자·숫자가 들어갔을 때: Remove every letter, number and symbol from monitors, maps, signs and diagrams. Keep everything else the same.
    - 매끈한 애니 그림체가 됐을 때: Redraw as strict 16-bit RPG pixel art with visible small pixels, bold dark outline and 2–3 tone shading; same composition.
    - 주판봇이 흰 둥근 로봇일 때: The robot must be a boxy beige CRT monitor with a dark green screen face, gray segmented arms and tank treads, exactly like reference 04.
    - 박사·하루·시아·모아 좌우가 바뀌었을 때: Do not mirror this character; keep hair streaks and ribbons on the same side as the reference.
    - 축 색이 섞였을 때: x axis red, y axis green, z axis blue, all from the planet's center; great circle green; flat-map ruler red dashed.
    - 미공개 셋이 무섭게 나올 때: Make X1, X2, X3 cute: solid navy silhouettes, round white dot eyes, pink blush, soft purple rim light.
    """
    open(os.path.join(OUT,'prompts','고칠때_문장.txt'),'w').write(FIX)
    # 체크리스트
    buf=io.StringIO();w=csv.writer(buf);w.writerow(['완료','대화','저장 이름','비율','제목','쓰는 곳','대체 글(alt)'])
    for k,c,ar,t,use,en,ko in IMGS:w.writerow(['',c,k+'.png',ar,t,use,ko])
    open(os.path.join(OUT,'저장이름_체크리스트.csv'),'w',encoding='utf-8-sig').write(buf.getvalue())
    # 요청서 (사람용)
    md=["# GPT 그림 요청서 — 구슬 행성 술래잡기","",
     "> ChatGPT 이미지 생성용 · 그림 %d장 · 대화 %d개 · 그림체 16비트 RPG 픽셀아트(작고 촘촘한 픽셀) · 그림 안 글자 금지"%(len(IMGS),len(CHATS)),"",
     "## 쓰는 법","1. `ref/`의 참고 그림을 대화마다 표에 적힌 번호대로 올린다.","2. `prompts/대화N_….txt`를 통째로 붙여 넣는다. 그림이 나오면 \"다음\"으로 이어 간다.",
     "3. **대화 1(표지)을 먼저** 받아 그림체를 확인한 뒤, 그 표지를 대화 2~8에 참고 그림으로 함께 올린다.",
     "4. ChatGPT 이미지는 가로 1536×1024로 나온다. 16:9 그림은 위아래 8%를 잘라 쓸 수 있게 중요한 것을 가운데 띠에 두라고 적어 두었다.",
     "5. 받은 그림은 체크리스트의 이름(`cover_01.png` …)으로 저장해 대화에 올려 주면 WebP로 바꿔 페이지에 넣는다(표지 1600×900 · 220 KB 이하, 나머지 1200×800 · 180 KB 이하).","",
     "## 대화별 묶음","| 대화 | 묶음 | 그림 | 함께 올릴 참고 그림 |","|---|---|---|---|"]
    for c,(name,refs) in CHATS.items():md.append(f"| {c} | {name} | "+', '.join(i[0] for i in IMGS if i[1]==c)+f" | {refs} |")
    md+=["","## 색 약속 (모든 그림 공통)","| 뜻 | 색 |","|---|---|","| x · y · z 축 (행성 중심에서) | 빨강 · 초록 · 파랑 화살표 |","| 땅 위 최단 길 (큰 원) | 빛나는 초록 선 |","| 평평한 지도 위 자 | 빨간 점선 |","| 같은 위도 길 | 노란 점선 |","| 땅속 직선 (현) | 보라 점선 |","| 도망자 X3의 길 | 남색 점선 |",
     "","## 그림 목록","| 저장 이름 | 비율 | 제목 | 쓰는 곳 | 대체 글 |","|---|---|---|---|---|"]
    for k,c,ar,t,use,en,ko in IMGS:md.append(f"| `{k}.png` | {ar} | {t} | {use} | {ko} |")
    md+=["","## 참고 그림 (`ref/`)","| 번호 | 내용 |","|---|---|","| 01~09 | 캐릭터 기본 표정 (박사, 하루, 초파리, 주판봇, 시아, 모아, 미공개 X1·X2·X3) — 캐릭터 팩 fruitfly-lab-expressions |","| 10 | 여섯 식구 키 비율 |","| 11 | 지금 페이지의 코드 픽셀 표지 (구도 참고) |","| 12~17 | 페이지의 3D 좌표 화면 캡처 (자리 · 세 가지 거리 · 위도선 vs 큰 원 · 삼각형 · 세 원 · 떠오르는 걸음) — 구도·선 색만 참고 |","| 18~19 | 추적 화면 캡처 (대결 · 같은 속도) — 구도만 참고 |",
     "","## 받은 그림 확인표","- [ ] 작고 촘촘한 픽셀(확대하면 계단 가장자리), 굵은 외곽선, 2~3단 음영","- [ ] 글자·숫자·기호 0개 (모니터·지도·도표 포함)","- [ ] 캐릭터 얼굴·머리색·옷이 참고 그림과 같다, 박사·하루·시아·모아 좌우 그대로","- [ ] 색 약속(축 빨·초·파, 큰 원 초록, 지도 자 빨간 점선)을 지켰다","- [ ] 얼굴·손이 가장자리에서 떨어져 있고 왼쪽 아래가 비어 있다","- 어긋나면 `prompts/고칠때_문장.txt`의 문장을 같은 대화에 붙여 넣는다."]
    open(os.path.join(OUT,'GPT_요청서_sphere_tag_lab.md'),'w').write('\n'.join(md)+'\n')
    readme="""구슬 행성 술래잡기 — GPT(ChatGPT 이미지) 그림 요청 꾸러미

    1) GPT_요청서_sphere_tag_lab.md 를 먼저 엽니다 (대화 8개, 그림 %d장, 색 약속, 확인표).
    2) 새 ChatGPT 대화를 열고, 표에 적힌 ref 번호의 그림을 올린 뒤 prompts/대화1_….txt 를 통째로 붙여 넣습니다.
    3) 표지(대화 1)가 마음에 들면 그 표지를 함께 올려 대화 2 → 8 을 진행합니다. 한 장씩 "다음"으로 이어 가세요.
    4) 받은 그림을 저장이름_체크리스트.csv 의 이름으로 저장해 Claude 대화에 올리면 페이지에 넣어 드립니다.
    5) 그림이 어긋나면 prompts/고칠때_문장.txt 의 문장을 같은 대화에 붙여 넣습니다.
    """%len(IMGS)
    open(os.path.join(OUT,'00_먼저_읽기.txt'),'w').write(readme)
    z=zipfile.ZipFile(ZIP,'w',zipfile.ZIP_DEFLATED)
    for base,_,fs in os.walk(OUT):
        for f in fs:p=os.path.join(base,f);z.write(p,os.path.join('sphere_tag_lab_gpt',os.path.relpath(p,OUT)))
    for f in sorted(os.listdir(REF)):z.write(os.path.join(REF,f),os.path.join('sphere_tag_lab_gpt','ref',f))
    z.close();print(len(IMGS),'images',len(CHATS),'chats',os.path.getsize(ZIP)//1024,'KB',files)

if __name__=='__main__':
    main()
