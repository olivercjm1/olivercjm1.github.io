import * as THREE from './vendor/three.module.js';

const canvas=document.querySelector('#world');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const state={playing:false,muted:false,mode:'peek',modeAt:0,nextMode:3};
const palette={water:'#a5d7dc',sand:'#f6e4b7',grass:'#b3d9ac',mint:'#a4ceb8',leaf:'#87baa6',cream:'#fff0cf',pink:'#eeb5c1',yellow:'#f5d98f',blue:'#a5d0e0',ink:'#414052'};
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(0,.25,12);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.5),2));
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
const ambient=new THREE.HemisphereLight('#f9e9ff','#90b6bf',2.6);scene.add(ambient);
const sun=new THREE.DirectionalLight('#fff0d6',3.2);sun.position.set(-4,7,7);scene.add(sun);
const edge=new THREE.DirectionalLight('#d5c4f5',2);edge.position.set(4,3,-4);scene.add(edge);

const mats={};function material(color,roughness=.75){const key=color+roughness;return mats[key]||=(new THREE.MeshStandardMaterial({color,roughness,metalness:0}));}
const sph=new THREE.SphereGeometry(1,40,28);
function ball(parent,color,x,y,z,sx,sy=sx,sz=sx,roughness=.8){const o=new THREE.Mesh(sph,material(color,roughness));o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o;}
function object(parent,geometry,color,x=0,y=0,z=0){const o=new THREE.Mesh(geometry,typeof color==='string'?material(color):color);o.position.set(x,y,z);parent.add(o);return o;}
function radialTexture(){const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');const g=ctx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,255,255,.7)');g.addColorStop(.4,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);}
const glow=radialTexture();
function sky(){
 const c=document.createElement('canvas');c.width=1024;c.height=1024;const ctx=c.getContext('2d');const g=ctx.createLinearGradient(0,0,0,1024);g.addColorStop(0,'#282c51');g.addColorStop(.48,'#5d5578');g.addColorStop(1,'#92809b');ctx.fillStyle=g;ctx.fillRect(0,0,1024,1024);
 for(const [x,y,r,col] of [[550,550,580,'#c7a2b454'],[100,800,450,'#899eb85c'],[1024,420,500,'#9184b052']]){const rg=ctx.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,col);rg.addColorStop(1,col.slice(0,7)+'00');ctx.fillStyle=rg;ctx.fillRect(0,0,1024,1024);}
 const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;scene.background=texture;
 const positions=[],colors=[];const col=new THREE.Color();
 for(let i=0;i<600;i++){positions.push((Math.random()-.5)*50,(Math.random()-.5)*32,-8-Math.random()*15);col.set(['#fff0cf','#ebdbf8','#cce5ed'][i%3]);colors.push(col.r,col.g,col.b);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 const stars=new THREE.Points(geo,new THREE.PointsMaterial({map:glow,size:.13,vertexColors:true,transparent:true,opacity:.85,depthWrite:false}));scene.add(stars);
 for(const [x,y,s] of [[-3,2.3,.07],[3.2,1.8,.055],[-2.9,-1.6,.05],[2.6,-2.6,.05],[-1.8,3.7,.04],[4,3,.045]]){const shape=new THREE.Shape();shape.moveTo(0,s*2);shape.quadraticCurveTo(s*.2,s*.2,s*1.3,0);shape.quadraticCurveTo(s*.2,-s*.2,0,-s*2);shape.quadraticCurveTo(-s*.2,-s*.2,-s*1.3,0);shape.quadraticCurveTo(-s*.2,s*.2,0,s*2);const star=object(scene,new THREE.ShapeGeometry(shape),new THREE.MeshBasicMaterial({color:'#f8e9c7'}),x,y,-2);}
 const moon=new THREE.Group();ball(moon,'#ddc8e7',0,0,0,.28);const ring=object(moon,new THREE.TorusGeometry(.48,.018,12,80),'#edd9dc');ring.rotation.x=1.12;ring.rotation.z=.3;moon.position.set(3.8,2,-4);scene.add(moon);
 return stars;
}
const stars=sky();
const world=new THREE.Group();world.position.y=-.55;scene.add(world);
const landscape=new THREE.Group();world.add(landscape);
ball(landscape,palette.water,0,0,0,1.75,1.75,1.75,.42);

