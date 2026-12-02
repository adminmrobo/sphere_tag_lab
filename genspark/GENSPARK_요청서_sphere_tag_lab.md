# Genspark 그림 요청서 — 구슬 행성 술래잡기

> 꾸러미: `ref/` 참고 그림 11장 + 이 요청서 · 그림 9장(표지 1 + 장면 8) · 대화 4개
> 그림체: **16비트 RPG풍 픽셀아트, 가로 1600 이상에서 직접 그린 작고 촘촘한 픽셀** (큰 네모 블록 금지) · 낮의 연구실 밝은 톤 · 그림 안 글자·숫자·로고 금지

## 0. 순서 (꼭 이 순서로)
| 대화 | 비율 · 크기 | 그림 | 함께 올릴 참고 그림 |
|---|---|---|---|
| 1 | 16:9 · 1920×1080 이상 | cover_01 | ref 01~11 전부 |
| 2 | 3:2 · 1536×1024 이상 | scene_lv1, scene_lv2, scene_lv3 | ref 01~10 + **대화 1에서 받은 표지** |
| 3 | 3:2 · 1536×1024 이상 | scene_lv4, scene_lv5, scene_lv6 | ref 01~10 + 받은 표지 |
| 4 | 3:2 · 1536×1024 이상 | scene_duel, scene_practice, scene_outro | ref 01~10 + 받은 표지 |

- 대화 1의 표지를 먼저 받아 그림체·캐릭터가 맞는지 확인한 뒤, 그 표지를 대화 2~4에 **참고 그림으로 함께** 올립니다.
- 한 대화에서는 같은 비율끼리만 요청합니다. 한 번에 한 장씩 "다음 그림"으로 이어 가도 됩니다.
- 박사·하루·시아·모아는 좌우로 뒤집지 않습니다(머리 브릿지·리본 위치가 정해져 있음). 초파리·주판봇·미공개 셋은 뒤집어도 됩니다.

## 1. 저장 이름 체크리스트
| ☐ | 저장 이름 | 들어갈 자리 |
|---|---|---|
| ☐ | `cover_01.png` | 페이지 맨 위 표지 (코드 픽셀 표지를 바꿈) |
| ☐ | `scene_lv1.png` | ① 자리 |
| ☐ | `scene_lv2.png` | ② 거리 |
| ☐ | `scene_lv3.png` | ③ 곧은 길 |
| ☐ | `scene_lv4.png` | ④ 휘어짐 |
| ☐ | `scene_lv5.png` | ⑤ 찾기 |
| ☐ | `scene_lv6.png` | ⑥ 쫓기 |
| ☐ | `scene_duel.png` | 대결 (결과 보기 전 장면) |
| ☐ | `scene_practice.png` | 실전 연습장 · 북극 관제실 |
| ☐ | `scene_outro.png` | 아웃트로 |

받은 그림을 이 이름으로 대화에 올려 주시면, 표지는 1600×900 WebP(220 KB 이하), 장면은 1200×800 WebP(180 KB 이하)로 바꿔 페이지에 넣고 저장소에 반영합니다.

## 2. 공통 문장 (아래 모든 영어 프롬프트에 이미 들어 있음 — 따로 붙일 필요 없음)
```
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

캐릭터 묘사 (프롬프트에 그대로 들어감)
- 박사 DOC: *chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie*
- 조수 하루 HARU: *girl researcher, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans*
- 초파리 연구원 FLY: *anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings*
- 주판봇 ROBO: *boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus*
- 인턴 시아 SIA: *calm girl maid intern, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron*
- 인턴 모아 MOA: *gentle girl maid intern, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt*
- 미공개 셋 X1·X2·X3: *cute solid dark navy-black silhouettes with a thin purple rim light, two round white dot eyes, pink blush pixels, not scary* — X1 분홍 리본·포니테일, X2 베레모와 청록 안경, X3 고양이 귀 후드와 노란 방울
- 구슬 행성 PLANET: *a small pale-blue planet about the size of a playground, covered with a soft latitude-longitude grid, characters can stand on it; a tiny control tower with a pink flag at the north pole*

---

## 대화 1 — 표지 (16:9)

**Genspark에 붙여 넣기 ↓** (ref 01~11 함께 올리기)
```
웹페이지 맨 위에 거는 표지 그림 1장을 만들어 줘.
- 비율 16:9, 가로 1920px 이상
- 그림체는 반드시 16비트 RPG풍 픽셀아트 (가로 1600 이상에서 그린 작고 촘촘한 픽셀로 세밀하게 — 작은 그림을 확대한 큰 네모 블록 금지, 매끈한 일러스트·벡터·수채화·3D 금지)
- 첨부한 참고 이미지의 캐릭터를 같은 외형으로, 모두 픽셀아트로 등장 (11번 그림은 구도 참고용)
- 그림 안에 글자·숫자·로고를 넣지 말 것
- 얼굴과 손은 가장자리에서 떨어진 가운데 영역에, 왼쪽 아래 구석은 밝고 단순하게
아래 영어 프롬프트를 그대로 써 줘.

