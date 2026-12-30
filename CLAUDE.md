# 작업 규칙 (jinolabor.github.io)

노무그룹지노 TEAM JINO 프로그램을 올리는 곳입니다. 주소는 `https://jinolabor.github.io/<폴더>/` 입니다.

| 폴더 | 프로그램 | 예전 위치 (더 이상 고치지 않음) |
|---|---|---|
| (맨 앞) `index.html` | **TEAM JINO 업무 시스템 첫 화면** — 공용 로그인 + 프로그램 카드 (https://jinolabor.github.io/) | 없음 (새로 만듦) |
| `address/` | 거래처 주소록 — **회원사 전용 사이트(jino-member.com) 로그인 명단의 기준**입니다. 「주소록을 회원사 사이트에 반영」 단추와 회사 저장·삭제 뒤의 「회원사 사이트에도 반영」(`lawRows`·`lawAsk`·`lawSyncAll`, 서버 함수 `law_member_sync` — 자문중은 등록, 종료·해지·폐업은 로그인 막음, 주소록에 없는 회원사는 건드리지 않음)을 지우지 않습니다. 여러 구성원이 같은 회사를 함께 고치면 저장할 때 칸별로 합칩니다(`merge3`·`mergeFlow`, 수정 창을 열 때의 내용 `base0` 과 `rev` 가 기준 — `putDoc` 에 `base` 를 넘기는 부분을 빼면 나중에 저장한 사람이 먼저 저장한 내용을 덮어씁니다) | dhkim0629-ops/dhkim0629-ops.github.io `address/` |
| `law/` | **옮김 → https://jino-member.com** (저장소 `jinolabor/jino-member`). 여기에는 이동 화면만 둡니다 | dhkim0629-ops/dhkim0629-ops.github.io `law/` |
| `contract/` | 근로계약서 작성 | dhkim0629-ops/config-files `contract/` |
| `forms/` | 스마트지노 문서작성 | dhkim0629-ops/config-files `forms/` |
| `safety/` | 지노 중처법 이행관리 (안전보건 통합관리) | dhkim0629-ops/jino-safety |
| `severance/` | **스마트지노 퇴직금 산정 프로그램** — 평균임금·퇴직금·퇴직소득세 산정, 엑셀·PDF. 주소록처럼 잠금 없는 화면 + 공용 로그인(자료는 팀 열쇠로 암호화해 Supabase `sev_docs`, 서버 함수 `sev_list`·`sev_get`·`sev_put`). 계산식은 파일 안 `SevCalc`(ENGINE-START~END)에만 둡니다. 페이롤 자료는 읽기만 합니다(`payroll_list`·`payroll_get`). 상용직은 급여대장 PDF(글자가 든 PDF, 여러 달)를 올려 임금 항목·상여를 채울 수 있습니다(`loadPdfJS` — pdf.js 3.11.174, `pdfLines`·`ledgerPage`로 읽고 달별 금액은 근로자 자료의 `led`에 둠, `ledFill`이 산정기간 줄을 채움). 일용직은 노임내역(노무비명세서) 엑셀을 올려 날짜별 공수로 주 15시간을 판정합니다(`parseNoim` — 사람마다 두 줄 양식, `parseNoimLong` — 한 줄에 1~31일·줄마다 연월 양식, `parseNoimDated` — 두 줄 양식인데 줄마다 연월(년월·근로년월)이 적힌 자료(날짜 칸 제목이 엑셀 날짜인 것, 출역을 ○로 표시한 것 포함 — ○ 하나는 1공수), 엔진 `daily`) — 주마다 15시간 여부를 보여 주되 재직일수 산입은 4주 단위 평균으로 판정(기본: 퇴직일부터 4주씩 거슬러, `judge`·`blkFrom`), 입사일은 최초 근무일이 원칙이고 고칠 수 있음 — 주민등록번호는 저장하지 않고 생년월일만 씁니다. 상용직·일용직은 탭으로 나눕니다(`TAB`). 연차 산정(`leaveCalc`, 회사 설정에서 켬)은 별도 서식이며 공휴일 표 `HOL`(2019~2027)은 해마다 다음 해를 덧붙여야 합니다 | 없음 (새로 만듦) |
| `stamp/` | **막도장 생성기** — 도장 이미지(PNG) 단일·일괄 생성, 스타일 프리셋, 스캔 도장 보정. 원제작: 공인노무사 이경석(v2.1, 2026.12.09) — 화면 아래와 사용설명서의 원제작 표기를 지우지 않습니다. 주소록·퇴직금처럼 잠금 없는 화면 + 공용 로그인(첫 화면과 같은 방식, 서버를 쓰지 않음). 도장 이미지는 브라우저 안에서만 만들고 저장하지 않습니다(프리셋·최근 이름만 그 컴퓨터 `localStorage` 의 `stamp_*`). 원본의 계산부(`core-logic`·`seal-logic`)는 고치지 않았고, TEAM JINO가 더한 기능: 「호증 도장」 탭(사 제○호증·노 제○호증·직접 입력, 세로/가로, 가지번호, 번호 범위 ZIP — `#tab-evid` 와 맨 끝 앞의 「호증 도장 탭」 스크립트, 설정은 `localStorage` 의 `stamp_evid_opts`). 그 밖의 맞춤은 네 군데뿐입니다 — 색(보라→블루톤), 스타일 끝의 「TEAM JINO 업무 시스템 맞춤」 블록, 본문 앞의 로그인 화면·상단 띠(`#login`·`#app`·`header.top`), 맨 끝의 공용 로그인 스크립트와 `/jino-nav.js`. 원본이 새로 나오면 새 원본에 이 네 군데를 다시 입힙니다 | 없음 (받은 파일로 만듦) |
| `annual/` | **연차 산정(간편 계산기)** — 회사 등록 없이 쓰는 세 탭. ① 한 명 산정: 입사일·퇴사일(버전 최대 4개)로 연차 발생 내역·미사용 수당·소멸시효(3년), 입사일/회계연도 기준(퇴직 시 입사일 기준과 비교 정산, 재정산 규정 체크), 발생일수 고치기·사용·제외 일수 입력, 인쇄·PDF. 퇴사일을 비우면 재직 중으로 보고 기준일까지 산정(엔진 `active` — 사용기간이 남은 발생분 `r.cur` 는 수당 대상·시효에서 빼고 「사용 가능」으로 둠). ② 여러 명 · 연차관리대장: 이름·입사일·퇴사일·1일 통상임금(엑셀 붙여넣기 `pdate`, 탭으로 나뉜 줄은 칸 자리로 읽음)으로 네 가지 보기(`BK.view`, `VIEWS`) — 연도별 발생표(`mx`) / 소멸시효 · 연차수당(`st`) / 입사일 · 회계연도 비교(`cmp`, 퇴사자만, 재정산 규정 체크) / 연차관리대장(`lg`, 발생분마다 사용·제외 일수 입력, 시효 완성분 묶어 보기 `BK.fold`). 사람별 산정은 `pcalc`(퇴사일까지, 없으면 기준일 `basof` 까지), 사용·제외 일수는 사람 자료의 `used`·`excl`(발생분 열쇠별 — 관리 기준을 바꾸면 비움). 보기마다 CSV·가로 인쇄, [상세]로 ①에 옮김. ③ 저장 이력: [저장]을 누른 내역만 팀 열쇠에서 만든 열쇠(HKDF `jino-annual`·`jino-annual-v1`)로 잠가 Supabase `annual_docs`(서버 함수 `annual_list`·`annual_get`·`annual_put`, 구성원 확인은 `addr_me_`)에 두고 TEAM JINO가 함께 봄 — 저장하지 않은 계산은 어디에도 보내지 않습니다. [임시저장]은 덜 채운 채로도 남기는 저장으로, 같은 표에 머리 자료 `draft:1` 로 두고 저장 이력에 「임시」로 보입니다(정식 저장한 내역에서 누르면 따로 만들고, 임시 이력에서 [저장]을 누르면 그 이력이 정식으로 바뀜). 「여러 명」 탭의 **연차관리대장 (연도별)** 보기(`ylHtml`·`ylCalc`)는 회사에 드리는 연차관리대장 엑셀과 같은 모양(사원정보 · 연차적용기간 · 연간 연차수 · 월별 사용 · 사용 · 잔여 · 포괄 · 비고)으로 연도마다 회계연도 기준 / 입사일 기준 / 두 기준 비교를 보여 줍니다 — 그 엑셀을 올리면(`ylImport`, ExcelJS 4.4.0) 연도별 시트에서 사람 · 부서 · 직책 · 월별 사용일수를 읽고, [대장 엑셀 받기](`ylXlsx`)는 같은 양식으로 연도마다 세 시트를 만듭니다. 이 보기의 회계연도 계산은 대장 엑셀 수식과 같게 맞춘 방식(엔진 `opt.led`: 비례 연차는 입사 1년 되는 날에도 재직해야 주고 0.5일 단위 반올림, 직책 사장·고문은 비움)이 기본이며 화면에서 바꿀 수 있습니다. 주소록처럼 잠금 없는 화면 + 공용 로그인. 계산식은 파일 안 `AnnualCalc`(ENGINE-START~END)에만 둡니다 — 80% 이상 출근을 전제로 함. 퇴직금 프로그램의 `leaveCalc`(출근율 판정·근로자 자료 연동)와는 별개입니다 | 없음 (새로 만듦) |
| `leave/` | **주소록으로 합침** → `address/` 의 「연차 · 팀달력」 탭 (`address/#leave`). 여기에는 이동 화면만 둡니다. 서버 함수 `leave_*`·`event_*`·`team_names`·`leave_seen` 그대로, 주소록 안에서는 별도 `<script>` 모듈 `window.JinoLeave`(start/stop/reload/notice)로 동작. 대표·팀장(`leave_managers`)은 연차 대상 아님 | 없음 |
| `community/` | **주소록으로 합침** → `address/` 의 「TEAM JINO 커뮤니티」 탭 (`address/#community`). 모듈은 `community/jino-comm.js`·`jino-comm.css` 두 파일에만 있고 주소록이 불러 씁니다 — 커뮤니티를 고칠 때는 이 두 파일을 고칩니다. `community/index.html` 은 이동 화면만 둡니다. 서버 함수 `comm_*`, 화면 이름 `jc-`, 탭을 처음 열 때 `JinoComm.init`. 카카오 지도 키는 주소록의 `KAKAO_JS_KEY` | 없음 (새로 만듦) |

다른 프로그램: 보험료정산은 `jinolabor/settlement`, 페이롤은 `jinolabor/payroll` (https://jinolabor.github.io/payroll/).

## 고치기 전에 꼭
1. **이 저장소의 최신 내용을 받은 뒤 고칩니다.** 예전 위치나 예전 대화, 내 컴퓨터에 남은 복사본으로 덮어쓰지 않습니다. 여러 대화에서 같은 저장소를 고칩니다.
2. **예전 위치에는 올리지 않습니다.** 예전 주소는 "주소가 바뀌었습니다" 안내 화면만 남기고 정리합니다.
3. **열쇠 파일(key.json) 주소 순서를 바꾸지 않습니다.** jinolabor 조직 주소를 먼저, 안 되면 예전 주소를 읽습니다.
   ```
   https://raw.githubusercontent.com/jinolabor/config-files/main/key.json
   https://raw.githubusercontent.com/dhkim0629-ops/config-files/main/key.json
   ```
   `jinolabor/config-files`는 JINO 열쇠 관리가 그 위치에 저장하도록 바뀐 뒤에만 만듭니다. 그 전에 복사본을 두면 퇴사자를 지워도 막히지 않습니다.
4. **로그인으로 잠긴 프로그램(contract, forms)은 잠긴 포장본만 올립니다.** 잠금 없는 원본을 올리지 않습니다. 원본은 각 비공개 원본 저장소(jino-○○-src 등)에 보관합니다.
5. 비밀번호, 마스터키, 고객사 데이터는 절대 올리지 않습니다. 이 저장소는 공개입니다.
6. **공용 로그인(jinoPortal)을 지우지 말고 유지합니다.** 첫 화면·근로계약서·문서작성·주소록·보험료정산·페이롤은 한 곳에서 로그인하면 12시간 동안 함께 열립니다(브라우저 `localStorage` 의 `jinoPortal` = {k, eid, mt, exp}).
   - 로그인 포장본(contract, forms, settlement)을 다시 만들 때 로그인 화면 스크립트에 `const PK='jinoPortal'` 부분(jpGet·jpSet·jpOff, 복원 때 공용 로그인 쓰기, `SK+'_on'` 로그아웃 표시)이 남아 있어야 합니다. 넣는 코드: 근로계약서 원본 저장소 `tools/sso.py` 의 `patch(html, SK)`.
   - 주소록(`address/`)은 `addrEnter`·공용 로그인 복원, 페이롤은 로그인 화면의 공용 로그인 복원 부분을 유지합니다.
   - 열 때마다 열쇠 파일에 내 줄이 있는지 확인하고, 없으면 `jpOff()` 로 공용 로그인을 지웁니다(퇴사자 차단).

## 용어
사무소 구성원은 '직원'이 아니라 'TEAM JINO'(구성원)로 씁니다.
7. **왼쪽 이동 막대(`/jino-nav.js`)를 지우지 않습니다.** 모든 프로그램 왼쪽에 다른 프로그램으로 가는 막대가 붙습니다(첫 화면·근로계약서·페이롤·퇴직금 산정·보험료정산·중처법·문서작성·막도장 생성기·개정법 안내·주소록·연차·커뮤니티, 로그아웃).
   - 로그인 포장본(contract, forms, settlement, payroll)은 로더 스크립트에서 풀린 본문 끝에 `<script src="/jino-nav.js">` 를 넣습니다. 넣는 코드: 근로계약서 원본 저장소 `tools/sso.py` 의 `nav(html)` — 포장본을 다시 만들 때 `sso.nav(sso.patch(html, SK))` 로 함께 넣습니다.
   - 주소록·중처법·퇴직금 산정·막도장 생성기·연차 산정(`address/`, `safety/`, `severance/`, `stamp/`, `annual/`)은 맨 끝 `</body>` 앞에 `<script src="/jino-nav.js"></script>` 한 줄을 둡니다.
   - 프로그램을 새로 추가하면 `jino-nav.js` 의 목록에도 넣습니다.
8. **계절 꾸밈(`/jino-season.js`)** — 날짜를 보고 스스로 켜지고 꺼집니다. `jino-nav.js` 가 12월·1월에 이 파일을 불러오고, 첫 화면은 `<script src="jino-season.js">` 로 직접 부릅니다. 화면을 가리거나 누르기를 막지 않게(pointer-events:none) 유지합니다.
   - **12월 1일~25일: 크리스마스 꾸밈** — 눈 내림·아래 눈 언덕·트리, 왼쪽 막대 초록색·산타 모자(`.rail.xmas`), 첫 화면은 `html.jino-xmas`.
   - **12월 26일~다음 해 1월 31일: 새해 꾸밈** — 금빛 반짝임·해돋이·연도 메달, 왼쪽 막대 짙은 남색·금빛(`.rail.ny`), 첫 화면은 `html.jino-ny`(제목 띠의 문구 `.ny-msg`, 빈 칸 그림 `.nyc`). 문구는 「모든 순간이 빛날 2027, TEAM JINO / May every moment shine in 2027, TEAM JINO.」 — 연도는 날짜에 맞춰 스스로 바뀌고(`NYY`, 첫 화면의 `.ny-y`), 문구를 바꾸려면 `jino-season.js` 의 `NY_MSG` 와 `index.html` 의 `.ny-msg` 를 함께 고칩니다.
   - 두 꾸밈의 날짜 기준은 `jino-season.js`(`THEME`)와 `jino-nav.js`(`SEASON`) 두 곳에 같게 둡니다. 켜짐 상태는 `window.__jinoSeasonState` = {on(크리스마스), ny(새해), year} 와 `jino-season` 이벤트로 알립니다.
   - 구성원이 [꾸밈 끄기]를 누르면 그 컴퓨터에서 그 꾸밈 기간 동안 꺼집니다(`localStorage` 의 `jino-season-off` — 크리스마스는 그해 연도, 새해는 `ny2027` 꼴).
9. **산타가 된 TEAM JINO(`santa.enc`)** — 12월 크리스마스 꾸밈(1일~25일)이 켜져 있고 로그인한 구성원에게만, 첫 화면 「산정 프로그램」 카드 줄 바로 아래에 구성원 얼굴 산타가 한 줄로 나옵니다(`index.html` 의 `santa()`·`santaOff()`, 화면 이름 `.jsb`). 얼굴 사진은 팀 열쇠에서 만든 열쇠(HKDF, `jino-santa`·`jino-santa-v1`)로 잠근 `santa.enc` 에만 둡니다. **풀린 사진·산타 그림을 이 공개 저장소에 올리지 않습니다.** 로그인 화면(비밀번호 넣기 전)에는 넣지 않습니다.
