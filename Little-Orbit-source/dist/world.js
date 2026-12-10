import * as THREE from './vendor/three.module.js';
import { createBirthdayCharacter } from './character.js';

// Shared animation logic for the scene and the dependency-free artwork preview.
const TREE_TIMING=Object.freeze({shake:.6,fall:.65,bounce:.25,wait:3,approach:.85,bite:.35,return:1.7,hide:.35});
function limit(value,min,max){return Math.max(min,Math.min(max,value));}
function blend(a,b,t){return a+(b-a)*t;}
function smooth(t){t=limit(t,0,1);return t*t*(3-2*t);}
function createTreeStory(){
 const timing=TREE_TIMING;
 const landedAt=timing.shake+timing.fall+timing.bounce;
 const snakeAt=landedAt+timing.wait,biteAt=snakeAt+timing.approach,returnAt=biteAt+timing.bite;
 const hideAt=returnAt+timing.return,doneAt=hideAt+timing.hide;
 const story={startedAt:null,landedAt,snakeAt,biteAt,returnAt,hideAt,doneAt};
 story.trigger=now=>{if(story.startedAt!==null)return false;story.startedAt=now;return true;};
 story.snakePoint=elapsed=>{
  if(elapsed<=snakeAt)return {x:290,y:327};
  if(elapsed<biteAt){const p=smooth((elapsed-snakeAt)/timing.approach);return {x:blend(290,334,p)+Math.sin(p*Math.PI)*9,y:blend(327,378,p)};}
  if(elapsed<returnAt)return {x:334,y:378};
  const p=smooth((elapsed-returnAt)/timing.return);
  return {x:blend(334,311,p)-Math.sin(p*Math.PI)*13,y:blend(378,237,p)};
 };
 story.sample=(now,reducedMotion=false)=>{
  let elapsed=story.startedAt===null?-1:Math.max(0,now-story.startedAt);
  if(elapsed>=doneAt){story.startedAt=null;elapsed=-1;}
  const frame={busy:elapsed>=0,phase:'ready',treeAngle:0,apple:{x:322,y:235,angle:0,bitten:false},snake:{visible:false,elapsed,head:{x:290,y:327},mouth:0,opacity:1,points:[]}};
  if(elapsed<0)return frame;
  if(elapsed<timing.shake){
   frame.phase='shaking';
   frame.treeAngle=reducedMotion?0:Math.sin(elapsed*38)*.055*Math.sin(Math.PI*elapsed/timing.shake);
   const a=frame.treeAngle,dx=322-295,dy=235-334;
   frame.apple.x=295+dx*Math.cos(a)-dy*Math.sin(a);frame.apple.y=334+dx*Math.sin(a)+dy*Math.cos(a);
  }else if(elapsed<landedAt){
   frame.phase='falling';const p=limit((elapsed-timing.shake)/timing.fall,0,1);
   frame.apple.x=blend(322,346,p);frame.apple.y=blend(235,378,p*p);
   if(elapsed>timing.shake+timing.fall)frame.apple.y-=Math.sin((elapsed-timing.shake-timing.fall)/timing.bounce*Math.PI)*(reducedMotion?0:8);
   frame.apple.angle=reducedMotion?0:Math.sin(p*Math.PI)*.25;
  }else{frame.apple.x=346;frame.apple.y=378;frame.phase='waiting';}
  if(elapsed>=snakeAt){
   const snake=frame.snake;snake.visible=true;snake.head=story.snakePoint(elapsed);
   frame.phase=elapsed<biteAt?'snake-approaching':elapsed<returnAt?'biting':elapsed<hideAt?'returning':'hiding';
   snake.mouth=elapsed>=biteAt&&elapsed<returnAt?Math.sin((elapsed-biteAt)/timing.bite*Math.PI):0;
   frame.apple.bitten=elapsed>=biteAt+timing.bite*.5;
   if(elapsed>=returnAt){frame.apple.x=snake.head.x+11;frame.apple.y=snake.head.y-2;}
   snake.opacity=elapsed>=hideAt?1-smooth((elapsed-hideAt)/timing.hide):smooth((elapsed-snakeAt)/.15);
   // Follow the head's previous positions so the tail naturally trails the climb.
   for(let i=0;i<=22;i++){
    const p=story.snakePoint(elapsed-i*.032),wave=reducedMotion?0:Math.sin(elapsed*10-i*.55)*Math.sin(i/22*Math.PI)*3;
    snake.points.push({x:p.x+wave,y:p.y});
   }
  }
  return frame;
 };
 return story;
}
function createStarMotion(){return {angle:0,length:0,restLength:0,angularVelocity:0,lengthVelocity:0,dragging:false,lastDragAt:null};}
function resizeStarMotion(star,length){const ratio=star.restLength?star.length/star.restLength:1;star.restLength=length;star.length=length*ratio;}
function dragStarMotion(star,dx,dy,now){
 const angle=limit(Math.atan2(dx,-dy),-1.2,1.2),length=limit(Math.hypot(dx,dy),star.restLength*.55,star.restLength*1.65);
 if(star.lastDragAt!==null){const dt=limit(now-star.lastDragAt,1/240,.12);star.angularVelocity=blend(star.angularVelocity,limit((angle-star.angle)/dt,-3,3),.4);star.lengthVelocity=blend(star.lengthVelocity,limit((length-star.length)/dt,-star.restLength*4,star.restLength*4),.4);}
 star.angle=angle;star.length=length;star.dragging=true;star.lastDragAt=now;
}
function releaseStarMotion(star){star.dragging=false;star.lastDragAt=null;}
function stepStarMotion(star,dt,now,phase,reducedMotion){
 if(star.dragging)return;
 if(reducedMotion){star.angle=0;star.length=star.restLength;star.angularVelocity=star.lengthVelocity=0;return;}
 // Small substeps keep release motion stable after a slow tablet frame.
 let remaining=limit(dt,0,.12);
 while(remaining>0){const step=Math.min(remaining,1/120),target=Math.sin(now*.65+phase)*.012;
  star.angularVelocity+=(-9*(star.angle-target)-3.7*star.angularVelocity)*step;
  star.angle=limit(star.angle+star.angularVelocity*step,-1.3,1.3);
  star.lengthVelocity+=(-35*(star.length-star.restLength)-10*star.lengthVelocity)*step;
  star.length=limit(star.length+star.lengthVelocity*step,star.restLength*.45,star.restLength*1.8);
  remaining-=step;
 }
}

