(function(){
  const SpaceEye = window.SpaceEye = window.SpaceEye || {}; let cache=null;
  function basePath(){ return location.pathname.includes('/pages/') ? '../data/constellations.json' : 'data/constellations.json'; }
  async function loadConstellations(){ if(cache) return cache; const res=await fetch(basePath()); if(!res.ok) throw new Error('Не удалось загрузить data/constellations.json'); cache=await res.json(); return cache; }
  async function searchConstellations(query='',filters={}){ const list=await loadConstellations(); const q=query.trim().toLowerCase(); return list.filter(c=>{ const text=[c.name,c.latinName,c.season,c.culture,...c.mainStars.map(s=>s.name)].join(' ').toLowerCase(); return (!q || text.includes(q)) && (!filters.season || c.season===filters.season) && (!filters.culture || c.culture===filters.culture); }); }
  async function getConstellationById(id){ const list=await loadConstellations(); return list.find(c=>c.id===id) || null; }
  function getZodiacConstellation(date=new Date()){ const month=date.getMonth()+1, day=date.getDate(); const key=month*100+day; if(key>=1129||key<=118) return 'Стрелец'; if(key<=216) return 'Козерог'; if(key<=311) return 'Водолей'; if(key<=418) return 'Рыбы'; if(key<=513) return 'Овен'; if(key<=621) return 'Телец'; if(key<=720) return 'Близнецы'; if(key<=810) return 'Рак'; if(key<=916) return 'Лев'; if(key<=1030) return 'Дева'; if(key<=1123) return 'Весы'; return 'Скорпион'; }
  SpaceEye.register('data',{loadConstellations,searchConstellations,getConstellationById,getZodiacConstellation});
})();
