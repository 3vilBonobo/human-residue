from pathlib import Path
p=Path('src/public/implicit.ts')
s=p.read_text(encoding='utf-8').replace('material.bumpMap=undefined;material.bumpScale=.012','material.bumpScale=.012')
s=s.replace("else if(g.material==='Vitreous'){material.color.set('#c6d9e8');material.roughness=.12;material.metalness=.16;material.clearcoat=.8;material.iridescence=.72;material.iridescenceIOR=1.3;material.transmission=.22;material.thickness=.65}","else if(matKey===4){material.color.set('#c6d9e8');material.roughness=.12;material.metalness=.16;material.clearcoat=.8;material.iridescence=.72;material.iridescenceIOR=1.3;material.transmission=.22;material.thickness=.65}")
p.write_text(s,encoding='utf-8')
