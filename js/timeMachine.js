(function(){
  const SpaceEye=window.SpaceEye;
  function applyYearToConstellation(constellation,year){ const k=Number(year)/10000; return {...constellation, mainStars: constellation.mainStars.map(s=>({...s, ra:s.ra+(s.pmRa||0)*k*.01, dec:s.dec+(s.pmDec||0)*k*.01}))}; }
  SpaceEye.register('timeMachine',{applyYearToConstellation});
})();
