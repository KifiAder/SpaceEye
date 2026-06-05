(function(){
  const SpaceEye = window.SpaceEye;
  const { clamp, map } = SpaceEye.get('utils');
  const STAR_DELAY=100;
  function project(star, bounds, year=0, canvas){
    const pmScale = year / 10000;
    const ra = star.ra + (star.pmRa || 0) * pmScale * 0.01;
    const dec = star.dec + (star.pmDec || 0) * pmScale * 0.01;
    const x = map(ra, bounds.minRa, bounds.maxRa, 70, canvas.width-70);
    const y = map(dec, bounds.maxDec, bounds.minDec, 65, canvas.height-65);
    return { ...star, x, y };
  }
  function getBounds(c){
    const ras=c.mainStars.map(s=>s.ra), decs=c.mainStars.map(s=>s.dec);
    let minRa=Math.min(...ras), maxRa=Math.max(...ras), minDec=Math.min(...decs), maxDec=Math.max(...decs);
    if(maxRa-minRa<8){ minRa-=4; maxRa+=4; } if(maxDec-minDec<8){ minDec-=4; maxDec+=4; }
    return {minRa,maxRa,minDec,maxDec};
  }
  function clear(ctx, canvas){ ctx.clearRect(0,0,canvas.width,canvas.height); const g=ctx.createRadialGradient(canvas.width/2,canvas.height/2,20,canvas.width/2,canvas.height/2,canvas.width/1.4); g.addColorStop(0,'rgba(73,91,191,.14)'); g.addColorStop(1,'rgba(0,0,0,.2)'); ctx.fillStyle=g; ctx.fillRect(0,0,canvas.width,canvas.height); }
  function drawStar(ctx, s, alpha=1, selected=false){ const radius=clamp(7-s.magnitude,2.3,8); const grd=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,radius*4); grd.addColorStop(0,`rgba(255,255,255,${alpha})`); grd.addColorStop(.45,`rgba(104,218,255,${alpha*.55})`); grd.addColorStop(1,'rgba(104,218,255,0)'); ctx.fillStyle=grd; ctx.beginPath(); ctx.arc(s.x,s.y,radius*4,0,Math.PI*2); ctx.fill(); ctx.fillStyle=`rgba(255,255,255,${alpha})`; ctx.beginPath(); ctx.arc(s.x,s.y,radius,0,Math.PI*2); ctx.fill(); if(selected){ ctx.strokeStyle='rgba(131,255,203,.9)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(s.x,s.y,radius+8,0,Math.PI*2); ctx.stroke(); } }
  function drawLine(ctx,a,b,progress=1,color='rgba(141,180,255,.82)'){ const x=a.x+(b.x-a.x)*progress, y=a.y+(b.y-a.y)*progress; ctx.strokeStyle=color; ctx.lineWidth=2; ctx.shadowColor='rgba(49,214,255,.5)'; ctx.shadowBlur=10; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(x,y); ctx.stroke(); ctx.shadowBlur=0; }
  function createRenderer(canvas, tooltip){
    const ctx=canvas.getContext('2d'); let current=null, points=[], year=0, selected=[];
    function render(c, opts={}){
      current=c; year=opts.year ?? year; selected=opts.selected || selected; const bounds=getBounds(c); points=c.mainStars.map(s=>project(s,bounds,year,canvas)); clear(ctx,canvas);
      const sorted=points.map((s,i)=>({s,i})).sort((a,b)=>a.s.magnitude-b.s.magnitude); const start=performance.now();
      function frame(now){ clear(ctx,canvas); const elapsed=now-start; const visibleCount=Math.min(points.length,Math.floor(elapsed/STAR_DELAY)+1); const visibleIdx=new Set(sorted.slice(0,visibleCount).map(x=>x.i));
        points.forEach((p,i)=>{ if(visibleIdx.has(i)) drawStar(ctx,p,clamp((elapsed-i*40)/300,0,1), selected.includes(i)); });
        if(visibleCount>=points.length){ const lineProgress=clamp((elapsed-points.length*STAR_DELAY)/850,0,1); c.connections.forEach(([a,b])=>drawLine(ctx,points[a],points[b],lineProgress)); if(lineProgress<1) requestAnimationFrame(frame); } else requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame); return points;
    }
    function redraw(){ if(current) render(current,{year,selected}); }
    function hitTest(evt){ if(!current) return null; const rect=canvas.getBoundingClientRect(); const x=(evt.clientX-rect.left)*(canvas.width/rect.width); const y=(evt.clientY-rect.top)*(canvas.height/rect.height); return points.findIndex(p=>Math.hypot(p.x-x,p.y-y)<14); }
    canvas.addEventListener('pointermove', evt=>{ const i=hitTest(evt); if(i<0 || !tooltip){ if(tooltip) tooltip.style.display='none'; return; } const s=points[i]; tooltip.style.display='block'; tooltip.style.left=(evt.offsetX+16)+'px'; tooltip.style.top=(evt.offsetY+16)+'px'; tooltip.innerHTML=`<strong>${s.name}</strong><br>Темп.: ${s.temperature} K<br>Величина: ${s.magnitude}<br>Дистанция: ${s.distance} св. лет`; });
    canvas.addEventListener('pointerleave',()=>{ if(tooltip) tooltip.style.display='none'; });
    return { render, redraw, setYear:(y)=>{year=Number(y); redraw();}, getPoints:()=>points, hitTest, setSelected:(arr)=>{selected=arr; redraw();} };
  }
  SpaceEye.register('canvasConstellation',{createRenderer});
})();
