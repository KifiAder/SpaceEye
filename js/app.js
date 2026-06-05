(function(){
  const root = window.SpaceEye = window.SpaceEye || {};
  root.modules = root.modules || {};
  root.register = (name, module) => { root.modules[name] = module; return module; };
  root.get = name => root.modules[name];

  const qs = (selector, scope=document) => scope.querySelector(selector);
  const qsa = (selector, scope=document) => Array.from(scope.querySelectorAll(selector));
  root.register('utils', { qs, qsa, clamp:(v,min,max)=>Math.min(max,Math.max(min,v)), map:(v,a,b,c,d)=>c+(d-c)*((v-a)/(b-a)) });

  function initLoader(){ window.addEventListener('load',()=>setTimeout(()=>qs('#loader')?.classList.add('hidden'),320)); }
  function initParallax(){
    const bg = qs('.stars-bg'); if(!bg) return;
    window.addEventListener('pointermove', e => { const x=(e.clientX/window.innerWidth-.5)*22; const y=(e.clientY/window.innerHeight-.5)*22; bg.style.transform = `translate(${x}px,${y}px)`; });
  }
  async function initNightMode(){
    const db = root.get('db');
    try{ const profile = db ? await db.getProfile() : null; if(profile?.nightMode) document.body.classList.add('night-vision'); }catch(e){}
    qsa('[data-night-toggle]').forEach(btn=>btn.addEventListener('click', async()=>{
      document.body.classList.toggle('night-vision');
      try{ const profile = await root.get('db').getProfile(); await root.get('db').updateProfile({...profile, nightMode:document.body.classList.contains('night-vision')}); }catch(e){}
    }));
  }
  document.addEventListener('DOMContentLoaded',()=>{ initLoader(); initParallax(); setTimeout(initNightMode,80); });
})();
