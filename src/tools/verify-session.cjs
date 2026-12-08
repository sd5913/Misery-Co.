/* Exercise the actual UI lifecycle against a minimal DOM, including reload/save events. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const Misery=require('../game.js'),source=fs.readFileSync(require('node:path').join(__dirname,'../ui.js'),'utf8');
function boot(raw){
 const nodes=new Map(),events={},storage=new Map(raw?[['misery-icons-v1',raw]]:[]);
 function get(id){if(!nodes.has(id)){const classes=new Set();nodes.set(id,{hidden:id==='#gardenOverlay',open:false,textContent:'',innerHTML:'',dataset:{},style:{setProperty(){}},classList:{toggle(k,on){on?classes.add(k):classes.delete(k)},add(k){classes.add(k)},remove(k){classes.delete(k)}},setAttribute(k,v){this[k]=v},getContext(){return{}},addEventListener(k,f){events[id+':'+k]=f},showModal(){this.open=true},close(){this.open=false}})}return nodes.get(id)}
 const env={Misery,console,document:{hidden:false,documentElement:{style:{setProperty(){}}},querySelector:get,querySelectorAll:()=>[],addEventListener:(k,f)=>events['doc:'+k]=f},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},innerWidth:1920,innerHeight:1080,addEventListener:(k,f)=>events[k]=f,performance:{now:()=>0},requestAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},matchMedia:()=>({matches:true}),Orchard:{init(){},render(){},enter(){},cancel(){},reset(){}},icon:n=>`<svg>${n}</svg>`,renderHud(){},GardenBridge:{open(){}}};
 const context=vm.createContext(env);vm.runInContext(source,context);let now=0;
 return{get,events,storage,context,run:code=>vm.runInContext(code,context),advance(seconds){for(let i=0;i<Math.ceil(seconds/.05);i++){now+=50;vm.runInContext(`tick(${now})`,context)}},saved(){return storage.get('misery-icons-v1')}};
}
let a=boot();a.advance(23);a.events.beforeunload();const before=a.run('({dayLeft,patienceLeft})');
let b=boot(a.saved());assert.equal(b.run('dayLeft'),before.dayLeft);assert.equal(b.run('patienceLeft'),before.patienceLeft);assert(b.run('dayLeft')<158);
// Periodic saves must run even when no materials or other game state change.
a=boot();a.advance(8);b=boot(a.saved());assert(b.run('dayLeft')<173);assert(b.run('patienceLeft')<b.run('patienceMax()')-7);
// A new customer gets a full patience budget, then keeps that exact budget on reload.
a.run('act(game.leave())');a.advance(3);a.events.pagehide();b=boot(a.saved());assert.equal(b.run('s.customer'),1);assert.equal(b.run('patienceLeft'),a.run('patienceLeft'));
// Mid-craft progress and the selected funnel survive, without consuming another ingredient.
a=boot();a.run("act(game.take('flower'));act(game.take('rain'));act(game.add(s.tray[0].uid));act(game.add(s.tray[0].uid));game.warm(1);game.stir(.4);filterOn=false;setScene('craft');save()");b=boot(a.saved());assert.equal(b.run('scene'),'craft');assert.equal(b.run('s.batch.stir'),.4);assert.equal(b.run('s.batch.items.length'),2);assert.equal(b.run('filterOn'),false);
a.run('game.stir(1);game.pour(.45,false);save()');b=boot(a.saved());assert.equal(b.run('s.batch.volume'),.45);assert.equal(b.run('s.batch.filtered'),false);
a.run('game.pour(1,false);seal()');const coins=a.run('s.coins');b=boot(a.saved());assert.equal(b.run('finished'),'flowers');assert.equal(b.run('s.coins'),coins);assert.equal(b.run('s.products.length'),1);
// Failed art also survives; clearing it does not refund consumed ingredients.
a=boot();a.run("game.take('flower');game.take('mushroom');game.add(s.tray[0].uid);game.add(s.tray[0].uid);game.warm(1);game.stir(1);game.pour(1,true);seal()");b=boot(a.saved());assert.equal(b.run('slime'),true);b.run("dispatch('clear')");assert.equal(b.run('s.stock.flower'),2);assert.equal(b.run('s.failed'),1);
// Ended days reopen their ledger, not a new three-minute window.
a=boot();a.run('dayLeft=.01');a.advance(.05);b=boot(a.saved());assert.equal(b.run('dayLeft'),0);assert.equal(b.run('dayEnded'),true);assert(b.get('#modal').open);assert(b.get('#modal .close').hidden);let prevented=false;b.events['#modal:cancel']({preventDefault(){prevented=true}});assert(prevented);b.run("dispatch('close')");assert(b.get('#modal').open);
const balance=b.run('s.coins');b.run("dispatch('nextDay')");assert.equal(b.run('s.day'),2);assert.equal(b.run('s.coins'),balance-5);assert.equal(b.run('dayLeft'),180);b.run("dispatch('nextDay')");assert.equal(b.run('s.day'),2);assert.equal(b.run('s.coins'),balance-5);const c=boot(b.saved());assert.equal(c.run('dayEnded'),false);assert.equal(c.run('dayLeft'),180);
// Legacy saves migrate without resetting money/stock/day; unrelated/corrupt sessions are ignored.
const old=Misery.fresh();old.day=3;old.coins=63;delete old.session;a=boot(JSON.stringify(old));assert.equal(a.run('s.coins'),63);assert.equal(a.run('s.day'),3);assert.equal(a.run('dayLeft'),180);old.session={day:2,customer:0,dayLeft:0,dayEnded:true};a=boot(JSON.stringify(old));assert.equal(a.run('dayEnded'),false);
// Customer changes update both the order card and visible departure notice.
a=boot();a.run('customerLeaves()');assert.equal(a.get('#workOrderName').textContent,'Grandma Martha');assert(a.get('#workOrderProduct').innerHTML.includes('Moonlit Rest'));assert(a.get('#orderNotice').innerHTML.includes('Weather Herald left'));assert(!a.get('#orderNotice').hidden);
// Existing pauses stay pauses.
a=boot();a.get('#modal').open=true;a.advance(2);assert.equal(a.run('dayLeft'),180);a.get('#modal').open=false;a.get('#gardenOverlay').hidden=false;a.advance(2);assert.equal(a.run('dayLeft'),180);
console.log('PASS: passive timer saves, reload, patience, customer change, partial stir/pour, funnel, finished/sludge, expired ledger, one-time settlement, legacy migration, order card and pauses');
