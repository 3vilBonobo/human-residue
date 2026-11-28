from pathlib import Path
p=Path('src/public/Experience.vue')
s=p.read_text(encoding='utf-8')
changes={
 'seed%10<7?attraction:traceFamily':'seed%10<9?attraction:traceFamily',
 "Math.max(3.8,sphere.radius*(g.family==='Tentacularia'?3.7:g.family==='Mycelia'?3.9:3.35))":"Math.max(2.8,sphere.radius*(g.family==='Tentacularia'?3.15:g.family==='Mycelia'?3.25:2.95))",
 'Visual choices select lineage, surface and colour.':'Attraction guides the lineage and light. Held tension changes proportions and density. Contact influences the surface.',
 'Return to form choices':'Return to the encounters'
}
for a,b in changes.items():
    assert a in s,a
    s=s.replace(a,b)
p.write_text(s,encoding='utf-8')
