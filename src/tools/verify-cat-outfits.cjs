/* State/frame regression only. Visual landmark quality needs browser review. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const nodes = new Map(), documentEvents = new Map(), intervals = [];
let now = 0, nextTimer = 1;
const timers = new Map(), seen = new Set(), poses = new Map();

function node() {
  const classes = new Set(), children = new Map();
  return {
    style: {setProperty(key, value) {this[key] = String(value)}},
    dataset: {}, events: new Map(), innerHTML: '', textContent: '',
    classList: {
      contains: key => classes.has(key),
      remove: (...keys) => keys.forEach(key => classes.delete(key)),
      toggle(key, enabled) {if (enabled) classes.add(key); else classes.delete(key)},
    },
    setAttribute() {}, append() {},
    addEventListener(type, fn) {this.events.set(type, fn)},
    querySelector(selector) {
      if (!children.has(selector)) children.set(selector, node());
      return children.get(selector);
    },
  };
}
function $(selector) {
  if (!nodes.has(selector)) nodes.set(selector, node());
  return nodes.get(selector);
}
const environment = {
  $, asset: x => x, scene: 'shop', matchMedia: () => ({matches: false}),
  performance: {now: () => now},
  document: {hidden: false, createElement: node,
    addEventListener(type, fn) {documentEvents.set(type, fn)}},
  setTimeout(fn, delay) {const id = nextTimer++; timers.set(id, {fn, at: now + delay}); return id},
  clearTimeout(id) {timers.delete(id)},
  setInterval(fn) {intervals.push(fn)}, requestAnimationFrame() {},
};
vm.runInContext(fs.readFileSync(path.join(root, 'residents.js'), 'utf8'),
  vm.createContext(environment));

function inspect() {
  const cat = $('#shopCat');
  const sprites = [$('#catSprite'), $('#catBlend')];
  const outfits = [$('#catOutfitA'), $('#catOutfitB')];
  for (let i = 0; i < 2; i++) {
    assert.equal(sprites[i].style.opacity, outfits[i].style.opacity,
      'Cat and outfit layers must fade together');
    if (sprites[i].style.opacity !== '1') continue;
    const frame = Number(cat.dataset.frame);
    assert.equal(Number(sprites[i].dataset.frame), frame);
    assert.equal(Number(outfits[i].dataset.frame), frame,
      'The incoming outfit must use the incoming cat pose');
    for (const part of ['head', 'neck']) for (const key of ['x', 'y', 'turn', 'size']) {
      assert(Number.isFinite(parseFloat(outfits[i].style[`--${part}-${key}`])),
        `Missing ${part} landmark on frame ${frame}`);
    }
    seen.add(frame);
    poses.set(frame, {...outfits[i].style});
  }
}
function advance(target) {
  while (true) {
    const next = [...timers.entries()].filter(([, t]) => t.at <= target)
      .sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
    if (!next) break;
    const [id, timer] = next; timers.delete(id); now = timer.at;
    timer.fn(); inspect();
  }
  now = target;
}

inspect();
now = 6000; intervals[0](); advance(6500); // Idle blink uses frames 1–4.
for (const reaction of ['Yawn', 'Stretch', 'Nuzzle']) {
  $('#shopCat').events.get('click')();
  assert.equal($('#shopCat').dataset.reaction, reaction);
  advance(now + 2801);
  assert.equal(Number($('#shopCat').dataset.frame), 0);
}
assert.deepEqual([...seen].sort((a, b) => a - b), Array.from({length: 20}, (_, i) => i));
assert(parseFloat(poses.get(12)['--head-y']) > 70, 'Stretch head must move down');
assert(parseFloat(poses.get(12)['--neck-y']) > 50, 'Stretch neck must move down');
assert.notEqual(poses.get(12)['--head-x'], poses.get(12)['--neck-x'],
  'Head and neck must have separate landmarks');
assert(parseFloat(poses.get(17)['--head-turn']) > 15, 'Tilted head needs a tilted hat');

// A hidden tab cancels an in-flight action and resets both paired layers.
$('#shopCat').events.get('click')(); advance(now + 600);
environment.document.hidden = true; documentEvents.get('visibilitychange')(); inspect();
assert.equal(Number($('#shopCat').dataset.frame), 0);
advance(now + 4000);
assert.equal(Number($('#shopCat').dataset.frame), 0);

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const id of ['catOutfitA', 'catOutfitB']) {
  assert.equal((html.match(new RegExp(`id="${id}"`, 'g')) || []).length, 1);
}
// Computed CSS geometry, animation and reduced motion need browser checks.

// Wardrobe ownership and save compatibility are not changed by presentation.
const Misery = require('../game.js'), game = Misery.make(); game.s.coins = 100;
for (const id of ['collar', 'hat', 'scarf']) {
  assert(game.buyCat(id).ok); assert.equal(game.s.catWearing, id);
  assert.equal(Misery.restore(JSON.stringify(game.s)).catWearing, id);
}
assert.equal(game.s.coins, 52); assert.equal(game.buyCat('hat').ok, false);
for (const id of ['hat', 'scarf', 'collar', '']) {
  assert(game.wearCat(id).ok);
  assert.equal(Misery.restore(JSON.stringify(game.s)).catWearing, id);
}
console.log('PASS: 20 paired outfit poses, synchronized layers, cancellation/reset, independent head/neck movement, unique DOM layers and wardrobe save state; computed CSS and visual QA remain separate.');