// Smooth sculpted caps create a raised grassy island and a warm sand shoreline.
function cap(radius,edgeAngle,color){const vertices=[],indices=[],segments=160,rings=52;for(let j=0;j<=rings;j++){for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2;const edge=edgeAngle+.065*Math.sin(a*3+.6)+.035*Math.sin(a*7);const theta=j/rings*edge;vertices.push(radius*Math.sin(theta)*Math.cos(a),radius*Math.cos(theta),radius*Math.sin(theta)*Math.sin(a));if(j<rings&&i<segments){const k=j*(segments+1)+i;indices.push(k,k+1,k+segments+1,k+1,k+segments+2,k+segments+1);}}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();return object(landscape,geo,color);}
cap(1.768,1.32,palette.sand);cap(1.79,1.24,palette.grass);
function surface(x,z){return Math.sqrt(Math.max(.01,1.79**2-x*x-z*z));}
function grounded(x,z,scale=1){const g=new THREE.Group();g.position.set(x,surface(x,z),z);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),g.position.clone().normalize());g.scale.setScalar(scale);landscape.add(g);return g;}
function twig(parent,from,to,r,color){const direction=new THREE.Vector3().subVectors(to,from);const o=object(parent,new THREE.CylinderGeometry(r*.8,r,direction.length(),12),color);o.position.copy(from).add(to).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());return o;}
function tree(x,z,scale,color){const g=grounded(x,z,scale);twig(g,new THREE.Vector3(0,0,0),new THREE.Vector3(0,.48,0),.045,'#bea79b');twig(g,new THREE.Vector3(0,.3,0),new THREE.Vector3(-.17,.54,0),.025,'#bea79b');ball(g,color,0,.67,0,.31,.4,.3);ball(g,color,-.2,.52,.015,.23,.27,.23);ball(g,color,.19,.56,-.025,.22,.28,.22);ball(g,'#f5d6bb',-.11,.7,.26,.045);ball(g,'#f5d6bb',.15,.6,.25,.045);}
tree(-1.07,-.2,1.05,'#a4cbb7');tree(-1.25,.5,.68,'#b8d4b7');tree(.95,-.48,.83,'#bfc4d9');

// A rounded little mushroom cottage. No sharp cubes or thin wire-like plants.
const house=grounded(.92,.15,.9);house.rotation.y=-.35;
ball(house,'#f5dfbd',0,.25,0,.29,.35,.25);
ball(house,'#d2b2ca',0,.54,0,.4,.2,.35);
ball(house,'#e9cedb',-.06,.65,.01,.27,.12,.24);
ball(house,'#b59b9e',0,.125,.237,.085,.135,.024);
ball(house,'#fff1bc',.15,.34,.222,.062,.062,.015);
ball(house,'#e4c1af',-.17,.63,-.04,.045,.16,.045);
ball(house,'#eed9c5',.06,.12,.26,.013,.013,.01);
for(let i=0;i<7;i++){const x=.62+Math.sin(i*.37)*.12,z=.45+i*.11;const stone=grounded(x,z);ball(stone,'#ecd9c0',0,.015,0,.11,.035,.07);}

function flower(x,z,scale,color){const g=grounded(x,z,scale);twig(g,new THREE.Vector3(),new THREE.Vector3(0,.13,0),.015,'#81b09a');const leaf=ball(g,'#90bba0',-.045,.07,0,.07,.025,.035);leaf.rotation.z=-.5;const blossom=new THREE.Group();blossom.position.set(0,.15,0);blossom.rotation.x=-.4;g.add(blossom);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ball(blossom,color,Math.cos(a)*.047,Math.sin(a)*.047,0,.039,.039,.025);}ball(blossom,'#efd28b',0,0,.022,.025,.025,.017);}
for(const [x,z,s,c] of [[-.72,.65,1.5,'#fff0cf'],[-.92,.9,1.15,'#eeb7ca'],[-.5,1.05,1.1,'#f1d18d'],[.27,1.16,1.2,'#fff0cf'],[1.05,.9,1.2,'#edbfcc'],[-1.2,.1,1.1,'#fff0cf'],[.4,-.38,1.1,'#f3d99c'],[-.55,-.5,1,'#efd3df']]){flower(x,z,s,c);flower(x+.11,z+.08,s*.7,c);}
for(const [x,z] of [[-1.08,1.02],[1.2,.6],[-.62,1.34],[.6,1.23]]){const g=grounded(x,z);ball(g,'#ced4bc',0,.03,0,.1,.075,.085);ball(g,'#dbe0c7',.1,0,.02,.06,.04,.06);}

