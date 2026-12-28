export class AudioEngine {
 constructor(){this.ctx=null;this.master=null;this.osc=null;this.gain=null;this.enabled=true;this.unlocked=false;}
 start(){if(this.unlocked)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=.12;this.master.connect(this.ctx.destination);this.osc=this.ctx.createOscillator();this.osc.type='sawtooth';this.gain=this.ctx.createGain();this.gain.gain.value=0;this.osc.connect(this.gain);this.gain.connect(this.master);this.osc.start();this.unlocked=true;}catch{}}
 update(speed,rpm,boost,volume=.55){if(!this.ctx)return;if(this.ctx.state==='suspended')this.ctx.resume();this.master.gain.setTargetAtTime(this.enabled?volume*.22:0,this.ctx.currentTime,.12);this.osc.frequency.setTargetAtTime(38+rpm*.047+(boost?35:0),this.ctx.currentTime,.06);this.gain.gain.setTargetAtTime(speed>2?.035+Math.min(speed/1800,.08):0,this.ctx.currentTime,.09);}
 click(){this.start();if(!this.ctx)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='sine';o.frequency.value=boostFrequency();g.gain.setValueAtTime(.08,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.18);o.connect(g);g.connect(this.master);o.start();o.stop(this.ctx.currentTime+.2);}
}
function boostFrequency(){return 190;}
