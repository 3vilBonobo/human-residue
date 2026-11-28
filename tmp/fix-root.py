from pathlib import Path
p=Path('src/public/Experience.vue')
s=p.read_text(encoding='utf-8')
old="new THREE.Vector3(g.family==='Radiolaria'?1:g.width,g.family==='Radiolaria'?1:g.elongation,1)"
assert old in s
p.write_text(s.replace(old,'new THREE.Vector3(1,1,1)'),encoding='utf-8')