Website top cover illustration, wide 16:9.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: a bright daytime laboratory with white walls and a large window; outside the window floats a small pale-blue planet with a soft latitude-longitude grid. On the planet a green arc bends up toward the north pole while a red dashed line follows the same latitude below it. A tiny control tower with a pink flag stands on the north pole.
Characters:
  chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie — center foreground, presenting the planet with an open palm, excited;
  girl researcher, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans — right side at a control desk with a monitor showing a small green globe, raising one index finger;
  anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings — on the left facing right, on a wall shelf, holding a magnifying glass, suspicious look;
  boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus — on the right facing left, confident;
  gentle girl maid intern, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt — between the scientist and the pink-haired girl, sparkling eyes;
  tiny figures on the planet: a calm girl maid intern with long straight jet-black hair, charcoal-black maid dress and white apron standing as the chaser; three cute dark navy-black silhouettes with white dot eyes (one with a pink ribbon ponytail, one with a beret and teal glasses, one with a cat-ear hood and a yellow bell) hiding at different spots.
Visual metaphor: on a round world the shortest path is the curved green great-circle arc, not the red dashed map line.
Composition: keep every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); keep the bottom-left corner plain, bright and simple; the light falls on the small planet.
Mood: curious, friendly rivalry, the moment before the chase.
No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```
**대체 글:** 낮의 연구실 창밖에 작은 공 모양 행성이 떠 있고, 초록 큰 원 길과 빨간 점선 지도 길이 그려져 있다. 행성 위에 시아가 술래로 서 있고 미공개 X1·X2·X3가 흩어져 숨는다. 앞쪽에서 박사·모아·하루·주판봇이, 왼쪽 선반에서 초파리 연구원이 지켜본다.

---

## 대화 2 — 장면 ①②③ (3:2)

**Genspark에 붙여 넣기 ↓** (ref 01~10 + 받은 표지)
```
웹페이지 본문에 넣을 장면 그림 3장을 차례로 만들어 줘. 첫 그림부터 한 장씩.
- 비율 3:2, 가로 1536px 이상
- 그림체는 첨부한 표지와 똑같은 16비트 RPG풍 픽셀아트 (작고 촘촘한 픽셀, 큰 네모 블록 금지, 매끈한 일러스트·3D 금지)
- 첨부한 참고 이미지의 캐릭터를 같은 외형으로
- 그림 안에 글자·숫자·로고 금지. 얼굴과 손은 가장자리에서 떨어진 곳에
각 그림의 영어 프롬프트를 그대로 써 줘.
```

**scene_lv1 — ① 자리: 모두 제자리에**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: the small pale-blue planet seen up close like a round playground with a soft latitude-longitude grid drawn on the ground like chalk lines. Nine characters stand at their own spots on the curved surface: on the north pole a tiny control tower where the pink-haired girl researcher waves from the balcony; on the equator the chibi scientist with a referee whistle; near the top the calm black-haired maid intern stretching before the game; the ash-beige maid intern on the west side; the boxy CRT robot on the east side of the equator; the fruit fly researcher in a small swamp to the southwest; the three dark silhouettes (pink ribbon, beret and teal glasses, cat-ear hood with yellow bell) at scattered spots, one peeking from behind the north pole.
A glowing amber pin marks one crossing of a latitude line and a longitude line, with three thin light rays from the planet's center (forward, sideways, up) to show a point becoming three coordinates — shapes only, no text.
Mood: calm, everyone in position before the game starts.
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

**scene_lv2 — ② 거리: 지도 자 vs 지구본 위 실**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: inside the bright lab. On the left the boxy CRT robot proudly lays a flat paper world map on a table and measures with a long straight ruler; the map's top edge is stretched wide. On the right the fruit fly researcher, facing left, pulls a taut green string between two pins on a desk globe; the string arcs over the north pole. Between them the calm black-haired maid intern looks back and forth, puzzled, holding a whistle. In the background the pink-haired girl researcher at a monitor raises a finger, about to announce the real distance.
Visual metaphor: the flat ruler line is long and red; the string on the globe is short and green.
Mood: friendly disagreement, before the answer.
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

**scene_lv3 — ③ 곧은 길: 북쪽으로 휜 길**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: on the small planet surface near the north. The ash-beige maid intern starts to walk sideways along a yellow dotted latitude line, but stops in surprise as a green glowing path curves up over the north pole to the beret-and-glasses silhouette waiting on the far side. A tiny pixel airplane flies along the same green arc above. The pink-haired girl researcher on the north-pole tower points along the green arc.
Mood: aha moment, surprise and delight.
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```
**대체 글 ①:** 격자가 그려진 작은 공 모양 행성 위에 아홉 식구가 각자 자리에 서 있고, 한 점에서 중심으로 빛줄기 세 개가 뻗는다.
**대체 글 ②:** 주판봇이 평평한 지도에 자를 대고, 초파리 연구원은 지구본 위에 초록 실을 당겨 북극을 넘는 짧은 길을 보여 준다. 가운데서 시아가 고개를 갸웃한다.
**대체 글 ③:** 모아가 노란 위도선을 따라가려다 북극을 넘어 휘는 초록 길을 보고 놀란다. 작은 비행기가 초록 길 위를 난다.

