import * as THREE from './vendor/three.module.js';

// Your exact updated SVG, rendered as a flat 2D character in the existing scene.
export const birthdayColors={skin:'#ffefe5',hair:'#a4909b',eye:'#5b34ad',eyeLight:'#eda9e7',outfit:'#292435',trim:'#ebcf99',pink:'#edb0c4',yellow:'#f1d58f',blue:'#a6cedc'};
const characterSVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-54 -144 108 210" width="108" height="210" aria-hidden="true">
            <!-- Back hair -->
            <ellipse cx="0" cy="-20" rx="40" ry="60" fill="#a4909b" stroke="#514550" stroke-width="1.2" />

            <!-- Head -->
            <circle cx="0" cy="-35" r="35" fill="#ffefe5" stroke="#514550" stroke-width="1" />

            <!-- Curved, tapered side hair -->
            <g fill="#a4909b" stroke="#514550" stroke-width="1.2" stroke-linejoin="round">
                <!-- Left side lock -->
                <path d="
    M -34 -66
    C -43 -51, -41 -26, -31 -10
    Q -27 -4, -25 0
    C -25 -17, -28 -34, -21 -53
    Q -25 -64, -34 -66 Z
  " />

                <!-- Right side lock -->
                <path d="
    M 34 -66
    C 43 -51, 41 -26, 31 -10
    Q 27 -4, 25 0
    C 25 -17, 28 -34, 21 -53
    Q 25 -64, 34 -66 Z
  " />

                <!-- Middle fringe -->
                <path d="
    M -40 -40
    C -40 -87, 40 -87, 40 -40
    Q 32 -45, 21 -42
    Q 12 -39, 7 -48
    Q -3 -36, -15 -41
    Q -30 -37, -40 -60 Z
  " />
            </g>

            <!-- Fine strands -->
            <g fill="none" stroke="#796773" stroke-width=".8" stroke-linecap="round">
                <path d="M -35 -45 Q -36 -26 -29 -12" />
                <path d="M 35 -45 Q 36 -26 29 -12" />
            </g>

            <!-- Original body -->
            <rect x="-25" y="0" width="50" height="60" fill="#f7f7f7" stroke="#292435" stroke-width=".65" />

            <g fill="#292435">
                <rect x="-18" y="-30" width="36" height="60" transform="translate(-15 30) rotate(10)" />
                <rect x="-18" y="-30" width="36" height="60" transform="translate(15 30) rotate(-10)" />
            </g>

            <!-- Collar -->
            <g fill="#ebcf99" stroke="#292435" stroke-width=".65">
                <rect x="-10" y="-1" width="20" height="2" transform="translate(-10 5) rotate(20)" />
                <rect x="-10" y="-1" width="20" height="2" transform="translate(10 5) rotate(-20)" />
            </g>

            <!-- Gold decorations -->
            <g fill="none" stroke="#ebcf99" stroke-width="4" stroke-linecap="round">
                <path d="M-41.213 56.213 L1.213 13.787" />
                <path d="M-1.213 13.787 L41.213 56.213" />
            </g>

            <!-- Left arm: original pose, shorter hands -->
            <g transform="translate(-25 10) rotate(-60.1606) translate(25 -10)" stroke="#292435" stroke-width=".65">
                <rect x="-57" y="5" width="24" height="10" fill="#ffefe5" />
                <rect x="-50" y="1" width="30" height="20" fill="#f7f7f7" />
                <rect x="-47" y="0" width="24" height="22" fill="#292435" />
            </g>

            <!-- Right arm -->
            <g transform="translate(25 10) rotate(60.1606) translate(-25 -10)" stroke="#292435" stroke-width=".65">
                <rect x="33" y="5" width="24" height="10" fill="#ffefe5" />
                <rect x="20" y="1" width="30" height="20" fill="#f7f7f7" />
                <rect x="23" y="0" width="24" height="22" fill="#292435" />
            </g>

            <!-- Hat with outline -->
            <g transform="translate(8 -77) rotate(8.0214)" stroke="#514550" stroke-width="1.2" stroke-linejoin="round">
                <path d="M-15-17 H15 L22 0 H-22 Z" fill="#edb0c4" />
                <path d="M-7.5-34 H7.5 L15-17 H-15 Z" fill="#f1d58f" />
                <path d="M0-51 L7.5-34 H-7.5 Z" fill="#a6cedc" />
                <circle cx="0" cy="-54" r="4" fill="#fff5e9" />
            </g>

            <!-- Original chest details -->
            <g fill="#ebcf99" stroke="#292435" stroke-width=".65">
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(30) translate(5 15)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(-30) translate(-5 15)" />
            </g>

            <g fill="#5245d5">
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(40) translate(20 10)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(60) translate(21 6)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(90) translate(21 0)" />
            </g>

            <g fill="#b17ee7">
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(90) translate(25 -5)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(90) translate(35 0)" />
            </g>

            <!-- Seated legs -->
            <g fill="#ffefe5" stroke="#292435" stroke-width=".65">
                <rect x="-25" y="40" width="20" height="20" />
                <rect x="5" y="40" width="20" height="20" />
            </g>

            <!-- Original side hair -->
            <g fill="#a4909b">
                <path d="M-25-57 L-20-7 H-30 Z" />
                <path d="M25-57 L30-7 H20 Z" />
            </g>

            <!-- Slight smile -->
            <path d="M -3 -11 Q 0 -9 3 -11" fill="none" stroke="#000" stroke-width=".7" stroke-linecap="round" />

            <!-- Original purple eyes -->
            <g fill="#eda9e7">
                <rect x="-20" y="-35" width="10" height="10" />
                <rect x="10" y="-35" width="10" height="10" />
            </g>

            <g fill="#5b34ad">
                <rect x="-20.1" y="-35" width="10.2" height="6" />
                <rect x="9.9" y="-35" width="10.2" height="6" />
            </g>
        </svg>`;
// Squeezing is an explicit interaction, so it still works when idle motion is zero.
function characterSqueezeFrame(time,tapAt){
 const age=time-tapAt,tapped=age>=0&&age<1.05;
 const squash=tapped?Math.max(-.075,Math.min(.26,Math.exp(-age*5.8)*Math.sin(age*17)*.32)):0;
 return {squash,tapped,x:1+squash*.55,y:1-squash};
}

export function createBirthdayCharacter() {
  const root=new THREE.Group();root.name='kuru-seated-2d';
  let mask=null,tapAt=-Infinity;
  const texture=new THREE.TextureLoader().load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(characterSVG),loaded=>{
    const canvas=document.createElement('canvas');canvas.width=648;canvas.height=1260;
    const context=canvas.getContext('2d',{willReadFrequently:true});
    context.drawImage(loaded.image,0,0,canvas.width,canvas.height);
    mask={width:canvas.width,height:canvas.height,data:context.getImageData(0,0,canvas.width,canvas.height).data};
  });
  texture.colorSpace=THREE.SRGBColorSpace;
  const geometry=new THREE.PlaneGeometry(108*.008,210*.008);
  const material=new THREE.MeshBasicMaterial({map:texture,alphaTest:.1,alphaToCoverage:true,transparent:false,toneMapped:false,side:THREE.DoubleSide});
  const art=new THREE.Mesh(geometry,material);art.name='updated-kuru-art';
  art.position.set(0,.48+39*.008,0);root.add(art);
  // Skip transparent margins when the scene tests taps on the character.
  const baseRaycast=art.raycast;
  art.raycast=function(raycaster,hits){
    const candidates=[];baseRaycast.call(this,raycaster,candidates);
    for(const hit of candidates){
      if(!mask||!hit.uv){hits.push(hit);continue;}
      const x=Math.max(0,Math.min(mask.width-1,Math.floor(hit.uv.x*mask.width)));
      const y=Math.max(0,Math.min(mask.height-1,Math.floor((1-hit.uv.y)*mask.height)));
      if(mask.data[(y*mask.width+x)*4+3]>=26)hits.push(hit);
    }
  };
  function squeeze(now=performance.now()/1000){tapAt=now;}
  function update({time=performance.now()/1000}={}){
    const pose=characterSqueezeFrame(time,tapAt);
    root.scale.set(pose.x,pose.y,1);root.rotation.set(0,0,0);
    return {squash:pose.squash,tapped:pose.tapped};
  }
  function dispose(){texture.dispose();geometry.dispose();material.dispose();}
  return {root,squeeze,update,dispose};
}
