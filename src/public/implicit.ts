import * as THREE from 'three'
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js'
import type { Genome } from '../engine/genome'
import { spectralLayers } from './materials'

// Field composition follows the smooth-min approach used by the MIT-licensed
// BlobWorks and three-raymarcher projects. All fields and archetypes below are original.
// https://github.com/agniiva/blobworks ; https://github.com/danielesteban/three-raymarcher
type V = [number, number, number]
const clamp = THREE.MathUtils.clamp
const mix = THREE.MathUtils.lerp
const smoothMin = (a:number,b:number,k:number) => {const h=clamp(.5+.5*(b-a)/k,0,1);return mix(b,a,h)-k*h*(1-h)}
const length = (x:number,y:number,z:number) => Math.hypot(x,y,z)
const ellipsoid = (x:number,y:number,z:number,rx:number,ry:number,rz:number) => (Math.hypot(x/rx,y/ry,z/rz)-1)*Math.min(rx,ry,rz)
const capsule = (x:number,y:number,z:number,a:V,b:V,r:number) => {const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],h=clamp(((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz),0,1);return length(x-a[0]-dx*h,y-a[1]-dy*h,z-a[2]-dz*h)-r}
const warp=(x:number,y:number,z:number,p:number):V=>[x+.075*Math.sin(5*y+3*z+p)+.035*Math.sin(11*z-4*x),y+.06*Math.sin(4*z+5*x-p),z+.075*Math.sin(5*x-3*y+p)+.03*Math.sin(13*y)]
const rng=(seed:number)=>{let s=seed>>>0;return()=>{s=(s+0x6d2b79f5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}

type Segment={a:V,b:V,r:number}
function coral(seed:number,variant:number):Segment[]{const random=rng(seed),segments:Segment[]=[];const grow=(a:V,dir:V,r:number,depth:number)=>{const bend:V=[dir[0]+(random()-.5)*.46,dir[1]+(random()-.5)*.22,dir[2]+(random()-.5)*.46],l=Math.hypot(...bend),step=.24+depth*.075,b:V=[a[0]+bend[0]/l*step,a[1]+bend[1]/l*step,a[2]+bend[2]/l*step];segments.push({a,b,r});if(depth){const spread=variant===1?.75:.5;for(let i=0;i<2;i++)grow(b,[bend[0]+(i?spread:-spread)*(random()*.8+.4),bend[1]+.18,bend[2]+(i?-spread:spread)*(random()*.8+.4)],r*.69,depth-1)}};for(let i=0;i<3;i++){const a=i*2.094;grow([Math.cos(a)*.08,-.73,Math.sin(a)*.08],[Math.cos(a)*.17,1,Math.sin(a)*.17],.105,4)}return segments}

export type RenderOptions={materialSeed?:number;materialKey?:number;archetype?:number;effects?:{spectral?:boolean;fresnel?:boolean;patterns?:boolean;displacement?:boolean;emission?:boolean};roughness?:number;metalness?:number;emission?:number;transmission?:number;iridescence?:number;lighting?:'studio'|'neutral'|'dramatic';exposure?:number;phase?:number}
export function sculptedOrganism(g:Genome,materials:[THREE.Material,THREE.Material,THREE.Material,THREE.Material],options:RenderOptions={}){
 const variant=options.archetype??g.seed%3, random=rng(g.seed), topology=rng(g.seed^0x581ad3), resolution=52, material=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.41,metalness:.04,clearcoat:.28,clearcoatRoughness:.34,side:THREE.DoubleSide}),field=new MarchingCubes(resolution,material,false,false,90000)
 const matKey=(options.materialKey??options.materialSeed??g.seed)%11
 material.vertexColors=matKey===5||g.material==='Bioluminescent'||g.material==='Membranous'
 if(matKey===0){material.color.set('#b4bbd7');material.metalness=.88;material.roughness=.19;material.clearcoat=.75;material.iridescence=.8;material.iridescenceIOR=1.28}
 else if(matKey===1){material.color.set('#376f67');material.metalness=.78;material.roughness=.48;material.bumpScale=.022;material.iridescence=.08}
 else if(matKey===2){material.color.set('#17171b');material.metalness=.82;material.roughness=.2;material.clearcoat=1;material.emissive.set('#4a1608');material.emissiveIntensity=.035}
 else if(matKey===3){material.color.set('#986b48');material.metalness=.74;material.roughness=.46;material.iridescence=.12}
 else if(matKey===4){material.color.set('#8dbbd4');material.roughness=.18;material.metalness=.08;material.clearcoat=.8;material.iridescence=.72;material.iridescenceIOR=1.3;material.transmission=.06;material.thickness=.35;material.emissive.set('#103044');material.emissiveIntensity=.09}
 else if(matKey===5){material.color.set('#d6c8d6');material.roughness=.25;material.metalness=.12;material.iridescence=.42;material.clearcoat=.62}
 else if(matKey===6){material.color.set('#a9b1bd');material.roughness=.3;material.metalness=.58;material.flatShading=true}
 else if(matKey===7){material.color.set('#171a20');material.roughness=.13;material.metalness=.96;material.clearcoat=1;material.emissive.set('#301308');material.emissiveIntensity=.025}
 else if(matKey===8){material.color.set('#d2c9b4');material.roughness=.72;material.metalness=.04;material.clearcoat=.25}
 else if(matKey===9){material.color.set('#a2b9a5');material.roughness=.43;material.emissive.set('#24514d');material.emissiveIntensity=.12}
 else {material.color.set('#c9b9ec');material.roughness=.16;material.metalness=.05;material.iridescence=.86;material.iridescenceIOR=1.3;material.clearcoat=.65;material.transmission=.36;material.thickness=.42}
 const finishRandom=rng((options.materialSeed??g.seed)^0x34d8a91),hueJitter=(finishRandom()-.5)*.045;material.color.offsetHSL(hueJitter,(finishRandom()-.5)*.08,(finishRandom()-.5)*.04);material.roughness=Math.max(.03,Math.min(.95,material.roughness+(finishRandom()-.5)*.12))
 const time={value:options.phase??0},poreMap=new THREE.CanvasTexture((()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d')!;x.fillStyle='#aaa';x.fillRect(0,0,256,256);for(let i=0;i<900;i++){x.fillStyle=`rgba(15,25,24,${.08+random()*.35})`;x.beginPath();x.arc(random()*256,random()*256,.5+random()*2,0,Math.PI*2);x.fill()}return c})());poreMap.wrapS=poreMap.wrapT=THREE.RepeatWrapping;poreMap.repeat.set(2,2);if(matKey===1||g.material==='Engraved'){material.bumpMap=poreMap;material.bumpScale=.018}if(matKey===3){material.bumpMap=poreMap;material.bumpScale=.035}if(g.material==='Mineralized'){material.bumpMap=poreMap;material.bumpScale=.012}
 if(options.roughness!==undefined)material.roughness=options.roughness;if(options.metalness!==undefined)material.metalness=options.metalness;if(options.iridescence!==undefined)material.iridescence=options.iridescence;if(options.transmission!==undefined)material.transmission=options.transmission;if(options.emission!==undefined)material.emissiveIntensity=options.emission
 const effects=options.effects??{patterns:g.material==='Bioluminescent',displacement:g.material==='Bioluminescent'}
 if(effects.displacement||effects.patterns||effects.emission)material.onBeforeCompile=shader=>{
  shader.uniforms.uLifeTime=time
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLifePosition;\nuniform float uLifeTime;')
   .replace('#include <begin_vertex>',`#include <begin_vertex>\nvLifePosition = position;\n${effects.displacement?'transformed += normal * (0.009 * sin(position.y * 13.0 + position.x * 7.0 + uLifeTime * 1.4));':''}`)
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLifePosition;')
   .replace('#include <map_fragment>',`#include <map_fragment>\n${(effects.patterns||effects.emission)?'vec3 qLife = vLifePosition * 21.0 + 1.2 * sin(vLifePosition.zxy * 13.0); float spots = sin(qLife.x) * sin(qLife.y) * sin(qLife.z); float veins = sin(vLifePosition.x * 34.0 + sin(vLifePosition.y * 17.0)) * sin(vLifePosition.z * 29.0 - vLifePosition.y * 12.0); float lifePattern = smoothstep(0.38, 0.82, spots) * 0.18 + smoothstep(0.72, 0.96, veins) * 0.08; diffuseColor.rgb *= 1.0 - lifePattern;':''}${effects.emission&&g.material==='Bioluminescent'?'totalEmissiveRadiance += diffuseColor.rgb * (smoothstep(0.74,0.96,spots) * 0.18);':''}`)
 }
 field.userData.surfaceUniforms=time
 const branches=g.family==='Mycelia'?coral(g.seed,variant):[]
 const colony:Array<{x:number,y:number,z:number,r:number}>=[]
 if(g.family==='Colonialia')for(let i=0;i<13+variant*4;i++){const a=i*(variant===1?.91:2.399),y=(i/(13+variant*4)-.5)*(variant===2?1.65:1.2),rad=variant===2?.17:.34+.13*random();colony.push({x:Math.cos(a)*rad,y,z:Math.sin(a)*rad,r:.19+random()*.12})}
 const phase=g.phase+variant*1.7+topology()*Math.PI*2
 const poreColumns=6+Math.floor(topology()*6),poreRows=5+Math.floor(topology()*5),foldFrequency=3.2+topology()*3.4,lobeCount=4+Math.floor(topology()*4),tendrilCount=Math.max(8,Math.min(22,g.appendages+Math.floor(topology()*5)))
 const lobes=Array.from({length:lobeCount},(_,i)=>{const angle=i*2.399+topology()*.8+phase;return {x:Math.cos(angle)*(.24+topology()*.17),y:(topology()-.5)*.7,z:Math.sin(angle)*(.24+topology()*.17),r:.23+topology()*.15}})
 const sample=(px:number,py:number,pz:number)=>{
  const [x,y,z]=warp(px,py,pz,phase),r=length(x,y,z),theta=Math.acos(clamp(y/(r||1),-1,1)),phi=Math.atan2(z,x)
  const harmonic=Math.sin(5*phi+phase)*Math.sin(4*theta)+.48*Math.sin(9*phi-3*theta+phase)
  if(g.family==='Radiolaria'){
   if(variant===1){const radial=Math.hypot(x,z),tube=Math.hypot(radial-(.48+.13*g.width),y),helical=Math.atan2(z,x)*(3+poreColumns*.15)+y*(7+foldFrequency)+phase;const ring=Math.abs(tube-(.13+.04*Math.sin(helical)))-.055;const perforation=.35-(Math.sin(helical*1.7)**2+Math.sin(Math.atan2(y,radial-.57)*poreRows)**2)*.19;return -Math.max(ring,perforation)}
   const shell=Math.abs(r-(.62+.09*g.width+.055*harmonic))-(.072+.04*g.density)
   const pores=.56-(Math.sin(phi*poreColumns)*Math.sin(phi*poreColumns)+Math.sin(theta*poreRows)*Math.sin(theta*poreRows))
   const outer=Math.max(shell,pores*.21)
   const inner=Math.max(Math.abs(r-.31)-.045,.3-(Math.sin(phi*11+phase)**2+Math.sin(theta*9)**2)*.2)
   if(variant===2){const offset=Math.hypot(x-.18,y+.13,z+.07),nested=Math.abs(offset-.38)-.055;return -Math.min(outer,nested)}
   return -Math.min(outer,inner)
  }
  if(g.family==='Tentacularia'){
   const radial=Math.hypot(x,z),a=Math.atan2(z,x),flute=Math.sin(a*(9+variant*2)+phase)*.065
   if(variant===1){const angle=Math.atan2(z,x),spiralY=.21+.25*Math.sin(angle*foldFrequency+radial*(6+poreRows)+phase),ribbon=Math.max(Math.abs(y-spiralY)-.045,Math.abs(radial-.52)-.28);const twist=Math.max(Math.abs(y+.2+.3*Math.sin(angle*(2+g.complexity)+phase))-.06,Math.abs(radial-.36)-.13);return -smoothMin(ribbon,twist,.08)}
   const canopyY=.38+.36*Math.sqrt(Math.max(0,1-(radial/.82)**2))+.055*Math.sin(a*(poreColumns+3)+radial*(12+foldFrequency))
   const bell=Math.max(Math.abs(y-canopyY)-(.055+.025*g.density),radial-.82-flute)
   const secondBell=variant===2?Math.max(Math.abs(y-(.05+.23*Math.sqrt(Math.max(0,1-(Math.hypot(x-.37,z+.14)/.48)**2))))-.05,Math.hypot(x-.37,z+.14)-.48):2
   let tendril=2
   for(let i=0;i<tendrilCount;i++){const angle=i*2.399+phase,rr=.35+.27*(i%3)/2,sx=Math.cos(angle)*rr,sz=Math.sin(angle)*rr,tx=sx+.08*Math.sin(y*(6+foldFrequency)+i),tz=sz+.08*Math.cos(y*(5+foldFrequency)+i),d=Math.hypot(x-tx,z-tz)-(.024+.014*(1+y));tendril=Math.min(tendril,Math.max(d,-y-.83,y-.38))}
   return -smoothMin(smoothMin(bell,secondBell,.045),tendril,.06)
  }
  if(g.family==='Amorphia'){
   if(variant===1){const folded=y-.34*Math.sin(foldFrequency*x+phase)*Math.cos((foldFrequency+.2)*z)-.13*Math.sin((poreColumns+3)*x+(poreRows+1)*z);const bound=ellipsoid(x,y,z,.72,.73,.65);return -Math.max(Math.abs(folded)-.085,bound)}
   let d=ellipsoid(x,y,z,.53,.61,.49)
   for(const lobe of lobes)d=smoothMin(d,ellipsoid(x-lobe.x,y-lobe.y,z-lobe.z,lobe.r,lobe.r*.9,lobe.r),.16+.09*g.complexity)
   d+=.047*Math.sin(12*x+7*y+phase)*Math.sin(9*z-8*y)+.018*Math.sin(25*x+23*z)
   for(let i=0;i<(variant===2?9:3);i++){const a=i*2.399+phase,px=Math.cos(a)*.32,pz=Math.sin(a)*.32;d=Math.max(d,-ellipsoid(x-px,y*.8,z-pz,variant===2?.13:.115,.29,.115))}
   return -d
  }
  if(g.family==='Mycelia'){
   let d=2
   for(const s of branches)d=smoothMin(d,capsule(x,y,z,s.a,s.b,s.r),.075)
   d=smoothMin(d,ellipsoid(x,y+.72,z,variant===1?.5:.34,.13,variant===2?.2:.33),.12)
   if(variant===2)d=Math.max(d,Math.abs(z)-.36)
   d+=.016*Math.sin(19*x+phase)*Math.sin(17*y+9*z)
   return -d
  }
  if(g.family==='Colonialia'){
   let d=ellipsoid(x,y,z,variant===2?.2:.31,variant===2?.7:.48,.31)
   for(const c of colony)d=smoothMin(d,ellipsoid(x-c.x,y-c.y,z-c.z,c.r,c.r*(.83+.2*g.asymmetry),c.r),.11)
   for(let i=0;i<9;i++){const c=colony[(i*2)%colony.length]!;d=Math.max(d,-ellipsoid(x-c.x*1.28,y-c.y*1.15,z-c.z*1.28,.14,.13,.14))}
   return -d
  }
  const gyroid=Math.sin(4.7*x)*Math.cos(4.7*y)+Math.sin(4.7*y)*Math.cos(4.7*z)+Math.sin(4.7*z)*Math.cos(4.7*x)
  const spherical=Math.max(0,r-(.78+.06*harmonic))*3
  const fractal=Math.sin(8*x+2*Math.sin(5*y))*Math.cos(8*z+2*Math.sin(5*x))+Math.sin(13*y-4*z)*.35
  const torus=Math.abs(Math.hypot(Math.hypot(x,z)-.48,y)-.13)-.055
  const labyrinth=variant===1?Math.abs(fractal)-.18+spherical:variant===2?Math.min(Math.abs(gyroid)-.16+spherical,torus):Math.abs(gyroid)-(.22+.06*g.complexity)+spherical
  return -labyrinth
 }
 field.isolation=0
 for(let z=0;z<resolution;z++)for(let y=0;y<resolution;y++)for(let x=0;x<resolution;x++){
  const px=(x/(resolution-1)-.5)*2.15,py=(y/(resolution-1)-.5)*2.15,pz=(z/(resolution-1)-.5)*2.15
  field.field[x+y*resolution+z*resolution*resolution]=sample(px,py,pz)
 }
 field.update()
 const count=field.geometry.drawRange.count,position=field.geometry.getAttribute('position'),colors=new Float32Array(count*3)
 const palette=materials.map(m=>(m as THREE.MeshPhysicalMaterial).color?.clone()??new THREE.Color(0xffffff))
 for(let i=0;i<count;i++){const x=position.getX(i),y=position.getY(i),z=position.getZ(i),band=.5+.5*Math.sin(x*9+y*5+z*7+phase),fold=.5+.5*Math.sin(Math.atan2(z,x)*6+y*11),c=palette[0]!.clone().lerp(palette[1]!,band*.9).lerp(palette[2]!,fold*.48);if(Math.sin(y*19+x*14-z*9)>.42)c.lerp(palette[3]!, .68);colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b}
 field.geometry.setAttribute('color',new THREE.BufferAttribute(colors,3))
 field.geometry.computeBoundingSphere()
 field.scale.set(g.family==='Mycelia'?1:Math.min(1.25,g.width),g.family==='Tentacularia'?1.15:Math.min(1.2,g.elongation),1)
 const organism=new THREE.Group()
 organism.add(field)
 const membraneEligible=(g.family==='Tentacularia'||g.family==='Amorphia'||g.family==='Anomalia')&&(g.material==='Vitreous'||g.material==='Membranous')
 const luminousEligible=g.material==='Bioluminescent'||matKey===2||matKey===7||matKey===9
 if(membraneEligible&&effects.spectral!==false)organism.add(spectralLayers(field.geometry,field.scale,g,palette))
 if(luminousEligible){const inner=new THREE.Mesh(field.geometry,new THREE.MeshBasicMaterial({color:palette[3],transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.BackSide}));inner.scale.copy(field.scale).multiplyScalar(.78);organism.add(inner)}
 organism.userData.archetype=g.family+' / field '+(variant+1)
 return organism
}
