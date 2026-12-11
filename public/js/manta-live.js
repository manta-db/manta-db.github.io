// Live stories for the Manta window replicas (src/components/mock). Each window is written on its
// finished picture; this plays the story that ends on it. The kit's ui.loop owns the timing: the pause
// button, on-screen time only, the hover restart, data-ui-cycles (play once, then rest) and reduced
// motion (the finished picture, nothing plays). Every word on screen comes from the markup.
import ui from '../assets/ui/ui.js';

const GLYPHS = '·✢✳✶✻✽✻✶✳✢';
const ANIMS = ['mw-in', 'mw-pane', 'mw-pop', 'mw-flash', 'is-press', 'is-now'];
const $ = (root, k) => root.querySelector(`[data-k="${k}"]`);
const $$ = (root, sel) => [...root.querySelectorAll(sel)];
const list = els => [].concat(els).filter(Boolean);
const gone = (els, on = true) => list(els).forEach(el => el.classList.toggle('is-gone', on));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const linear = v => v;

/** show an element with an entrance animation, restarted even when it already ran */
function enter(el, cls = 'mw-in') {
  if (!el) return;
  el.classList.remove('is-gone', cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

/** the finished picture dims a step before it is rewritten; it never blanks */
async function dim(root, api, els) {
  els = list(els);
  els.forEach(el => el.setAttribute('data-dim', ''));
  await api.tween(220, v => els.forEach(el => { el.style.opacity = String(1 - 0.85 * v); }));
  els.forEach(el => { el.style.opacity = ''; });
}

/** back to a clean finished picture: no dim, no running entrance, no pointer */
function clean(root) {
  $$(root, '[data-dim]').forEach(el => { el.style.opacity = ''; el.removeAttribute('data-dim'); });
  $$(root, ANIMS.map(c => '.' + c).join(',')).forEach(el => el.classList.remove(...ANIMS));
  const p = root.querySelector(':scope > .mw-ptr');
  if (p) p.classList.remove('is-on', 'is-press');
}

const type = (api, el, text, cps) =>
  api.tween((text.length / cps) * 1000, v => { el.textContent = text.slice(0, Math.round(v * text.length)); }, linear);

/** the spinner glyph turns for ms, with an optional seconds counter beside it */
const spin = (api, glyph, ms, secs) =>
  api.tween(ms, v => {
    const t = v * ms;
    glyph.textContent = GLYPHS[Math.floor(t / 100) % GLYPHS.length];
    if (secs) secs.textContent = `(${1 + Math.floor(t / 1000)}s · esc to interrupt)`;
  }, linear);

/** the kit's pointer glides about 175px onto target and presses it */
async function click(root, api, target) {
  if (!target || !target.offsetParent) return;
  let p = root.querySelector(':scope > .mw-ptr');
  if (!p) {
    p = document.createElement('span');
    p.className = 'mw-ptr';
    p.setAttribute('aria-hidden', 'true');
    p.innerHTML = ui.POINTER_SVG;
    root.append(p);
  }
  const r = root.getBoundingClientRect(), e = target.getBoundingClientRect();
  const x1 = e.left - r.left + e.width * 0.55, y1 = e.top - r.top + e.height * 0.55;
  const x0 = x1 + 150, y0 = y1 + 90;
  const at = (x, y) => { p.style.transform = `translate(${x}px, ${y}px)`; };
  at(x0, y0);
  p.classList.add('is-on');
  await api.tween(900, v => at(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v));
  p.classList.add('is-press');
  target.classList.add('is-press');
  await api.wait(220);
  p.classList.remove('is-press');
  target.classList.remove('is-press');
}

/** the approval card, its countdown, the Approvals badge and the panel's waiting count */
function card(root) {
  const el = $(root, 'card');
  const status = $(el, 'status');
  const marks = list([root.querySelector('.mw-badge'), $(root, 'count')]);
  return {
    el,
    tick: s => { status.textContent = el.dataset.wait.replace('{s}', s); },
    reset(s) { el.classList.remove('is-done'); this.tick(s); gone(el); gone(marks); },
    arrive() { enter(el, 'mw-pane'); marks.forEach(m => enter(m, 'mw-pop')); },
    done() { el.classList.add('is-done'); status.textContent = el.dataset.done; gone(marks); },
    finished() { gone(el, false); this.done(); },
  };
}
/** wait ms while the agent's countdown runs on the card */
const waiting = (api, cd, from, ms) => api.tween(ms, v => cd.tick(from - Math.floor((v * ms) / 1000)), linear);

/** draw an SVG path from nothing to whole */
const draw = (api, paths, ms) => {
  const lens = paths.map(p => p.getTotalLength());
  paths.forEach((p, i) => { p.style.strokeDasharray = lens[i]; p.style.strokeDashoffset = lens[i]; });
  return api.tween(ms, v => paths.forEach((p, i) => { p.style.strokeDashoffset = lens[i] * (1 - v); }));
};
const undraw = paths => paths.forEach(p => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; });
/** build a diagram one step at a time: a box (or boxes) shows whole, then its lines draw on to the next */
async function build(api, steps) {
  for (const step of steps) {
    const els = list(step);
    if (els[0] instanceof SVGElement) await draw(api, els, 320);
    else { els.forEach(el => enter(el)); await api.wait(300); }
  }
}
const unseen = paths => paths.forEach(p => { const n = p.getTotalLength(); p.style.strokeDasharray = n; p.style.strokeDashoffset = n; });

/** the staged grid on its finished picture: one edited cell, one deleted row, the SQL preview open */
function staged(root) {
  const ed = root.querySelector('td[data-was]'), sum = $(root, 'sum');
  sum.dataset.all ??= sum.textContent;
  const set = on => {
    ed.textContent = on ? 'pro' : ed.dataset.was;
    ed.classList.toggle('is-ed', on);
    $(root, 'del').classList.toggle('is-del', on);
    $(root, 'pv').classList.toggle('is-on', on);
    gone($(root, 'preview'), !on);
    sum.textContent = on ? sum.dataset.all : '';
  };
  return { ed, sum, set };
}
/** the theme picker with theme i chosen: its outline, and the preview on its panel colour */
function pick(root, i) {
  const th = $$(root, '[data-k="theme"]');
  th.forEach((el, j) => el.classList.toggle('is-on', i === j));
  $(root, 'prev').style.setProperty('--t-bg', th[i].style.getPropertyValue('--t-bg'));
  return th;
}

const stories = {
  // you ask, the agent thinks, its read runs, its write waits, you approve, it gets the result
  hero: {
    still(root) {
      [...$(root, 'log').children].forEach(l => gone(l, l.dataset.k === 'think'));
      $(root, 'input').textContent = '';
      card(root).finished();
    },
    async play(root, api) {
      const log = $(root, 'log'), input = $(root, 'input'), cd = card(root);
      const k = n => $(root, n);
      await dim(root, api, [log, cd.el]);
      gone([...log.children]);
      cd.reset(120);
      await api.wait(300);
      await type(api, input, k('you').textContent.replace(/^›\s*/, ''), 20);
      await api.wait(350);
      input.textContent = '';
      enter(k('you'));
      enter(k('think'));
      await spin(api, k('glyph'), 1500, k('secs'));
      gone(k('think'));
      enter(k('read'));
      await api.wait(300);
      enter(k('readout'));
      await api.wait(700);
      enter(k('cmd'));
      await api.wait(600);
      enter(k('wait'));
      cd.arrive();
      await waiting(api, cd, 120, 1300);
      await click(root, api, k('approve'));
      cd.done();
      await api.wait(400);
      enter(k('ok'));
      await api.wait(700);
      enter(k('reply'));
      clean(root);
      await api.wait(1800);
    },
  },

  // the write waits in the panel and the terminal's dock; approved, the column lands in the grid
  app: {
    still(root) {
      gone($$(root, '[data-k="col"]'), false);
      gone($(root, 'dock'));
      gone($(root, 'ok'), false);
      card(root).finished();
    },
    async play(root, api) {
      const cd = card(root), cols = $$(root, '[data-k="col"]'), dock = $(root, 'dock'), ok = $(root, 'ok');
      await dim(root, api, [cd.el, ok, ...cols]);
      gone([...cols, ok]);
      cd.reset(118);
      enter(dock);
      cd.arrive();
      await waiting(api, cd, 118, 700);
      const approve = $(root, 'approve');
      await click(root, api, approve.offsetParent ? approve : $(root, 'review'));
      cd.done();
      gone(dock);
      enter(ok);
      await api.wait(350);
      cols.forEach(c => enter(c, 'mw-flash'));
      await api.wait(1300);
      clean(root);
    },
  },

  // the CLI session typed again: commands at typing speed, their output at once
  cli: {
    lines: root => [...root.querySelector('.mw-term__body').children],
    still(root) {
      this.lines(root).forEach(l => { gone(l, false); if (l.__html != null) l.innerHTML = l.__html; });
    },
    async play(root, api) {
      const lines = this.lines(root);
      lines.forEach(l => { if (l.__html == null) l.__html = l.innerHTML; });
      await dim(root, api, [root.querySelector('.mw-term__body')]);
      gone(lines);
      for (const l of lines) {
        const text = l.__text ?? (l.__text = l.textContent);
        const prompt = !!l.querySelector('.acc');
        if (prompt || /^\s+--/.test(text)) {
          const body = prompt ? text.replace(/^\$\s*/, '') : text;
          const head = prompt ? '<span class="acc">$</span> ' : '';
          gone(l, false);
          await api.tween((body.length / 48) * 1000, v => { l.innerHTML = head + esc(body.slice(0, Math.round(v * body.length))); }, linear);
          l.innerHTML = l.__html;
          await api.wait(140);
        } else {
          if (l.classList.contains('warn')) await api.wait(300);
          enter(l);
          await api.wait(l.classList.contains('gap') ? 0 : 120);
        }
      }
      await api.wait(1200);
    },
  },

  // each statement is classified in turn, then runs or waits
  classify: {
    parts: r => [r.querySelector('.mw-chip'), r.querySelector('.mw-chip ~ span')],
    still(root) {
      $$(root, '.mw-cl').forEach(r => {
        const [chip, verdict] = this.parts(r);
        if (chip.__t != null) { chip.textContent = chip.__t; chip.className = chip.__c; }
        gone(verdict, false);
      });
    },
    async play(root, api) {
      const rows = $$(root, '.mw-cl');
      rows.forEach(r => { const [chip] = this.parts(r); chip.__t ??= chip.textContent; chip.__c ??= chip.className; });
      await dim(root, api, rows.flatMap(r => this.parts(r)));
      rows.forEach(r => { const [chip, verdict] = this.parts(r); chip.className = 'mw-chip'; chip.textContent = '·'; gone(verdict); });
      for (const r of rows) {
        const [chip, verdict] = this.parts(r);
        r.classList.add('is-now');
        await spin(api, chip, 320);
        chip.className = chip.__c;
        chip.textContent = chip.__t;
        enter(chip, 'mw-pop');
        enter(verdict);
        r.classList.remove('is-now');
        await api.wait(260);
      }
      await api.wait(900);
    },
  },

  // the tools tour: one short story per tab
  review: {
    still(root) { card(root).finished(); },
    async play(root, api) {
      const cd = card(root);
      await dim(root, api, [cd.el]);
      cd.reset(96);
      await api.wait(200);
      cd.arrive();
      await waiting(api, cd, 96, 900);
      await click(root, api, $(root, 'approve'));
      cd.done();
      await api.wait(1200);
      clean(root);
    },
  },
  query: {
    blank(root) { gone($$(root, 'tbody tr')); },
    still(root) { gone($$(root, 'tbody tr'), false); },
    async play(root, api) {
      const rows = $$(root, 'tbody tr');
      await dim(root, api, rows);
      gone(rows);
      await api.wait(300);
      await click(root, api, $(root, 'run'));
      for (const r of rows) { enter(r); await api.wait(150); }
      await api.wait(1200);
      clean(root);
    },
  },
  plan: {
    blank(root) { gone($$(root, '.mw-node')); unseen($$(root, '.links path')); },
    still(root) { gone($$(root, '.mw-node'), false); undraw($$(root, '.links path')); },
    async play(root, api) {
      const n = $$(root, '.mw-node'), p = $$(root, '.links path');
      await dim(root, api, n);
      gone(n);
      unseen(p);
      // top down: Sort, its line, Aggregate, its line, Hash Join, its two lines, then both inputs
      await build(api, [n[0], p[0], n[1], p[1], n[2], [p[2], p[3]], [n[3], n[4]]]);
      await api.wait(1200);
    },
  },
  schema: {
    blank(root) { gone($$(root, '.mw-er')); unseen($$(root, '.links path')); },
    still(root) { gone($$(root, '.mw-er'), false); undraw($$(root, '.links path')); },
    async play(root, api) {
      const t = $$(root, '.mw-er'), p = $$(root, '.links path');
      await dim(root, api, t);
      gone(t);
      unseen(p);
      // customers, its key to orders, orders, its key down to order_items, order_items, then products and its key
      await build(api, [t[0], p[0], t[1], p[1], t[2], t[3], p[2]]);
      await api.wait(1200);
    },
  },
  agents: {
    blank(root) { gone($$(root, '[data-k="l"]')); },
    still(root) { gone($$(root, '[data-k="l"]'), false); },
    async play(root, api) {
      const lines = $$(root, '[data-k="l"]'), glyph = root.querySelector('[data-k="spin"] .mw-glyph');
      await dim(root, api, lines);
      gone(lines);
      enter($(root, 'st'), 'mw-pop');
      await spin(api, glyph, 600);
      for (const l of lines) { enter(l); await spin(api, glyph, 500); }
      await spin(api, glyph, 900);
      clean(root);
    },
  },
  grid: {
    still(root) { staged(root).set(true); },
    async play(root, api) {
      const g = staged(root), del = $(root, 'del');
      await dim(root, api, [g.ed, del, $(root, 'preview')]);
      g.set(false);
      await api.wait(400);
      g.ed.textContent = 'pro';
      g.ed.classList.add('is-ed');
      enter(g.ed, 'mw-flash');
      g.sum.textContent = g.sum.dataset.one;
      await api.wait(700);
      del.classList.add('is-del');
      enter(del, 'mw-flash');
      g.sum.textContent = g.sum.dataset.all;
      await api.wait(300);
      await click(root, api, $(root, 'pv'));
      g.set(true);
      enter($(root, 'preview'), 'mw-pane');
      await api.wait(1200);
      clean(root);
    },
  },
  compare: {
    blank(root) { gone([...$$(root, '[data-k="obj"]'), $(root, 'sql')]); },
    still(root) { gone([...$$(root, '[data-k="obj"]'), $(root, 'sql')], false); },
    async play(root, api) {
      const objs = $$(root, '[data-k="obj"]'), sql = $(root, 'sql');
      await dim(root, api, [...objs, sql]);
      gone([...objs, sql]);
      await api.wait(300);
      for (const o of objs) { enter(o); await api.wait(220); }
      await api.wait(200);
      enter(sql, 'mw-pane');
      await api.wait(1400);
      clean(root);
    },
  },
  conn: {
    still(root) { gone($(root, 'result'), false); },
    async play(root, api) {
      const res = $(root, 'result');
      await dim(root, api, [res]);
      gone(res);
      await api.wait(300);
      await click(root, api, $(root, 'test'));
      await api.wait(450);
      enter(res, 'mw-pop');
      await api.wait(1400);
      clean(root);
    },
  },
  themes: {
    still(root) { pick(root, 1); },
    async play(root, api) {
      await dim(root, api, [$(root, 'prev')]);
      const th = pick(root, 0);
      await api.wait(500);
      await click(root, api, th[1]);
      pick(root, 1);
      $$(root, '.mw-badge2').forEach(el => enter(el, 'mw-pop'));
      await api.wait(1400);
      clean(root);
    },
  },
  picker: {
    blank(root) { gone($$(root, '[data-k="group"]')); $(root, 'pg').classList.remove('is-on'); },
    still(root) { gone($$(root, '[data-k="group"]'), false); $(root, 'pg').classList.add('is-on'); },
    async play(root, api) {
      const groups = $$(root, '[data-k="group"]'), pg = $(root, 'pg');
      await dim(root, api, groups);
      gone(groups);
      pg.classList.remove('is-on');
      await api.wait(200);
      for (const g of groups) { enter(g); await api.wait(260); }
      await click(root, api, pg);
      pg.classList.add('is-on');
      await api.wait(1400);
      clean(root);
    },
  },
};

const phone = matchMedia('(max-width: 639px)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
for (const root of document.querySelectorAll('[data-live]')) {
  const story = stories[root.dataset.live];
  if (!story) continue;
  if (phone) root.setAttribute('data-ui-still', '');   // phones hold every window on its finished picture
  // a story that builds its picture up starts from its empty frame, not from the finished picture the kit
  // shows first: that would show it, hold it, then take it apart. Held windows still get the finished one.
  let first = !phone && !reduce && !!story.blank;
  const ctl = ui.loop(root, api => story.play(root, api), {
    ...(first && { rest: 150 }),
    still: () => { clean(root); if (first) { first = false; story.blank(root); } else story.still(root); },
  });
  // a tools tab shown again plays its window from the top
  const tab = root.closest('[id^="screen-"]');
  if (tab) new MutationObserver(() => { if (!tab.hidden) ctl.restart(); }).observe(tab, { attributes: true, attributeFilter: ['hidden'] });
}
