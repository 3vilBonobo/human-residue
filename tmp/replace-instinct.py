from pathlib import Path
p=Path('src/public/Experience.vue')
s=p.read_text(encoding='utf-8')
start=s.index('    <template v-else-if="stage===3">')
end=s.index('    </template>',start)+len('    </template>')
s=s[:start]+'''    <template v-else-if="stage===3">
      <SensoryInstinct :choice="choice" @update="setChoices" @back="back" @finish="makeGenome" />
    </template>'''+s[end:]
old="const family:Family=families[Math.min(families.length-1,Math.floor(t.instinct[1]!*families.length))]!;"
new="const attraction=Math.min(5,Math.floor(t.instinct[1]!*6)),traceFamily=Math.min(5,Math.floor((t.gesture[1]!*.5+t.resonance[1]!*.3+(t.thought.length%17)/17*.2)*6));const family:Family=families[seed%10<7?attraction:traceFamily]!;"
assert old in s
s=s.replace(old,new)
p.write_text(s,encoding='utf-8')
