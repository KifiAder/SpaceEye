(function(){
  const SpaceEye=window.SpaceEye; let ctx=null, active=null;
  const map=(v,a,b,c,d)=>c+(d-c)*((v-a)/(b-a)); const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  function starFrequency(temp){ return clamp(map(temp,3000,30000,200,1200),200,1200); }
  function starGain(mag){ return clamp(map(6-mag,0,6,.015,.16),.015,.16); }
  async function play(constellation){ stop(); ctx = ctx || new (window.AudioContext||window.webkitAudioContext)(); await ctx.resume(); const master=ctx.createGain(); master.gain.value=.55; master.connect(ctx.destination); active={master,nodes:[]}; constellation.mainStars.forEach((star,i)=>{ const osc=ctx.createOscillator(); const gain=ctx.createGain(); const delay=ctx.createDelay(1.2); const feedback=ctx.createGain(); osc.type=i%2?'sine':'triangle'; osc.frequency.value=starFrequency(star.temperature); gain.gain.value=starGain(star.magnitude); delay.delayTime.value=clamp(star.distance/1200,.02,.85); feedback.gain.value=clamp(star.distance/2500,.04,.35); delay.connect(feedback); feedback.connect(delay); osc.connect(gain); gain.connect(delay); gain.connect(master); delay.connect(master); osc.start(ctx.currentTime+i*.18); active.nodes.push(osc,gain,delay,feedback); }); }
  function stop(){ if(active){ active.nodes.forEach(n=>{ try{ n.stop?.(); n.disconnect?.(); }catch(e){} }); try{active.master.disconnect()}catch(e){} active=null; } }
  function isPlaying(){ return !!active; }
  SpaceEye.register('audio',{play,stop,isPlaying,starFrequency,starGain});
})();
