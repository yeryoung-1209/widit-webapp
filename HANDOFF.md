# Widit 졸업전시 웹앱 — 인수인계 문서

> 최종 업데이트: 2026-12-02
> 다음 Claude(또는 다른 작업자)는 이 문서만 읽으면 바로 이어서 작업할 수 있도록 정리했습니다.

---

## 0. 새 Claude 계정에서 시작할 때 붙여넣을 메시지

```
졸업전시용 Widit 웹앱 작업을 이어서 하려고 해.
내 맥의 ~/Documents/졸업전시/widit-webapp/app 폴더(= GitHub repo yeryoung-1209/widit-webapp)에 있고,
같은 폴더의 HANDOFF.md에 구조와 작업 이력이 다 정리돼 있어. 먼저 그 문서를 읽고 시작해줘.
배포 주소: https://yeryoung-1209.github.io/widit-webapp/
수정하면 git push 해서 GitHub Pages에 반영해줘 (sw.js 캐시 버전도 올려줘).
```

이 메시지를 쓰기 전에 Claude 데스크톱 앱에서 `문서/졸업전시` 폴더를 대화에 연결해 주세요 (+ 메뉴 → Add folder).

---

## 1. 파일이 어디에 있나

| 무엇 | 위치 |
|---|---|
| **웹앱 소스 (최신, 이게 원본)** | 맥: `~/Documents/졸업전시/widit-webapp/app/` |
| GitHub 저장소 | https://github.com/yeryoung-1209/widit-webapp (public, `main` 브랜치) |
| **배포된 웹앱 (전시용 링크)** | https://yeryoung-1209.github.io/widit-webapp/ |
| 이 인수인계 문서 | `app/HANDOFF.md` (GitHub에도 있음) |
| Figma 원본 에셋 (PNG/SVG 원본) | `~/Documents/졸업전시/widit-webapp/assets/` |
| Figma 3배 렌더 원본 (화면 PNG) | `~/Documents/졸업전시/widit-webapp/raw/` |
| 첫 번째 버전 (이미지만 쓴 v1, 참고용) | `~/Documents/졸업전시/widit-webapp/app_v1_old/` |
| 배포용 zip (최신본 압축) | `~/Documents/졸업전시/widit-webapp/widit-app.zip` |
| Figma 파일 | https://www.figma.com/design/MtZLfzqgvLpp6p82zZLHRN/ (파일명: 제품개발) |
| Claude 미리보기 아티팩트 (이전 계정 전용, v3에서 멈춤) | https://claude.ai/artifact/R1xwettYW9Rq79FLct5GXf — 새 계정에선 안 열림. GitHub 링크를 쓰세요. |

### Figma 안에서 Claude가 만든 페이지
- **`UI 찐최종`** — 원본 디자인. 손대지 않음 (예외: 처음에 Figma 프로토타입 연결용으로 보지 않음).
- **`▶ 졸전 영상 루프`** — 1차 시도(Figma 프로토타입 자동재생). 지금은 안 씀. 지워도 됨.
- **`⚙︎ 웹앱 export (자동생성)`** — 웹앱용 이미지를 뽑기 위한 3배 크기 복제본. 일부 레이어(로봇, 음파, 텍스트, 결제버튼 등)를 숨겨둔 상태. 화면 이미지를 다시 뽑을 때 사용. 지워도 웹앱은 영향 없음.

---

## 2. 웹앱 구조 (app 폴더)

```
app/
├─ index.html          # 껍데기 (탭바, 토스트, 로더 등)
├─ app.css             # 모든 스타일 + 애니메이션
├─ app.js              # 데이터, 화면, 라우터, 인터랙션, 자동 데모 전부
├─ sw.js               # 오프라인 캐시 (서비스워커) — 파일 바꾸면 버전 올리기!
├─ manifest.webmanifest, icon-*.png   # 홈 화면에 추가용
├─ a/                  # 상품 사진, 아이콘(svg), 로봇, 지도 등 에셋 (.webp)
├─ img/                # Figma 화면 통째 렌더 (s04, s10~s35 .webp, 3배 해상도)
├─ README.md, .nojekyll
└─ HANDOFF.md          # 이 문서
```

- 기준 화면 크기: **402 × 874 (iPhone 16 Pro)**. `#app`을 화면 폭에 맞춰 `transform: scale()`로 확대/축소 → 모든 아이폰 대응.
- 폰트: Pretendard (Latin 서브셋, `a/pretendard.woff2`).
- 프레임워크 없음. 순수 HTML/CSS/JS.