function createTreePainter(){
 const trunk=new Path2D('M295 334 291 246M291 285 266 264M292 273 312 252');
 const canopy=new Path2D('M259 271C231 273 222 249 239 229C216 206 235 183 255 185C254 154 285 143 303 163C327 148 349 170 339 192C366 207 355 239 333 241C337 267 315 282 295 267C280 282 266 281 259 271Z');
 const branches=new Path2D('m292 244-1-38m0 23-17-14m17 0 16-16');
 const apple=new Path2D('M0-8C-8-15-16-7-13 3C-12 13-6 18 0 14C7 18 13 10 13 1C15-9 7-14 0-8Z');
 const bittenApple=new Path2D('M0-8C-6-13-13-10-13-6Q-6-8-7-1Q-1 0-6 5Q-9 12 0 14C7 18 13 10 13 1C15-9 7-14 0-8Z');
 return function paintTree(ctx,frame){
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  ctx.save();ctx.translate(295,334);ctx.rotate(frame.treeAngle);ctx.translate(-295,-334);
  ctx.strokeStyle='#796b61';ctx.lineWidth=9;ctx.stroke(trunk);
  ctx.fillStyle='#98b29b';ctx.fill(canopy);ctx.strokeStyle='#454951';ctx.lineWidth=3.2;ctx.stroke(canopy);
  ctx.strokeStyle='#687c6a';ctx.lineWidth=2.5;ctx.stroke(branches);ctx.restore();
  const snake=frame.snake;
  if(snake.visible){
   ctx.save();ctx.globalAlpha=snake.opacity;
   const points=snake.points;
   ctx.beginPath();ctx.moveTo(points[points.length-1].x,points[points.length-1].y);
   for(let i=points.length-2;i>=0;i--)ctx.lineTo(points[i].x,points[i].y);
   ctx.strokeStyle='#455746';ctx.lineWidth=11;ctx.stroke();ctx.strokeStyle='#83b66e';ctx.lineWidth=7;ctx.stroke();
   ctx.translate(snake.head.x,snake.head.y);
   ctx.fillStyle='#91bf78';ctx.strokeStyle='#455746';ctx.lineWidth=2;
   ctx.beginPath();ctx.ellipse(0,0,10,7,0,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle='#344638';ctx.beginPath();ctx.arc(1,-3,1.4,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.moveTo(4,2);ctx.lineTo(10,1+snake.mouth*2.5);ctx.stroke();
   if(snake.mouth>.15){ctx.fillStyle='#f5edd4';ctx.beginPath();ctx.moveTo(6,1);ctx.lineTo(8,1);ctx.lineTo(7,4);ctx.closePath();ctx.fill();}
   ctx.restore();
  }
  const a=frame.apple;ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.angle);
  ctx.fillStyle='#d97d74';ctx.strokeStyle='#454951';ctx.lineWidth=2.3;const shape=a.bitten?bittenApple:apple;ctx.fill(shape);ctx.stroke(shape);
  ctx.strokeStyle='#796b61';ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(0,-7);ctx.quadraticCurveTo(-1,-13,3,-17);ctx.stroke();
  ctx.fillStyle='#82a86e';ctx.strokeStyle='#53664d';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(1,-12);ctx.quadraticCurveTo(10,-21,13,-15);ctx.quadraticCurveTo(10,-9,1,-12);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#f6c2a8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-8,-3);ctx.quadraticCurveTo(-10,1,-7,5);ctx.stroke();
  ctx.restore();ctx.restore();
 };
}

const canvas=document.querySelector('#world');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const state={playing:false,muted:false};
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(0,.25,12);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.5),2));
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
const ambient=new THREE.HemisphereLight('#f9e9ff','#90b6bf',2.6);scene.add(ambient);
const sun=new THREE.DirectionalLight('#fff0d6',3.2);sun.position.set(-4,7,7);scene.add(sun);
const edge=new THREE.DirectionalLight('#d5c4f5',2);edge.position.set(4,3,-4);scene.add(edge);

