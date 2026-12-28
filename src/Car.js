import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
function mesh(geo,mat,parent,pos,rot){const m=new THREE.Mesh(geo,mat);m.position.set(...pos);if(rot)m.rotation.set(...rot);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
export class Car{
 constructor(scene){this.root=new THREE.Group();scene.add(this.root);this.wheels=[];this.paintHex=0x087db5;this.make();}
 make(){
  const bodyMat=new THREE.MeshPhysicalMaterial({color:this.paintHex,metalness:.78,roughness:.21,clearcoat:1,clearcoatRoughness:.12});this.paintMaterial=bodyMat;
  const dark=new THREE.MeshStandardMaterial({color:0x10161a,metalness:.48,roughness:.42});const glass=new THREE.MeshPhysicalMaterial({color:0x12232d,metalness:.28,roughness:.1,transparent:true,opacity:.87,clearcoat:1});
  const rubber=new THREE.MeshStandardMaterial({color:0x101214,roughness:.82});const alloy=new THREE.MeshStandardMaterial({color:0xc2c9c8,metalness:.86,roughness:.23});const red=new THREE.MeshStandardMaterial({color:0xe32a28,emissive:0x73100a,emissiveIntensity:.5});
  mesh(new THREE.BoxGeometry(1.95,.42,4.2),bodyMat,this.root,[0,.57,0]);mesh(new THREE.BoxGeometry(1.84,.22,2.25),bodyMat,this.root,[0,.78,.85]);mesh(new THREE.BoxGeometry(1.84,.16,1.3),bodyMat,this.root,[0,.77,-1.47]);
  const cabin=mesh(new THREE.BoxGeometry(1.55,.72,1.85),dark,this.root,[0,1.02,-.25]);cabin.scale.set(1,.89,1);
  mesh(new THREE.BoxGeometry(1.48,.5,.75),glass,this.root,[0,1.14,-.43],[-.34,0,0]);mesh(new THREE.BoxGeometry(1.48,.47,.65),glass,this.root,[0,1.13,.37],[.32,0,0]);
  mesh(new THREE.BoxGeometry(.035,.46,.95),dark,this.root,[-.76,1.08,-.24]);mesh(new THREE.BoxGeometry(.035,.46,.95),dark,this.root,[.76,1.08,-.24]);
  // Carbon roof with fine diagonal weave.
  const cc=document.createElement('canvas');cc.width=128;cc.height=128;const cx=cc.getContext('2d');cx.fillStyle='#11191c';cx.fillRect(0,0,128,128);for(let y=0;y<128;y+=8)for(let x=0;x<128;x+=8){cx.fillStyle=((x+y)/8)%2?'#20292b':'#0d1214';cx.fillRect(x,y,4,4);cx.fillStyle='#ffffff12';cx.fillRect(x+4,y+4,3,1)}const carbon=new THREE.CanvasTexture(cc);carbon.wrapS=carbon.wrapT=THREE.RepeatWrapping;carbon.repeat.set(2,2);
  mesh(new THREE.BoxGeometry(1.42,.085,1.05),new THREE.MeshStandardMaterial({map:carbon,metalness:.35,roughness:.4}),this.root,[0,1.385,-.22]);
  // aerodynamic details
  mesh(new THREE.BoxGeometry(1.98,.11,.14),dark,this.root,[0,.49,-2.08]);mesh(new THREE.BoxGeometry(1.82,.1,.56),bodyMat,this.root,[0,.65,2.13]);mesh(new THREE.BoxGeometry(.09,.42,.09),dark,this.root,[-.68,.92,1.83]);mesh(new THREE.BoxGeometry(.09,.42,.09),dark,this.root,[.68,.92,1.83]);mesh(new THREE.BoxGeometry(1.92,.1,.46),dark,this.root,[0,1.14,1.83]);
  // front fascia, grille and lights
  mesh(new THREE.BoxGeometry(1.12,.18,.035),dark,this.root,[0,.49,-2.115]);mesh(new THREE.BoxGeometry(.25,.12,.04),alloy,this.root,[-.3,.51,-2.14]);mesh(new THREE.BoxGeometry(.25,.12,.04),alloy,this.root,[.3,.51,-2.14]);
  const lampMat=new THREE.MeshStandardMaterial({color:0xd9fbff,emissive:0x91e5ff,emissiveIntensity:2});for(const x of [-.68,.68]){mesh(new THREE.BoxGeometry(.47,.1,.07),lampMat,this.root,[x,.71,-2.14]);mesh(new THREE.BoxGeometry(.36,.1,.055),red,this.root,[x,.68,2.115]);}
  // mirrors and skirts
  for(const x of [-1,1]){mesh(new THREE.BoxGeometry(.2,.08,.23),bodyMat,this.root,[x,.92,-.55]);mesh(new THREE.BoxGeometry(.08,.14,2.55),dark,this.root,[x*.94,.38,0]);}
  // four detailed rotating wheels
  for(const x of [-.98,.98])for(const z of [-1.34,1.34]){const wheel=new THREE.Group();wheel.position.set(x,.39,z);this.root.add(wheel);const tire=mesh(new THREE.CylinderGeometry(.39,.39,.25,28),rubber,wheel,[0,0,0],[0,0,Math.PI/2]);tire.castShadow=true;mesh(new THREE.CylinderGeometry(.255,.255,.265,16),alloy,wheel,[0,0,0],[0,0,Math.PI/2]);for(let a=0;a<10;a++){const t=a*Math.PI/5;mesh(new THREE.BoxGeometry(.045,.045,.21),alloy,wheel,[0,Math.sin(t)*.14,Math.cos(t)*.14],[t,0,0]);}mesh(new THREE.CylinderGeometry(.075,.075,.28,12),dark,wheel,[0,0,0],[0,0,Math.PI/2]);mesh(new THREE.CylinderGeometry(.22,.22,.025,20),red,wheel,[x>0?-.13:.13,0,0],[0,0,Math.PI/2]);this.wheels.push(wheel);}
  this.root.position.y=0;
 }
 setPaint(name){const colors={'Diamond Blue':0x087db5,'Obsidian Black':0x161b22,'Racing Red':0xb51d2a};this.paintHex=colors[name]||colors['Diamond Blue'];this.paintMaterial.color.setHex(this.paintHex);}
 update(speed,dt){for(const w of this.wheels)w.rotation.x-=speed/3.6*dt/.39;this.root.position.y=Math.sin(performance.now()*.006)*.018*(speed/100);}
}
