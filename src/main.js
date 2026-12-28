import {Graphics} from './Graphics.js';
import {Physics} from './Physics.js';
import {UI} from './UI.js';
import {Save} from './Save.js';
import {AudioEngine} from './Audio.js';

const save=new Save();
const graphics=new Graphics(document.querySelector('#scene'));
const physics=new Physics();
const audio=new AudioEngine();
const ui=new UI(save,graphics,audio);
let weather='clear', fpsFrames=0, fpsTime=0, lastFps=60, qualityScale=0, rewardDistance=0, crashed=false;
graphics.car.setPaint(save.data.paint);
ui.refreshCoins();
ui.applyQuality(save.data.quality);
ui.onWeather=type=>{weather=type;graphics.setWeather(type);const label={clear:'GOLDEN HOUR',sunset:'SUNSET',night:'NIGHT DRIVE',rain:'RAIN',storm:'STORM'}[type]||'GOLDEN HOUR';document.querySelector('#weather-label').textContent=label};
ui.onPause=()=>{physics.paused=true;ui.showPause()};ui.onResume=()=>{physics.paused=false;ui.hidePause()};
ui.onMode=mode=>{physics.distance=0;physics.elapsed=0;physics.paused=false;};
ui.onWeather('clear');
if(save.data.quality==='AUTO')ui.applyQuality('AUTO');
let prev=performance.now();
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-prev)/1000);prev=now;if(!physics.paused){physics.update(dt,ui.controls,weather);graphics.render(dt,physics);audio.update(physics.speed,physics.rpm,physics.boosting,save.data.volume);ui.update(physics,dt);
  if(physics.speed>save.data.bestSpeed){save.data.bestSpeed=physics.speed;}
  // Light contact response when traffic shares the player's lane.
  for(const traffic of graphics.traffic){const relative=traffic.position.z-graphics.car.root.position.z;if(Math.abs(relative)<2.45&&Math.abs(traffic.position.x-physics.lateral)<1.55&&!crashed){physics.crash();crashed=true;ui.toast('CONTACT · VEHICLE DAMAGE');setTimeout(()=>crashed=false,1250)}}
  if(physics.distance-rewardDistance>=.1){const reward=Math.floor((physics.distance-rewardDistance)*115);if(reward>0){save.addCoins(reward);ui.refreshCoins();rewardDistance=physics.distance;}}
 }
 fpsFrames++;fpsTime+=dt;if(fpsTime>=.6){lastFps=Math.round(fpsFrames/fpsTime);fpsFrames=0;fpsTime=0;document.querySelector('#fps-label').textContent=lastFps;const quality=document.querySelector('#quality-label').textContent;if(quality==='AUTO'||quality==='HIGH'||quality==='ULTRA'||quality==='EXTREME'){if(lastFps<49&&qualityScale===0){graphics.renderer.setPixelRatio(Math.min(devicePixelRatio,.85));graphics.renderer.setSize(innerWidth,innerHeight);qualityScale=1;}else if(lastFps>59&&qualityScale===1){graphics.renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));graphics.renderer.setSize(innerWidth,innerHeight);qualityScale=0;}}}
}
requestAnimationFrame(frame);
