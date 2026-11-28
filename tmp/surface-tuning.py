from pathlib import Path
p=Path('src/public/Experience.vue')
s=p.read_text(encoding='utf-8')
changes={
"if(o.userData.pulse){if(!o.userData.baseScale)":"if(o.userData.surfaceUniforms)o.userData.surfaceUniforms.value=clock.elapsedTime;if(o.userData.pulse){if(!o.userData.baseScale)",
"new THREE.HemisphereLight(0xd8e1d8,0x17201c,2)":"new THREE.HemisphereLight(0xd8e1d8,0x17201c,1.15)",
"new THREE.DirectionalLight(0xf5e5c9,3)":"new THREE.DirectionalLight(0xf5e5c9,2.1)",
"new THREE.DirectionalLight(0x8aa9a3,1.5)":"new THREE.DirectionalLight(0x8aa9a3,1.15)",
"renderer.toneMapping=THREE.ACESFilmicToneMapping;":"renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;"
}
for a,b in changes.items():
    assert a in s,a
    s=s.replace(a,b)
p.write_text(s,encoding='utf-8')
