/* TEAM JINO 업무 시스템 — 계절 꾸밈 (모든 프로그램 공용)
 * 12월 한 달 동안만 크리스마스 분위기를 냅니다: 눈 내림 · 아래쪽 눈 언덕 · 트리.
 * 1월 1일부터는 아무것도 하지 않습니다(날짜를 보고 스스로 꺼짐).
 * /jino-nav.js 가 12월에 이 파일을 불러옵니다. 첫 화면은 <script src="/jino-season.js"> 로 직접 부릅니다.
 * 화면 위에 얹기만 하고 누르기·입력은 막지 않습니다(pointer-events:none). 인쇄할 때는 숨깁니다.
 * 구성원이 오른쪽 아래 [꾸밈 끄기]를 누르면 그 컴퓨터에서는 그해 동안 꺼집니다. */
(function () {
  if (window.__jinoSeason || window.top !== window.self) return;
  var now = new Date();
  if (now.getMonth() !== 11) return;                // 12월에만
  window.__jinoSeason = 1;
  var KEY = 'jino-season-off', YR = String(now.getFullYear());
  var isOff = function () { try { return localStorage.getItem(KEY) === YR; } catch (e) { return false; } };
  var setOff = function (v) { try { if (v) localStorage.setItem(KEY, YR); else localStorage.removeItem(KEY); } catch (e) {} };
  var calm = false; try { calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var css = ''
    + ':host{all:initial}'
    + '.layer{position:fixed;inset:0;pointer-events:none;z-index:44;overflow:hidden}'
    + 'canvas{position:absolute;inset:0;width:100%;height:100%}'
    + '.drift{position:absolute;left:0;right:0;bottom:0;height:30px;width:100%}'
    + '.tree{position:absolute;right:18px;bottom:4px;width:78px;height:104px;filter:drop-shadow(0 2px 3px rgba(20,40,60,.18))}'
    + '.hello{position:absolute;right:104px;bottom:10px;font:700 13px Pretendard,"Malgun Gothic","맑은 고딕",system-ui,sans-serif;color:#b3202c;background:rgba(255,255,255,.86);border:1px solid #f0c9cc;border-radius:999px;padding:4px 12px;white-space:nowrap}'
    + '.hello b{color:#0f5a40}'
    + '.tg{position:fixed;right:14px;bottom:124px;z-index:47;font:600 12.5px Pretendard,"Malgun Gothic","맑은 고딕",system-ui,sans-serif;color:#39485c;background:rgba(255,255,255,.92);border:1px solid #cfd6df;border-radius:999px;padding:5px 11px;cursor:pointer;opacity:.75}'
    + '.tg:hover{opacity:1;border-color:#9aa7b8}.tg:focus-visible{outline:3px solid #7fb0ec;outline-offset:2px}'
    + '.side{position:absolute;top:0;height:470px;overflow:visible}.side.l{left:0}.side.r{right:0}'
    + '.snowman{position:absolute;bottom:6px;width:74px;height:96px;filter:drop-shadow(0 2px 3px rgba(20,40,60,.16))}'
    + '.off .layer{display:none}.off .tg{bottom:14px}'
    + '@media (max-width:760px){.tree{width:54px;height:72px;right:10px}.hello{display:none}.tg{bottom:84px}}'
    + '@media print{.layer,.tg{display:none!important}}';

  var TREE = '<svg class="tree" viewBox="0 0 78 104" aria-hidden="true">'
    + '<rect x="33" y="84" width="12" height="14" rx="2" fill="#7a4a21"/>'
    + '<path d="M39 10 L60 40 H50 L66 62 H54 L72 86 H6 L24 62 H12 L28 40 H18 Z" fill="#1c7a54"/>'
    + '<path d="M39 10 L60 40 H50 L66 62 H54 L72 86 H39 Z" fill="#14694a"/>'
    + '<path d="M22 40 q8 6 17 2 t17 -2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>'
    + '<path d="M16 62 q11 7 23 2 t23 -2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>'
    + '<circle cx="31" cy="50" r="3.2" fill="#e63946"/><circle cx="49" cy="53" r="3.2" fill="#f5b400"/><circle cx="26" cy="74" r="3.4" fill="#f5b400"/>'
    + '<circle cx="42" cy="72" r="3.4" fill="#e63946"/><circle cx="57" cy="76" r="3.2" fill="#6ec1ff"/><circle cx="39" cy="33" r="2.8" fill="#6ec1ff"/>'
    + '<path d="M39 0 l3.2 6.6 7.2 1 -5.2 5 1.2 7.2 -6.4 -3.4 -6.4 3.4 1.2 -7.2 -5.2 -5 7.2 -1z" fill="#f5b400" stroke="#e09f00" stroke-width=".8"/>'
    + '</svg>';
  var DRIFT = '<svg class="drift" viewBox="0 0 1200 30" preserveAspectRatio="none" aria-hidden="true">'
    + '<path d="M0 30 V18 C80 6 160 22 260 14 S440 2 560 14 760 24 880 12 1080 4 1200 16 V30 Z" fill="#fff" stroke="#c9dcf1" stroke-width="1.2"/></svg>';

  // 양옆 여백(첫 화면처럼 본문이 가운데 모인 화면)에 다는 장식: 천장에서 내려온 방울·별·눈꽃
  var COL = ['#e63946', '#f5b400', '#2a9d8f', '#6ec1ff', '#d62839', '#1c7a54'];
  function hang(w, flip) {
    var xs = [0.16, 0.38, 0.6, 0.82], ln = flip ? [250, 150, 330, 200] : [210, 340, 160, 280], kind = flip ? ['ball', 'star', 'ball', 'flake'] : ['star', 'ball', 'flake', 'ball'], o = '';
    for (var i = 0; i < xs.length; i++) {
      var x = Math.round(w * xs[i]), y = ln[i], c = COL[(i * 2 + (flip ? 1 : 0)) % COL.length];
      o += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + y + '" stroke="#b9c6d6" stroke-width="1.2"/>';
      if (kind[i] === 'ball') o += '<rect x="' + (x - 4) + '" y="' + (y - 3) + '" width="8" height="6" rx="1.5" fill="#d9b24a"/><circle cx="' + x + '" cy="' + (y + 17) + '" r="15" fill="' + c + '"/><path d="M' + (x - 9) + ' ' + (y + 11) + ' q5 -7 12 -6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>';
      else if (kind[i] === 'star') o += '<path transform="translate(' + x + ' ' + (y + 16) + ')" d="M0 -17 l4.6 10.6 11.4 1 -8.6 7.6 2.6 11.2 -10 -6 -10 6 2.6 -11.2 -8.6 -7.6 11.4 -1z" fill="#f5b400" stroke="#e09f00" stroke-width="1"/>';
      else o += '<g transform="translate(' + x + ' ' + (y + 16) + ')" stroke="#7fb4e6" stroke-width="2.4" stroke-linecap="round"><path d="M0 -15V15M-13 -7.5L13 7.5M-13 7.5L13 -7.5"/><path d="M-4 -11l4 4 4-4M-4 11l4-4 4 4" fill="none"/></g>';
    }
    return '<svg width="' + w + '" height="470" viewBox="0 0 ' + w + ' 470" aria-hidden="true">' + o + '</svg>';
  }
  var SNOWMAN = '<svg class="snowman" viewBox="0 0 74 96" aria-hidden="true">'
    + '<circle cx="37" cy="66" r="26" fill="#fff" stroke="#c9dcf1" stroke-width="1.4"/><circle cx="37" cy="32" r="17" fill="#fff" stroke="#c9dcf1" stroke-width="1.4"/>'
    + '<rect x="24" y="6" width="26" height="13" rx="2" fill="#2b3a4d"/><rect x="18" y="17" width="38" height="5" rx="2.5" fill="#2b3a4d"/><rect x="24" y="14" width="26" height="4" fill="#d62839"/>'
    + '<circle cx="31" cy="30" r="2.2" fill="#2b3a4d"/><circle cx="43" cy="30" r="2.2" fill="#2b3a4d"/><path d="M37 34 l11 3 -11 2z" fill="#f28c28"/>'
    + '<path d="M29 41 q8 5 16 0" fill="none" stroke="#2b3a4d" stroke-width="1.6" stroke-linecap="round"/>'
    + '<path d="M21 46 q16 9 32 0 l2 6 q-18 10 -36 0z" fill="#d62839"/><path d="M48 50 l7 16 -7 -2 -3 -12z" fill="#b3202c"/>'
    + '<circle cx="37" cy="60" r="2.4" fill="#2b3a4d"/><circle cx="37" cy="72" r="2.4" fill="#2b3a4d"/>'
    + '<path d="M12 60 l-10 -9 M62 60 l10 -9" stroke="#7a4a21" stroke-width="2.4" stroke-linecap="round"/></svg>';

  function build() {
    if (!document.body || document.getElementById('jino-season-host')) return;
    var host = document.createElement('div'); host.id = 'jino-season-host';
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    root.innerHTML = '<style>' + css + '</style><div class="wrap">'
      + '<div class="layer"><canvas></canvas>' + DRIFT + '<div class="hello">Merry Christmas · <b>TEAM JINO</b></div>' + TREE + '<div class="side l"></div><div class="side r"></div></div>'
      + '<button class="tg" type="button"></button></div>';
    document.body.appendChild(host);
    var wrap = root.querySelector('.wrap'), tg = root.querySelector('.tg'), cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
    var flakes = [], raf = 0, W = 0, H = 0;

    function size() { var r = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
    function seed() {
      var n = Math.max(24, Math.min(70, Math.round(W / 26))); flakes = [];
      for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1.4 + Math.random() * 2.8, v: 0.35 + Math.random() * 0.9, s: Math.random() * 6.28, w: 0.4 + Math.random() * 0.8, a: 0.45 + Math.random() * 0.4 });
    }
    function draw(move) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) { var f = flakes[i];
        if (move) { f.y += f.v; f.s += 0.012; f.x += Math.sin(f.s) * f.w * 0.5; if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; } if (f.x < -6) f.x = W + 6; else if (f.x > W + 6) f.x = -6; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')'; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(150,185,225,' + (f.a * 0.9) + ')'; ctx.stroke();   // 흰 바탕에서도 보이도록 옅은 하늘색 테두리
      }
    }
    function loop() { draw(true); raf = requestAnimationFrame(loop); }
    function start() { cancelAnimationFrame(raf); raf = 0; if (isOff()) return; size(); if (!flakes.length) seed(); if (calm || document.hidden) draw(false); else loop(); }
    // 본문이 가운데 모여 양옆이 비는 화면(첫 화면)에서만 여백 장식을 답니다
    function sides() {
      var L = root.querySelector('.side.l'), Rr = root.querySelector('.side.r'), w = document.querySelector('.wrap');
      var g = (w && document.getElementById('mainView')) ? Math.floor(w.getBoundingClientRect().left) : 0;
      if (g < 150) { L.innerHTML = ''; Rr.innerHTML = ''; return; }
      var sw = Math.min(g - 16, 300);
      L.style.width = Rr.style.width = sw + 'px';
      L.innerHTML = hang(sw, false) + SNOWMAN; Rr.innerHTML = hang(sw, true);
      var sm = L.querySelector('.snowman'); sm.style.position = 'fixed'; sm.style.left = Math.max(12, Math.round(g / 2 - 37)) + 'px';
    }
    function apply() {
      var off = isOff();
      wrap.classList.toggle('off', off);
      tg.textContent = off ? '🎄 꾸밈 켜기' : '꾸밈 끄기';
      tg.title = off ? '12월 크리스마스 꾸밈을 다시 켭니다' : '눈 내림과 장식을 이 컴퓨터에서 끕니다 (12월 동안)';
      try { document.documentElement.classList.toggle('jino-xmas', !off); } catch (e) {}
      try { window.dispatchEvent(new CustomEvent('jino-season', { detail: { on: !off } })); } catch (e) {}
      if (off) { cancelAnimationFrame(raf); raf = 0; } else { start(); sides(); }
    }
    tg.addEventListener('click', function () { setOff(!isOff()); apply(); });
    window.addEventListener('resize', function () { if (!isOff()) { size(); seed(); if (calm) draw(false); sides(); } });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else start(); });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