// Two quiet ribbons of water around the lower half, like a painted wooden toy.
for(let j=0;j<3;j++){const pts=[];const y=-.25-j*.31;const r=Math.sqrt(1.755**2-y*y);for(let i=0;i<80;i++){const a=.2+i/79*1.5;pts.push(new THREE.Vector3(Math.sin(a)*r,y+Math.sin(i*.1)*.008,Math.cos(a)*r));}object(landscape,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),90,.006,5,false),'#d3e8df');}

const character=new THREE.Group();character.position.set(0,1.81,.3);world.add(character);
const head=new THREE.Group();head.position.y=.36;character.add(head);
// A softly stuffed five-point star, with a slightly irregular outline.
const starGeometry=new THREE.SphereGeometry(1,112,72);
const starVertices=starGeometry.attributes.position;
for(let i=0;i<starVertices.count;i++){
 const x=starVertices.getX(i),y=starVertices.getY(i),z=starVertices.getZ(i);
 const angle=Math.atan2(y,x);
 const outline=.34+.105*Math.cos(5*(angle-Math.PI/2))+.008*Math.sin(2*angle+.6);
 starVertices.setXYZ(i,x*outline,y*outline,z*.165);
}
starGeometry.computeVertexNormals();
object(head,starGeometry,material('#f7dfab',1));
const eyes=[ball(head,palette.ink,-.105,.027,.158,.017,.027,.009,1),ball(head,palette.ink,.105,.021,.158,.017,.027,.009,1)];
const smile=object(head,new THREE.TorusGeometry(.027,.0045,8,28,Math.PI),palette.ink,0,-.035,.166);smile.rotation.z=Math.PI;
const mouth=ball(head,palette.ink,0,-.045,.165,.019,.027,.008);mouth.visible=false;
const tongue=ball(mouth,'#d89f9c',0,-.34,1,.5,.24,.3);
const hat=new THREE.Group();hat.position.set(.105,.32,.005);hat.rotation.z=-.2;head.add(hat);
object(hat,new THREE.CylinderGeometry(.155,.235,.18,56),'#e7a8bc',0,.09,0);
object(hat,new THREE.CylinderGeometry(.078,.155,.18,56),'#f2d690',0,.27,0);
object(hat,new THREE.ConeGeometry(.078,.18,56),'#9fcbd7',0,.45,0);
ball(hat,'#f5eddb',0,.55,0,.045);

const cookie=new THREE.Group();world.add(cookie);ball(cookie,'#d7b28a',0,0,0,.09,.09,.027);for(const [x,y] of [[-.03,.035],[.04,.02],[-.02,-.04],[.035,-.03]])ball(cookie,'#94786a',x,y,.027,.012);cookie.visible=false;
const feather=new THREE.Group();world.add(feather);for(let i=0;i<10;i++){const f=ball(feather,i%2?'#ead9e7':'#f4e7e8',i%2?.035:-.035,i*.028,0,.07,.035,.012);f.rotation.z=i%2?-.5:.5;}twig(feather,new THREE.Vector3(0,-.05,0),new THREE.Vector3(0,.3,0),.004,'#fff3dd');feather.visible=false;
const shadow=object(world,new THREE.PlaneGeometry(.9,.65),new THREE.MeshBasicMaterial({map:glow,color:'#5a8b71',transparent:true,opacity:.18,depthWrite:false}),0,1.8,.3);shadow.rotation.x=-Math.PI/2;

const drag={active:false,x:0,y:0,vx:0,vy:0,lastX:0,lastY:0};
let width=innerWidth,height=innerHeight;
function resize(){width=innerWidth;height=innerHeight;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();const h=2*Math.tan(THREE.MathUtils.degToRad(18))*12,w=h*camera.aspect;world.scale.setScalar(Math.min(1.04,w/4.8,h/6.7));world.position.y=-.55;}
resize();addEventListener('resize',resize);
canvas.addEventListener('pointerdown',e=>{drag.active=true;drag.lastX=e.clientX;drag.lastY=e.clientY;drag.vx=drag.vy=0;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag.active)return;drag.vx=(e.clientX-drag.lastX)*.004;drag.vy=(e.clientY-drag.lastY)*.002;drag.y+=drag.vx;drag.x=THREE.MathUtils.clamp(drag.x+drag.vy,-.3,.35);drag.lastX=e.clientX;drag.lastY=e.clientY;});
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>drag.active=false);
canvas.addEventListener('keydown',e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();drag.vx=e.key==='ArrowLeft'?-.015:e.key==='ArrowRight'?.015:0;drag.vy=e.key==='ArrowUp'?-.008:e.key==='ArrowDown'?.008:0;});

