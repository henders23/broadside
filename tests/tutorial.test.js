'use strict';
// The first-battle tutorial (crew/tutorial.js): steps finish when the captain does what they teach.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync('crew/tutorial.js','utf8'),ctx);
const T=ctx.window.BroadsideTutorial;
const pips0={eng:4,shd:4,wpn:4},base={step:3,rudder:0,focus:-1,pips:{...pips0},pips0,broadside:false,uses:0};
assert.equal(T.STEPS.map(s=>s.id).join(),'throttle,rudder,shields,power,broadside,officers,go');

const t=T.create({ship:'MNS Resolute',enemy:'Captain Kora Vex',convoy:'MV Peregrine'});
assert.equal(t.step.n,1);assert.match(t.step.text,/MNS Resolute/);assert.ok(t.holdFire,'hostiles hold fire at the start');
let s={...base};
assert.equal(t.update(s,.5),false);
s.step=4;assert.equal(t.update(s,.1),true);assert.equal(t.step.id,'rudder');
s.rudder=.6;t.update(s,1);assert.equal(t.step.id,'rudder','the rudder has to stay set for a moment');t.update(s,.6);assert.equal(t.step.id,'shields');
s.focus=0;t.update(s,.1);assert.equal(t.step.id,'power');
s.pips={eng:3,shd:4,wpn:5};t.update(s,.1);assert.equal(t.step.id,'broadside');assert.ok(t.holdFire);
s.broadside=true;t.update(s,.1);assert.equal(t.step.id,'officers');assert.equal(t.holdFire,false,'the shooting starts after the first broadside');
s.uses=1;t.update(s,.1);assert.equal(t.step.id,'go');assert.match(t.step.text,/MV Peregrine/);
t.update(s,5);assert.equal(t.finished,false);t.update(s,4.5);assert.equal(t.finished,true);assert.equal(t.step,null);

// Hostiles do not wait for ever, and a skipped tutorial lets them fire at once.
const u=T.create({});u.update(base,T.HOLD_MAX+1);assert.equal(u.holdFire,false);
const v=T.create({});v.skip();assert.equal(v.finished,true);assert.equal(v.holdFire,false);
assert.equal(T.wanted({}),true);assert.equal(T.wanted({completed:[1,2]}),false,'a campaign already under way');assert.equal(T.wanted({completed:[1,2],tutorial:'again'}),true);assert.equal(T.wanted({tutorial:'again'}),true);assert.equal(T.wanted({tutorial:'done'}),false);assert.equal(T.wanted(null),false);

// Things already done are ticked off in any order, so the coach never asks for something the captain has just done.
const e=T.create({});let k={...base,broadside:true,focus:1};e.update(k,.1);
assert.equal(e.step.id,'throttle','the first step still open is shown');assert.equal(e.holdFire,false,'an early broadside starts the shooting');
k={...base,pips:{eng:3,shd:4,wpn:5}};e.update(k,.1);k={...base,rudder:.5};e.update(k,1.6);assert.equal(e.step.id,'throttle');
k={...base,step:4};assert.equal(e.update(k,.1),true);assert.equal(e.step.id,'officers','rudder, shields, power and guns were all done early');
k={...base,uses:1};e.update(k,.1);assert.equal(e.step.id,'go');e.update(base,8.5);assert.equal(e.finished,false,'the last step runs its full time');e.update(base,.6);assert.equal(e.finished,true);

// The training exercise: every key in turn; the target never fires, even when the steps are skipped.
assert.equal(T.TRAINING.map(s=>s.id).join(),'throttle,rudder,climb,burn,shields,power,look,broadside,fore,torpedo,go');
const w=T.create({ship:'MNS Resolute',enemy:'the target hulk'},{training:true});let q={...base,climb:0,burn:false,looked:false,fore:false,torp:false};
assert.ok(w.training&&w.holdFire);assert.equal(w.step.of,11);
q.step=4;w.update(q,.1);q.rudder=.6;w.update(q,1.6);assert.equal(w.step.id,'climb');
q.climb=1;w.update(q,.5);assert.equal(w.step.id,'climb','held for a moment');w.update(q,.4);assert.equal(w.step.id,'burn');
q.burn=true;w.update(q,1.1);assert.equal(w.step.id,'shields');q.focus=2;w.update(q,.1);q.pips={eng:5,shd:4,wpn:3};w.update(q,.1);assert.equal(w.step.id,'look');
q.looked=true;w.update(q,.1);q.broadside=true;w.update(q,.1);assert.equal(w.step.id,'fore');assert.match(w.step.text,/target hulk/);
q.fore=true;w.update(q,.1);q.torp=true;w.update(q,.1);assert.equal(w.step.id,'go');assert.ok(w.holdFire,'the target still holds its fire');
w.update(q,15);assert.equal(w.finished,true);assert.ok(w.holdFire);
const z=T.create({},{training:true});z.skip();assert.ok(z.finished&&z.holdFire);
assert.equal(T.create({}).training,false);
console.log('Tutorial tests passed ('+T.STEPS.length+' steps).');
