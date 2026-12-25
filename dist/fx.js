// Particles drawn over a scene: a steady ambience (motes, snow, embers, petals, stars) plus short bursts.
const kinds={
 motes:{n:26,vy:-9,vx:5,size:[1,2.6],color:['#ffe2a8','#ffd28a'],life:7},
 snow:{n:110,vy:62,vx:-16,size:[1.4,4],color:['#ffffff','#e6eeff'],life:14,top:true},
 embers:{n:46,vy:-48,vx:8,size:[1,3],color:['#ff9a5c','#ff5c4d','#ffd08a'],life:5},
 petals:{n:28,vy:42,vx:-26,size:[5,9],color:['#f7b7c5','#f2d0d6'],life:16,top:true,shape:'petal'},
 stars:{n:34,vy:-3,vx:2,size:[2,5],color:['#dfe6ff','#ffffff'],life:4,shape:'spark'}};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
function draw(c,p,a){c.globalAlpha=a;c.fillStyle=p.color;c.save();c.translate(p.x,p.y);c.rotate(p.spin*p.age);c.beginPath();const r=p.size;
 if(p.shape==='spark'){c.moveTo(0,-r*1.6);c.quadraticCurveTo(0,0,r*1.6,0);c.quadraticCurveTo(0,0,0,r*1.6);c.quadraticCurveTo(0,0,-r*1.6,0);c.quadraticCurveTo(0,0,0,-r*1.6);}
 else if(p.shape==='heart'){c.moveTo(0,r);c.bezierCurveTo(-r*1.8,-r*.2,-r*.8,-r*1.4,0,-r*.45);c.bezierCurveTo(r*.8,-r*1.4,r*1.8,-r*.2,0,r);}
 else if(p.shape==='petal')c.ellipse(0,0,r,r*.5*(.35+.65*Math.abs(Math.sin(p.age*1.7+p.phase))),0,0,7);
 else c.arc(0,0,r,0,7);c.fill();c.restore();}
export function createFx(canvas){let parts=[],kind=null,last=null;const c=canvas.getContext('2d');
 const seed=anywhere=>{const k=kinds[kind],w=canvas.width,h=canvas.height;return{ambient:kind,shape:k.shape,color:pick(k.color),size:rnd(...k.size),x:rnd(0,w*1.15),y:k.top&&!anywhere?-12:rnd(0,h),vx:k.vx*rnd(.4,1.4),vy:k.vy*rnd(.6,1.3),g:0,phase:rnd(0,6),spin:k.shape==='petal'?rnd(-1,1):0,age:k.top?0:rnd(0,anywhere?k.life:0),life:k.life*rnd(.7,1.2),drift:k.top?14:7};};
 return{ambient(next){kind=next;parts=parts.filter(p=>!p.ambient);if(kind)for(let i=0;i<kinds[kind].n;i++)parts.push(seed(true));},
 // x,y and spread are fractions of the canvas; `trail` staggers the particles from top to bottom.
 burst(x,y,{n=18,shape='spark',color=['#fff3cf','#ffd98a','#f3b0bd'],spread=[0,0],speed=90,trail=0,size=[3,8]}={}){const w=canvas.width,h=canvas.height;for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(.3,1)*speed,dy=rnd(-1,1)*spread[1];parts.push({shape,color:pick(color),size:rnd(...size),x:(x+rnd(-1,1)*spread[0])*w,y:(y+dy)*h,vx:Math.cos(a)*v,vy:Math.sin(a)*v-speed*.35,g:speed*.7,phase:0,spin:shape==='heart'?0:rnd(-3,3),age:-(dy/(spread[1]||1)+1)/2*trail,life:rnd(.7,1.4),drift:0});}},
 step(time){const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;if(kind)this.ambient(kind);}
  const dt=last===null?0:Math.min(.05,time-last);last=time;c.clearRect(0,0,w,h);
  parts=parts.filter(p=>{p.age+=dt;if(p.age<0)return true;p.vy+=p.g*dt;p.x+=(p.vx+p.drift*Math.sin(p.age*1.3+p.phase))*dt;p.y+=p.vy*dt;const f=p.age/p.life;if(f>=1||p.y>h+16)return false;draw(c,p,Math.min(1,f*6,(1-f)*3)*(p.ambient?.75:1));return true;});
  c.globalAlpha=1;if(kind)for(let i=parts.filter(p=>p.ambient).length;i<kinds[kind].n;i++)parts.push(seed(false));},
 clear(){kind=null;parts=[];last=null;c.clearRect(0,0,canvas.width,canvas.height);}};}
