/* Actual UI + guidance behavior against a small DOM and virtual browser clock.
 * Assertions inspect selectors/classes only; guidance closure state is never read.
 * This does not certify browser layout, glow appearance or camera behavior. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Misery = require('../game.js');
const root = path.resolve(__dirname, '..');

function boot({day = 1, scene = 'craft', configure = () => {}} = {}) {
  let now = 0, nextTimer = 1;
  const timers = new Map(), events = new Map(), storage = new Map();
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const camel = key => key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  function listen(type, fn) {
    if (!events.has(type)) events.set(type, []);
    events.get(type).push(fn);
  }
  function simpleMatch(node, selector) {
    if (!node || !node.tagName) return false;
    for (const a of selector.matchAll(/\[([^=\]]+)(?:=["']?([^"'\]]*)["']?)?\]/g)) {
      if (!(a[1] in node.attributes) || (a[2] !== undefined && node.attributes[a[1]] !== a[2])) return false;
    }
    const bare = selector.replace(/\[[^\]]+\]/g, '');
    const tag = bare.match(/^[a-z][\w-]*/i);
    if (tag && node.tagName !== tag[0].toLowerCase()) return false;
    for (const id of bare.matchAll(/#([\w-]+)/g)) if (node.id !== id[1]) return false;
    for (const cls of bare.matchAll(/\.([\w-]+)/g)) if (!node.classList.contains(cls[1])) return false;
    return true;
  }
  function matches(node, selector) {
    return selector.split(',').some(part => {
      const parts = part.trim().split(/\s+/);
      if (!simpleMatch(node, parts.pop())) return false;
      let ancestor = node.parentNode;
      while (parts.length) {
        const wanted = parts.pop();
        while (ancestor && !simpleMatch(ancestor, wanted)) ancestor = ancestor.parentNode;
        if (!ancestor) return false;
        ancestor = ancestor.parentNode;
      }
      return true;
    });
  }
  class Element {
    constructor(tag = 'div') {
      this.tagName = tag.toLowerCase(); this.attributes = {}; this.dataset = {};
      this.children = []; this.parentNode = null; this.hidden = false; this.disabled = false;
      this.open = false; this.textContent = ''; this._html = ''; this._classes = new Set();
      this.style = {setProperty(k, v) {this[k] = String(v)}};
      this.classList = {
        add: (...keys) => keys.forEach(k => this._classes.add(k)),
        remove: (...keys) => keys.forEach(k => this._classes.delete(k)),
        contains: key => this._classes.has(key),
        toggle: (key, force) => {
          const on = force === undefined ? !this._classes.has(key) : force;
          on ? this._classes.add(key) : this._classes.delete(key); return on;
        },
      };
    }
    get className() {return [...this._classes].join(' ')}
    set className(value) {this._classes = new Set(String(value).split(/\s+/).filter(Boolean))}
    get innerHTML() {return this._html}
    set innerHTML(value) {this._html = String(value); this.children = []; parse(this._html, this)}
    setAttribute(k, v) {
      this.attributes[k] = String(v);
      if (k === 'class') this.className = v;
      else if (k.startsWith('data-')) this.dataset[camel(k.slice(5))] = String(v);
      else if (k === 'hidden' || k === 'disabled') this[k] = true;
      else this[k] = String(v);
    }
    append(...nodes) {for (const node of nodes) {node.parentNode = this; this.children.push(node)}}
    remove() {if (this.parentNode) this.parentNode.children = this.parentNode.children.filter(n => n !== this)}
    querySelectorAll(selector) {
      const result = [];
      const walk = parent => {for (const child of parent.children) {if (matches(child, selector)) result.push(child); walk(child)}};
      walk(this); return result;
    }
    querySelector(selector) {return this.querySelectorAll(selector)[0] || null}
    closest(selector) {let node = this; while (node) {if (matches(node, selector)) return node; node = node.parentNode} return null}
    getBoundingClientRect() {return {left: 0, top: 0, width: 1920, height: 1080, right: 1920, bottom: 1080}}
    getClientRects() {let node = this; while (node) {if (node.hidden || node.style.display === 'none') return []; node = node.parentNode} return [this.getBoundingClientRect()]}
    addEventListener(type, fn) {listen(`${this.id || this.tagName}:${type}`, fn)}
    showModal() {this.open = true}
    close() {this.open = false}
    getContext() {return new Proxy({}, {get: () => () => {}})}
  }
  function parse(markup, parent) {
    const stack = [parent];
    for (const token of markup.matchAll(/<\/?([a-z][\w-]*)([^>]*)>/gi)) {
      const tag = token[1].toLowerCase();
      if (token[0][1] === '/') {
        const index = stack.map(n => n.tagName).lastIndexOf(tag);
        if (index > 0) stack.length = index;
        continue;
      }
      const node = new Element(tag);
      for (const a of token[2].matchAll(/([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) node.setAttribute(a[1], a[2] ?? a[3] ?? a[4] ?? '');
      stack.at(-1).append(node);
      if (!voidTags.has(tag) && !token[0].endsWith('/>')) stack.push(node);
    }
  }
  const document = new Element('document');
  document.hidden = false; document.createElement = tag => new Element(tag);
  document.addEventListener = (type, fn) => listen(`document:${type}`, fn);
  parse(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), document);
  document.documentElement = document.querySelector('html');
  function schedule(fn, delay, period = 0) {
    const id = nextTimer++; timers.set(id, {fn, at: now + Math.max(1, delay), period}); return id;
  }
  const game = Misery.make(); game.s.day = day; configure(game);
  game.s.session = {day, customer: game.s.customer, dayLeft: 180, patienceLeft: 50, scene};
  storage.set('misery-icons-v1', JSON.stringify(game.s));
  const environment = {
    Misery, console, document, innerWidth: 1920, innerHeight: 1080,
    localStorage: {getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v)},
    performance: {now: () => now}, addEventListener: listen,
    setTimeout: (fn, ms) => schedule(fn, ms), clearTimeout: id => timers.delete(id),
    setInterval: (fn, ms) => schedule(fn, ms, ms), clearInterval: id => timers.delete(id),
    requestAnimationFrame: fn => schedule(() => fn(now), 50),
    matchMedia: () => ({matches: true}), icon: name => `<svg>${name}</svg>`, renderHud() {},
    Orchard: {init() {}, render() {}, enter() {}, cancel() {}, reset() {}},
    GardenBridge: {open() {document.querySelector('#gardenOverlay').hidden = false}},
  };
  const context = vm.createContext(environment);
  for (const file of ['ui.js', 'guidance.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, {filename: file});
  function element(selector) {
    const node = document.querySelector(selector); assert(node, `Missing UI selector: ${selector}`); return node;
  }
  function emit(type, selector = '#sceneTitle', details = {}) {
    const target = element(selector);
    const event = {type, target, button: 0, clientX: 400, clientY: 400, key: 'x', preventDefault() {}, ...details};
    for (const fn of events.get(`document:${type}`) || []) fn(event);
  }
  function advance(ms) {
    const target = now + ms;
    while (true) {
      const next = [...timers].filter(([, t]) => t.at <= target).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
      if (!next) break;
      const [id, timer] = next; now = timer.at;
      if (timer.period) timer.at += timer.period; else timers.delete(id);
      timer.fn();
    }
    now = target;
  }
  const glowing = () => document.querySelectorAll('.next-step-glow');
  return {document, element, emit, advance, glowing,
    click: selector => emit('click', selector),
    assertNone(message = 'Hint appeared before six seconds') {assert.equal(glowing().length, 0, message)},
    assertHint(selector) {
      assert.equal(glowing().length, 1, `Expected one hint on ${selector}`);
      assert.equal(glowing()[0], element(selector), `Wrong hint target: expected ${selector}`);
    },
  };
}

function due(h, selector) {
  h.advance(5900); h.assertNone();
  h.advance(400); h.assertHint(selector); // Allow the guidance polling interval after six seconds.
}
function noise(h, duration = 6300) {
  for (let time = 0; time < duration; time += 100) {
    h.emit('pointermove'); h.emit('pointerdown'); h.emit('pointerup');
    h.emit('click'); h.emit('keydown'); h.emit('keyup'); h.emit('wheel');
    h.advance(100);
    if (time < 5800) h.assertNone();
  }
}
function until(h, condition, label) {
  for (let elapsed = 0; elapsed <= 5000; elapsed += 50) {
    if (condition()) return;
    h.advance(50);
  }
  assert.fail(`UI did not complete ${label}`);
}
const wanted = Misery.recipes[Misery.make().customer().want].items;
const takeSelector = id => `#shelf [data-take="${id}"]`;

// Entering the day-one workbench starts a six-second wait; unrelated input cannot extend it.
let h = boot(); h.assertNone(); noise(h); h.assertHint('.cabinet-link');
h.emit('pointermove'); h.emit('click'); h.advance(100); h.assertHint('.cabinet-link');

// The cabinet waits too. Taking an unrelated material is not recipe progress.
h = boot({scene: 'pantry'}); h.advance(3000);
const unrelated = Object.keys(Misery.materials).find(id => !wanted.includes(id));
h.click(takeSelector(unrelated)); h.advance(2900); h.assertNone();
h.advance(400); h.assertHint(takeSelector(wanted[0]));

// Each correct material and the correct scene transition start a fresh wait.
h = boot({scene: 'pantry'}); due(h, takeSelector(wanted[0]));
h.click(takeSelector(wanted[0])); h.assertNone(); due(h, takeSelector(wanted[1]));
h.click(takeSelector(wanted[1])); h.assertNone(); due(h, '.pantry-intro [data-action="craft"]');
h.click('.pantry-intro [data-action="craft"]'); h.assertNone();
const first = '#tray [data-uid="1"]', second = '#tray [data-uid="2"]';
due(h, first); h.click(first); h.assertNone(); due(h, '[data-action="add"]');
h.click('[data-action="add"]'); h.assertNone(); due(h, second);

// Actual pointer controls complete heat/stir/pour; each completed step waits again.
h = boot({configure(game) {for (const id of wanted) {game.take(id); game.add(game.s.tray.at(-1).uid)}}});
due(h, '#heatButton'); h.click('#heatButton');
until(h, () => h.element('#heatProgress').value >= 1, 'heating'); h.assertNone(); due(h, '#stir');
h.emit('pointerdown', '#stir'); until(h, () => h.element('#stirProgress').value >= 1, 'stirring');
h.emit('pointerup', '#stir'); h.assertNone(); due(h, '#pourButton');
h.emit('pointerdown', '#pourButton'); until(h, () => h.element('#bottle').classList.contains('finished'), 'pouring');
h.emit('pointerup', '#pourButton'); h.assertNone();
due(h, '#benchHint');

// No tutorial glow is available on later days, including after real UI progress.
for (const scene of ['craft', 'pantry']) {
  h = boot({day: 2, scene}); noise(h); h.assertNone('Day-two hint appeared');
  if (scene === 'pantry') h.click(takeSelector(wanted[0]));
  h.advance(10000); h.assertNone('Day-two progress enabled a hint');
}
for (const scene of ['shop', 'town', 'gather']) {
  h = boot({scene}); h.advance(10000); h.assertNone(`Unexpected hint in ${scene}`);
}

console.log('PASS: day-one craft/cabinet hints wait six seconds; irrelevant clicks, movement, keys and wheel do not renew the wait; correct ingredients, selection, addition, scene transitions and heat/stir/pour restart it; later days and other scenes stay unhinted. VM DOM/timer behavior only, not visual or device certification.');
