const assert=require('node:assert/strict');
const {make,restore}=require('../game.js');
function craft(g,ids){for(const id of ids){assert(g.take(id).ok);assert(g.add(g.s.tray.at(-1).uid).ok)}assert(g.warm(1).ok);assert(g.stir(1).ok);assert(g.pour(1,true).ok);return g.seal()}
// Follow real material/crafting/delivery operations; a warm gift cannot pay a public quota.
let g=make();craft(g,['flower','rain']);const before=g.s.warmth;
assert(g.serve(g.s.products[0].uid).ok);assert.equal(g.s.warmth,before+2);assert.equal(g.summary().quotaSales,0);
// The next customer wants moonlight. A different product must not become quota credit.
craft(g,['flower','rain']);const warm=g.s.warmth;assert(g.serve(g.s.products[0].uid).ok);
assert.equal(g.s.warmth,warm);assert.equal(g.summary().quotaSales,0);
assert(g.sellTraditional().ok);assert.equal(g.summary().quotaSales,1);
assert(g.sellTraditional().ok);assert.equal(g.summary().quotaSales,2);
let loaded=make(restore(JSON.stringify(g.s)));assert.equal(loaded.summary().quotaSales,2);
const purse=loaded.s.coins;const day=loaded.nextDay();assert(!day.missed);assert.equal(day.subsidy,8);assert.equal(loaded.s.coins,purse+8-5);assert.equal(loaded.summary().quotaSales,0);
// The quota must remain reachable with three bottles, including late game days.
for(const n of [1,4,5,9,100]){g=make();g.s.day=n;assert(g.summary().quota<=3);for(let i=0;i<3;i++)assert(g.sellTraditional().ok);assert(!g.sellTraditional().ok);assert(!g.pendingFine().missed);assert(!g.nextDay().missed)}
g=make();g.nextDay();assert.equal(g.nextDay().fine,6);assert.equal(g.nextDay().fine,10);
// Old saves infer ordinary sales from remaining daily bottles, never from wrong gifts.
g=make();g.sellTraditional();g.s.served=9;g.s.warm=1;loaded=make(restore(JSON.stringify(g.s)));assert.equal(loaded.summary().quotaSales,1);
g.s.traditional=-5;assert.equal(make(restore(JSON.stringify(g.s))).summary().quotaSales,0);
console.log('PASS: warm and wrong gifts excluded, ordinary quota credit, subsidy/rent, repeat fines, reset, save migration, achievable late-day quota');
