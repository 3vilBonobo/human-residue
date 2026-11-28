from pathlib import Path
p=Path('src/public/Experience.vue')
s=p.read_text(encoding='utf-8')
s=s.replace("import * as THREE from 'three'", "import * as THREE from 'three'\nimport { buildAnatomy } from './anatomy'")
start=s.index("if(g.family==='Radiolaria'){const nodes:")
end=s.index('root.traverse(o=>{if(o.userData.pulse)', start)
s=s[:start]+"root.add(buildAnatomy(g,paletteMats as [THREE.Material,THREE.Material,THREE.Material,THREE.Material]));\n"+s[end:]
p.write_text(s,encoding='utf-8')
