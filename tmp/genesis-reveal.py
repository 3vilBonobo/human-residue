from pathlib import Path
p=Path('src/public/Experience.vue')
s=p.read_text(encoding='utf-8')
old='<div class="genesis-orbit" aria-hidden="true"></div><p>{{error?\'Generation interrupted.\':genesisLine}}</p>'
new='<div class="genesis-prism" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p>{{error?\'Generation interrupted.\':genesisLine}}</p>'
assert old in s
s=s.replace(old,new)
s=s.replace("['Synthetic genome assembled.','Anatomical structure resolved.','Specimen ready for observation.']","['The trace gathers into light.','A membrane learns its edge.','An unfamiliar presence holds.']")
s=s.replace("genesisLine.value='Translating human traces.'","genesisLine.value='A trace begins to take form.'")
p.write_text(s,encoding='utf-8')