---

## 대화 3 — 장면 ④⑤⑥ (3:2)

(대화 2와 같은 한국어 지시문을 먼저 붙여 넣기)

**scene_lv4 — ④ 휘어짐: 세 술래의 포위망**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: the small planet seen from slightly above. Three glowing green ropes along great circles form a big rounded triangle: the pink-haired girl researcher holds one corner at the north pole, the chibi scientist holds a corner on the equator, the boxy CRT robot holds the third corner on the equator a quarter turn away. All three corners show a perfect right-angle bend glowing softly. Inside the triangle the beret-and-glasses silhouette looks around, surprised, trapped. The calm black-haired maid intern watches from the side, thinking with a finger on her chin.
Mood: playful, puzzling, "this triangle is too fat".
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

**scene_lv5 — ⑤ 찾기: 세 사람의 소리 신호**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: the small planet. Three soft glowing rings spread over the ground like ripples, each centered on one character: a pink ring from the pink-haired girl researcher on the north-pole tower, a purple ring from the chibi scientist on the equator, a teal ring from the boxy CRT robot. The three rings cross at exactly one point above a small cave entrance, where the cat-ear-hood silhouette with a yellow bell peeks out, caught. The ash-beige maid intern points at the crossing point excitedly.
Mood: detective, clever discovery.
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

