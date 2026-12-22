const C='iloveyou-8-couple-snow';const F=["./", "index.html", "img/album.png", "img/boy.png", "img/butterfly.png", "img/cassette.png", "img/cassette_big.png", "img/cloud.png", "img/diary.png", "img/dream.png", "img/env_closed.png", "img/env_open.png", "img/frame.png", "img/gift.png", "img/girl.png", "img/heart-s.png", "img/heart.png", "img/hug.png", "img/hugbg.png", "img/hugicon.png", "img/iloveyou.png", "img/letters.png", "img/manor.png", "img/music.png", "img/reasons.png", "img/reel.png", "img/spark.png", "img/tree.png", "img/wallpaper.png", "img/xmas.png", "fonts/PressStart2P-Regular.ttf", "fonts/VT323-Regular.ttf", "css/style.css", "js/apps.js", "js/data.js", "js/extras.js", "js/gift-update.js", "js/letter.js", "js/os.js", "photos/memory-01.webp", "photos/memory-02.webp", "photos/memory-03.webp", "photos/memory-04.webp", "photos/photo1.png", "photos/photo2.png", "photos/photo3.png", "photos/photo4.png", "music/01-pangako.mp3", "music/02-maging-sino-ka-man.mp3", "music/03-lovesong.mp3", "music/letter.wav", "Missis_Pixel_Companion_Addon/js/missis-companion.js", "Missis_Pixel_Companion_Addon/img/Missis_Pixel_Sprite_Sheet.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('iloveyou-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
 const cache=await caches.open(C);
 if(e.request.mode==='navigate'){try{return await fetch(e.request)}catch{return await cache.match('index.html')||Response.error()}}
 const cached=await cache.match(e.request,{ignoreSearch:true});
 const range=e.request.headers.get('Range');
 if(cached&&range){const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(m){const bytes=await cached.arrayBuffer();const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),bytes.byteLength-1):bytes.byteLength-1;if(start>=bytes.byteLength||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':cached.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+bytes.byteLength,'Accept-Ranges':'bytes','Content-Length':end-start+1}})}}
 return cached||fetch(e.request);
 })());
});
