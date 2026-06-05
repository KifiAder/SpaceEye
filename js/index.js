(function(){
  const SpaceEye=window.SpaceEye; const {qs}=SpaceEye.get('utils');
  function initSphere(){
    const canvas=qs('#skySphere'); if(!canvas || !window.THREE) return;
    const scene=new THREE.Scene(); const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
    const camera=new THREE.PerspectiveCamera(55,1,.1,100); camera.position.z=3.2;
    const group=new THREE.Group(); scene.add(group);
    const geo=new THREE.BufferGeometry(); const positions=[];
    for(let i=0;i<900;i++){ const r=1.35+Math.random()*.55; const theta=Math.random()*Math.PI*2; const phi=Math.acos(2*Math.random()-1); positions.push(r*Math.sin(phi)*Math.cos(theta),r*Math.sin(phi)*Math.sin(theta),r*Math.cos(phi)); }
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3)); const mat=new THREE.PointsMaterial({size:.012,color:0xffffff,transparent:true,opacity:.9}); group.add(new THREE.Points(geo,mat));
    const wire=new THREE.Mesh(new THREE.SphereGeometry(1.55,32,16),new THREE.MeshBasicMaterial({color:0x6da7ff,wireframe:true,transparent:true,opacity:.08})); group.add(wire);
    function resize(){ const r=canvas.getBoundingClientRect(); renderer.setSize(r.width,r.height,false); camera.aspect=r.width/r.height; camera.updateProjectionMatrix(); }
    function loop(){ resize(); group.rotation.y+=.002; group.rotation.x=Math.sin(Date.now()/4000)*.08; renderer.render(scene,camera); requestAnimationFrame(loop); } loop();
  }
  async function initDay(){
    const box=qs('#constellationOfDay strong'); if(!box) return;
    try{ const zodiac=SpaceEye.get('data').getZodiacConstellation(); const list=await SpaceEye.get('data').loadConstellations(); const match=list.find(c=>c.name.includes(zodiac)) || list[Math.floor(new Date().getDate()%list.length)]; box.textContent=`${match.name} — ${match.season}, ${match.culture} традиция`; }catch(e){ box.textContent='Каталог недоступен. Запустите через локальный сервер.'; }
  }
  document.addEventListener('DOMContentLoaded',()=>{ initSphere(); initDay(); });
})();
