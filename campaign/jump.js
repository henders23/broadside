// The jump between systems: a short film of the flagship (video/jump-<hull>, rendered from the game's own model by
// tools/jump-film/render.mjs) under a 3, 2, 1 countdown, a whoosh as she leaps into the jump field, a white flash,
// and then a card saying where the fleet came out ("Arrived at Cinder Wake system", or a contact or blockade that
// pulled it out early). The film plays over the page: whatever the jump leads to (the arrival screen, an ambush, a
// blockade or a lane event) is opened underneath it at once, so nothing waits on it and a reload mid-film loses
// nothing. A click, Enter, Space or Escape skips ahead. Tests set window.__noJumpFilm to leave it out.
// Part of the campaign page (campaign.html); its scripts share one scope and load in order.
'use strict';
const JUMP={go:3,white:3.7,card:5.3,out:5.8};   // seconds: the leap, the flash, the card fading, the end
let jumpRun=null;
// playJump({at, from, jumps, dest, stop}): `at` is where the fleet came out, `stop` is 'contact' or 'blockade' if the
// jump was cut short on the way to `dest`.
function playJump(o){if(window.__noJumpFilm)return;if(jumpRun)endJump();
 const box=$('jumpfilm'),v=$('jumpvid'),f=flag(),hulls=window.BroadsideShips?window.BroadsideShips.PLAYABLE:[],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const s=byId[o.at],far=o.dest&&byId[o.dest];
 $('jumpship').textContent=f.shipName;$('jumpdest').textContent=far?far.name:s.name;
 $('jumpak').textContent=o.stop==='blockade'?'Jump interrupted':o.stop?'Dropped out of the jump':`Jump complete${o.jumps>1?` · ${o.jumps} jumps from ${byId[o.from].name}`:''}`;
 $('jumpat').textContent=o.stop==='blockade'?`Blockade at ${s.name}`:o.stop?`Contact at ${s.name}`:`Arrived at ${s.name} system`;
 $('jumpwhere').textContent=o.stop==='blockade'?`The lanes on to ${far.name} are held`:o.stop?`Hostiles matched our vector${far?` short of ${far.name}`:''}`:`${s.region} · ${s.faction}`;
 box.classList.toggle('alarm',!!o.stop);box.classList.remove('gone','flash','arrived','still');box.hidden=false;
 if(still||!hulls.includes(f.ship)){v.removeAttribute('src');v.hidden=true;}
 else{v.hidden=false;v.innerHTML=`<source src="video/jump-${f.ship}.webm" type="video/webm"><source src="video/jump-${f.ship}.mp4" type="video/mp4">`;v.load();v.play().catch(()=>{});}
 const r=jumpRun={t:still?JUMP.white:0,last:performance.now(),raf:0,beat:-1,whoosh:false,hum:null};
 if(still)box.classList.add('still');else r.hum=jumpHum();
 window.__jump={get t(){return r.t;},get phase(){return jumpPhase(r.t);}};
 r.raf=requestAnimationFrame(jumpTick);}
function jumpPhase(t){return t<JUMP.go?'count':t<JUMP.white?'leap':t<JUMP.card?'arrived':'out';}
function jumpTick(now){const r=jumpRun;if(!r)return;r.t+=Math.min(.1,(now-r.last)/1000);r.last=now;const t=r.t,box=$('jumpfilm');
 if(t<JUMP.go){const n=3-Math.floor(t);if(n!==r.beat){r.beat=n;$('jumpcount').textContent=n;$('jumpcount').classList.remove('tick');void $('jumpcount').offsetWidth;$('jumpcount').classList.add('tick');jumpTone(n);}}
 else if(!r.whoosh){r.whoosh=true;box.classList.add('leap');jumpWhoosh(r.hum);}
 if(t>=JUMP.white-.25&&!box.classList.contains('flash'))box.classList.add('flash');
 if(t>=JUMP.white&&!box.classList.contains('arrived')){box.classList.add('arrived');$('jumpvid').pause();}
 if(t>=JUMP.card&&!box.classList.contains('gone'))box.classList.add('gone');
 if(t>=JUMP.out){endJump();return;}
 r.raf=requestAnimationFrame(jumpTick);}
// Skipping: from the countdown straight to the flash, from the card straight out.
function skipJump(){const r=jumpRun;if(!r)return;if(r.t<JUMP.white-.3){r.t=JUMP.white-.3;if(!r.whoosh){r.whoosh=true;jumpWhoosh(r.hum);}}else r.t=Math.max(r.t,JUMP.card);}
function endJump(){const r=jumpRun;if(!r)return;jumpRun=null;cancelAnimationFrame(r.raf);if(r.hum)r.hum.stop();const box=$('jumpfilm'),v=$('jumpvid');box.hidden=true;box.className='';v.pause();v.removeAttribute('src');v.innerHTML='';window.__jump=null;}

// ---- sound, on the ambience's audio context when the ambience is on ----
const jumpCtx=()=>Ambience.ctx&&Ambience.on&&!window.__noVoice&&Ambience.ctx.state==='running'?Ambience.ctx:null;
// The drive spooling up under the countdown: a low saw that climbs and swells.
function jumpHum(){const c=jumpCtx();if(!c)return null;const t=c.currentTime,o=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain();
 o.type='sawtooth';o.frequency.setValueAtTime(38,t);o.frequency.exponentialRampToValueAtTime(120,t+JUMP.go);lp.type='lowpass';lp.frequency.setValueAtTime(220,t);lp.frequency.exponentialRampToValueAtTime(900,t+JUMP.go);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+JUMP.go);o.connect(lp);lp.connect(g);g.connect(c.destination);o.start(t);
 return {g,o,stop(){const n=c.currentTime;g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(0,n,.05);o.stop(n+.4);}};}
// One tone a beat, a little higher for each.
function jumpTone(n){const c=jumpCtx();if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.frequency.value=[0,990,880,784][n]||880;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+.25);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.3);}
// The leap: a sweep of filtered noise that rises and falls away, over a deep thump.
function jumpWhoosh(hum){if(hum)hum.stop();const c=jumpCtx();if(!c)return;const t=c.currentTime,n=c.sampleRate*1.8|0,buf=c.createBuffer(1,n,c.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const src=c.createBufferSource(),bp=c.createBiquadFilter(),g=c.createGain();src.buffer=buf;bp.type='bandpass';bp.Q.value=1.1;
 bp.frequency.setValueAtTime(180,t);bp.frequency.exponentialRampToValueAtTime(2600,t+.32);bp.frequency.exponentialRampToValueAtTime(140,t+1.7);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.22);g.gain.exponentialRampToValueAtTime(.001,t+1.75);src.connect(bp);bp.connect(g);g.connect(c.destination);src.start(t);src.stop(t+1.8);
 const o=c.createOscillator(),og=c.createGain();o.frequency.setValueAtTime(90,t+.15);o.frequency.exponentialRampToValueAtTime(28,t+1.2);og.gain.setValueAtTime(0,t+.15);og.gain.linearRampToValueAtTime(.28,t+.2);og.gain.exponentialRampToValueAtTime(.001,t+1.3);
 o.connect(og);og.connect(c.destination);o.start(t+.15);o.stop(t+1.35);}

$('jumpfilm').addEventListener('click',skipJump);
// While the film runs its keys are its own, so nothing focused underneath it is pressed by mistake.
window.addEventListener('keydown',e=>{if(!jumpRun)return;if(['Enter',' ','Escape'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();skipJump();}},true);
