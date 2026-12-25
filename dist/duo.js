// Two players, one room. The browsers talk directly to each other (WebRTC data channel). The public PeerJS server only
// introduces them, so looks and story moves never pass through it, and nothing is stored anywhere.
// ponytail: no TURN relay, so two strict networks may fail to meet; add a relay to ICE if players report it.
const BROKER='wss://0.peerjs.com/peerjs?key=peerjs&version=1.5.4',ICE=[{urls:'stun:stun.l.google.com:19302'}],ROOM='afterschool-';
const random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
export const newCode=()=>random(8);
export const validCode=c=>typeof c==='string'&&/^[a-z2-9]{8}$/.test(c);
// Everything a friend's browser sends is checked here before the game sees it. Anything unexpected is dropped.
const upTo=(v,max)=>Number.isInteger(v)&&v>=0&&v<max,maybe=v=>v===undefined||v===0||v===1,person=v=>v==='nana'||v==='hachi',thing=v=>!!v&&typeof v==='object';
const rules={hello:m=>person(m.who)&&thing(m.look)&&upTo(m.brief,5),look:m=>thing(m.look),brief:m=>upTo(m.brief,5),win:m=>upTo(m.brief,5),cheer:m=>upTo(m.n,4),end:()=>true,
 scene:m=>upTo(m.i,5)&&['intro','ending','replay'].includes(m.mode)&&maybe(m.pick),beat:m=>upTo(m.i,5)&&upTo(m.pos,20)&&maybe(m.pick)};
export function read(raw){if(typeof raw!=='string'||raw.length>2000)return null;let m;try{m=JSON.parse(raw);}catch{return null;}return thing(m)&&Object.hasOwn(rules,m.type)&&rules[m.type](m)?m:null;}

// host opens the room and keeps it open; a guest joins it with the code. `failed` means the room could not be reached.
export function connect({code,host,opened,closed,failed,message}){
 const me=host?ROOM+code:ROOM+'guest-'+random(12),token=random(12);let ws,pc,chan,done=false,beat,patience;
 const tell=(type,dst,payload)=>{if(ws?.readyState===1)ws.send(JSON.stringify({type,dst,payload}));};
 const live=()=>chan?.readyState==='open';
 const hangUp=()=>{const was=chan,old=pc;chan=pc=null;if(was)was.onclose=was.onmessage=was.onopen=null;if(old)old.onconnectionstatechange=old.ondatachannel=null;old?.close();};
 const lost=()=>{if(!chan)return;hangUp();closed();};
 const peer=()=>{hangUp();pc=new RTCPeerConnection({iceServers:ICE});pc.onconnectionstatechange=function(){if(this===pc&&this.connectionState==='failed')chan?.readyState==='open'||host?lost():giveUp();};return pc;};
 const use=c=>{chan=c;c.onopen=()=>{clearTimeout(patience);if(!host)ws.close();opened();};c.onclose=lost;c.onmessage=e=>{const m=read(e.data);if(m)message(m);};};
 const giveUp=()=>{if(done)return;stop();failed();};
 // The server only relays messages shaped exactly like its own client's, and hangs up on anything else.
 const offer=(sdp,id)=>({sdp,type:'data',connectionId:id,label:id,reliable:true,serialization:'json'}),answer=(sdp,id)=>({sdp,type:'data',connectionId:id,browser:'chrome'});
 // Send one complete description instead of trickling network candidates.
 const describe=async(p,make)=>{await p.setLocalDescription(await p[make]());if(p.iceGatheringState!=='complete')await new Promise(r=>{p.addEventListener('icegatheringstatechange',()=>p.iceGatheringState==='complete'&&r());setTimeout(r,1500);});return{type:p.localDescription.type,sdp:p.localDescription.sdp};};
 const dial=()=>{ws=new WebSocket(`${BROKER}&id=${me}&token=${token}`);clearInterval(beat);beat=setInterval(()=>ws.readyState===1&&ws.send('{"type":"HEARTBEAT"}'),5000);
  ws.onclose=()=>{if(host&&!done)setTimeout(()=>done||dial(),3000);};
  ws.onmessage=async e=>{let m;try{m=JSON.parse(e.data);}catch{return;}try{
   if(m.type==='OPEN'&&!host&&!pc){const p=peer();use(p.createDataChannel('duo'));tell('OFFER',ROOM+code,offer(await describe(p,'createOffer'),'dc_'+random(12)));}
   else if(m.type==='OFFER'&&host){if(live())return; // full: the third player gives up after a while
    const p=peer();p.ondatachannel=e=>use(e.channel);await p.setRemoteDescription({type:'offer',sdp:m.payload.sdp.sdp});tell('ANSWER',m.src,answer(await describe(p,'createAnswer'),m.payload.connectionId));}
   else if(m.type==='ANSWER'&&!host)await pc.setRemoteDescription({type:'answer',sdp:m.payload.sdp.sdp});
   else if(!host&&['LEAVE','EXPIRE','ERROR','ID-TAKEN'].includes(m.type)&&!live())giveUp();
   }catch(error){console.info('room',error);if(!host)giveUp();}};};
 const stop=()=>{done=true;clearInterval(beat);clearTimeout(patience);hangUp();ws?.close();};
 dial();if(!host)patience=setTimeout(giveUp,20000);
 return{send:m=>{if(live())chan.send(JSON.stringify(m));},stop};}