### app.js 안의 주요 블록 (위에서부터 순서대로)
| 블록 | 내용 |
|---|---|
| `P` (catalog) | 모든 상품 데이터: 브랜드, 이름, 가격, 이미지, 배경 틴트, 설명. 상품 상세 페이지가 여기서 자동 생성됨. |
| `LISTS` | 섹션/카테고리/테이스트 시그널별 상품 목록 |
| `cart` | 장바구니 상태 (기본: lacto 2, tissue 1) |
| `SCR.*` | **코드로 만든 화면**들 (아래 표) |
| `RECO`, `SCR.pick` | Widit 추천 3개 → 고른 카드별 상세 |
| `SCR.sep` | Shop Separately (로봇 이동 → 바텀시트 올라옴) |
| `SCR.checkout`, `SCR.ordered` | 장바구니 → 온라인 구매 → 주문 완료 |
| `payFlow()` | Face ID 결제 HUD |
| `followAnim()` | Follow Flow Widit (걷는 듯한 줌 + 화살표) |
| `siriAnim()` | 음성 받아쓰기 (단어별 등장 + 파란 블러) |
| `IMG` | **이미지 기반 화면**들의 핫스팟/자동넘김/오버레이 설정 |
| `startWave()` | 실시간 음파 캔버스 |
| `mapAnim()` | 로봇 호출 지도에서 로봇 이동 |
| `go()` | 라우터 (push / pop / fade / up / tab 전환) |
| `DEMO` | 40초 무조작 시 자동 재생되는 데모 시나리오 |

### 코드로 만든 화면 (`SCR`)
| key | 화면 |
|---|---|
| `home` | 홈 (탭 0) |
| `mydata` | My Widit Data — Type / Signals / Flow 탭 (레이더, 막대, 도넛, 히트맵 애니메이션) |
| `shop` | 쇼핑 메인 (탭 1) — 배너 자동 슬라이드, 가로 스크롤, + 담기 |
| `search` | 검색 — 실시간 검색어 롤링, 키보드 올라오며 "Inner beauty" 자동 타이핑 |
| `results` | 검색 결과 |
| `list` | View all / 카테고리 / 테이스트 시그널 리스트 |
| `product` | 상품 상세 (모든 상품 공통 템플릿, CTA 하단 고정). `q:'picked'`/`'picking'`이면 Add to Cart 대신 상태바 |
| `cart` | 장바구니 (탭 3) → Purchase |
| `checkout`, `ordered` | 온라인 결제 → 주문 완료 |
| `my` | MY (탭 4) |
| `pick` | Widit 추천 중 고른 상품 상세 |
| `sep` | Shop Separately 지도 + 바텀시트 |
| `s26` (flow2) | Recommend 탭 — Complete your cart / Today's deals(실시간 카운트다운) / On your Widit's route, 가로 스크롤 + 담기 |
| `s33` (flow2) | Talking to Widit — 음파 + Added items 수량 조절 |
| `s28` (flow2) | 주문 확정 — Figma 7475-6258 그대로 (로봇·카운트 없음) |
| `s29` / `s31` (flow2) | 홈 + 픽업 배너 — Figma 7475-6597처럼 Taste Signals 자리(top 681)에 스크롤과 함께. 홈 탭에서도 `PK.mode`에 따라 유지 |
| `s30` (flow2) | 주문 진행 — 상품이 하나씩 포장 완료, 끝나면 Complete |
| `s32` (flow2) | NFC 태그 — Figma 7475-6766 위치 그대로, 흰 카드 자리에 WIDIT 카드(Figma 5692-13084 → `a/widit_card.webp`) |
| `pickdone` (flow2, 새 화면) | 픽업 완료 — 절약 시간·포인트·결제액, 로봇 복귀 |
| `s34` (flow2) | 저니맵 — 타임라인이 순서대로 그려짐 |
| `s35` (flow2) | 주변 매장 — 탭하면 현재 매장 변경 (쇼핑 탭 상단 매장명도 바뀜) |
| `s14` (flow2) | Connected — 사용자가 11/3에 만든 `졸업전시/widit_connect/widit_connect_phone.mp4`(source/scene.html)를 그대로 코드로 이식: Connecting… 오브·링 → 연결 순간 쇼크웨이브 → 블러-인 텍스트 + 테두리 블러 |
| `s17` (flow2) | Widit's recommendation — 카드 3개가 하나씩 등장 |

