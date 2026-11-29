<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { createGenome, families, materials, type Family, type Material } from '../engine/genome'
import { SpecimenRenderer, type LightingMode, type SpecimenConfiguration } from '../public/renderer'

const canvas=ref<HTMLCanvasElement|null>(null)
const geometrySeed=ref(41023), materialSeed=ref(9017), materialProfile=ref(0), family=ref<Family>('Anomalia'), archetype=ref(0), material=ref<Material>('Mineralized'), hue=ref(188)
const lighting=ref<LightingMode>('studio'), exposure=ref(.9), roughness=ref(.4), metalness=ref(.35), emission=ref(.1), transmission=ref(0), iridescence=ref(.2), phase=ref(0)
const animation=ref(true), spectral=ref(false), patterns=ref(false), displacement=ref(false), vascular=ref(false), configText=ref('')
let engine:SpecimenRenderer|undefined

const genome=computed(()=>{const g=createGenome(geometrySeed.value,family.value,material.value);g.hue=hue.value;g.phase=phase.value;return g})
const configuration=computed<SpecimenConfiguration>(()=>({
  geometrySeed:geometrySeed.value,materialSeed:materialSeed.value,genome:genome.value,
  options:{archetype:archetype.value,materialKey:materialProfile.value,roughness:roughness.value,metalness:metalness.value,emission:emission.value,transmission:transmission.value,iridescence:iridescence.value,phase:phase.value,effects:{spectral:spectral.value,patterns:patterns.value,displacement:displacement.value,emission:vascular.value}},
  lighting:lighting.value,exposure:exposure.value,animation:animation.value
}))
function render(){engine?.set(configuration.value)}
function randomGeometry(){geometrySeed.value=crypto.getRandomValues(new Uint32Array(1))[0]!}
function randomMaterial(){materialSeed.value=crypto.getRandomValues(new Uint32Array(1))[0]!;materialProfile.value=materialSeed.value%11}
function randomEverything(){randomGeometry();randomMaterial();hue.value=Math.floor(crypto.getRandomValues(new Uint32Array(1))[0]!%360)}
function disableShaders(){spectral.value=false;patterns.value=false;displacement.value=false;vascular.value=false}
function download(name:string,data:string){const a=document.createElement('a');a.href=data;a.download=name;a.click()}
function capture(){if(engine)download('human-residue-art-director.png',engine.capture())}
function exportJson(){configText.value=JSON.stringify(configuration.value,null,2);download('human-residue-specimen.json',URL.createObjectURL(new Blob([configText.value],{type:'application/json'})))}
function importJson(){try{const c=JSON.parse(configText.value) as SpecimenConfiguration;geometrySeed.value=c.geometrySeed;materialSeed.value=c.materialSeed;materialProfile.value=c.options.materialKey??c.materialSeed%11;family.value=c.genome.family;material.value=c.genome.material;hue.value=c.genome.hue;lighting.value=c.lighting;exposure.value=c.exposure;archetype.value=c.options.archetype??0;phase.value=c.options.phase??0;roughness.value=c.options.roughness??.4;metalness.value=c.options.metalness??.35;emission.value=c.options.emission??.1;transmission.value=c.options.transmission??0;iridescence.value=c.options.iridescence??.2;spectral.value=!!c.options.effects?.spectral;patterns.value=!!c.options.effects?.patterns;displacement.value=!!c.options.effects?.displacement;vascular.value=!!c.options.effects?.emission}catch{configText.value='Invalid configuration JSON'}}
onMounted(()=>{if(canvas.value){engine=new SpecimenRenderer(canvas.value);render()}})
watch(configuration,render,{deep:true})
onUnmounted(()=>engine?.dispose())
</script>