// A flat night sky with paper stars suspended from fine strings.
const hangingStars=[];
function sky(){
 scene.background=new THREE.Color('#39394f');
 const background=new THREE.Group();scene.add(background);
 const configs=[[-.43,.19,.11,.2],[-.28,.31,.15,1.5],[.27,.21,.13,2.8],[.43,.36,.105,4.1]];
 for(const [x,drop,size,phase] of configs){
  const pivot=new THREE.Group();background.add(pivot);
  const shape=new THREE.Shape();const points=[];
  for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?size*.46:size;points.push(new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r,0));}
  shape.moveTo(points[0].x,points[0].y);for(const p of points.slice(1))shape.lineTo(p.x,p.y);shape.closePath();
  const star=new THREE.Group();pivot.add(star);
  star.add(new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshBasicMaterial({color:phase<2?'#f0d699':'#e5c3c6',toneMapped:false})));
  const outline=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:'#292b40',toneMapped:false}));outline.position.z=.002;star.add(outline);
  const ropeGeometry=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,-1,0)]);
  const rope=new THREE.Line(ropeGeometry,new THREE.LineBasicMaterial({color:'#b6adad',toneMapped:false}));pivot.add(rope);
  hangingStars.push({pivot,star,rope,x,drop,phase,size,motion:createStarMotion()});
 }
 return background;
}
const stars=sky();
function layoutHangingStars(){
 const depth=camera.position.z+3,h=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*depth,w=h*camera.aspect;
 for(const item of hangingStars){const length=h*item.drop;resizeStarMotion(item.motion,length);item.pivot.position.set(w*item.x,camera.position.y+h*.52,-3);item.rope.scale.y=item.motion.length;item.star.position.y=-item.motion.length;}
}
const world=new THREE.Group();world.position.y=-.55;scene.add(world);
const landscape=new THREE.Group();world.add(landscape);
// Editable vector illustration rendered as a single, unlit 2D plane.
const planetSVG="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1000 1000\" width=\"1000\" height=\"1000\">\n<defs><clipPath id=\"disc\"><circle cx=\"500\" cy=\"560\" r=\"315\"/></clipPath></defs>\n<g stroke=\"#454951\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"500\" cy=\"560\" r=\"315\" fill=\"#9ecbd0\"/>\n<g clip-path=\"url(#disc)\">\n<path d=\"M130 180H870V473C816 457 795 491 746 470S684 434 632 452S553 437 506 454S419 430 369 459S283 451 240 474S181 480 130 489Z\" fill=\"#f2dcaf\" stroke=\"none\"/>\n<path d=\"M130 180H870V454C819 438 792 469 750 448S681 415 631 432S553 417 504 434S418 410 368 439S285 431 240 454S180 460 130 469Z\" fill=\"#b5c99b\" stroke=\"none\"/>\n<path d=\"M199 468C237 471 247 446 278 454M326 457C355 461 366 440 395 439M431 436C465 438 480 445 509 435M582 438C617 447 625 430 652 429M730 446C761 455 785 473 811 456\" fill=\"none\" stroke=\"#454951\" stroke-width=\"2.5\"/>\n<g fill=\"none\" stroke=\"#e1eee4\" stroke-width=\"4\">\n<path d=\"M224 561Q263 575 300 562M331 604Q388 621 438 605M591 547Q634 559 677 550M704 630Q741 644 778 630M248 692Q296 709 345 698M455 728Q501 740 546 728M572 801Q610 808 641 796M378 827Q406 835 430 829\"/>\n</g>\n<path d=\"M686 350Q658 398 578 431\" fill=\"none\" stroke=\"#efdcba\" stroke-width=\"27\"/>\n<g stroke=\"#839a74\" stroke-width=\"2.5\" fill=\"none\"><path d=\"m264 417 3-10 5 8m146-42 4-9 4 10m203-9 4-9 5 11m97 47 4-8 4 9m-236 7 3-9 4 9\"/></g>\n</g>\n<circle cx=\"500\" cy=\"560\" r=\"315\" fill=\"none\"/>\n<!-- Simple, deliberately asymmetric tree silhouettes. -->\n<path d=\"M227 397 225 329\" stroke=\"#796b61\" stroke-width=\"7\"/>\n<path d=\"M220 341C198 349 181 327 194 310C178 292 191 273 208 275C212 252 240 255 244 273C266 271 276 296 261 307C274 329 252 349 237 339Z\" fill=\"#c5d1ae\"/>\n<!-- Cottage: drawn walls, wonky roof, one warm window. -->\n<path d=\"M645 287 648 350Q685 360 724 347L726 285Z\" fill=\"#f4e4c6\"/>\n<path d=\"M633 290Q639 261 665 243Q690 218 711 244Q739 258 744 286Q718 299 691 290Q661 303 633 290Z\" fill=\"#d49ba5\"/>\n<path d=\"M674 354V327Q674 306 691 308Q704 310 703 328V354\" fill=\"#ad9683\"/>\n<circle cx=\"696\" cy=\"332\" r=\"2\" fill=\"#f8e5bd\" stroke=\"none\"/>\n<rect x=\"711\" y=\"309\" width=\"14\" height=\"17\" rx=\"5\" fill=\"#f1ce7f\" stroke-width=\"2.5\"/>\n<path d=\"M648 260 647 235 658 233 660 249\" fill=\"#dcc9b0\"/>\n<path d=\"m667 273 8-4m31-17 7 5\" fill=\"none\" stroke=\"#f2c5c4\" stroke-width=\"5\"/>\n<g fill=\"#f5ead1\" stroke-width=\"2.5\">\n<path d=\"M632 379q12-7 18-1q-5 7-17 5Z\"/><path d=\"M611 398q12-8 18-1q-3 7-17 6Z\"/><path d=\"M587 415q11-6 17 0q-5 7-17 4Z\"/>\n</g>\n<ellipse cx=\"500\" cy=\"247\" rx=\"48\" ry=\"7\" fill=\"#677461\" opacity=\".16\" stroke=\"none\"/>\n<g transform=\"translate(350 371)\" stroke-width=\"2\"><path d=\"M0 2V19m0-7q-9-8-11-2q1 6 11 4\" fill=\"#98b292\" stroke=\"#71866d\"/><path d=\"M0-5C-10-17-19-4-9 1C-21 10-8 20 0 9C9 20 21 7 10 1C20-8 8-17 0-5Z\" fill=\"#f5e9cf\"/><circle r=\"4\" cy=\"2\" fill=\"#d8b56b\" stroke=\"none\"/></g><g transform=\"translate(373 390)\" stroke-width=\"2\"><path d=\"M0 2V19m0-7q-9-8-11-2q1 6 11 4\" fill=\"#98b292\" stroke=\"#71866d\"/><path d=\"M0-5C-10-17-19-4-9 1C-21 10-8 20 0 9C9 20 21 7 10 1C20-8 8-17 0-5Z\" fill=\"#e8b0b6\"/><circle r=\"4\" cy=\"2\" fill=\"#d8b56b\" stroke=\"none\"/></g><g transform=\"translate(284 419)\" stroke-width=\"2\"><path d=\"M0 2V19m0-7q-9-8-11-2q1 6 11 4\" fill=\"#98b292\" stroke=\"#71866d\"/><path d=\"M0-5C-10-17-19-4-9 1C-21 10-8 20 0 9C9 20 21 7 10 1C20-8 8-17 0-5Z\" fill=\"#efd18a\"/><circle r=\"4\" cy=\"2\" fill=\"#d8b56b\" stroke=\"none\"/></g><g transform=\"translate(548 393)\" stroke-width=\"2\"><path d=\"M0 2V19m0-7q-9-8-11-2q1 6 11 4\" fill=\"#98b292\" stroke=\"#71866d\"/><path d=\"M0-5C-10-17-19-4-9 1C-21 10-8 20 0 9C9 20 21 7 10 1C20-8 8-17 0-5Z\" fill=\"#f5e9cf\"/><circle r=\"4\" cy=\"2\" fill=\"#d8b56b\" stroke=\"none\"/></g><g transform=\"translate(738 389)\" stroke-width=\"2\"><path d=\"M0 2V19m0-7q-9-8-11-2q1 6 11 4\" fill=\"#98b292\" stroke=\"#71866d\"/><path d=\"M0-5C-10-17-19-4-9 1C-21 10-8 20 0 9C9 20 21 7 10 1C20-8 8-17 0-5Z\" fill=\"#e8b0b6\"/><circle r=\"4\" cy=\"2\" fill=\"#d8b56b\" stroke=\"none\"/></g><g transform=\"translate(754 414)\" stroke-width=\"2\"><path d=\"M0 2V19m0-7q-9-8-11-2q1 6 11 4\" fill=\"#98b292\" stroke=\"#71866d\"/><path d=\"M0-5C-10-17-19-4-9 1C-21 10-8 20 0 9C9 20 21 7 10 1C20-8 8-17 0-5Z\" fill=\"#f5e9cf\"/><circle r=\"4\" cy=\"2\" fill=\"#d8b56b\" stroke=\"none\"/></g>\n</g></svg>";
const planetTexture=new THREE.TextureLoader().load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(planetSVG));
planetTexture.colorSpace=THREE.SRGBColorSpace;
const planet=new THREE.Mesh(new THREE.PlaneGeometry(1000/180,1000/180),new THREE.MeshBasicMaterial({map:planetTexture,transparent:true,toneMapped:false,side:THREE.DoubleSide}));
planet.position.set(0,60/180,0);landscape.add(planet);