**scene_lv6 — ⑥ 쫓기: 평평한 판 위 한 걸음, 그리고 땅에 붙이기**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: side view of the curved planet surface. The calm black-haired maid intern steps forward on a transparent flat glass board touching the planet at one point; because the board is flat, her next steps float slightly above the curved ground (show a row of faint footprints rising off the surface). The pink-haired girl researcher, standing nearby, gently pulls her back down to the ground with a soft pink ribbon of light toward the planet's center. Far ahead the cat-ear-hood silhouette waits. The chibi scientist nods with a purple spark in his hand.
Mood: gentle, "step, then stick back to the ground".
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```
**대체 글 ④:** 하루·박사·주판봇이 초록 줄로 행성 위에 큰 삼각형을 만들고, 세 꼭짓점이 모두 직각이다. 안에 갇힌 X2가 두리번거린다.
**대체 글 ⑤:** 하루·박사·주판봇에게서 퍼진 빛의 원 세 개가 동굴 입구 위 한 점에서 만나고, 동굴에서 X3가 들킨 얼굴로 내다본다.
**대체 글 ⑥:** 시아가 행성에 닿은 투명한 판 위로 걸어 땅에서 조금씩 떠오르고, 하루가 분홍 빛 리본으로 시아를 다시 땅에 붙인다.

---

## 대화 4 — 대결 · 관제실 · 아웃트로 (3:2)

(대화 2와 같은 한국어 지시문을 먼저 붙여 넣기)

**scene_duel — 대결 (결과 보기 전)**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: the small planet with two copies of the cat-ear-hood silhouette running east along the same green arc. On the left the fruit fly researcher, facing right, sprints straight toward where the runner is now; on the right the boxy CRT robot, facing left, rolls on its treads toward a glowing amber target mark ahead of the runner, while a thin dotted line from the north-pole tower (where the pink-haired girl researcher types on a console) points to that mark. The chibi scientist stands at the center back holding a referee flag, the ash-beige maid intern cheers from the side.
Composition: fly on the left, robot on the right, both equally confident; nobody is winning yet.
Mood: tense, friendly rivalry, the moment before the result.
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

**scene_practice — 북극 관제실**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: inside a cozy round control room at the top of the north-pole tower, with a big window showing the curve of the small planet below. Three monitors without any text: one shows a grid of small colored dots like a table of pairs, one shows three overlapping rings on a globe, one shows two curved chase trails. An empty swivel chair faces the monitors, inviting the viewer to sit. The pink-haired girl researcher stands beside the chair, gesturing "your turn"; the boxy CRT robot and the fruit fly researcher lean in from either side; the calm black-haired maid intern holds a clipboard.
Mood: welcoming, hands-on practice.
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

**scene_outro — 해 질 녘 구슬 행성**
```
Story scene illustration, 3:2.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style. Height order: scientist ≥ pink-haired girl > robot > fruit fly.
Bright daytime mood, white and pale-blue palette with small lavender, mint and pink accents. No night, no neon.
Scene: early evening glow (still bright, warm peach sky, not night) over the small planet. All nine sit together on the curved hill near the north pole: the chibi scientist in the middle with a satisfied smile; the boxy CRT robot cheering with arms raised (it won the chase); the fruit fly researcher sipping a small coffee, calmly accepting; the pink-haired girl researcher waving happily to the three silhouettes (pink ribbon, beret and teal glasses, cat-ear hood with yellow bell) who come out of hiding to join; the calm black-haired maid intern dozing with a small yawn; the ash-beige maid intern pouring tea from a pink teapot.
Mood: warm, game over, everyone friends.
Keep faces and hands away from the edges. No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```
**대체 글 대결:** 달리는 X3 둘을 향해 왼쪽에서 초파리 연구원은 지금 자리로, 오른쪽에서 주판봇은 앞쪽 표시 지점으로 달려간다. 북극 관제탑에서 하루가 계산하고, 가운데 뒤에서 박사가 깃발을 든다.
**대체 글 관제실:** 북극 탑 꼭대기 관제실, 글자 없는 모니터 세 개와 빈 의자 옆에서 하루가 "이제 여러분 차례"라고 손짓한다.
**대체 글 아웃트로:** 저녁노을 아래 아홉 식구가 북극 언덕에 모여 앉고, 숨어 있던 X1·X2·X3가 나와 함께한다.

---

## 고칠 때 (같은 대화에서)
`Same characters, same 16-bit pixel-art style and composition. Change only: {고칠 점}. Still pixel art, still no text.`

자주 나오는 고칠 점
- 큰 네모 블록 그림이면: `Render natively at high resolution with small, dense pixels; do not upscale a small image.`
- 글자가 들어가면: `Remove all text, letters and numbers from monitors, signs and the map.`
- 주판봇이 흰 둥근 로봇으로 나오면: `The robot must be a boxy beige CRT monitor with a dark green screen face, gray segmented arms and tank treads, exactly like reference 04.`
- 박사·하루 좌우가 바뀌면: `Do not mirror the scientist and the pink-haired girl; keep the white hair streak and navy streak on the same side as the references.`
