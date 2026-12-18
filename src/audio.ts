// Gentle procedural rain, paper clicks and the two-note CIVIC motif.
let ctx:AudioContext, rain:GainNode
export function sound(volume:number,kind=''){
 if(!window.AudioContext)return
 if(!ctx){
 ctx=new AudioContext()
 const buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate), data=buf.getChannelData(0)
 let v=0
 for(let i=0;i<data.length;i++){v=.91*v+.09*(2*Math.random()-1);data[i]=v}
 const noise=ctx.createBufferSource()
 noise.buffer=buf;noise.loop=true
 rain=ctx.createGain();rain.gain.value=0;noise.connect(rain).connect(ctx.destination);noise.start()
 }
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 rain.gain.setTargetAtTime(volume*.17,ctx.currentTime,.1)
 if(kind&&volume)(kind==='civic'?[590,745]:[245]).forEach((freq,i)=>{
 const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.14
 osc.frequency.value=freq;gain.gain.setValueAtTime(.065*volume,t)
 gain.gain.exponentialRampToValueAtTime(.0001,t+(kind==='civic'?.6:.055))
 osc.connect(gain).connect(ctx.destination);osc.start(t);osc.stop(t+.7)
 })
}

// Brief office sounds use the same audio context and volume control as the rain.
export function officeCue(volume:number,cue?:string){
 if(!volume||!cue||!ctx)return
 const ac=ctx
 function strike(hz:number,delay:number,length:number,gain:number){
  const note=ac.createOscillator(),level=ac.createGain(),start=ac.currentTime+delay
  note.frequency.value=hz
  level.gain.setValueAtTime(volume*gain,start)
  level.gain.exponentialRampToValueAtTime(.0001,start+length)
  note.connect(level).connect(ac.destination)
  note.start(start);note.stop(start+length)
 }
 if(cue==='clock'){strike(1260,0,.04,.055);strike(730,.01,.04,.035)}
 if(cue==='cup'){strike(2370,0,.26,.06);strike(3720,.015,.14,.025);strike(1570,.075,.24,.04)}
 if(cue==='phone')for(let i=0;i<7;i++){
  strike(i%2?1150:920,i*.066,.2,.055)
  strike(i%2?1920:1610,i*.066,.18,.03)
 }
 if(cue==='paper'||cue==='pen'){
  const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.32),ac.sampleRate)
  const samples=buf.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=(Math.random()-.5)*Math.sin(Math.PI*i/samples.length)
  const noise=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
  noise.buffer=buf;filter.type='bandpass';filter.frequency.value=cue==='pen'?3800:1350
  gain.gain.value=volume*.28
  noise.connect(filter).connect(gain).connect(ac.destination);noise.start()
 }
}
