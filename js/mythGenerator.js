(function(){
  const SpaceEye=window.SpaceEye;
  const openings=['Когда ночной ветер впервые коснулся горизонта','В эпоху, когда звёзды ещё спорили о своих именах','На границе сезона, где тьма становится прозрачной'];
  const heroes=['странник','хранительница огня','молчаливый зверь','певец созвездий'];
  const endings=['оставил на небе маршрут для тех, кто не боится смотреть вверх.','соединил яркие точки, чтобы люди помнили дорогу домой.','спрятал в линиях карту выбора между страхом и надеждой.'];
  function generate(constellation){ const n=constellation.mainStars.length; const shape=n>6?'сложная фигура':n>4?'ломаная арка':'короткий небесный знак'; const pick=a=>a[Math.floor(Math.random()*a.length)]; return `${pick(openings)}, ${pick(heroes)} увидел ${shape} из ${n} звёзд. В сезон «${constellation.season}» ${constellation.name} ${pick(endings)}`; }
  SpaceEye.register('mythGenerator',{generate});
})();
