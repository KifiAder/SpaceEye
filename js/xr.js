(function(){
  const SpaceEye=window.SpaceEye;
  async function startVR(){ if(!navigator.xr) return {ok:false,message:'WebXR недоступен: нужен совместимый браузер, HTTPS или localhost.'}; const supported=await navigator.xr.isSessionSupported('immersive-vr'); if(!supported) return {ok:false,message:'VR-сессия не поддерживается этим устройством.'}; await navigator.xr.requestSession('immersive-vr'); return {ok:true,message:'VR-сессия запрошена.'}; }
  async function startAR(){ if(!navigator.xr) return {ok:false,message:'AR-режим требует WebXR, HTTPS/localhost и разрешение камеры.'}; const supported=await navigator.xr.isSessionSupported('immersive-ar'); if(!supported) return {ok:false,message:'AR-сессия не поддерживается устройством.'}; await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['local-floor']}); return {ok:true,message:'AR-сессия запрошена. Калибровка по горизонту выполняется устройством.'}; }
  SpaceEye.register('xr',{startVR,startAR});
})();
