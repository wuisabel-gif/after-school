// Puppet motion: one fragment shader bends the flat character sprite with smooth displacement fields
// (lean, breath, head tilt, hair, hem), so parts move separately and there is never a cut line between them.
// Falls back to a still sprite when WebGL is unavailable.
const vert='attribute vec2 p;varying vec2 v;void main(){v=vec2((p.x+1.)*150.,(1.-p.y)*450.);gl_Position=vec4(p,0.,1.);}';
const frag=`precision highp float;varying vec2 v;uniform sampler2D now,was;uniform float t,seed,kick,look,talk,hem,mixed,sweep;
vec2 bend(vec2 p){
 float up=1.-p.y/900.,breath=.5+.5*sin(t*1.9+seed),lean=sin(t*.75+seed);vec2 d=vec2(0.);
 d.x+=up*up*(4.5*lean+5.*kick);
 d.y-=2.4*breath*(1.-smoothstep(200.,470.,p.y));
 d.x+=(p.x-150.)*.016*breath*exp(-pow((p.y-235.)/55.,2.));
 float head=1.-smoothstep(120.,190.,p.y),tilt=.02*sin(t*.6+seed*2.)+.035*look+.03*kick+talk*.016*sin(t*7.);
 vec2 q=p-vec2(156.,168.);d+=head*vec2(-q.y,q.x)*tilt;d.y+=head*talk*1.1*sin(t*9.);
 float side=smoothstep(34.,78.,abs(p.x-156.)),drop=smoothstep(45.,205.,p.y)*(1.-smoothstep(205.,255.,p.y));
 d.x+=side*drop*(2.6*sin(t*1.35+seed-p.y*.014)+8.*kick);
 float cloth=hem>0.?smoothstep(hem-150.,hem,p.y)*(1.-smoothstep(hem,hem+60.,p.y)):0.;
 cloth*=.35+.65*smoothstep(15.,75.,abs(p.x-150.));
 d.x+=cloth*(1.9*sin(t*1.2+seed-1.)+7.*kick);d.y+=cloth*1.3*sin(t*1.7+p.x*.05);
 return p-d;}
vec4 at(sampler2D s,vec2 p){vec2 u=p/vec2(300.,900.);return u.x<0.||u.x>1.||u.y<0.||u.y>1.?vec4(0.):texture2D(s,u);}
void main(){vec2 p=bend(v);vec4 a=at(now,p);if(mixed<1.){vec4 b=at(was,p);
 if(sweep>.5){float e=mix(-60.,960.,mixed)+9.*sin(p.x*.07+t*6.)+5.*sin(p.x*.19-t*9.);a=mix(b,a,1.-smoothstep(e-7.,e+7.,p.y));float g=exp(-pow((p.y-e)/20.,2.));a.rgb+=vec3(1.,.82,.5)*g*a.a*.9;}
 else a=mix(b,a,mixed);}
 gl_FragColor=min(a,vec4(1.));}`;
let gl,at,board;
function start(){if(gl!==undefined)return gl;gl=null;try{
 board=document.createElement('canvas');board.width=600;board.height=1800;const g=board.getContext('webgl',{premultipliedAlpha:true,antialias:false});if(!g)return null;
 const prog=g.createProgram();for(const [type,src] of [[g.VERTEX_SHADER,vert],[g.FRAGMENT_SHADER,frag]]){const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(s));g.attachShader(prog,s);}
 g.bindAttribLocation(prog,0,'p');g.linkProgram(prog);g.useProgram(prog);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 at=Object.fromEntries(['now','was','t','seed','kick','look','talk','hem','mixed','sweep'].map(n=>[n,g.getUniformLocation(prog,n)]));g.uniform1i(at.now,0);g.uniform1i(at.was,1);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 board.addEventListener('webglcontextlost',()=>{gl=null;});gl=g;}catch(e){console.warn('Puppet motion is off:',e.message);}return gl;}
const texture=()=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return x;};
// Where each outfit's loose fabric ends; 0 means nothing swings (wide-leg jeans).
const hems=[500,500,500,500,0,610,560,725,525];
const actors={};
// Two characters trading places keep their own motion and textures.
export function swapActors(a,b){[actors[a],actors[b]]=[actors[b],actors[a]];}
// Forget the last look, so whoever enters a new scene arrives dressed instead of changing on the way in.
export function enter(name){const a=actors[name];if(a){a.wear=undefined;a.from=-9;}}
export function kick(name,force){if(actors[name])actors[name].speed+=force;}
// Draws `sprite` bent for this moment. A new `look` (what she wears) sweeps or fades in from the previous one.
export function drawPuppet(canvas,name,sprite,state,{time,look=0,talk=0}={}){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);
 if(time===undefined||!start()){c.drawImage(sprite,0,0,w,h);return;}
 const a=actors[name]??={now:texture(),was:texture(),seed:Object.keys(actors).length*2.1,kick:0,speed:0,look:0,talk:0,time,from:-9};
 const wear=JSON.stringify({...state,blush:0});
 if(a.wear!==undefined&&a.wear!==wear){const old=JSON.parse(a.wear);[a.now,a.was]=[a.was,a.now];a.sprite=null;a.from=time;a.sweep=old.outfit!==state.outfit;
  if(a.sweep||old.pose!==state.pose||old.hairstyle!==state.hairstyle)a.speed+=(Math.random()<.5?-1:1)*(a.sweep?7:5);}
 a.wear=wear;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,a.was);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,a.now);
 if(a.sprite!==sprite){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sprite);a.sprite=sprite;}
 // Damped spring: a change of clothes or pose sets hair and hem swinging, then they settle.
 let dt=Math.min(.1,Math.max(0,time-a.time));a.time=time;for(;dt>0;dt-=.016){const s=Math.min(dt,.016);a.speed+=(-70*a.kick-4.5*a.speed)*s;a.kick+=a.speed*s;a.look+=(look-a.look)*Math.min(1,s*4);a.talk+=(talk-a.talk)*Math.min(1,s*8);}
 const values={t:time,seed:a.seed,kick:a.kick,look:a.look,talk:a.talk,hem:hems[state.outfit],mixed:Math.min(1,(time-a.from)/(a.sweep?.8:.22)),sweep:a.sweep?1:0};
 for(const k in values)gl.uniform1f(at[k],values[k]);
 gl.viewport(0,1800-h,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);c.drawImage(board,0,0,w,h,0,0,w,h);
}