const birthdayCharacter=createBirthdayCharacter();
const character=birthdayCharacter.root;character.position.set(0,1.65,.3);landscape.add(character);

// Pose once, then leave every character transform untouched until a squeeze.
birthdayCharacter.update({time:0,singing:false,volume:0,mode:'peek',phase:0,fade:0,motion:0});
const seatedPose=[];
character.traverse(part=>seatedPose.push({part,position:part.position.clone(),quaternion:part.quaternion.clone(),scale:part.scale.clone(),visible:part.visible}));
function restoreSeatedPose(){for(const pose of seatedPose){pose.part.position.copy(pose.position);pose.part.quaternion.copy(pose.quaternion);pose.part.scale.copy(pose.scale);pose.part.visible=pose.visible;}}
let squeezeUntil=0,wasSqueezing=false;
function squeezeCharacter(){restoreSeatedPose();birthdayCharacter.squeeze();squeezeUntil=performance.now()/1000+1.4;}

// The interactive tree is a crisp 2D canvas layer above the planet illustration.
const treeStory=createTreeStory(),paintTree=createTreePainter();
const treeCanvas=document.createElement('canvas');treeCanvas.width=512;treeCanvas.height=640;
const treeContext=treeCanvas.getContext('2d');
const treeTexture=new THREE.CanvasTexture(treeCanvas);treeTexture.colorSpace=THREE.SRGBColorSpace;
const treeLayer=new THREE.Mesh(new THREE.PlaneGeometry(256/180,320/180),new THREE.MeshBasicMaterial({map:treeTexture,transparent:true,toneMapped:false,side:THREE.DoubleSide}));
treeLayer.position.set((298-500)/180,(560-280)/180,.025);landscape.add(treeLayer);
let previousInteractionTime=null,treeWasBusy=true;
function redrawTree(frame){treeContext.setTransform(1,0,0,1,0,0);treeContext.clearRect(0,0,512,640);treeContext.setTransform(2,0,0,2,-340,-240);paintTree(treeContext,frame);treeTexture.needsUpdate=true;}
redrawTree(treeStory.sample(0,reduced));
function updateInteractions(t){
 const dt=previousInteractionTime===null?1/60:t-previousInteractionTime;previousInteractionTime=t;
 for(const item of hangingStars){stepStarMotion(item.motion,dt,t,item.phase,reduced);item.pivot.rotation.z=item.motion.angle;item.rope.scale.y=item.motion.length;item.star.position.y=-item.motion.length;}
 const frame=treeStory.sample(t,reduced);
 if(frame.busy||treeWasBusy)redrawTree(frame);treeWasBusy=frame.busy;
 canvas.dataset.treeAction=frame.phase;
}
// Pointer Events cover fingers, tablet pens, and a mouse. Each star owns its pointer.
canvas.style.touchAction='none';canvas.style.userSelect='none';
if(canvas.tabIndex<0)canvas.tabIndex=0;
const pointerGestures=new Map();
function pointerInScene(event,z){const b=canvas.getBoundingClientRect(),h=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*(camera.position.z-z);return {x:camera.position.x+((event.clientX-b.left)/b.width-.5)*h*camera.aspect,y:camera.position.y+(.5-(event.clientY-b.top)/b.height)*h};}
function pointerInArt(event){const p=pointerInScene(event,.025*world.scale.x);return {x:500+(p.x-world.position.x)/world.scale.x*180,y:560-(p.y-world.position.y)/world.scale.y*180};}
function isTreePoint(p){return ((p.x-292)/76)**2+((p.y-233)/91)**2<1||(p.x>277&&p.x<311&&p.y>240&&p.y<350);}
function illustrationCovers(p){return (p.x-500)**2+(p.y-560)**2<315**2||(p.x>185&&p.x<276&&p.y>258&&p.y<400)||(p.x>625&&p.x<750&&p.y>220&&p.y<358);}
function pickStar(event){
 const p=pointerInScene(event,-3),b=canvas.getBoundingClientRect(),h=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*(camera.position.z+3),pixel=h/b.height;
 let nearest=null,best=Infinity;
 for(const item of hangingStars){if(item.motion.dragging)continue;const a=item.motion.angle,l=item.motion.length,x=item.pivot.position.x+Math.sin(a)*l,y=item.pivot.position.y-Math.cos(a)*l,d=Math.hypot(p.x-x,p.y-y),radius=Math.max(26*pixel,item.size+10*pixel);if(d<radius&&d<best){nearest={item,offsetX:x-p.x,offsetY:y-p.y};best=d;}}
 return nearest;
}
function stopPointer(event,activate){
 const gesture=pointerGestures.get(event.pointerId);if(!gesture)return;
 pointerGestures.delete(event.pointerId);
 if(gesture.type==='star')releaseStarMotion(gesture.item.motion);
 else if(activate&&Math.hypot(event.clientX-gesture.x,event.clientY-gesture.y)<12){
  if(gesture.type==='tree')treeStory.trigger(performance.now()/1000);
  else if(gesture.type==='character'){squeezeCharacter();document.querySelector('#lyrics').textContent='Squish!';}
 }
 if(canvas.hasPointerCapture?.(event.pointerId))canvas.releasePointerCapture(event.pointerId);
}
canvas.addEventListener('pointerdown',event=>{
 if(event.pointerType==='mouse'&&event.button!==0)return;
 const art=pointerInArt(event);let gesture;
 if(hitsCharacter(event))gesture={type:'character'};
 else if(isTreePoint(art))gesture={type:'tree'};
 else if(!illustrationCovers(art)){const picked=pickStar(event);if(picked){gesture={type:'star',...picked};picked.item.motion.dragging=true;picked.item.motion.lastDragAt=null;}}
 if(!gesture)return;
 gesture.x=event.clientX;gesture.y=event.clientY;pointerGestures.set(event.pointerId,gesture);
 canvas.setPointerCapture(event.pointerId);event.preventDefault();
});
canvas.addEventListener('pointermove',event=>{
 const gesture=pointerGestures.get(event.pointerId);if(!gesture||gesture.type!=='star')return;
 const p=pointerInScene(event,-3),item=gesture.item;
 dragStarMotion(item.motion,p.x+gesture.offsetX-item.pivot.position.x,p.y+gesture.offsetY-item.pivot.position.y,performance.now()/1000);
 event.preventDefault();
});
canvas.addEventListener('pointerup',event=>stopPointer(event,true));
canvas.addEventListener('pointercancel',event=>stopPointer(event,false));
canvas.addEventListener('lostpointercapture',event=>stopPointer(event,false));
addEventListener('blur',()=>{for(const [id,gesture] of pointerGestures){if(gesture.type==='star')releaseStarMotion(gesture.item.motion);if(canvas.hasPointerCapture?.(id))canvas.releasePointerCapture(id);}pointerGestures.clear();});