### 이미지 기반 화면 (`IMG`, 파일은 `img/`)
| key | Figma 화면 | 추가된 인터랙션 |
|---|---|---|
| s04 | Emma's Hesitation Points | 빨간 불빛 깜빡임 (Quantity Check는 깜빡이지 않음) |
| s10 | 위딧 첫화면 (Call/Start with cart) | 히스토리 로봇 이미지 교체 |
| s11 | 위딧 첫화면 (Shop Together/Separately) — Widit 탭 | 〃 |
| s12 | 로봇 오는 중 지도 | 로봇이 경로 따라 이동, 진행바 |
| s13 | Flow Widit A03 has arrived | 새 로봇 이미지가 아래에서 올라오며 등장 |
| s14 | Connected | 화면 테두리 빛 (Siri 스타일) |
| s15, s16, s24 | 위딧 대화 (음파) | 실시간 음파, 자동 넘김 |
| s17 | 추천 3개 | 고른 카드대로 `pick` 화면 |
| s19 | Follow Flow Widit | 걷는 줌 + 바닥 화살표 + 남은 거리 |
| s20 | Item picked up | Keep / Finish shopping 버튼 |
| s21, s23 | Shopping complete / Order confirmed | |
| s22 | 결제하기 | Pay 버튼 하단 고정 → Face ID |
| s26 | Recommend 탭 (Separately) | |
| s27 | "I want to add…" 음성 | 단어별 받아쓰기 + 음파 + 블러 |
| s28~s35 | 주문완료 / 홈 배너 / 진행상황 / 태깅 / 저니맵 / 스토어 | |

`img/s25.webp`는 이제 안 씀 (`sep` 코드 화면으로 대체).

---

## 3. 수정하고 배포하는 법

1. `app/` 안의 파일 수정 (대부분 `app.js`, `app.css`).
2. 로컬 확인: `cd app && python3 -m http.server 8000` → 브라우저에서 `http://localhost:8000` (데스크톱에선 아이폰 프레임으로 보임). `#demo`를 붙이면 바로 자동 데모.
3. (v15부터 전시폰은 배포 후 몇 분 안에 자동 반영 — 자동 데모 중에 새로고침됨)
   **`sw.js` 첫 줄의 `const C='widit-v6'` 숫자를 올리기** (안 올리면 아이폰이 옛 버전을 캐시에서 계속 보여줌). 새 파일을 추가했다면 `sw.js`의 파일 목록에도 넣기.
4. 배포:
   ```
   cd ~/Documents/졸업전시/widit-webapp/app
   git add -A && git commit -m "update" && git push
   ```
   1분쯤 뒤 GitHub Pages에 반영. (gh CLI는 맥에 `yeryoung-1209` 계정으로 로그인돼 있음)

### 새 상품 추가
`app.js`의 `P`에 항목 추가 → 이미지는 `a/`에 webp로. 사진형(배경 있는 사진)은 `photo:1`.

### Figma에서 화면 이미지를 다시 뽑을 때 (이전 Claude가 쓴 방법)
1. `⚙︎ 웹앱 export` 페이지의 해당 프레임(3배 크기)을 Figma MCP `get_screenshot`(maxDimension 6500, contentsOnly)으로 렌더 → 임시 URL.
2. 클라우드에선 figma.com 다운로드가 막혀 있어서, **맥에서 Desktop Commander로 `curl`** 해서 `raw/`에 저장.
3. 그림자 때문에 1295×2711처럼 크게 나오는 경우 (44,37) 오프셋으로 1206×2622로 크롭 → webp 변환 → `img/`.

---

## 4. 전시 아이폰 세팅
1. Safari로 https://yeryoung-1209.github.io/widit-webapp/ 열기 → 공유 → **홈 화면에 추가**
2. 홈 화면 아이콘으로 실행 (전체화면, 한 번 열면 오프라인에서도 동작)
3. 설정 → 디스플레이 → 자동 잠금 **안 함**
4. 설정 → 손쉬운 사용 → **사용법 유도(Guided Access)** 켜고 앱에서 측면 버튼 3번 → 관람객이 앱 밖으로 못 나감
5. 40초 아무도 안 만지면 자동 데모(한 바퀴 약 3분), 터치하면 바로 관람객 조작
6. 숨은 리셋: 왼쪽 위 모서리 2.5초 길게 누르기 → 홈으로

