export class Physics {
  constructor(){this.speed=0;this.position=0;this.lateral=0;this.steer=0;this.nitro=100;this.distance=0;this.grip=1;this.rpm=1200;this.gear=1;this.damage=0;this.sliding=0;this.accel=false;this.braking=false;this.boosting=false;this.paused=false;this.elapsed=0;this.fixed=1/60;this.accumulator=0;this.maxSpeed=380;}
  update(dt,controls,weather='clear'){
    this.accumulator=Math.min(this.accumulator+Math.min(dt,.08),.18);
    while(this.accumulator>=this.fixed){this.step(this.fixed,controls,weather);this.accumulator-=this.fixed;}
  }
  step(dt,c,weather){
    if(this.paused)return;
    const wet=weather==='rain'?.78:weather==='storm'?.64:1;
    this.accel=!!c.gas;this.braking=!!c.brake;this.boosting=!!c.nitro&&this.nitro>0&&this.speed>20;
    if(this.accel)this.speed+=(this.boosting?28:15)*dt;
    if(this.braking)this.speed-=32*dt;
    if(this.boosting){this.speed+=21*dt;this.nitro=Math.max(0,this.nitro-24*dt);}else this.nitro=Math.min(100,this.nitro+2.7*dt);
    this.speed-=((.004*Math.pow(this.speed,1.3))+1.2)*dt;
    this.speed=Math.max(0,Math.min(this.maxSpeed,this.speed));
    const turn=c.left?-1:c.right?1:0;this.steer+=(turn-this.steer)*Math.min(1,dt*6);
    const speedFactor=.2+this.speed/230;this.lateral+=this.steer*speedFactor*dt*3.1;
    this.lateral*=Math.pow(.985,dt*60);this.lateral=Math.max(-3.2,Math.min(3.2,this.lateral));
    this.sliding=Math.min(1,Math.abs(this.steer)*this.speed/240+(weather==='rain'?.12:0));
    this.grip=Math.max(42,Math.round((1-this.sliding*.42)*wet*100));
    this.distance+=this.speed/3600*dt;this.position+=this.speed/3.6*dt;this.elapsed+=dt;
    this.rpm=1100+(this.speed/this.maxSpeed)*6500+((this.speed>0)?Math.sin(this.elapsed*11)*90:0);
    this.gear=Math.min(7,Math.max(1,Math.floor(this.speed/54)+1));
  }
  crash(){this.damage=Math.min(100,this.damage+12);this.speed*=.72;}
}
