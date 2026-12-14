import { describe, expect, it } from 'vitest'
import { genomeFromTrace, measureGesture, chooseNovelGenome, anatomyKey, type Trace } from './traces'
import { families, families2d, families3d } from './genome'

const base: Trace = { gesture:[.3,.2,.3,0], resonance:[.2,.3,.2], thought:'A trace remains.', instinct:[.5,.5,.5,.5,0] }
describe('participant influence', () => {
  it('avoids recent anatomy repetition without changing the participant proportions',()=>{
    const recent:string[]=[]
    for(let i=0;i<30;i++){
      const g=chooseNovelGenome(base,73,recent)
      expect(recent.slice(-4)).not.toContain(anatomyKey(g))
      expect(g.family).not.toBe(recent.at(-1)?.split('/')[0])
      expect(g.elongation).toBe(genomeFromTrace(base,73).elongation)
      recent.push(anatomyKey(g))
      if(recent.length>4)recent.shift()
    }
  })
  it('reproduces the complete phenotype with fixed inputs and entropy', () => {
    expect(genomeFromTrace(base, 73)).toEqual(genomeFromTrace(base, 73))
  })
  it('keeps direct input traits independent of fresh individual entropy', () => {
    const a=genomeFromTrace(base,73), b=genomeFromTrace(base,9812)
    for(const key of ['elongation','chambers','appendages','asymmetry','motionRate','motionAmplitude','density','width','surfaceRoughness'] as const) expect(a[key]).toEqual(b[key])
    expect(a.seed).not.toEqual(b.seed)
  })
  it('changes proportions, organs and rhythm through independent input channels', () => {
    const a=genomeFromTrace(base,73)
    expect(genomeFromTrace({...base,gesture:[.9,.8,.9,1]},73).elongation).toBeGreaterThan(a.elongation*1.5)
    expect(genomeFromTrace({...base,resonance:[.9,.9,.9]},73).motionRate).toBeGreaterThan(a.motionRate!*2)
    expect(genomeFromTrace({...base,thought:'A much longer thought with many separate words and a second sentence. Another trace.'},73).chambers).toBeGreaterThan(a.chambers)
    expect(genomeFromTrace({...base,instinct:[1,.5,.5,1,0]},73).width).toBeGreaterThan(a.width)
  })
  it('does not turn an impression into a creature category',()=>{
    for(const entropy of [73,9812,412]) {
      const lineage=genomeFromTrace(base,entropy).family
      for(const impression of [0,.25,.5,.75])expect(genomeFromTrace({...base,instinct:[.5,impression,.5,.5,0]},entropy).family).toBe(lineage)
    }
    const generated=new Set(Array.from({length:60},(_,entropy)=>genomeFromTrace(base,entropy).family))
    expect(generated.size).toBe(families.length)
  })
  it.each([["2d", families2d, 52], ["3d", families3d, 42]] as const)(
    'can manifest every family in %s without drawing from the other dimension', (dimension, pool, count) => {
      const generated = new Set(Array.from({ length: 2048 }, (_, entropy) =>
        chooseNovelGenome(base, entropy, [], dimension).family));
      expect(pool).toHaveLength(count);
      expect(generated).toEqual(new Set(pool));
    },
  );
  it('keeps gesture features stable under pointer event resampling', () => {
    const points=(n:number)=>Array.from({length:n},(_,i)=>({x:i/(n-1),y:.5,t:i/(n-1)*2000}))
    const a=measureGesture(points(12)), b=measureGesture(points(300))
    a.gesture!.forEach((value,i)=>expect(value).toBeCloseTo(b.gesture![i]!,5))
    a.path!.forEach((point,i)=>point.forEach((value,j)=>expect(value).toBeCloseTo(b.path![i]![j]!,5)))
  })
  it('distinguishes long gestures instead of clipping both at one', () => {
    const draw=(scale:number)=>measureGesture(Array.from({length:100},(_,i)=>({x:Math.sin(i/10)*scale,y:i/100,t:i*20})))
    expect(draw(.3).gesture![0]).toBeLessThan(draw(.9).gesture![0]!)
  })
})
