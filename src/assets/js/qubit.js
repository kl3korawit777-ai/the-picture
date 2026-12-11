/* The Picture — bit / qubit animation (optional article module). Written in an article as {{qubit}} (build: <div data-qubit></div>).
   Three views: (1) one bit is 0 or 1, one qubit holds both until it is measured; (2) n qubits and the 2^n bit strings;
   (3) two entangled qubits: measuring one decides what the other one shows (the example state where the two always agree).
   It is an illustration of the idea, not a quantum computation, and the box says so.
   Everything is built here; no visible text is written in this file: labels come from data/i18n.json (qubit.*) through window.TP.
   Motion: a Pause / Play button; it does not start with prefers-reduced-motion and stops while off screen or in a hidden tab.
   Behaviour of the look is in assets/css/qubit.css. If this file is missing the article simply has no animation. */
(function () {
  var TP = window.TP = window.TP || {};
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var TICK = 1100;

  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  var updaters = [];
  document.addEventListener('tp:lang', function () { updaters.forEach(function (fn) { fn(); }); });
  function localised(node, attr, key, vars) {
    var set = function () { node.setAttribute(attr, TP.tr(TP.lang(), key, vars)); };
    set(); updaters.push(set);
  }
  function label(tag, cls, key, vars) { return TP.bk(mk(tag, cls), key, vars); }
  function button(cls, key) { var b = label('button', cls, key); b.type = 'button'; return b; }
  function coin() { return Math.random() < 0.5 ? '0' : '1'; }
  function bits(i, n) { var s = i.toString(2); while (s.length < n) s = '0' + s; return s; }

  function build(host) {
    var root = mk('div', 'qb');
    root.setAttribute('role', 'group');
    localised(root, 'aria-label', 'qubit.label');
    var playing = !(mq && mq.matches), inView = true, timer = null, view = 0, step = 0;

    var bar = mk('div', 'qb-bar');
    var tabs = [], panels = [];
    ['qubit.tab.one', 'qubit.tab.many', 'qubit.tab.pair'].forEach(function (key, i) {
      var t = button('qb-tab', key);
      t.addEventListener('click', function () { show(i); });
      tabs.push(t); bar.appendChild(t);
    });
    var playBtn = mk('button', 'qb-play'); playBtn.type = 'button';
    playBtn.addEventListener('click', function () { playing = !playing; sync(); });
    bar.appendChild(playBtn);
    root.appendChild(bar);

    function card(titleKey, kind) {
      var c = mk('div', 'qb-card');
      c.appendChild(label('p', 'qb-name', titleKey));
      var orb = mk('div', 'qb-orb ' + kind);
      orb.setAttribute('aria-hidden', 'true');
      orb.appendChild(mk('span', 'qb-v0', '0'));
      orb.appendChild(mk('span', 'qb-v1', '1'));
      c.appendChild(orb);
      return { el: c, orb: orb };
    }
    function value(orb, v) {                       /* v: '0' | '1' | '' (superposed) */
      orb.classList.toggle('is-0', v === '0');
      orb.classList.toggle('is-1', v === '1');
    }
    function say(el, key, vars) { TP.bk(el, key, vars); }

    /* 1. one bit and one qubit */
    var p1 = mk('div', 'qb-panel');
    var row1 = mk('div', 'qb-row');
    var bit = card('qubit.bit', 'is-bit'), qu = card('qubit.qubit', 'is-qubit');
    row1.appendChild(bit.el); row1.appendChild(qu.el);
    p1.appendChild(row1);
    var measured = '';
    var act1 = button('qb-btn', 'qubit.measure');
    var out1 = mk('p', 'qb-note'); out1.setAttribute('aria-live', 'polite');
    act1.addEventListener('click', function () {
      measured = measured ? '' : coin();
      value(qu.orb, measured);
      say(act1, measured ? 'qubit.again' : 'qubit.measure');
      say(out1, measured ? 'qubit.one.after' : 'qubit.one.before', { v: measured });
    });
    p1.appendChild(act1); p1.appendChild(out1);
    value(bit.orb, '0'); say(out1, 'qubit.one.before');

    /* 2. n qubits: 2^n strings */
    var p2 = mk('div', 'qb-panel');
    var pick = mk('div', 'qb-pick');
    pick.appendChild(label('span', 'qb-name', 'qubit.count'));
    var nBtns = [], n = 3, classic, quantum;
    [1, 2, 3, 4].forEach(function (k) {
      var b = mk('button', 'qb-n', String(k)); b.type = 'button';
      b.addEventListener('click', function () { setN(k); });
      nBtns.push(b); pick.appendChild(b);
    });
    p2.appendChild(pick);
    var total = mk('p', 'qb-total'); total.setAttribute('aria-live', 'polite');
    p2.appendChild(total);
    p2.appendChild(label('p', 'qb-name', 'qubit.many.classic'));
    classic = mk('ul', 'qb-grid is-classic'); p2.appendChild(classic);
    p2.appendChild(label('p', 'qb-name', 'qubit.many.quantum'));
    quantum = mk('ul', 'qb-grid is-quantum'); p2.appendChild(quantum);
    p2.appendChild(label('p', 'qb-note', 'qubit.many.note'));
    function setN(k) {
      n = k; step = 0;
      var count = Math.pow(2, k);
      classic.textContent = ''; quantum.textContent = '';
      for (var i = 0; i < count; i++) {
        classic.appendChild(mk('li', i === 0 ? 'is-on' : '', bits(i, k)));
        quantum.appendChild(mk('li', '', bits(i, k)));
      }
      nBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i + 1 === k)); });
      say(total, 'qubit.many.total', { n: k, total: count });
    }

    /* 3. two entangled qubits */
    var p3 = mk('div', 'qb-panel');
    var row3 = mk('div', 'qb-row is-pair');
    var a = card('qubit.a', 'is-qubit'), b = card('qubit.b', 'is-qubit');
    var link = mk('span', 'qb-link'); link.setAttribute('aria-hidden', 'true');
    row3.appendChild(a.el); row3.appendChild(link); row3.appendChild(b.el);
    p3.appendChild(row3);
    var pairVal = '', history = [];
    var act3 = button('qb-btn', 'qubit.measureA');
    var out3 = mk('p', 'qb-note'); out3.setAttribute('aria-live', 'polite');
    var log = mk('p', 'qb-log');
    var timeouts = [];
    act3.addEventListener('click', function () {
      timeouts.forEach(clearTimeout); timeouts = [];
      if (pairVal) {                                              /* put both back into superposition */
        pairVal = ''; value(a.orb, ''); value(b.orb, ''); row3.classList.remove('is-measured');
        say(act3, 'qubit.measureA'); say(out3, 'qubit.pair.before');
        return;
      }
      pairVal = coin();
      value(a.orb, pairVal); row3.classList.add('is-measured');
      timeouts.push(setTimeout(function () { value(b.orb, pairVal); }, mq && mq.matches ? 0 : 450));   /* shown after A only so the eye can follow */
      history.push(pairVal + pairVal); if (history.length > 8) history.shift();
      say(log, 'qubit.pair.log', { list: history.join(', ') });
      say(act3, 'qubit.again'); say(out3, 'qubit.pair.after', { v: pairVal });
    });
    p3.appendChild(act3); p3.appendChild(out3); p3.appendChild(log);
    say(out3, 'qubit.pair.before');

    panels = [p1, p2, p3];
    panels.forEach(function (p) { root.appendChild(p); });
    root.appendChild(label('p', 'qb-foot', 'qubit.foot'));
    host.textContent = '';
    host.appendChild(root);

    /* one clock for the moving parts: the ordinary bit flips, and the ordinary computer walks through the strings one at a time */
    function tick() {
      step++;
      if (view === 0) value(bit.orb, step % 2 ? '1' : '0');
      else if (view === 1) {
        var items = classic.children;
        for (var i = 0; i < items.length; i++) items[i].className = i === step % items.length ? 'is-on' : '';
      }
    }
    function sync() {
      clearInterval(timer); timer = null;
      var run = playing && inView && !document.hidden;
      root.classList.toggle('is-playing', run);
      TP.bk(playBtn, playing ? 'qubit.pause' : 'qubit.play');
      if (run) timer = setInterval(tick, TICK);
    }
    function show(i) {
      view = i; step = 0;
      panels.forEach(function (p, k) { p.hidden = k !== i; });
      tabs.forEach(function (t, k) { t.setAttribute('aria-pressed', String(k === i)); });
      sync();
    }
    document.addEventListener('visibilitychange', sync);
    if (mq && mq.addEventListener) mq.addEventListener('change', function () { playing = !mq.matches; sync(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { inView = es[es.length - 1].isIntersecting; sync(); }).observe(root);
    setN(3);
    show(0);
  }

  function start() { document.querySelectorAll('[data-qubit]').forEach(build); }
  if (TP.ready) start(); else document.addEventListener('tp:ready', start, { once: true });
})();
