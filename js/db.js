(function(){
  const SpaceEye = window.SpaceEye = window.SpaceEye || {}; SpaceEye.modules = SpaceEye.modules || {};
  const DB_NAME='SpaceEyeDB', VERSION=1;
  const STORES={profile:'profile',collection:'collection',customAsterisms:'customAsterisms',viewHistory:'viewHistory'};
  function openDB(){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open(DB_NAME,VERSION);
      req.onupgradeneeded=()=>{ const db=req.result;
        if(!db.objectStoreNames.contains(STORES.profile)) db.createObjectStore(STORES.profile,{keyPath:'id'});
        if(!db.objectStoreNames.contains(STORES.collection)) db.createObjectStore(STORES.collection,{keyPath:'id'});
        if(!db.objectStoreNames.contains(STORES.customAsterisms)) db.createObjectStore(STORES.customAsterisms,{keyPath:'id'});
        if(!db.objectStoreNames.contains(STORES.viewHistory)) db.createObjectStore(STORES.viewHistory,{keyPath:'id',autoIncrement:true});
      };
      req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
    });
  }
  async function tx(store,mode,work){ const db=await openDB(); return new Promise((resolve,reject)=>{ const t=db.transaction(store,mode); const s=t.objectStore(store); const out=work(s); t.oncomplete=()=>resolve(out?.result ?? out); t.onerror=()=>reject(t.error); }); }
  async function getProfile(){ const data=await tx(STORES.profile,'readonly',s=>s.get('main')); return data || {id:'main',name:'Наблюдатель',avatar:'SE',defaultCulture:'греческая',nightMode:false}; }
  async function updateProfile(profile){ return tx(STORES.profile,'readwrite',s=>s.put({...profile,id:'main'})); }
  async function addToCollection(constellation, extra={}){ return tx(STORES.collection,'readwrite',s=>s.put({id:constellation.id,name:constellation.name,latinName:constellation.latinName,season:constellation.season,culture:constellation.culture,notes:extra.notes||'',tags:extra.tags||[],progress:extra.progress||10,updatedAt:Date.now()})); }
  async function updateCollectionItem(item){ return tx(STORES.collection,'readwrite',s=>s.put({...item,updatedAt:Date.now()})); }
  async function removeFromCollection(id){ return tx(STORES.collection,'readwrite',s=>s.delete(id)); }
  async function getCollection(){ return tx(STORES.collection,'readonly',s=>s.getAll()); }
  async function addCustomAsterism(data){ return tx(STORES.customAsterisms,'readwrite',s=>s.put({...data,id:data.id||crypto.randomUUID(),createdAt:Date.now()})); }
  async function getCustomAsterisms(){ return tx(STORES.customAsterisms,'readonly',s=>s.getAll()); }
  async function addViewHistory(item){ return tx(STORES.viewHistory,'readwrite',s=>s.add({...item,timestamp:Date.now()})); }
  async function getViewHistory(){ const rows=await tx(STORES.viewHistory,'readonly',s=>s.getAll()); return rows.sort((a,b)=>b.timestamp-a.timestamp).slice(0,30); }
  async function exportCollection(){ return {profile:await getProfile(),collection:await getCollection(),customAsterisms:await getCustomAsterisms(),viewHistory:await getViewHistory(),exportedAt:new Date().toISOString()}; }
  async function importCollection(payload){ if(payload.profile) await updateProfile(payload.profile); if(Array.isArray(payload.collection)) for(const item of payload.collection) await updateCollectionItem(item); if(Array.isArray(payload.customAsterisms)) for(const ast of payload.customAsterisms) await addCustomAsterism(ast); }
  SpaceEye.register('db',{getProfile,updateProfile,addToCollection,updateCollectionItem,removeFromCollection,getCollection,addCustomAsterism,getCustomAsterisms,addViewHistory,getViewHistory,exportCollection,importCollection});
})();
