const CACHE='famivoz-v1';
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon.svg'])));self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('push',event=>{
  let p={title:'FamiVoz',body:'Tienes una nueva notificación',url:'/',data:{}};
  try{if(event.data)p={...p,...event.data.json()};}catch(e){}
  event.waitUntil(self.registration.showNotification(p.title,{body:p.body,icon:'./icon.svg',badge:'./icon.svg',tag:'famivoz-'+(p.data?.type||'aviso'),renotify:true,data:{url:p.url||'/',...p.data}}));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  const target=new URL(event.notification.data?.url||'/',self.location.origin).href;
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const client of list){if('focus' in client)return client.focus().then(()=>client.navigate?client.navigate(target):client);}
    return clients.openWindow(target);
  }));
});
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting();});