<template>
  <main class="lab3d">
    <header class="head"><b>HUMAN RESIDUE</b><span>ART DIRECTOR · SHARED PUBLIC RENDERER</span><span>PRIVATE DEVELOPMENT TOOL</span></header>
    <section class="intro"><div class="eyebrow">DETERMINISTIC SPECIMEN CONTROL</div><h1>Material and <em>anatomy.</em></h1><p>Geometry and material are independently seeded. This canvas uses the same organism factory as the public experience.</p></section>
    <section class="stage"><canvas ref="canvas" aria-label="Art Director specimen viewer"></canvas><div class="plate">{{ family.toUpperCase() }} · FIELD {{ archetype + 1 }} · G{{ geometrySeed }} · M{{ materialSeed }}</div></section>
    <section class="controls">
      <label>FAMILY<select v-model="family"><option v-for="f in families" :key="f">{{ f }}</option></select></label>
      <label>ARCHETYPE<select v-model.number="archetype"><option :value="0">Field I</option><option :value="1">Field II</option><option :value="2">Field III</option></select></label>
      <label>GENOME MATERIAL<select v-model="material"><option v-for="m in materials" :key="m">{{ m }}</option></select></label>
      <label>MATERIAL PROFILE<select v-model.number="materialProfile"><option :value="0">Polished titanium</option><option :value="1">Oxidized copper</option><option :value="2">Volcanic obsidian</option><option :value="3">Warm copper</option><option :value="4">Dichroic glass</option><option :value="5">Nacre</option><option :value="6">Crystalline matter</option><option :value="7">Ferrofluid</option><option :value="8">Mineral porcelain</option><option :value="9">Living bioluminescence</option><option :value="10">Spectral membrane</option></select></label>
      <label>GEOMETRY SEED<input v-model.number="geometrySeed" type="number"></label>
      <label>MATERIAL SEED<input v-model.number="materialSeed" type="number"></label>
      <label>COLOUR<input v-model.number="hue" min="0" max="359" type="range"></label>
      <label>LIGHTING<select v-model="lighting"><option>studio</option><option>neutral</option><option>dramatic</option></select></label>
      <label>EXPOSURE<input v-model.number="exposure" min=".2" max="1.5" step=".05" type="range"></label>
      <label>ROUGHNESS<input v-model.number="roughness" min="0" max="1" step=".05" type="range"></label>
      <label>METALNESS<input v-model.number="metalness" min="0" max="1" step=".05" type="range"></label>
      <label>EMISSION<input v-model.number="emission" min="0" max="1" step=".05" type="range"></label>
      <label>TRANSMISSION<input v-model.number="transmission" min="0" max="1" step=".05" type="range"></label>
      <label>IRIDESCENCE<input v-model.number="iridescence" min="0" max="1" step=".05" type="range"></label>
      <label>ANIMATION PHASE<input v-model.number="phase" min="0" max="6.28" step=".1" type="range"></label>
      <label><input v-model="spectral" type="checkbox"> SPECTRAL MEMBRANE</label><label><input v-model="patterns" type="checkbox"> SURFACE PATTERN</label><label><input v-model="displacement" type="checkbox"> DISPLACEMENT</label><label><input v-model="vascular" type="checkbox"> VASCULAR EMISSION</label><label><input v-model="animation" type="checkbox"> ANIMATE</label>
      <button @click="randomGeometry">RANDOMIZE GEOMETRY</button><button @click="randomMaterial">RANDOMIZE MATERIAL</button><button @click="randomEverything">RANDOMIZE ALL</button><button @click="disableShaders">DISABLE SHADERS</button><button @click="engine?.resetCamera()">RESET CAMERA</button><button @click="capture">CAPTURE PNG</button><button @click="exportJson">EXPORT JSON</button>
    </section>
    <section class="config"><textarea v-model="configText" aria-label="Configuration JSON" placeholder="Exported configuration JSON appears here"></textarea><button @click="importJson">IMPORT JSON</button></section>
    <footer class="notes"><span>ONE SHARED ENGINE · {{ animation?'ANIMATION ACTIVE':'ANIMATION FROZEN' }}</span><strong>WEBGL SPECIMEN READY</strong></footer>
  </main>
</template>
