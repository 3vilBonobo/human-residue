import * as THREE from 'three'
import type { Genome } from '../engine/genome'

export function spectralLayers(geometry:THREE.BufferGeometry,scale:THREE.Vector3,g:Genome,palette:THREE.Color[]){
 const group=new THREE.Group(),time={value:0}
 const film=new THREE.ShaderMaterial({
  uniforms:{uTime:time,uA:{value:palette[1]},uB:{value:palette[2]},uC:{value:palette[3]},uStrength:{value:g.family==='Tentacularia'||g.family==='Anomalia'?.68:.48}},
  vertexShader:`varying vec3 vWorld; varying vec3 vNormal; varying vec3 vLocal;
   uniform float uTime;
   void main(){
    vec3 p=position; float wave=sin(p.y*11.0+p.x*7.0+uTime*1.2)*sin(p.z*9.0-uTime*.7);
    p+=normal*(.017+.014*wave);vLocal=p;
    vec4 world=modelMatrix*vec4(p,1.0);vWorld=world.xyz;vNormal=normalize(mat3(modelMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*world;
   }`,
  fragmentShader:`varying vec3 vWorld; varying vec3 vNormal; varying vec3 vLocal;
   uniform float uTime; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform float uStrength;
   void main(){
    vec3 n=normalize(vNormal);vec3 viewDir=normalize(cameraPosition-vWorld);
    float rim=pow(1.0-max(dot(n,viewDir),0.0),2.4);
    vec3 q=vLocal*12.0+1.4*sin(vLocal.yzx*8.0+uTime*.3);
    float interference=.5+.5*sin(21.0*dot(n,viewDir)+q.x+q.y*.7+uTime*.75);
    float vessels=pow(max(0.0,sin(q.x*2.0+sin(q.y*1.6))*sin(q.z*1.8-q.y)),8.0);
    vec3 spectral=mix(uA,uB,interference);
    spectral=mix(spectral,uC,vessels*.72);
    spectral+=uC*vessels*.18;
    float alpha=uStrength*(.07+.55*rim+.16*vessels);
    gl_FragColor=vec4(spectral,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
  transparent:true,depthWrite:false,side:THREE.FrontSide,blending:THREE.NormalBlending
 })
 const shell=new THREE.Mesh(geometry,film)
 shell.scale.copy(scale).multiplyScalar(1.025)
 shell.renderOrder=2
 shell.userData.surfaceUniforms=time
 group.add(shell)
 const innerMaterial=new THREE.ShaderMaterial({
  uniforms:{uTime:time,uA:{value:palette[2]},uB:{value:palette[3]}},
  vertexShader:`varying vec3 vP;varying vec3 vN;uniform float uTime;void main(){vec3 p=position+normal*.014*sin(position.y*16.0+uTime*1.4);vP=p;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,
  fragmentShader:`varying vec3 vP;varying vec3 vN;uniform float uTime;uniform vec3 uA;uniform vec3 uB;void main(){float cells=sin(vP.x*23.0+sin(vP.y*13.0+uTime*.5))*sin(vP.z*21.0-vP.y*9.0);float pulse=.5+.5*sin(uTime*1.2+vP.y*8.0);float vein=pow(max(0.0,cells),5.0);vec3 c=mix(uA,uB,.35+.45*pulse)+uB*vein*.7;gl_FragColor=vec4(c,.22+.3*vein);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
  transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending
 })
 const inner=new THREE.Mesh(geometry,innerMaterial)
 inner.scale.copy(scale).multiplyScalar(g.family==='Mycelia'?.91:.76)
 inner.renderOrder=1
 inner.userData.surfaceUniforms=time
 group.add(inner)
 return group
}
