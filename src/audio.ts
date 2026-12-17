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
