import * as THREE from './vendor/three.module.js';

// Your original kuru() primitives are preserved below. Only the leg position,
// arm pose, birthday colour mapping, hat and animation have been added.
// The p5-style drawing adapter keeps the original dimensions and transforms.
export const birthdayColors={skin:'#ffefe5',hair:'#a4909b',eye:'#5b34ad',eyeLight:'#eda9e7',outfit:'#292435',trim:'#ebcf99',pink:'#edb0c4',yellow:'#f1d58f',blue:'#a6cedc'};
export function createBirthdayCharacter(){
 const root=new THREE.Group();root.name='original-kuru-seated';
 const model=new THREE.Group();model.scale.set(.008,-.008,.008);model.position.y=.48;root.add(model);
 const parts={};for(const name of ['head','body','leftArm','rightArm','legs']){parts[name]=new THREE.Group();model.add(parts[name]);}
 let parent=parts.head,transform=new THREE.Matrix4(),paint='#ffffff',outlined=true;const stack=[];
 const colorMap={}; // Preserve every original clothing colour. Only the added hat uses birthday colours.
 const materials=new Map();
 function material(color){color=colorMap[color]||color;if(!materials.has(color))materials.set(color,new THREE.MeshBasicMaterial({color}));return materials.get(color);}
 function selectPart(name){parent=parts[name];}
 function push(){stack.push({transform:transform.clone(),paint,outlined});}
 function pop(){({transform,paint,outlined}=stack.pop());}
 function translate(x,y,z=0){transform.multiply(new THREE.Matrix4().makeTranslation(x,y,z));}
 function rotate(degrees){transform.multiply(new THREE.Matrix4().makeRotationZ(degrees*Math.PI/180));}
 function rotateX(degrees){transform.multiply(new THREE.Matrix4().makeRotationX(degrees*Math.PI/180));}
 function rotateY(degrees){transform.multiply(new THREE.Matrix4().makeRotationY(degrees*Math.PI/180));}
 function fill(color){paint=typeof color==='number'?(color===0?'#000000':'#ffffff'):color;}
 function noStroke(){outlined=false;}
 function stroke(){outlined=true;}
 function primitive(geometry){const shape=new THREE.Mesh(geometry,material(paint));shape.matrix.copy(transform);shape.matrixAutoUpdate=false;parent.add(shape);if(outlined){const edges=new THREE.LineSegments(new THREE.EdgesGeometry(geometry,20),new THREE.LineBasicMaterial({color:'#292435'}));shape.add(edges);}return shape;}
 function sphere(r){primitive(new THREE.SphereGeometry(r,24,16));}
 function ellipsoid(x,y,z){const geometry=new THREE.SphereGeometry(1,24,16);geometry.scale(x,y,z);primitive(geometry);}
 function box(w,h=w,d=w){primitive(new THREE.BoxGeometry(w,h,d));}
 function cylinder(r,h){primitive(new THREE.CylinderGeometry(r,r,h,24));}
 function cone(r,h){const geometry=new THREE.ConeGeometry(r,h,24);geometry.rotateZ(Math.PI);primitive(geometry);}
 function plane(w,h){primitive(new THREE.PlaneGeometry(w,h));}
 function torus(r,tube){primitive(new THREE.TorusGeometry(r,tube,12,24));}
function drawOriginalKuru() {
        selectPart('head');
        // Draw head
        push();
        noStroke();
        fill("#ffefe5");
        translate(0, -40, 0);
        sphere(40); // Head
        pop();
      
        push();
        translate(0, -15, 32);
        fill(0);
        noStroke();
        plane(5,0.4);
        pop();
      
        push();
        noStroke();
        translate(-15, -30, 35);
        fill("#eda9e7");
        cylinder(5,10);
        pop();
      
        push();
        noStroke();
        translate(-15, -32, 35);
        fill("#5b34ad");
        cylinder(5.1,6);
        pop();
      
        push();
        noStroke();
        translate(15, -30, 35);
        fill("#eda9e7");
        cylinder(5,10);
        pop();
      
        push();
        noStroke();
        translate(15, -32, 35);
        fill("#5b34ad");
        cylinder(5.1,6);
        pop();
      
        push();
        noStroke();
        translate(-25, -32, 30);
        fill("#a4909b");
        cone(5,50);
        pop();
      
        push();
        noStroke();
        translate(25, -32, 30);
        fill("#a4909b");
        cone(5,50);
        pop();
      
        push();
        noStroke();
        translate(0, -50, 0);
        fill("#a4909b");
        ellipsoid(40,30,50);
        pop();
      
        push();
        noStroke();
        translate(30, -40, 0);
        fill("#a4909b");
        ellipsoid(10,30,30);
        pop();
      
        push();
        noStroke();
        translate(-30, -40, 0);
        fill("#a4909b");
        ellipsoid(10,30,30);
        pop();
      
        
        push();
        noStroke();
        translate(0, -20, -30);
        fill("#a4909b");
        ellipsoid(40,60,20);
        pop();
      
        selectPart('body');
        // Draw body
        push();
        fill("#f7f7f7");
        translate(0, 30, 0);
        box(50, 60, 30); // Body
        pop();
      
        push();
        noStroke();
        fill("#292435");
        translate(-15, 30, 0);
        rotate(10);
        cylinder(18,60);
        pop();
      
        push();
        noStroke();
        fill("#292435");
        translate(15, 30, 0);
        rotate(-10);
        cylinder(18,60);
        pop();
      
        push();
        translate(-10, 5,0);
        rotate(20);
        stroke(0);
        fill("#ebcf99");
        box(20,2,40);
        pop();
      
        push();
        translate(10, 5,0);
        rotate(-20);
        stroke(0);
        fill("#ebcf99");
        box(20,2,40);
        pop();
      
        push();
        stroke(0);
        rotate(30);
        translate(5,15,15);
        fill("#ebcf99");
        box(10,5,10);
        pop();
      
        push();
        stroke(0);
        rotate(-30);
        translate(-5,15,15);
        fill("#ebcf99");
        box(10,5,10);
        pop();
      
        push();
        rotate(40);
        noStroke();
        translate(20,10,15);
        fill("#5245d5");
        box(10,5,10);
        pop();
      
        push();
        rotate(60);
        noStroke();
        translate(21,6,15);
        fill("#5245d5");
        box(10,5,10);
        pop();
      
        push();
        rotate(90);
        noStroke();
        translate(21,0,15);
        fill("#5245d5");
        box(10,5,10);
        pop();
      
        push();
        rotate(90);
        noStroke();
        translate(25,-5,15);
        fill("#b17ee7");
        box(10,5,10);
        pop();
      
        push();
        rotate(90);
        noStroke();
        translate(35,0,15);
        fill("#b17ee7");
        box(10,5,10);
        pop();
      
        push();
        noStroke();
        translate(-20,35,0);
        rotateX(90);
        rotateY(-45);
        fill("#ebcf99");
        torus(30,2);
        pop();
      
        push();
        noStroke();
        translate(20,35,0);
        rotateX(90);
        rotateY(45);
        fill("#ebcf99");
        torus(30,2);
        pop();
      
      
        selectPart('leftArm');
        // Draw arms
        push();
        fill("#ffefe5");
        translate(-35, 10, 0);
        box(60, 10, 10); // Left arm
        pop();
      
        push();
        fill("#f7f7f7");
        translate(-35, 11, 0);
        box(30, 20, 20);
        pop();
      
        push();
        fill("#292435");
        translate(-35, 11, 0);
        box(24, 22, 22);
        pop();
      
        selectPart('rightArm');
        push();
        fill("#ffefe5");
        translate(35, 10, 0);
        box(60, 10, 10); // Right arm
        pop();
      
        push();
        fill("#f7f7f7");
        translate(35, 11, 0);
        box(30, 20, 20);
        pop();
      
        push();
        fill("#292435");
        translate(35, 11, 0);
        box(24, 22, 22);
        pop();
      
        selectPart('legs');
        // Draw legs
        push();
        fill("#ffefe5");
        translate(-15, 50, 25);
        box(20, 20, 20); // Left leg
        pop();
      
        push();
        fill("#ffefe5");
        translate(15, 50, 25);
        box(20, 20, 20); // Right leg
        pop();
      }
 drawOriginalKuru();
 // Pivoting whole original sections changes the pose without altering their shapes.
 function pivot(part,x,y,z){const p=new THREE.Group();p.position.set(x,y,z);model.add(p);p.add(part);part.position.set(-x,-y,-z);return p;}
 const head=pivot(parts.head,0,-40,0),leftArm=pivot(parts.leftArm,-25,10,0),rightArm=pivot(parts.rightArm,25,10,0),legs=pivot(parts.legs,0,50,0);
 const hat=new THREE.Group();hat.position.set(3,-41,0);hat.rotation.z=.14;head.add(hat);
 function hatBand(geometry,color,y){const p=new THREE.Mesh(geometry,material(color));p.position.y=y;hat.add(p);return p;}
 // In p5 coordinates negative Y is up; the larger rim is at the bottom.
 hatBand(new THREE.CylinderGeometry(22,15,17,24),birthdayColors.pink,-8.5);
 hatBand(new THREE.CylinderGeometry(15,7.5,17,24),birthdayColors.yellow,-25.5);
 const tipGeometry=new THREE.ConeGeometry(7.5,17,24);tipGeometry.rotateZ(Math.PI);hatBand(tipGeometry,birthdayColors.blue,-42.5);
 hatBand(new THREE.SphereGeometry(4,16,12),'#fff5e9',-54);
 const eyeMeshes=parts.head.children.filter(p=>p.geometry?.type==='CylinderGeometry');
 const originalMouth=parts.head.children.find(p=>p.geometry?.type==='PlaneGeometry');
 const singingMouth=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),material('#372c42'));singingMouth.position.set(0,25,32);singingMouth.scale.set(2.5,3,1);head.add(singingMouth);singingMouth.visible=false;
 let tapAt=-100;
 function squeeze(now=performance.now()/1000){tapAt=now;}
 function update({time,singing,volume=0,mode='peek',phase=0,fade=1,motion=1}){
  const age=time-tapAt;const tapped=age>=0&&age<1.2;
  const tap=tapped?Math.exp(-age*5)*Math.sin(age*18)*.7:0;
  const beat=singing?Math.pow((1+Math.sin(time*9.4))/2,2)*.18+Math.min(volume*.35,.08):0;
  const squash=THREE.MathUtils.clamp((tap+beat)*motion,-.12,.5);
  root.scale.set(1+squash*.62,1-squash,1+squash*.32);root.rotation.z=Math.sin(time*1.5)*.02*motion;
  head.rotation.set(0,Math.sin(time*.45)*.04,0);leftArm.rotation.set(0,0,-1.05);rightArm.rotation.set(0,0,1.05);legs.rotation.x=0;
  hat.rotation.z=.14+Math.sin(time*3)*.025*motion;
  const blink=Math.sin(time*.65)>.996;eyeMeshes.forEach(eye=>{eye.scale.y=blink?.1:1;});
  singingMouth.visible=singing;originalMouth.visible=!singing;singingMouth.scale.y=1.5+Math.min(volume*18,4);
  if(singing){leftArm.rotation.z=-.6+Math.sin(time*4.7)*.14*motion;rightArm.rotation.z=.6-Math.sin(time*4.7)*.14*motion;head.rotation.z=Math.sin(time*4.7)*.035*motion;}
  else{
   if(mode==='snack'){leftArm.rotation.set(-1.1*fade,0,-1.05+.8*fade);head.rotation.x=-.12*fade;singingMouth.visible=true;originalMouth.visible=false;singingMouth.scale.y=1+Math.abs(Math.sin(phase*8));}
   if(mode==='feather'){head.rotation.y=Math.sin(phase*.85)*.3*fade;rightArm.rotation.z=1.05-1.5*fade+Math.sin(phase*3)*.15*fade*motion;}
   if(mode==='wave'||mode==='wiggle'){rightArm.rotation.z=1.05-2.3*fade+Math.sin(phase*6)*.23*fade*motion;head.rotation.z=.08*fade;}
   if(mode==='stretch'){leftArm.rotation.z=-1.05+2.2*fade;rightArm.rotation.z=1.05-2.2*fade;head.rotation.x=.1*fade;}
   if(mode==='peek')head.rotation.y=Math.sin(phase*.8)*.28*fade;
   if(mode==='kick')legs.rotation.x=Math.sin(phase*4)*.2*fade*motion;
  }
  return {squash,tapped};
 }
 return {root,head,arms:[leftArm,rightArm],legs:[legs],squeeze,update};
}
