/* The Picture — bit / qubit animation (optional article module). Written in an article as {{qubit}} (build: <div data-qubit></div>).
   A short story told with coins, one idea per step: (1) an ordinary bit is a coin lying still (0 or 1); (2) a qubit is a spinning
   coin until it is caught (measured); (3) every extra qubit doubles the possibilities; (4) two entangled coins: catch one and the
   other one answers (the example state where the two always agree). The coin is a comparison, and the box says so.
   Everything is built here; no visible text is written in this file: labels come from data/i18n.json (qubit.*) through window.TP.
   Motion: a Pause / Play button; spinning does not start with prefers-reduced-motion (a "?" is shown instead).
   The look is in assets/css/qubit.css. If this file is missing the article simply has no animation. */
(function () {
  var TP = window.TP = window.TP || {};
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var STEPS = 4, MAX_COINS = 4;

  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  var updaters = [];
  document.addEventListener('tp:lang', function () { updaters.forEach(function (fn) { fn(); }); });
  function localised(node, attr, key) {
    var set = function () { node.setAttribute(attr, TP.tr(TP.lang(), key)); };
    set(); updaters.push(set);
  }
  function label(tag, cls, key, vars) { return TP.bk(mk(tag, cls), key, vars); }
  function button(cls, key) { var b = label('button', cls, key); b.type = 'button'; return b; }
  function toss() { return Math.random() < 0.5 ? '0' : '1'; }

  /* one coin: state '0' | '1' (still) or '' (spinning) */
  function coin(name) {
    var box = mk('div', 'qb-coinbox');
    if (name) box.appendChild(label('span', 'qb-name', name));
    var c = mk('div', 'qb-coin');
    c.setAttribute('aria-hidden', 'true');
    c.appendChild(mk('span', 'qb-f0', '0'));
    c.appendChild(mk('span', 'qb-f1', '1'));
    c.appendChild(mk('span', 'qb-fq', '?'));
    box.appendChild(c);
    return {
      el: box,
      set: function (v) {
        c.classList.toggle('is-0', v === '0');
        c.classList.toggle('is-1', v === '1');
        c.classList.toggle('is-spin', v === '');
      }
    };
  }

  function build(host) {
    var root = mk('div', 'qb');
    root.setAttribute('role', 'group');
    localised(root, 'aria-label', 'qubit.label');
    var playing = !(mq && mq.matches), step = 0;

    var head = mk('div', 'qb-head');
    var count = mk('span', 'qb-count');
    var dots = mk('span', 'qb-dots'); dots.setAttribute('aria-hidden', 'true');
    for (var d = 0; d < STEPS; d++) dots.appendChild(mk('i'));
    var playBtn = mk('button', 'qb-play'); playBtn.type = 'button';
    playBtn.addEventListener('click', function () { playing = !playing; motion(); });
    head.appendChild(count); head.appendChild(dots); head.appendChild(playBtn);
    root.appendChild(head);

    var title = mk('p', 'qb-title');
    var stage = mk('div', 'qb-stage');
    var text = mk('p', 'qb-text'); text.setAttribute('aria-live', 'polite');
    var action = mk('button', 'qb-btn'); action.type = 'button';
    var body = mk('div', 'qb-body');
    body.appendChild(title); body.appendChild(stage); body.appendChild(text); body.appendChild(action);
    root.appendChild(body);

    var nav = mk('div', 'qb-nav');
    var prev = button('qb-prev', 'qubit.prev');
    var next = mk('button', 'qb-next'); next.type = 'button';
    prev.addEventListener('click', function () { go(step - 1); });
    next.addEventListener('click', function () { go(step === STEPS - 1 ? 0 : step + 1); });
    nav.appendChild(prev); nav.appendChild(next);
    root.appendChild(nav);
    root.appendChild(label('p', 'qb-foot', 'qubit.foot'));

    var act = function () {};
    action.addEventListener('click', function () { act(); });
    function say(el, key, vars) { TP.bk(el, key, vars); }

    /* each scene fills the stage and says what the button does */
    var scenes = [
      function () {                                   /* an ordinary bit */
        var c = coin(''), v = '0';
        stage.appendChild(c.el); c.set(v);
        say(text, 'qubit.s1.text', { v: v }); say(action, 'qubit.s1.btn');
        act = function () { v = v === '0' ? '1' : '0'; c.set(v); say(text, 'qubit.s1.text', { v: v }); };
      },
      function () {                                   /* a qubit */
        var c = coin(''), v = '';
        stage.appendChild(c.el); c.set(v);
        say(text, 'qubit.s2.text'); say(action, 'qubit.s2.btn');
        act = function () {
          v = v ? '' : toss(); c.set(v);
          say(text, v ? 'qubit.s2.after' : 'qubit.s2.text', { v: v });
          say(action, v ? 'qubit.s2.again' : 'qubit.s2.btn');
        };
      },
      function () {                                   /* more qubits: 2^n */
        var n = 1;
        var row = mk('div', 'qb-coins'), list = mk('ul', 'qb-combos');
        var total = mk('p', 'qb-total');
        stage.appendChild(row); stage.appendChild(total); stage.appendChild(list);
        function draw() {
          var all = Math.pow(2, n), i, s;
          row.textContent = ''; list.textContent = '';
          for (i = 0; i < n; i++) { var c = coin(''); c.set(''); row.appendChild(c.el); }
          for (i = 0; i < all; i++) { s = i.toString(2); while (s.length < n) s = '0' + s; list.appendChild(mk('li', '', s)); }
          say(total, 'qubit.s3.total', { n: n, total: all });
          say(action, n < MAX_COINS ? 'qubit.s3.btn' : 'qubit.s3.reset');
        }
        say(text, 'qubit.s3.text');
        act = function () { n = n < MAX_COINS ? n + 1 : 1; draw(); };
        draw();
      },
      function () {                                   /* entanglement */
        var a = coin('qubit.a'), b = coin('qubit.b'), v = '', wait = null;
        var row = mk('div', 'qb-pair'), link = mk('span', 'qb-link');
        link.setAttribute('aria-hidden', 'true');
        row.appendChild(a.el); row.appendChild(link); row.appendChild(b.el);
        stage.appendChild(row); a.set(v); b.set(v);
        say(text, 'qubit.s4.text'); say(action, 'qubit.s4.btn');
        act = function () {
          clearTimeout(wait);
          v = v ? '' : toss();
          a.set(v); row.classList.toggle('is-caught', !!v);
          if (v) wait = setTimeout(function () { b.set(v); }, mq && mq.matches ? 0 : 600);     /* B a moment later so the eye can follow */
          else b.set(v);
          say(text, v ? 'qubit.s4.after' : 'qubit.s4.text', { v: v });
          say(action, v ? 'qubit.s2.again' : 'qubit.s4.btn');
        };
      }
    ];

    function go(i) {
      step = Math.max(0, Math.min(STEPS - 1, i));
      stage.textContent = '';
      say(count, 'qubit.step', { n: step + 1, total: STEPS });
      say(title, 'qubit.s' + (step + 1) + '.title');
      [].forEach.call(dots.children, function (dot, k) { dot.className = k <= step ? 'is-on' : ''; });
      prev.disabled = step === 0;
      say(next, step === STEPS - 1 ? 'qubit.restart' : 'qubit.next');
      scenes[step]();
    }
    function motion() {
      root.classList.toggle('is-playing', playing);
      say(playBtn, playing ? 'qubit.pause' : 'qubit.play');
    }
    if (mq && mq.addEventListener) mq.addEventListener('change', function () { playing = !mq.matches; motion(); });

    host.textContent = '';
    host.appendChild(root);
    motion();
    go(0);
  }

  function start() { document.querySelectorAll('[data-qubit]').forEach(build); }
  if (TP.ready) start(); else document.addEventListener('tp:ready', start, { once: true });
})();
