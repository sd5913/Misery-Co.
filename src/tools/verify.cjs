const assert=require('node:assert/strict');const {make,fresh,restore}=require('../game.js');
function take(g,id){assert(g.take(id).ok);return g.s.tray.at(-1).uid}
function cook(g,ids,processed=[]){for(const id of ids){const u=take(g,id);if(processed.includes(id)){assert(g.prepare(u).ok);assert(g.process(id==='flower'?'pluck':'grind').ok);assert(g.add('prep').ok)}else assert(g.add(u).ok)}assert(g.warm(1).ok);assert(g.stir(1).ok);assert(g.pour(1,true).ok);return g.seal()}
let g=make();assert(!g.seal().ok);assert(!g.stir(1).ok);assert(!g.pour(1,true).ok);
let r=cook(g,['rain','flower']);assert.equal(r.product,'flowers');assert.equal(g.s.coins,48);assert.equal(g.s.products[0].bonus,1);assert(g.serve(g.s.products[0].uid).ok);assert.equal(g.s.coins,52);assert.equal(g.s.warmth,67);assert.equal(g.customer().want,'moon');
r=cook(g,['mushroom','feather']);assert.equal(r.product,'moon');assert(g.serve(g.s.products[0].uid).ok);
r=cook(g,['leaf','berries','rain']);assert.equal(r.product,'butterfly');assert(g.serve(g.s.products[0].uid).ok);
assert.equal(g.s.warmth,71);for(const id of ['a','b','c','d'])assert(g.visit(id).ok);assert.equal(g.s.warmth,75);assert(g.activity().ok);assert(!g.activity().ok);
g=make();r=cook(g,['mushroom','flower']);assert(r.slime);assert.equal(g.s.failed,1);assert.equal(g.s.stock.mushroom,1);assert.equal(g.s.products.length,0);assert.equal(g.s.coins,42);
g=make();for(const id of ['rain','flower'])assert(g.harvest(id).ok);assert(!g.harvest('rain').ok);assert.equal(g.s.stock.rain,6);const u=take(g,'leaf');assert(g.prepare(u).ok);assert(g.process('grind').ok);assert(g.unprep().ok);assert(!g.putBack(u).ok);assert(g.add(u).ok);const v=take(g,'berries');assert(g.add(v).ok);g.warm(.45);let loaded=make(restore(JSON.stringify(g.s)));assert.equal(loaded.s.batch.heat,.45);assert.equal(loaded.s.batch.items[0].form,'powder');assert(loaded.clear().ok);assert.equal(loaded.s.tray[0].form,'powder');
loaded.nextDay();assert.equal(loaded.s.day,2);assert.equal(loaded.s.harvested.length,0);assert(loaded.harvest('rain').ok);assert.equal(loaded.s.tray.length,2);assert.equal(loaded.s.history.length,1);
g=make();for(let i=0;i<3;i++)assert(g.sellTraditional().ok);assert(!g.sellTraditional().ok);assert(g.visit('martha').ok);assert(!g.visit('martha').ok);g.s.warmth=5;assert(!g.activity().ok);g.s.warmth=66;g.nextDay();assert(g.visit('martha').ok);assert.equal(g.s.traditional,3);
g=make();const rawUid=take(g,'rain');assert(g.putBack(rawUid).ok);assert.equal(g.s.stock.rain,3);for(const id of ['rain','flower','leaf'])assert(g.add(take(g,id)).ok);const fourth=take(g,'berries');assert(!g.add(fourth).ok);assert(g.s.tray.some(i=>i.uid===fourth));
assert.deepEqual(restore('broken'),fresh());const malformed=fresh();malformed.batch.heat=NaN;assert.deepEqual(restore(JSON.stringify(malformed)),fresh());
g=make();assert.equal(g.summary().quota,2);assert.equal(g.summary().quotaSales,0);assert.equal(g.s.warm,0);
r=cook(g,['rain','flower']);assert(g.serve(g.s.products[0].uid).ok);assert.equal(g.s.sold,1);assert.equal(g.s.warm,1);assert.equal(g.summary().quotaSales,0);assert.equal(g.nextDay().fine,0);
g=make();for(let i=0;i<3;i++)assert(g.sellTraditional().ok);assert.equal(g.summary().quotaSales,3);const coinsBeforeDay1=g.s.coins;const d1=g.nextDay();assert.equal(d1.missed,false);assert.equal(d1.fine,0);assert.equal(d1.rent,5);assert.equal(g.s.coins,coinsBeforeDay1+8-5);assert.equal(g.s.day,2);
const coinsAfterDay1=g.s.coins;const d2=g.nextDay();assert.equal(d2.missed,true);assert.equal(d2.fine,6);assert.equal(g.s.coins,coinsAfterDay1-6-5);
const d3=g.nextDay();assert.equal(d3.fine,10);
g=make();g.s.day=7;assert.equal(g.summary().quota,3);
g=make();g.s.day=5;for(let i=0;i<3;i++)assert(g.sellTraditional().ok);assert.equal(g.summary().quota,3);assert.equal(g.summary().quotaSales,3);assert.equal(g.nextDay().missed,false);
g=make();g.s.day=3;g.sellTraditional();assert.equal(g.pendingFine().fine,6);g.sellTraditional();assert.equal(g.pendingFine().fine,0);assert.equal(g.pendingFine().missed,false);
g=make();for(let i=0;i<3;i++)assert(g.sellTraditional().ok);const tradOnly=g.nextDay();assert.equal(tradOnly.missed,false);
const legacy=fresh();delete legacy.warm;legacy.sold=2;legacy.served=2;const lg=make(restore(JSON.stringify(legacy)));assert.equal(lg.s.warm,0);assert.equal(lg.summary().quotaSales,0);
g=make();const firstName=g.customer().name;assert(g.leave().ok);assert.notEqual(g.customer().name,firstName);assert.equal(g.s.served,0);assert.equal(g.s.customer,1);
g=make();const firstWant=g.customer().want;r=cook(g,['rain','flower']);assert(g.serve(g.s.products[0].uid).ok);assert.notEqual(g.customer().want,firstWant);assert.equal(g.s.customer,1);
const legacyNoCustomer=fresh();delete legacyNoCustomer.customer;legacyNoCustomer.served=2;const lc=make(restore(JSON.stringify(legacyNoCustomer)));assert.equal(lc.s.customer,2);assert.equal(lc.customer().want,'butterfly');
g=make();r=cook(g,['rain','flower']);const beforeTip=g.s.coins;assert(g.serve(g.s.products[0].uid,2).ok);assert.equal(g.s.coins,beforeTip+3+1+2);
g=make();g.s.day=2;g.sellTraditional();g.sellTraditional();const beforeSub=g.s.coins;const sub=g.nextDay();assert.equal(sub.missed,false);assert.equal(sub.subsidy,8);assert.equal(g.s.coins,beforeSub+8-5);
g=make();g.s.warmth=15;assert(g.buyTea().ok);assert.equal(g.s.warmth,5);assert.equal(g.s.tea,1);assert(!g.buyTea().ok);const teaRes=g.useTea();assert.equal(teaRes.boost,.3);assert.equal(g.s.tea,0);assert(!g.useTea().ok);g.s.warmth=20;assert(g.buyTea().ok);g.nextDay();assert.equal(g.s.tea,1);
g=make();g.s.warmth=25;assert(g.waiveRent().ok);assert.equal(g.s.warmth,5);assert.equal(g.summary().rent,0);assert(!g.waiveRent().ok);const coinsBeforeWaivedDay=g.s.coins;g.nextDay();assert.equal(g.s.coins,coinsBeforeWaivedDay);
g=make();g.s.warmth=20;assert(g.activity().ok);assert.equal(g.s.warmth,5);assert(!g.activity().ok);
g=make();g.s.warmth=20;g.nextDay();assert.equal(g.s.warmth,17);
g=make();g.s.coins=30;assert(g.buyCat('collar').ok);assert.equal(g.s.coins,18);assert.equal(g.s.catWearing,'collar');assert(!g.buyCat('collar').ok);assert(!g.buyCat('hat').ok);assert(g.wearCat('').ok);assert.equal(g.s.catWearing,'');assert(!g.wearCat('hat').ok);g.s.coins=40;assert(g.buyCat('hat').ok);assert.equal(g.s.catWearing,'hat');
const catSave=make(restore(JSON.stringify(g.s)));assert.equal(catSave.s.catWearing,'hat');assert.deepEqual(catSave.s.catOwned,['collar','hat']);catSave.s.catOwned.push('bogus');const catSan=make(restore(JSON.stringify(catSave.s)));assert.deepEqual(catSan.s.catOwned,['collar','hat']);
console.log('PASS: three raw-ingredient recipes, each ingredient x1, wrong recipe consumption, coins, tips, customer preferences, warmth spending, ordinary-bottle quota, harvest/day reset, persistent intermediates, return materials, max batch, malformed save, daily quota and fines, customer rotation and walk-aways, patience tip.');

g=make();r=cook(g,['rain','rain']);assert(r.slime);assert.equal(g.s.stock.rain,1);assert.equal(g.s.products.length,0);
