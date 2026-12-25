// Five moving story sets, one per chapter, painted on an 800x450 canvas that sits softly out of focus behind the characters.
const W=800,H=450,TAU=Math.PI*2;
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s);};
const fade=(c,x0,y0,x1,y1,...stops)=>{const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;};
const box=(c,fill,x,y,w,h,r=0)=>{c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();};
const shape=(c,fill,...p)=>{c.fillStyle=fill;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill();};
const glow=(c,x,y,r,color,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();};
const beam=(c,x,y,angle,len,spread,color,a)=>{c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.translate(x,y);c.rotate(angle);const g=c.createLinearGradient(0,0,0,len);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');shape(c,g,-3,0,3,0,spread,len,-spread,len);c.restore();};
// Things that never move are painted once and reused.
const still={},once=(name,paint)=>{if(!still[name]){const v=document.createElement('canvas');v.width=W;v.height=H;paint(v.getContext('2d'));still[name]=v;}return still[name];};
const skyline=(c,base,seed,color,lit,scale=1)=>{for(let x=-10,i=0;x<W+20;i++){const w=(22+hash(i+seed)*38)*scale,h=(40+hash(i*3+seed)*120)*scale;box(c,color,x,base-h,w,h);for(let y=base-h+6;y<base-6;y+=9)for(let u=x+4;u<x+w-5;u+=8)if(hash(u*7+y*3+seed)>.62)box(c,lit,u,y,3.4,4.4);x+=w+1;}};

function train(c,t){const y=Math.sin(t*9)*.7+Math.sin(t*2.3)*.8;
 c.fillStyle=fade(c,0,40,0,300,'#0b1631','#27406e','#8298bd');c.fillRect(0,0,W,H);glow(c,610,92,120,'#c9d8ff',.55);box(c,'#eef3ff',596,78,28,28,14);
 for(const [k,base,amp,color] of [[7,215,46,'#40598a'],[22,246,30,'#2b4069'],[60,272,16,'#c3d0e6']]){c.fillStyle=color;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=8){const u=(x+t*k)*.013;c.lineTo(x,base-amp*(.5+.5*Math.sin(u)+.35*Math.sin(u*2.7+1)));}c.lineTo(W,H);c.fill();}
 for(let i=0;i<16;i++){const x=W+60-((i*73+t*210)%(W+140)),h=46+hash(i)*42;shape(c,'#14233f',x,280-h,x+h*.32,290,x-h*.32,290);shape(c,'#dfe8f7aa',x,280-h,x+h*.1,280-h*.62,x-h*.12,280-h*.68);}
 const pole=W+200-((t*620)%2600);box(c,'#0d1526',pole,40,9,260);const lamp=W+400-((t*620)%4100);glow(c,lamp,150,150,'#ffd9a0',.8);
 c.save();c.translate(0,y);c.drawImage(once('train',c=>{const wall=fade(c,0,0,0,H,'#c9b79a','#8d7a66','#3b2f33');c.fillStyle=wall;c.fillRect(0,-10,W,H+20);
  box(c,'#fff1cf',0,8,W,9);box(c,'#4a3b3c',0,34,W,5);for(const [x,w,col] of [[60,92,'#6d2434'],[176,60,'#2f4a57'],[430,120,'#1e1a20'],[585,70,'#94673c'],[690,80,'#5a2f49']]){box(c,col,x,2,w,32,5);box(c,'#0003',x,20,w,3);}
  c.globalCompositeOperation='destination-out';for(let i=0;i<4;i++)box(c,'#000',-62+i*236,62,206,206,22);c.globalCompositeOperation='source-over';
  for(let i=0;i<4;i++){const x=-62+i*236;c.strokeStyle='#5b4b46';c.lineWidth=7;c.beginPath();c.roundRect(x,62,206,206,22);c.stroke();shape(c,'#ffffff14',x+30,66,x+84,66,x+20,264,x+4,264,x+4,170);c.fillStyle='#f4f8ff';c.beginPath();c.moveTo(x+6,266);for(let u=0;u<=194;u+=8)c.lineTo(x+6+u,258-4*hash(u+i)-5*Math.sin(u/194*Math.PI));c.lineTo(x+200,266);c.fill();}
  for(let i=0;i<6;i++){const x=-50+i*158;box(c,fade(c,0,292,0,H,'#8c2f40','#4a1623'),x,296,140,190,22);box(c,'#f3ecdc',x+26,296,88,42,8);box(c,'#0002',x+68,340,3,140);}
 }),0,0);c.restore();
 glow(c,lamp,240,260,'#ffc98a',.25);}

