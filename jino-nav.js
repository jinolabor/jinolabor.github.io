/* TEAM JINO 업무 시스템 — 왼쪽 이동 막대 (모든 프로그램 공용)
 * 각 프로그램 화면 왼쪽에 첫 화면·다른 업무로 바로 가는 막대를 붙입니다.
 * 넣는 법: 화면 맨 끝에 <script src="/jino-nav.js"></script> (로그인 포장본은 풀린 화면에 넣음)
 * 화면 모양은 Shadow DOM 안에 있어 프로그램 화면의 글꼴·색과 섞이지 않습니다. 인쇄할 때는 숨깁니다. */
(function () {
  if (window.__jinoNav || window.top !== window.self) return;
  window.__jinoNav = 1;
  var W = 64, WIDE = 232, MOBILE = 760;
  var I = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    contract: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    payroll: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
    annual: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8.5 15.5l2.2 2.2 4.8-4.8"/>',
    severance: '<circle cx="12" cy="12" r="9"/><path d="M8 9l1.6 6 2.4-6 2.4 6L16 9M7 11.5h10"/>',
    settlement: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h2M14 15h1M9 18h2M14 18h1"/>',
    safety: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    forms: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    stamp: '<rect x="9" y="3" width="6" height="6" rx="1.5"/><path d="M11 9v3M13 9v3"/><path d="M7 12h10a2 2 0 0 1 2 2v2H5v-2a2 2 0 0 1 2-2z"/><path d="M5 20h14"/>',
    law: '<path d="M4 10v4h3l6 4V6L7 10z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
    address: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 18a5 5 0 0 1 10 0"/>',
    leave: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    community: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.3A8 8 0 1 1 21 12z"/>',
    out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5M5 12h11"/>',
  };
  var GROUPS = [
    { h: '', items: [{ k: 'home', t: '첫 화면', u: '/' }] },
    { h: '회사 업무', items: [
      { k: 'contract', t: '근로계약서 · 인사서류', u: '/contract/' },
      { k: 'payroll', t: '페이롤', u: '/payroll/' },
      { k: 'settlement', t: '보험료 정산', u: '/settlement/' },
      { k: 'safety', t: '중처법 이행관리', u: '/safety/' },
      { k: 'forms', t: '스마트지노 문서작성', u: '/forms/' },
      { k: 'stamp', t: '막도장 생성기', u: '/stamp/' },
      { k: 'law', t: '개정법 안내', u: 'https://jino-member.com', ext: 1 },
    ] },
    { h: '산정 프로그램', items: [
      { k: 'severance', t: '퇴직금 · 연차 산정', u: '/severance/' },
      { k: 'annual', t: '연차 산정', u: '/annual/' },
    ] },
    { h: '사무소', items: [
      { k: 'address', t: '거래처 주소록', u: '/address/' },
      { k: 'leave', t: '연차 · 팀달력', u: '/address/#leave' },
      { k: 'community', t: 'TEAM JINO 커뮤니티', u: '/address/#community' },
    ] },
  ];
  function current() {
    var p = location.pathname.replace(/index\.html$/, ''), h = location.hash;
    if (/^\/address\//.test(p)) return h.indexOf('leave') >= 0 ? 'leave' : h.indexOf('community') >= 0 ? 'community' : 'address';
    var m = p.match(/^\/([a-z]+)\//); return m ? m[1] : 'home';
  }
  var svg = function (k) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</svg>'; };
  var css = ''
    + ':host{all:initial}'
    + '.rail{position:fixed;left:0;top:0;bottom:0;width:' + W + 'px;background:#0b3a75;color:#fff;z-index:45;display:flex;flex-direction:column;font-family:Pretendard,"Malgun Gothic","맑은 고딕",system-ui,sans-serif;box-shadow:1px 0 0 #082e5e;transition:width .16s ease;overflow:hidden}'
    + '.rail:hover,.rail.open{width:' + WIDE + 'px;box-shadow:4px 0 18px rgba(0,0,0,.25)}'
    + '.brand{display:flex;align-items:center;gap:12px;height:60px;padding:0 13px;border-bottom:1px solid rgba(255,255,255,.18);text-decoration:none;color:#fff;flex:none}'
    + '.mark{width:38px;height:38px;border-radius:6px;background:#fff;color:#0b3a75;display:grid;place-items:center;font-weight:800;font-size:18px;flex:none}'
    + '.bt{white-space:nowrap;line-height:1.2}.bt b{display:block;font-size:15px}.bt span{font-size:11.5px;color:#b9c9e0}'
    + '.list{flex:1;overflow-y:auto;overflow-x:hidden;padding:6px 0}'
    + '.h{font-size:11px;font-weight:700;color:#93a9c9;letter-spacing:.3px;padding:12px 0 4px 22px;white-space:nowrap;height:14px}'
    + '.rail:not(:hover):not(.open) .h{color:transparent;padding:6px 0 0;height:0;border-top:1px solid rgba(255,255,255,.14);margin:6px 14px 2px}'
    + 'a.it{display:flex;align-items:center;gap:14px;height:44px;padding:0 21px;color:#dbe5f3;text-decoration:none;white-space:nowrap;font-size:14px;font-weight:600;position:relative}'
    + 'a.it svg{flex:none}'
    + 'a.it:hover{background:rgba(255,255,255,.10);color:#fff}'
    + 'a.it.on{background:#fff;color:#0b3a75}'
    + 'a.it.on::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#f5b400}'
    + 'a.it .ex{font-size:11px;color:#93a9c9;margin-left:auto;font-weight:500}'
    + 'a.it:focus-visible,button:focus-visible{outline:3px solid #7fb0ec;outline-offset:-3px}'
    + '.foot{border-top:1px solid rgba(255,255,255,.18);flex:none}'
    + 'button.it{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:14px;height:48px;width:100%;padding:0 21px;color:#dbe5f3;cursor:pointer;white-space:nowrap;font-size:14px;font-weight:600}'
    + 'button.it:hover{background:rgba(255,255,255,.10);color:#fff}'
    + '.fab{display:none;position:fixed;left:12px;bottom:12px;width:48px;height:48px;border-radius:50%;background:#0b3a75;color:#fff;border:0;box-shadow:0 4px 12px rgba(0,0,0,.3);z-index:46;cursor:pointer;align-items:center;justify-content:center;font:700 13px Pretendard,"Malgun Gothic",sans-serif}'
    + '@media (max-width:' + MOBILE + 'px){.rail{width:' + WIDE + 'px;transform:translateX(-100%);transition:transform .18s ease}.rail.open{transform:none}.rail:hover{width:' + WIDE + 'px}.fab{display:flex}.rail:not(.open) .h{color:#93a9c9}}'
    + '@media (min-width:' + (MOBILE + 1) + 'px){.rail:not(:hover):not(.open) a.it>span,.rail:not(:hover):not(.open) button.it>span,.rail:not(:hover):not(.open) .bt{opacity:0}}'
    + 'a.it>span,button.it>span,.bt{transition:opacity .12s}'
    + '@media print{.rail,.fab{display:none!important}}'
    // 12월 크리스마스 꾸밈 (jino-season.js 가 켜고 끔 — 1월 1일부터는 붙지 않음)
    + '.rail.xmas{background:#0f4a36;box-shadow:1px 0 0 #0a3526}.rail.xmas .mark{color:#b3202c}.rail.xmas .bt span,.rail.xmas .h,.rail.xmas a.it .ex{color:#a9d3bf}'
    + '.rail.xmas a.it.on{color:#0f4a36}.rail.xmas a.it.on::before{background:#d62839}.rail.xmas:not(:hover):not(.open) .h{color:transparent}'
    + '.brand{position:relative}.hat{display:none;position:absolute;left:9px;top:3px;width:30px;height:22px;transform:rotate(-14deg);pointer-events:none}.rail.xmas .hat{display:block}'
    + '.fab.xmas{background:#0f4a36}'
    // 새해 꾸밈 (12월 26일~1월 31일): 짙은 남색 + 금빛
    + '.rail.ny{background:linear-gradient(180deg,#071c3d 0,#0b3a75 70%,#14509c 100%);box-shadow:1px 0 0 #061630}.rail.ny .mark{background:#f6c945;color:#0b3a75}.rail.ny .bt span{color:#f3d98a}'
    + '.rail.ny a.it.on::before{background:#f6c945}'
    + '.spk{display:none;position:absolute;left:38px;top:9px;width:16px;height:16px;pointer-events:none}.rail.ny .spk{display:block}'
    + '.fab.ny{background:#071c3d;box-shadow:0 0 0 2px #f6c945,0 4px 12px rgba(0,0,0,.3)}';
  // 계절: 12/1~25 크리스마스(xmas), 12/26~1/31 새해(ny) — jino-season.js 와 같은 기준
  var SEASON = (function () { var d = new Date(), m = d.getMonth(), t = (m === 11 && d.getDate() <= 25) ? 'xmas' : ((m === 11 || m === 0) ? 'ny' : ''); if (!t) return '';
    var key = t === 'ny' ? 'ny' + (d.getFullYear() + (m === 11 ? 1 : 0)) : String(d.getFullYear());
    try { return localStorage.getItem('jino-season-off') === key ? '' : t; } catch (e) { return t; } })();
  var IN_SEASON = (function () { var m = new Date().getMonth(); return m === 11 || m === 0; })();
  var SPK = '<svg class="spk" viewBox="-9 -9 18 18" aria-hidden="true"><path d="M0 -8 C.8 -2.4 2.4 -.8 8 0 C2.4 .8 .8 2.4 0 8 C-.8 2.4 -2.4 .8 -8 0 C-2.4 -.8 -.8 -2.4 0 -8Z" fill="#fff3c4" stroke="#f6c945" stroke-width=".8"/></svg>';
  var HAT = '<svg class="hat" viewBox="0 0 30 22" aria-hidden="true"><path d="M4 17 C6 6 14 1 22 4 c3 1 5 4 6 8 l-3 1 c-1-3-3-5-6-5 -3 4-4 7-4 9z" fill="#d62839"/><rect x="2" y="15" width="18" height="6" rx="3" fill="#fff" stroke="#e3e8ef" stroke-width=".6"/><circle cx="27" cy="13" r="3" fill="#fff" stroke="#e3e8ef" stroke-width=".6"/></svg>';
  function build() {
    if (!document.body || document.getElementById('jino-nav-host')) return;
    var cur = current();
    var host = document.createElement('div'); host.id = 'jino-nav-host';
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var html = '<style>' + css + '</style><nav class="rail" aria-label="TEAM JINO 업무 이동">'
      + '<a class="brand" href="/" title="첫 화면"><div class="mark">J</div>' + HAT + SPK + '<div class="bt"><b>노무그룹지노</b><span>TEAM JINO 업무 시스템</span></div></a><div class="list">';
    GROUPS.forEach(function (g) {
      if (g.h) html += '<div class="h">' + g.h + '</div>';
      g.items.forEach(function (it) {
        html += '<a class="it' + (it.k === cur ? ' on' : '') + '" href="' + it.u + '" title="' + it.t + '"' + (it.ext ? ' target="_blank" rel="noopener"' : '') + (it.k === cur ? ' aria-current="page"' : '') + ' data-k="' + it.k + '">' + svg(it.k) + '<span>' + it.t + '</span>' + (it.ext ? '<span class="ex">새 창</span>' : '') + '</a>';
      });
    });
    html += '</div><div class="foot"><button class="it" type="button" data-out title="로그아웃 — 모든 프로그램에서 함께 풀림">' + svg('out') + '<span>로그아웃</span></button></div></nav>'
      + '<button class="fab" type="button" aria-label="업무 이동 열기">메뉴</button>';
    root.innerHTML = html;
    document.body.appendChild(host);
    var rail = root.querySelector('.rail'), fab = root.querySelector('.fab');
    // 12월·1월: 계절 색(크리스마스·새해) + 꾸밈 파일 불러오기 (꾸밈을 끄면 색도 원래대로)
    var season = function (x, ny) { rail.classList.toggle('xmas', !!x); fab.classList.toggle('xmas', !!x); rail.classList.toggle('ny', !!ny); fab.classList.toggle('ny', !!ny); };
    var st0 = window.__jinoSeasonState;
    if (st0) season(st0.on, st0.ny); else season(SEASON === 'xmas', SEASON === 'ny');
    window.addEventListener('jino-season', function (e) { var d = (e && e.detail) || {}; season(d.on, d.ny); });
    if (IN_SEASON && !window.__jinoSeason && !document.querySelector('script[src*="jino-season.js"]')) {
      var ss = document.createElement('script'); ss.src = '/jino-season.js'; ss.defer = true; (document.head || document.documentElement).appendChild(ss);
    }
    fab.onclick = function () { rail.classList.toggle('open'); };
    root.querySelector('[data-out]').onclick = function () {
      if (!confirm('로그아웃할까요? 모든 TEAM JINO 프로그램에서 함께 로그아웃됩니다.')) return;
      try { localStorage.removeItem('jinoPortal'); } catch (e) {}
      try { ['jinoSession', 'jinoContractSession', 'jinoFormsSession'].forEach(function (k) { sessionStorage.removeItem(k); sessionStorage.removeItem(k + '_on'); }); } catch (e) {}
      location.href = '/';
    };
    // 주소록 안의 탭(주소록·연차·커뮤니티)끼리는 주소 뒤 # 만 바뀌므로 다시 불러와 그 탭을 엶
    root.querySelectorAll('a.it[href^="/address/"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (location.pathname.indexOf('/address/') !== 0) return;
        e.preventDefault(); var h = a.getAttribute('href').split('#')[1] || '';
        if (h) location.hash = h; else history.replaceState(null, '', location.pathname);
        location.reload();
      });
    });
    // 화면이 넓으면 막대 폭만큼 본문을 오른쪽으로 밂 (좁은 화면은 [메뉴] 단추로 엶)
    var st = document.createElement('style'); st.id = 'jino-nav-pad';
    st.textContent = '@media screen and (min-width:' + (MOBILE + 1) + 'px){html{padding-left:' + W + 'px!important}}@media print{html{padding-left:0!important}}';
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