let width=innerWidth,height=innerHeight;
function resize(){width=innerWidth;height=innerHeight;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();const h=2*Math.tan(THREE.MathUtils.degToRad(18))*12,w=h*camera.aspect;world.scale.setScalar(Math.min(1.04,w/4.8,h/6.7));world.position.y=-.55;layoutHangingStars();}
resize();addEventListener('resize',resize);
// A complete CC0 vocal-and-ukulele performance, gently pitched into a tiny voice.
let audio,master,analyser,recording,source,offset=0,startAt=0,loading=false,musicReady;
const rate=1.28;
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
function pause(){if(!state.playing)return;offset=Math.min(recording.duration,offset+(audio.currentTime-startAt)*rate);state.playing=false;source.onended=null;source.stop();$('notes').replaceChildren();updateControls();}
$('sing').addEventListener('click',async()=>{if(loading)return;if(state.playing){pause();return;}loading=true;$('sing-label').textContent='One moment…';try{await loadMusic();if(offset>=recording.duration)offset=0;play();}catch(e){console.error(e);$('sing-label').textContent='Try music again';}finally{loading=false;}});
$('sound').addEventListener('click',()=>{state.muted=!state.muted;document.body.classList.toggle('muted-audio',state.muted);$('sound').classList.toggle('muted',state.muted);$('sound').setAttribute('aria-label',state.muted?'Unmute sound':'Mute sound');$('sound').setAttribute('aria-pressed',String(state.muted));if(master)master.gain.setTargetAtTime(state.muted?0:.8,audio.currentTime,.08);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
let lastNote=0,lastFrame=0;
function note(now){if(now-lastNote<.55)return;lastNote=now;const n=document.createElement('span');n.className='music-note';n.textContent=Math.random()>.5?'♪':'♫';n.style.setProperty('--drift',(Math.random()*90-45)+'px');$('notes').append(n);setTimeout(()=>n.remove(),2700);}
function animate(now){requestAnimationFrame(animate);if(document.hidden||now-lastFrame<(width<700?28:19))return;lastFrame=now;const t=now/1000,singing=state.playing&&!state.muted;
 if(singing)note(t);
 const squeezing=t<squeezeUntil;
 if(squeezing){birthdayCharacter.update({time:t,singing:false,volume:0,mode:'peek',phase:0,fade:0,motion:0});}
 else if(wasSqueezing){restoreSeatedPose();}
 wasSqueezing=squeezing;
 canvas.dataset.characterAction=squeezing?'squeeze':'sitting';
 updateInteractions(t);
 if(state.playing){const seconds=(offset+(audio.currentTime-startAt)*rate)/rate;$('time').textContent=Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');}
 renderer.render(scene,camera);
}
requestAnimationFrame(animate);

// Click/tap the seated character, or press Space/Enter, to squeeze.
const hitRay=new THREE.Raycaster(),hitPoint=new THREE.Vector2();
function hitsCharacter(event){const bounds=canvas.getBoundingClientRect();hitPoint.set((event.clientX-bounds.left)/bounds.width*2-1,-(event.clientY-bounds.top)/bounds.height*2+1);hitRay.setFromCamera(hitPoint,camera);const hit=hitRay.intersectObject(landscape,true).find(h=>!h.object.material?.transparent);if(!hit)return false;let part=hit.object;while(part){if(part===character)return true;part=part.parent;}return false;}
canvas.setAttribute('aria-label','Birthday scene. Drag the hanging stars. Tap the apple tree or press T to shake it. Tap the seated character, or press Space or Enter, to squeeze.');
canvas.addEventListener('keydown',event=>{if(event.repeat)return;if(event.code==='KeyT'){event.preventDefault();treeStory.trigger(performance.now()/1000);}else if(event.code==='Space'||event.code==='Enter'){event.preventDefault();squeezeCharacter();}});