---

## 5. 작업 이력 & 사용자 피드백 (지켜야 할 것)
- v1: Figma 프로토타입 자동재생 → 화질 문제로 폐기
- v2: 화면을 3배 렌더 이미지 + 핫스팟으로 웹앱화 → 인터랙션 부족 지적
- v3: 홈/쇼핑/검색/상세/데이터를 코드로 재구축, 탭바 고정, 가로 스크롤, 차트 애니메이션, 키보드 타이핑, 로봇 이동, 음파
- v4: 로봇 이미지 교체, 연결 화면 테두리 빛, Face ID HUD, Shop Separately 재구축, 받아쓰기, 온라인 구매 플로우, GitHub 배포
- v15 (현재, 2026-12-03): 전시폰 자동 업데이트 — 3분마다 새 배포 확인, 새 버전이 설치되면 자동 데모가 도는 중(아무도 안 만질 때)에만 새로고침. 이 버전을 처음 받을 때만 앱을 한 번 껐다 켜야 함
- v14 (2026-12-03): 전시 아이폰(홈 화면 앱) 하단 검은 띠 제거 — standalone일 때 화면 전체 높이(screen.height)로 레이아웃해서 탭바·CTA가 진짜 바닥에 붙음. 로봇 도착 화면(s13) 블러 버그 수정(등장 애니메이션의 blur 필터가 iOS에서 안 풀리던 문제). Widit 탭(s10/s11)은 이미지에 박힌 탭바를 지우고 진짜 고정 탭바를 띄움. 추천 화면(s17) my items·지도 버튼 하단 고정. 이미지 화면들에 박혀 있던 둥근 화면 모서리(검정/흰 점)를 지움 — 원본은 raw/img_backup/
- v13 (2026-12-03): 서비스워커가 새 버전 설치할 때 브라우저 HTTP 캐시를 건너뛰고(cache: 'reload') 최신 파일을 받도록 수정 — 버전을 올렸는데 옛 파일이 섞여 보이던 문제 해결
- v12 (2026-12-03): 매장명 Gangnam으로 통일(쇼핑 탭·주변 매장 현재 매장 포함), 리스트 필터 칩이 실제로 정렬(Best=평점, Price↓=가격 높은 순, On sale=할인율, Bulk=대용량 먼저), 상품 상세 통로/존이 카테고리별로 다르게
- v11 (2026-12-03): 누끼 품질 개선 — 흰 배경 상품은 배경색 기준으로 따고(텍스트·흰 라벨 보존) 나머지는 isnet + 잔조각 제거. 전 상품 육안 검수 후 깨진 것·모델 얼굴 컷·스티커/증정 원형 배지 들어간 사진 등 교체·삭제, 향수·스킨케어·가방·가구 보충. 긴 브랜드명 말줄임, Talking to Widit 매장명 Gangnam으로 통일
- v10 (2026-12-03): 카테고리 실제 상품 데이터 — 무신사(패션·뷰티·디지털/라이프·푸드/헬스) 랭킹에서 174개, 카테고리당 8~14개, 전부 누끼(rembg isnet). 검색어마다 맞는 결과, 상품 상세 Similar picks도 같은 카테고리. 원본은 raw/catalog/, 목록은 raw/catalog/urls.txt. touch to explore 배지 위로·크게
- v9 (2026-12-03): 리퀴드 글래스 인터랙션(세그먼트·탭바·글래스 버튼 — 평소 모양은 Figma 그대로, 움직이거나 누를 때만 유리 렌즈), 홈 픽업 배너 화면 고정, 픽업 남은 시간/진행바 전시용 속도(32min→0을 64초, `PK_SPEED`), s33 음파 위로
- v8 (2026-12-03): Arrives in 분 단위 표시, s22 Pay 버튼 위치를 다른 CTA와 통일, iPhone 14 Pro/15 Pro(393×852) 확인
- v7 (2026-12-03): s17 카드 순차 등장(코드화), Recent History 로봇 위치 수정, s14 연결 영상 이식, s30 반짝임 제거, s28·홈 배너·s32를 Figma 그대로, s32 WIDIT 카드, Separately 진행바 전시용 속도
- v6 (2026-12-02): 피드백 반영 — 체크 축소, 히트맵 납작, 추천어 칩 글자폭, 원형 로봇 심플 그래픽, s14 흰 테두리 블러, s21/s23 Continue 하단 고정, 방사형 점, Connection details·연결상세 삭제, Separately 진행바 실시간 감소, 주문 진행·픽업완료 연출 축소
- v5 (2026-12-02): Widit 탭 지도 핀·로봇 호출 지도의 로봇을 새 로봇으로 교체, s26·s28~s35 코드화, 새 화면 pickdone, 자동 데모에 pickdone 추가. 리스트 구분선은 빼고 여백으로 그룹핑 (사용자 선호)

