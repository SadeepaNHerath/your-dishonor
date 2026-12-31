"""Generate original courtroom sound effects using deterministic synthesis."""
import math, random, struct, wave
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'public'/'audio'
out.mkdir(parents=True,exist_ok=True)
rate=22050
rng=random.Random(19)
for name,duration in [('stamp',.32),('paper',.22),('boing',.55),('cough',.42),('sticks',.28)]:
 samples=[]
 for i in range(int(rate*duration)):
  t=i/rate
  if name=='stamp':
   v=(.7*math.sin(2*math.pi*(150*t-120*t*t))+.3*rng.uniform(-1,1))*math.exp(-19*t)
  elif name=='paper':
   v=rng.uniform(-1,1)*math.sin(math.pi*t/duration)**2*.3
  elif name=='cough':
   v=(rng.uniform(-1,1)*.55+math.sin(2*math.pi*125*t)*.25)*math.exp(-8*t)*abs(math.sin(32*t))
  elif name=='sticks':
   u=t if t<.14 else t-.14
   v=(rng.uniform(-1,1)*.45+math.sin(2*math.pi*720*u)*.4)*math.exp(-55*u)
  else:
   v=math.sin(2*math.pi*(320*t+105*math.sin(16*t)))*math.exp(-5*t)*.5
  samples.append(struct.pack('<h',int(max(-1,min(1,v))*24000)))
 with wave.open(str(out/(name+'.wav')),'wb') as f:
  f.setparams((1,2,rate,0,'NONE','not compressed'));f.writeframes(b''.join(samples))
