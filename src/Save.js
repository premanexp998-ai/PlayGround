const KEY='slash-rxo-racing-v1';
const defaults={coins:2450,bestSpeed:0,quality:'HIGH',paint:'Diamond Blue',map:'Coastal Run',sound:true,music:true,volume:.55,unlocks:['Coastal Run'],level:1};
export class Save {
 constructor(){this.data={...defaults,...this.read()};}
 read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}}
 write(){try{localStorage.setItem(KEY,JSON.stringify(this.data));}catch{}}
 addCoins(amount){this.data.coins=Math.max(0,this.data.coins+amount);this.write();}
 set(key,value){this.data[key]=value;this.write();}
}