function room(c,t){c.drawImage(once('sunset',c=>{c.fillStyle=fade(c,0,30,0,290,'#6f6aa8','#f0a08c','#ffd79a');c.fillRect(0,0,W,H);glow(c,430,226,150,'#fff0c0',1);skyline(c,262,3,'#9a6f8d','#ffe0a4',.7);skyline(c,290,11,'#5e4468','#ffd08a',.8);}),0,0);
 for(let i=0;i<3;i++){const x=(i*330+t*5)%(W+260)-130;c.fillStyle='#ffe9d555';c.beginPath();c.ellipse(x,84+i*22,74,8,0,0,TAU);c.ellipse(x+34,78+i*22,42,8,0,0,TAU);c.fill();}
 c.drawImage(once('room',c=>{c.fillStyle=fade(c,0,0,W,0,'#b98f72','#f0d9b4','#c49a78');c.fillRect(0,0,W,320);
  c.globalCompositeOperation='destination-out';for(const p of [[150,58,262,42,262,286,150,298],[274,40,526,40,526,284,274,284],[538,42,650,58,650,298,538,286]])shape(c,'#000',...p);c.globalCompositeOperation='source-over';
  c.strokeStyle='#fff6e4';c.lineWidth=7;for(const p of [[150,58,262,42,262,286,150,298],[274,40,526,40,526,284,274,284],[538,42,650,58,650,298,538,286]]){c.beginPath();for(let i=0;i<8;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.stroke();}
  c.lineWidth=4;c.beginPath();for(const [a,b,d,e] of [[206,50,206,292],[400,40,400,284],[594,50,594,292],[150,138,262,128],[274,128,526,128],[538,128,650,138]]){c.moveTo(a,b);c.lineTo(d,e);}c.stroke();
  shape(c,'#e9cfa8',130,298,274,284,526,284,670,298,690,322,110,322);shape(c,'#b98b66',110,322,690,322,690,332,110,332);
  c.fillStyle=fade(c,0,320,0,H,'#a4663f','#5d3324');c.fillRect(0,330,W,H);c.strokeStyle='#3c1e1666';c.lineWidth=2;for(let i=-14;i<=14;i++){c.beginPath();c.moveTo(400+i*34,330);c.lineTo(400+i*110,H);c.stroke();}
  for(const [a,b] of [[180,262],[300,400],[420,520]])shape(c,'#ffd99655',a,332,b,332,b+(b-400)*1.2,H,a+(a-400)*1.2,H);
  box(c,'#f8efdf',40,150,58,30,4);c.fillStyle='#671d30';c.font='600 22px Georgia';c.textAlign='center';c.fillText('707',69,173);
  box(c,'#c08d5a',20,300,104,96,3);box(c,'#a8743f',20,300,104,14);box(c,'#cf9c68',44,250,76,54,3);box(c,'#e9d9b8',76,250,12,54);
  box(c,'#7a4a30',652,330,130,9,4);box(c,'#5a3322',664,338,8,80);box(c,'#5a3322',762,338,8,80);
  for(const x of [686,724]){box(c,'#ffffff77',x,290,24,40,[2,2,6,6]);box(c,'#f3b2a855',x+2,302,20,26,[0,0,5,5]);for(const [u,v] of [[7,309],[17,317],[8,324]]){c.fillStyle='#d62f45';c.beginPath();c.arc(x+u,v,3.6,0,TAU);c.fill();box(c,'#4e8a4a',x+u-2.5,v-5,5,2);}}
 }),0,0);
 for(const s of [-1,1]){c.fillStyle='#fff8eabb';c.beginPath();const x=400+s*268,w=Math.sin(t*.9+s)*13;c.moveTo(x,34);c.lineTo(x+s*-70,34);c.bezierCurveTo(x-s*60,130,x-s*30+w,200,x-s*34+w*1.8,330);c.lineTo(x+s*24+w,334);c.bezierCurveTo(x+s*10,220,x,130,x,34);c.fill();c.strokeStyle='#e6c79a88';c.lineWidth=2;for(let k=1;k<4;k++){c.beginPath();c.moveTo(x-s*k*16,36);c.quadraticCurveTo(x-s*k*14+w*.4,180,x-s*(k*12-8)+w*1.4,328);c.stroke();}}
 c.fillStyle='#4a2c28';c.fillRect(398,0,3,18);glow(c,400,210,330,'#ffb870',.22+.03*Math.sin(t*.7));}

function club(c,t){const beat=Math.pow(1-(t*1.9%1),3);
 c.drawImage(once('club',c=>{c.fillStyle='#1b0c10';c.fillRect(0,0,W,H);for(let y=0;y<310;y+=15)for(let x=-20+(y/15%2)*17;x<W;x+=34)box(c,`hsl(${350+hash(x+y*9)*14} 38% ${11+hash(x*3+y)*7}%)`,x,y,32,13,1);
  box(c,'#0b0709',0,0,W,18);for(let x=30;x<W;x+=76)box(c,'#241a1d',x,14,22,16,4);
  shape(c,'#efe3cc',262,58,538,50,544,150,256,144);c.save();c.translate(400,122);c.rotate(-.03);c.fillStyle='#7c1026';c.font='900 78px Impact,Haettenschweiler,sans-serif';c.textAlign='center';c.fillText('BLAST',0,12);c.restore();
  for(const [x,y] of [[70,196],[70,110],[618,196],[618,110]]){box(c,'#0d0a0c',x,y,112,96,5);box(c,'#3a3033',x+6,y+6,100,12,2);for(const u of [32,80])for(const v of [40,74]){c.fillStyle='#282024';c.beginPath();c.arc(x+u,y+v,16,0,TAU);c.fill();c.strokeStyle='#54474b';c.lineWidth=2;c.stroke();}}
  c.fillStyle=fade(c,0,290,0,H,'#3b2226','#120a0c');c.fillRect(0,292,W,H);box(c,'#5d3539',0,290,W,4);
  const drum=(x,y,rx,ry,d,col)=>{box(c,col,x-rx,y,rx*2,d);c.fillStyle='#efe6da';c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();c.strokeStyle='#c9c2b8';c.lineWidth=2;c.stroke();};
  c.fillStyle='#7c1026';c.beginPath();c.arc(400,268,46,0,TAU);c.fill();c.fillStyle='#efe6da';c.beginPath();c.arc(400,268,38,0,TAU);c.fill();c.fillStyle='#1b0c10';c.font='700 13px Georgia';c.textAlign='center';c.fillText('BLAST',400,272);drum(364,206,24,7,24,'#8d1a30');drum(434,206,24,7,24,'#8d1a30');drum(326,242,26,8,20,'#d5cec6');drum(478,240,30,9,44,'#8d1a30');
  c.strokeStyle='#8f8580';c.lineWidth=2;for(const [x,y] of [[292,176],[508,172]]){c.beginPath();c.moveTo(x,y);c.lineTo(x,300);c.stroke();}}),0,0);
 for(const [x,y,p] of [[292,176,0],[508,172,2]]){c.save();c.translate(x,y);c.rotate(Math.sin(t*12+p)*.05*beat+(p?.12:-.12));c.fillStyle='#d8a74c';c.beginPath();c.ellipse(0,0,36,5,0,0,TAU);c.fill();c.restore();}
 ['#ff3d4d','#ff8a3d','#ff2f7a','#ffb35c','#ff3d4d'].forEach((k,i)=>beam(c,90+i*155,20,Math.sin(t*(.7+i*.13)+i*1.7)*.42,430,74,k+'cc',.34+.22*beat));
 glow(c,400,120,300,'#ff4a4a',.2+.25*beat);for(let i=0;i<5;i++)glow(c,90+i*155,24,34,'#ffe3c0',.8);}

function street(c,t){c.drawImage(once('street',c=>{c.fillStyle=fade(c,0,0,0,310,'#2b2350','#8a4a86','#f39a93','#ffd3a8');c.fillRect(0,0,W,H);skyline(c,306,21,'#6a3f72','#ffe2b0',.75);
  glow(c,400,190,170,'#ff9a5c',.6);c.strokeStyle='#ff6a3c';c.lineCap='round';for(const [w,s] of [[4.5,1],[2.4,.5]])for(const d of [-1,1]){c.lineWidth=w;c.beginPath();c.moveTo(400+d*60*s,306);c.quadraticCurveTo(400+d*14*s,190,400+d*2,44);c.stroke();}c.lineWidth=2;for(let y=70;y<300;y+=15){const w=60*Math.pow((y-34)/272,1.9)+2;c.beginPath();c.moveTo(400-w,y);c.lineTo(400+w,y);c.moveTo(400-w,y);c.lineTo(400+w*1.12,y+15);c.moveTo(400+w,y);c.lineTo(400-w*1.12,y+15);c.stroke();}box(c,'#fff0d8',380,196,40,11,2);box(c,'#fff0d8',391,112,18,7,2);
  for(const s of [-1,1]){const X=u=>400+s*u;shape(c,'#3d2348',X(420),0,X(262),66,X(232),312,X(420),392);shape(c,'#52305a',X(262),66,X(168),126,X(158),306,X(232),312);
   for(let i=0;i<4;i++)for(let k=0;k<3;k++)shape(c,hash(i*5+k+s)>.35?'#ffdc9c':'#754a72',X(400-i*34),46+i*13+k*52,X(378-i*34),54+i*13+k*51,X(378-i*34),84+i*11+k*50,X(400-i*34),80+i*12+k*51);
   shape(c,'#ffcf8a',X(410),236,X(272),238,X(262),306,X(410),366);shape(c,s<0?'#c8385a':'#3f7f86',X(420),202,X(266),222,X(256),246,X(420),240);for(let i=0;i<6;i+=2)shape(c,'#fff3df',X(420-i*27),203+i*3.5,X(393-i*27),207+i*3.5,X(390-i*27),241,X(420-i*27),240);
   box(c,'#ff7a9c',X(214)-9,150,18,64,4);box(c,'#fff',X(214)-4,158,8,8,2);box(c,'#fff',X(214)-4,174,8,8,2);box(c,'#fff',X(214)-4,190,8,8,2);}
  c.fillStyle=fade(c,0,306,0,H,'#7a4a72','#2a1a3a');shape(c,c.fillStyle,232,306,568,306,W+60,H,-60,H);for(let i=0;i<5;i++)shape(c,'#ffe9d022',392-i*3,318+i*26,408+i*3,318+i*26,412+i*7,330+i*28,388-i*7,330+i*28);}),0,0);
 for(let i=0;i<5;i++)glow(c,130+i*135,400+hash(i)*30,70,['#ff9ab4','#ffd08a','#ff8a5c','#9ad4e0','#ffb4c8'][i],.28+.08*Math.sin(t*1.4+i*2));
 c.strokeStyle='#2a1a3a';c.lineWidth=1.6;for(const [y,d,p] of [[52,64,0],[84,44,2]]){const sway=Math.sin(t*.8+p)*4,at=u=>[u*W,y+d*4*u*(1-u)+sway*Math.sin(u*Math.PI)];c.beginPath();for(let u=0;u<=1.01;u+=.05)c.lineTo(...at(u));c.stroke();for(let i=1;i<16;i++){const [x,v]=at(i/16);glow(c,x,v+5,20,'#ffd58a',.75+.25*Math.sin(t*2+i*1.9));box(c,'#fff2cc',x-2.5,v+2,5,6,2.5);}}
 for(let i=0;i<9;i++){const x=(hash(i)*W+t*6*(hash(i+4)-.5)+W)%W;glow(c,x,60+hash(i+9)*220,16+hash(i+2)*22,['#ffb4c8','#ffe0a8','#c8a4ff'][i%3],.3+.14*Math.sin(t+i));}}

function arena(c,t){const beat=Math.pow(1-(t*1.05%1),2);c.fillStyle=fade(c,0,0,0,H,'#050a22','#132463','#0b1030');c.fillRect(0,0,W,H);
 glow(c,400,200,380,'#3f6cff',.45+.2*beat);box(c,'#0a1238',196,60,408,164,4);c.fillStyle=fade(c,196,60,604,224,'#2c4fd8','#8a5cff','#3fb4ff');c.globalAlpha=.75+.25*beat;c.fillRect(204,68,392,148);c.globalAlpha=1;
 c.save();c.beginPath();c.rect(204,68,392,148);c.clip();for(let i=0;i<22;i++){const h=18+70*Math.abs(Math.sin(t*2.6+i*.9)*Math.sin(t*1.1+i*.37));box(c,'#ffffff2e',210+i*17.6,216-h,12,h,2);}c.fillStyle='#f4f8ff';c.font='300 54px Georgia';c.textAlign='center';c.letterSpacing='6px';c.fillText('TRAPNEST',403,152);c.letterSpacing='0px';c.restore();
 for(let i=0;i<8;i++)beam(c,60+i*97,0,Math.sin(t*.55+i*.8)*.5,470,40,i%2?'#7aa8ffcc':'#c48affcc',.3+.12*beat);
 box(c,'#060a1c',150,224,500,16,2);box(c,'#8fb4ff',150,224,500,2);
 for(const [x,g] of [[300,1],[400,0],[500,1]]){const sway=Math.sin(t*2.1+x)*2;c.fillStyle='#050817';c.beginPath();c.arc(x+sway,184,7,0,TAU);c.fill();shape(c,'#050817',x-9+sway,193,x+9+sway,193,x+8,226,x-8,226);if(g){c.strokeStyle='#050817';c.lineWidth=5;c.beginPath();c.moveTo(x-16,214);c.lineTo(x+22+sway,196);c.stroke();}}
 for(let r=0;r<7;r++){const y=252+r*r*4.6+r*8,s=.55+r*.24,n=Math.ceil(W/(26*s))+1;for(let i=0;i<n;i++){const x=(i+(r%2)*.5)*26*s,k=hash(i*13+r*71);c.fillStyle=`rgb(${8+r*2},${10+r*2},${34-r*3})`;c.beginPath();c.arc(x,y+k*5,7.6*s,0,TAU);c.ellipse(x,y+20*s,12*s,13*s,0,0,TAU);c.fill();if(k>.42){const a=Math.sin(t*2.1+k*2+r*.3)*.34,px=x+7*s+Math.sin(a)*24*s,py=y-6*s-Math.cos(a)*20*s,col=k>.8?'#ffb4e4':'#8fd0ff';c.strokeStyle=col;c.lineWidth=2.6*s;c.lineCap='round';c.beginPath();c.moveTo(x+7*s,y-5*s);c.lineTo(px,py);c.stroke();glow(c,px,py,13*s,col,.6);}}}}

const sets=[train,room,club,street,arena];
export function drawSet(canvas,chapter,time=0){const c=canvas.getContext('2d');if(canvas.width!==W){canvas.width=W;canvas.height=H;}c.save();sets[chapter](c,time);c.restore();}
