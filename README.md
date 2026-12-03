# 구슬 행성 술래잡기 — 둥근 땅에서 가장 짧은 길 찾기

![표지](img/cover_01.webp)

반지름 100 m의 작은 공 모양 행성에서 연구실 식구 아홉 명(박사 · 조수 하루 · 초파리 연구원 · 주판봇 · 인턴 시아 · 인턴 모아 · 미공개 X1·X2·X3)이 술래잡기를 하며, 둥근 땅의 기하와 인공지능 계산의 쓸모를 익히는 연구실 해설 페이지입니다. 수학·기하를 처음 보는 분을 위해 썼습니다.

- 페이지: https://adminmrobo.github.io/sphere_tag_lab/ (GitHub Pages)
- 글: 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 스킬: ai-lab-explainer-plain 1.6 (기본 스킬 ai-lab-explainer 1.19, 캐릭터 팩 lab4 1.4)

## 무엇을 배우나
| 단계 | 술래잡기 장면 | 개념 |
|---|---|---|
| ① 자리 | 모두 제자리에 | 위도·경도 → 3차원 좌표 |
| ② 거리 | 시아에게 가장 가까운 사람은? | 지도 위 자 · 땅속 직선 · 큰 원 거리 (구면 코사인 법칙) |
| ③ 곧은 길 | 같은 위도의 X1에게 가는 길 | 큰 원, 위도선, 대척점 |
| ④ 휘어짐 | 세 술래의 포위망 | 삼각형 각의 합 > 180°, 원 둘레로 본 평평·공·안장 |
| ⑤ 찾기 | 동굴에 숨은 X3 | 삼변측량, GPS |
| ⑥ 쫓기 | X3 쪽으로 20걸음 | 접평면 한 걸음 + 땅에 붙이기(리만 최적화), 코사인 유사도 |
| 대결 | 달리는 X3, 누가 먼저? | 보이는 곳 쫓기 257.3초 vs 앞질러 가기 139.8초 → 주판봇 승 |
| 실전 연습장 | 북극 관제실 | 거리표 36쌍 · 숨은 사람 · 같은 속도로 잡기 (미션 3개) |

단계마다 **조수 하루의 3차원 실험실**이 있습니다. [하루의 실험실 EP.01](https://github.com/adminmrobo/Dropout-neural-network-tutorial) 형식(무대 + 말풍선 + 계산 노트)으로, 하루가 x·y·z 좌표로 시범을 보이면 시아와 모아가 따라 하고, 읽는 분도 숫자 상자에 답을 넣어 채점합니다.

## 폴더
| 경로 | 내용 |
|---|---|
| `index.html` | 완성 페이지 (단일 파일, 외부 요청은 글꼴 하나) |
| `build/` | 조립 원본: `p0.src.html`, `page.js`, `haru_lab.js`(하루의 3차원 실험실), `sphmath.js`(계산), `common.css/js`, `sprites96.js`, `kg_defs.py`, `make_cover.py`, `make_sprites.py`, `build.js` |
| `code/` | 검사: `check_page.py`(브라우저), `check_numbers.js`(숫자 검산), `kg_check_report.md` |
| `plan/` | 기획안, 구성 전·구성 후 페르소나 검사 |
| `img/` | 표지 `cover_01.webp`(1600×900), `og_cover.png`, `thumb_01.webp` |
| `COVER_PROMPTS_sphere_tag_lab.md` | 고해상도 픽셀 표지를 다시 받을 때 쓰는 지시문 |
| `gpt/` | ChatGPT 이미지용 요청 꾸러미: 그림 24장(이야기 장면 · 3D 좌표 일러스트 6 · 3D 추적 일러스트 4 · 실험실), 대화 8개 붙여 넣기 파일, 체크리스트 (`build/make_gpt_pack.py`로 생성) |
| `gpt_api/` | GPT 이미지 API 실행 꾸러미: `gpt_images.py`(실행 파일), `jobs.jsonl`(그림 24장 지시문), `out/`(결과 폴더). 참고 그림 `refs/`는 비공개라 저장소에 넣지 않음 (`build/make_gpt_api_pack.py`로 생성) |
| `genspark/GENSPARK_요청서_sphere_tag_lab.md` | Genspark 그림 요청서: 표지 1 + 장면 8, 대화 4개, 저장 이름 체크리스트 |
| `IMG_spec_sphere_tag_lab.md`, `cover_manifest.json` | 이미지 명세서, 표지 현황판용 목록 |

## 그림
표지와 그림 23장(이야기 장면 · 3D 좌표 일러스트 · 3D 추적 일러스트 · 실험실)은 GPT 이미지 API로 만들었습니다(`gpt_api/`). 받은 `out/` 폴더는 `python3 build/place_images.py <out 폴더>`로 페이지 크기로 바꿔 넣습니다. `build/make_cover.py`는 코드로 그린 대체 표지라, 다시 돌리면 GPT 표지를 덮어씁니다.

## 다시 만들기
```bash
python3 build/make_sprites.py ../ahnboat_lab_explainer      # 캐릭터 그림 고르기
python3 build/place_images.py ../out                        # GPT 그림 넣기 (코드 대체 표지는 make_cover.py)
python3 build/kg_defs.py                                   # 지식 그래프·참고문헌·서지
node build/build.js                                        # index.html 조립
node code/check_numbers.js && python3 code/check_page.py   # 검산·브라우저 검사
```

## 라이선스
캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 원자료 인포그래픽은 저장소에 넣지 않았습니다.