**사용자 선호 / 하지 말 것**
- (v6) 원 안에 들어가는 로봇은 사진 말고 Figma 같은 심플한 로봇 얼굴 그래픽 (`ROBOT_IC`)
- (v6) 완료 체크 아이콘은 작게(76px), 로봇 퇴장 같은 과한 연출 금지 — 담백하게
- (v6) 연결 화면은 컬러 테두리 X → 흰색 테두리 블러 + 진동 느낌
- (v6) Continue 등 하단 버튼은 이미지에 박힌 것 말고 하단 고정 CTA (`IMG[key].cta`)
- (v6) 칩은 글자 길이에 맞게, 히트맵 칸은 납작하게, 방사형 점은 그래프와 같이 등장
- (v8) Shop Separately 진행바: 전시용 속도 — 15 min→0을 60초에 (분 단위 표시 '13 min', 바는 부드럽게 같이 줄어듦, 끝나면 반복). `SEP_SPEED`로 조절
- (v12) 매장은 Widit Store, Gangnam 하나로 통일
- (v8) 하단 CTA는 전부 366×57, 글자 18px, 화면 아래에서 40px (장바구니만 탭바 위). s20 Keep/Finish 두 버튼은 Figma대로 52px
- (v7) Figma에 있는 화면은 임의로 연출/요소 추가 금지 — Figma 그대로 (s28, s29/s31 배너, s32). 진행바에 반짝이 효과 금지
- (v7) 연결 화면은 widit_connect_phone.mp4 영상 그대로
- Add to Cart 후 **초록색으로 바꾸지 말 것** → 파란색 유지
- 상품 담으면 **Shopping 탭으로 돌아가기** (Widit 탭 아님)
- CTA 버튼은 **하단 고정**, 하단 탭바는 **고정**
- 상태바는 넣지 않음 (아이폰 실제 상태바 사용)
- Already Picked-up 상품 상세엔 **Add to Cart 없음**
- 결제 시 바텀시트 중복 금지 → Face ID HUD만
- Quantity Check 불빛은 깜빡이지 않음
- Flow Widit 로봇 이미지는 새 이미지(`a/robot.webp`)로 통일

## 6. 남은 일 / 확인 필요
- [ ] 카탈로그 상품명은 무신사 한글명을 영어로 옮긴 것, 상품 설명·평점·리뷰 수는 카테고리별 더미 문구. 가격은 2026-12-03 무신사 판매가
- [ ] Organic 테이스트 시그널은 7개 (유기농 상품이 적음)
- [ ] 임의로 쓴 텍스트 확인 (Figma에 없던 것)
  - 상품 설명·평점·리뷰 수 전부, Shop Separately 9개 상품 가격, 체크아웃 주소/전화/주문번호(W-261202-0342), 배너 2·3번 문구, 레이더/막대 수치
  - v5 추가분: Recommend 탭의 3번째 카드(ACV gummy)·'Goes with…' 라벨·딜 5번째(MEDIHEAL)·29ST 딜가 ₩33,590·딜 종료 카운트다운·경로 상품 통로/거리, 새 상품 5개(파스타/섬유유연제/키친타월/헤라/H&S) 설명
  - 주문 확정의 'Packing n of 5', 진행 화면의 'packed n of 5', NFC의 'Locker 03'·주문번호 W-260912-0571, 픽업 완료의 '24 min saved'
  - 주변 매장: Gangnam(427 Teheran-ro) 추가, Hanam 주소(200 Misa-daero)는 Figma에서 잘려 있어 임의 작성
- [ ] Figma와 다르게 바꾼 것: 저니맵 시간 '12:00 AM'→'12:00 PM', '13:00 AM'→'1:00 PM' (오타로 보여 수정)
- [ ] Widit 탭 Recent History 카드의 작은 로봇 아이콘(이미지 안)은 아직 구 버전
- [ ] s29~s31 홈 배너의 '32min left'는 고정 문구 (실시간 카운트다운 원하면 수정)
