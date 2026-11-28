from pathlib import Path
p=Path('src/public/Experience.vue')
s=p.read_text(encoding='utf-8')
old='Math.floor(Math.random()*0xffffffff)'
assert old in s
s=s.replace(old,'crypto.getRandomValues(new Uint32Array(1))[0]!')
p.write_text(s,encoding='utf-8')
