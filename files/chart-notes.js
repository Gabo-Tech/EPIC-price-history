/* ------------------------------------------------------------------ *
 *  Notes on the graph, for phones and narrow windows
 *
 *  The wide layout puts a card beside every event dot. Below 900px the
 *  stylesheet hides those cards, so the story fell back to bare dots.
 *  This reads the dots the chart has already drawn and puts a short note
 *  under the line for each one: the date, the title, and a lead line up
 *  to the dot. It draws nothing of its own: no prices, no dates, no text.
 *
 *  Inside a frame (?embed=1) the height belongs to the host page, so the
 *  frame keeps its dots and its tap card and gets no notes.
 * ------------------------------------------------------------------ */

(function () {
  'use strict';

  var wrap = document.getElementById('chartWrap');
  var stage = document.getElementById('stage');
  if (!wrap || !stage) return;

  var EMBED = document.documentElement.classList.contains('is-embed');
  if (EMBED) return;

  var BW = 128;       /* note width */
  var BH = 44;        /* note height */
  var GAP = 8;        /* room between two notes on the same row */
  var ROW = 52;       /* row pitch */
  var ROWS = 3;       /* rows under the line; after that the dot keeps its own story */

  /* The compact rules live here, with the code that needs them: the page
     stylesheet still hides .bubble below 900px, and these notes stand in
     for it. Every colour comes from the theme. */
  var css = document.createElement('style');
  css.id = 'chart-notes-css';
  css.textContent = [
    '#chartNotes{position:absolute;left:0;top:0;pointer-events:none;z-index:2}',
    '#chartWrap .note{position:absolute;display:flex;flex-direction:column;justify-content:center;gap:2px;',
    'padding:4px 0 4px 9px;border:0;border-left:1px solid color-mix(in srgb,var(--bc) 45%,transparent);',
    'background:transparent;color:inherit;font:inherit;text-align:left;z-index:3;cursor:pointer;',
    'opacity:0;transform:translateY(6px);transition:opacity .45s ease,transform .45s ease}',
    '#chartWrap .note.is-in{opacity:1;transform:none}',
    '#chartWrap .note.is-active{border-left-color:var(--line);',
    'background:linear-gradient(90deg,rgb(var(--line-rgb) / .1),transparent 82%)}',
    '#chartWrap .note .b-meta{display:flex;align-items:center;gap:5px;font-family:var(--mono);',
    'font-size:8.5px;line-height:1.2;color:var(--bc);white-space:nowrap}',
    '#chartWrap .note .b-meta i{width:6px;height:1px;background:var(--bc);flex:none}',
    '#chartWrap .note .b-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;',
    'overflow:hidden;font-family:var(--serif);font-size:11.5px;line-height:1.18;color:var(--ink)}',
    '.note-lead{fill:none;stroke:rgb(var(--ink-rgb) / .22);stroke-width:1}',
    /* the fade under the price line follows the theme too */
    '#areaFill stop{stop-color:var(--line)}',
    '#areaFill stop:first-child{stop-opacity:.2}',
    '[data-theme="light"] #areaFill stop:first-child{stop-opacity:.14}'
  ].join('\n');
  document.head.appendChild(css);

  var svgLayer = null;
  var notes = [];

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function splitTitle(dot) {
    var t = dot.querySelector('title');
    var text = t ? t.textContent : '';
    var at = text.indexOf('\u2014');
    if (at < 0) return { date: text, name: text };
    return { date: text.slice(0, at).trim(), name: text.slice(at + 1).trim() };
  }

  function catOf(dot) {
    var m = /cat-[a-z]+/.exec(dot.getAttribute('class') || '');
    return m ? m[0] : '';
  }

  function clear() {
    notes.forEach(function (n) {
      if (n.el.parentNode) n.el.parentNode.removeChild(n.el);
    });
    notes = [];
    if (svgLayer && svgLayer.parentNode) svgLayer.parentNode.removeChild(svgLayer);
    svgLayer = null;
  }

  function build() {
    clear();
    if (!wrap.classList.contains('is-mobile')) return;

    var svg = stage.querySelector('.chart-svg');
    var canvas = stage.querySelector('.canvas');
    var rule = svg && svg.querySelector('.rule-v');
    if (!svg || !canvas || !rule) return;

    var dots = [].slice.call(svg.querySelectorAll('circle.dot[data-dot]'));
    if (!dots.length) return;

    var padL = parseFloat(rule.getAttribute('x1')) + 12;
    var plotBottom = parseFloat(rule.getAttribute('y2'));
    var totalW = canvas.offsetWidth;
    var baseH = Math.round(parseFloat(canvas.style.height) || canvas.offsetHeight);
    if (!plotBottom || !totalW) return;

    var rows = [];
    var placed = [];

    dots.forEach(function (dot) {
      var x = parseFloat(dot.getAttribute('cx'));
      var cy = parseFloat(dot.getAttribute('cy'));
      if (!isFinite(x) || !isFinite(cy)) return;

      var left = Math.max(padL + 24, Math.min(x - BW / 2, totalW - BW - 8));
      var row = -1;

      for (var k = 0; k < rows.length; k++) {
        if (left > rows[k] + GAP) { rows[k] = left + BW; row = k; break; }
      }
      if (row < 0) {
        if (rows.length >= ROWS) return;
        rows.push(left + BW);
        row = rows.length - 1;
      }

      placed.push({
        dot: dot,
        left: left,
        top: plotBottom + 46 + row * ROW,
        index: +dot.getAttribute('data-dot')
      });
    });

    svgLayer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgLayer.id = 'chartNotes';
    svgLayer.setAttribute('width', totalW);
    svgLayer.setAttribute('height', baseH);
    svgLayer.setAttribute('aria-hidden', 'true');

    placed.forEach(function (p) {
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'note-lead');
      svgLayer.appendChild(path);

      var text = splitTitle(p.dot);
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'note ' + catOf(p.dot);
      el.setAttribute('data-dot', String(p.index));
      el.setAttribute('aria-label', (text.date ? text.date + ': ' : '') + text.name);
      el.style.left = p.left + 'px';
      el.style.top = p.top + 'px';
      el.style.width = BW + 'px';
      el.style.height = BH + 'px';
      el.innerHTML = '<span class="b-meta"><i></i>' + esc(text.date) + '</span>' +
        '<span class="b-title">' + esc(text.name) + '</span>';

      canvas.appendChild(el);
      notes.push({ el: el, path: path, dot: p.dot, left: p.left, width: BW, edgeY: p.top });
    });

    canvas.appendChild(svgLayer);

    /* room for the lowest note: the canvas and the strip grow, the frame does not */
    var lowest = baseH;
    placed.forEach(function (p) { lowest = Math.max(lowest, p.top + BH + 8); });
    if (lowest > baseH) {
      canvas.style.height = lowest + 'px';
      stage.style.height = (lowest + 12) + 'px';
      svgLayer.setAttribute('height', lowest);
      var edgeR = document.getElementById('edgeR');
      var yaxis = document.getElementById('yaxis');
      if (edgeR) edgeR.style.height = lowest + 'px';
      if (yaxis) yaxis.style.height = lowest + 'px';
    }

    sync();

    requestAnimationFrame(function () {
      notes.forEach(function (n) { n.el.classList.add('is-in'); });
    });
  }

  /* the dots move when the height scale refits: the lead lines follow them */
  function sync() {
    if (!notes.length) return;
    var sl = stage.scrollLeft;
    var cw = stage.clientWidth;

    notes.forEach(function (n) {
      var x = parseFloat(n.dot.getAttribute('cx'));
      var cy = parseFloat(n.dot.getAttribute('cy'));
      if (!isFinite(x) || !isFinite(cy)) return;

      var elbow = cy + 14;
      var anchorX = Math.min(Math.max(x, n.left + 22), n.left + n.width - 22);
      n.path.setAttribute('d',
        'M' + x.toFixed(1) + ',' + cy.toFixed(1) +
        ' L' + x.toFixed(1) + ',' + elbow.toFixed(1) +
        ' L' + anchorX.toFixed(1) + ',' + n.edgeY.toFixed(1));

      /* a note the reader has scrolled past does not cling to the left edge */
      n.el.style.visibility = n.left + n.width < sl + 4 ? 'hidden' : '';
      n.el.style.opacity = n.left > sl + cw + 600 ? '0' : '';
    });
  }

  var scrollRaf = null;
  stage.addEventListener('scroll', function () {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(function () {
      scrollRaf = null;
      sync();
    });
  }, { passive: true });

  var buildRaf = null;
  function schedule() {
    if (buildRaf) return;
    buildRaf = requestAnimationFrame(function () {
      buildRaf = null;
      build();
    });
  }

  /* a new <canvas> means a redraw: language, width, live tail */
  if (window.MutationObserver) {
    new MutationObserver(schedule).observe(stage, { childList: true });
  }

  window.addEventListener('resize', schedule);

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);

  build();
})();