// A complete CC0 vocal-and-ukulele performance, gently pitched into a tiny voice.
let audio,master,analyser,recording,source,offset=0,startAt=0,loading=false,musicReady;
const rate=1.28,levels=new Uint8Array(128);
const $=id=>document.getElementById(id);
async function prepareMusic(){
 const response=await fetch('audio/birthday-ukulele.mp3',{cache:'force-cache'});
 if(!response.ok)throw Error('Music unavailable');
 const Decoder=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 const decoder=new Decoder(2,1,44100);
 const decoded=await decoder.decodeAudioData(await response.arrayBuffer());
 const samples=decoded.getChannelData(0),windowSize=Math.round(decoded.sampleRate*.01);
 const limit=Math.min(samples.length,decoded.sampleRate*10);
 let onset=0,consecutive=0;
 for(let start=0;start+windowSize<limit;start+=windowSize){
  let sum=0,peak=0;for(let i=start;i<start+windowSize;i++){sum+=samples[i]*samples[i];peak=Math.max(peak,Math.abs(samples[i]));}
  if(Math.sqrt(sum/windowSize)>.0025&&peak>.009){consecutive++;if(consecutive===2){onset=Math.max(0,start-windowSize-Math.round(decoded.sampleRate*.025));break;}}else consecutive=0;
 }
 recording=decoder.createBuffer(decoded.numberOfChannels,decoded.length-onset,decoded.sampleRate);
 for(let c=0;c<decoded.numberOfChannels;c++)recording.copyToChannel(decoded.getChannelData(c).subarray(onset),c);
 document.body.dataset.musicReady='true';
 document.body.dataset.musicTrimmedSeconds=(onset/decoded.sampleRate).toFixed(3);
 return recording;
}
function warmMusic(){return musicReady||=(prepareMusic().catch(error=>{musicReady=null;console.warn('Birthday music preload will retry on play.',error);return null;}));}
warmMusic();
function updateControls(){document.body.classList.toggle('playing',state.playing);$('sing-label').textContent=state.playing?'Pause':offset?'Resume':'Birthday song';$('sing').querySelector('.play-icon').textContent=state.playing?'Ⅱ':'▶';$('sing').setAttribute('aria-label',state.playing?'Pause birthday music':'Play birthday music');}
async function loadMusic(){audio ||= new (window.AudioContext||window.webkitAudioContext)();await audio.resume();if(!recording){await warmMusic();if(!recording)throw Error('Music unavailable');}if(master)return;master=audio.createGain();master.gain.value=state.muted?0:.8;analyser=audio.createAnalyser();analyser.fftSize=256;const low=audio.createBiquadFilter();low.type='lowpass';low.frequency.value=10500;const compressor=audio.createDynamicsCompressor();compressor.threshold.value=-18;compressor.ratio.value=2;analyser.connect(low);low.connect(compressor);compressor.connect(master);master.connect(audio.destination);}
function play(){source=audio.createBufferSource();source.buffer=recording;source.playbackRate.value=rate;source.connect(analyser);source.start(0,offset);startAt=audio.currentTime;state.playing=true;source.onended=()=>{if(!state.playing)return;offset=0;state.playing=false;updateControls();$('sing-label').textContent='Play again';};updateControls();}
function pause(){if(!state.playing)return;offset=Math.min(recording.duration,offset+(audio.currentTime-startAt)*rate);state.playing=false;source.onended=null;source.stop();$('notes').replaceChildren();state.mode='snack';state.modeAt=performance.now()/1000;state.nextMode=state.modeAt+5;updateControls();}
$('sing').addEventListener('click',async()=>{if(loading)return;if(state.playing){pause();return;}loading=true;$('sing-label').textContent='One moment…';try{await loadMusic();if(offset>=recording.duration)offset=0;play();}catch(e){console.error(e);$('sing-label').textContent='Try music again';}finally{loading=false;}});
$('sound').addEventListener('click',()=>{state.muted=!state.muted;state.nextMode=0;document.body.classList.toggle('muted-audio',state.muted);$('sound').classList.toggle('muted',state.muted);$('sound').setAttribute('aria-label',state.muted?'Unmute sound':'Mute sound');$('sound').setAttribute('aria-pressed',String(state.muted));if(master)master.gain.setTargetAtTime(state.muted?0:.8,audio.currentTime,.08);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
let lastNote=0,lastFrame=0;
function note(now){if(now-lastNote<.55)return;lastNote=now;const n=document.createElement('span');n.className='music-note';n.textContent=Math.random()>.5?'♪':'♫';n.style.setProperty('--drift',(Math.random()*90-45)+'px');$('notes').append(n);setTimeout(()=>n.remove(),2700);}
function animate(now){requestAnimationFrame(animate);if(document.hidden||now-lastFrame<(width<700?28:19))return;lastFrame=now;const t=now/1000,motion=reduced?.12:1,singing=state.playing&&!state.muted;
 if(t>state.nextMode&&!singing){const modes=['peek','snack','feather','wiggle','stretch'].filter(m=>m!==state.mode);state.mode=modes[Math.floor(Math.random()*modes.length)];state.modeAt=t;state.nextMode=t+5+Math.random()*3;}
 const phase=t-state.modeAt,fade=Math.min(1,phase*2,Math.max(0,(state.nextMode-t)*2));let volume=0;
 if(singing){analyser.getByteTimeDomainData(levels);for(const v of levels)volume+=(v-128)**2;volume=Math.sqrt(volume/levels.length)/128;note(t);}
 const bounce=(singing?Math.abs(Math.sin(t*4.7))*.14:Math.pow(Math.max(0,Math.sin(t*1.7)),7)*.055)*motion;
 character.position.y=1.81+bounce;character.scale.set(1+(.025-bounce*.2)*motion,1-(.025-bounce*.2)*motion,1);character.rotation.z=Math.sin(t*1.6)*.035*motion;head.rotation.set(0,Math.sin(t*.4)*.05,0);
 const blink=Math.sin(t*.65)>.996;eyes.forEach(e=>e.scale.y=blink?.003:.027);mouth.visible=singing;smile.visible=!singing;mouth.scale.y=.012+Math.min(volume*.15,.035);cookie.visible=feather.visible=false;
 if(!singing){if(state.mode==='snack'){cookie.visible=true;cookie.position.set(.03,2.12+Math.abs(Math.sin(phase*3))*.06,.77);head.rotation.x=.1*fade;character.rotation.z=-.07*fade;mouth.visible=true;smile.visible=false;mouth.scale.y=.012+Math.abs(Math.sin(phase*8))*.008;}
 if(state.mode==='feather'){feather.visible=true;feather.position.set(Math.sin(phase*.85)*.65,2.75+Math.sin(phase*1.4)*.18,.65);feather.rotation.z=Math.sin(phase*1.7)*.5;head.rotation.y=Math.sin(phase*.85)*.3*fade;character.rotation.z=-Math.sin(phase*.85)*.12*fade;}
 if(state.mode==='wiggle')character.rotation.z=Math.sin(phase*4)*.15*fade*motion;
 if(state.mode==='stretch'){character.scale.y+=Math.sin(phase*2)*.08*fade*motion;character.scale.x-=Math.sin(phase*2)*.05*fade*motion;}
 if(state.mode==='peek')head.rotation.y=Math.sin(phase*.8)*.3*fade;}
 shadow.material.opacity=.2-bounce*.5;
 if(!drag.active){drag.vx*=.94;drag.vy*=.9;drag.y+=drag.vx;drag.x=THREE.MathUtils.clamp(drag.x+drag.vy,-.3,.35);}landscape.rotation.y=drag.y+Math.sin(t*.1)*.025*motion;landscape.rotation.x=drag.x;
 world.rotation.x=.13;world.rotation.z=Math.sin(t*.2)*.012*motion;stars.rotation.z=t*.0005*motion;
 if(state.playing){const seconds=(offset+(audio.currentTime-startAt)*rate)/rate;$('time').textContent=Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');}
 renderer.render(scene,camera);
}
requestAnimationFrame(animate);
