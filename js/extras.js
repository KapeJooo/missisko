const BOOT=["Starting I Miss You OS...","Loading our precious memories...","Collecting a thousand little reasons to love you...","Preparing your virtual hugs...","Loading your poging asawa...","Welcome, my beautiful asaw ♡"];
function enter(){$('#boot').remove();$('#os').hidden=false;buildDesktop();extras();const q=new URLSearchParams(location.search);
 for(let i=0;i<16;i++){const h=document.createElement('i');h.className='burst';h.style.cssText=`--x:${Math.cos(i*.39)*(160+i%3*60)}px;--y:${Math.sin(i*.39)*(130+i%3*50)}px`;$('#os').append(h);setTimeout(()=>h.remove(),1800)}
 (q.get('open')||'').split(',').filter(Boolean).forEach(openApp);if(!q.get('open')&&!store.get('seen',0)){store.set('seen',1);openApp('iloveyou')}}
function boot2(){const q=new URLSearchParams(location.search);if(q.has('skip'))return enter();let n=0;const log=$('#log'),bar=$('#bar');
 const t=setInterval(()=>{log.innerHTML+=`<div>${BOOT[n]}</div>`;n++;bar.innerHTML='<i></i>'.repeat(Math.round(n/BOOT.length*14));if(n>=BOOT.length){clearInterval(t);$('#boot small').hidden=false;$('#boot').onclick=enter}},1000)}
function extras(){const fx=$('#fx');
 [[8,60],[45,90],[70,40]].forEach(([top,s],i)=>{const c=document.createElement('i');c.className='cl';c.style.cssText=`top:${top}%;animation-duration:${s}s;animation-delay:${-i*25}s`;fx.append(c)});
 for(let i=0;i<9;i++){const s=document.createElement('i');s.className='sp';s.style.cssText=`left:${(i*37+11)%95}%;top:${(i*23+6)%36}%;animation-delay:${-i*.6}s`;fx.append(s)}
 const hh=document.createElement('button');hh.id='hidden';hh.title='?';hh.onclick=()=>openApp('secret');$('#desktop').append(hh);
 const on=()=>store.get('notif',1);const nt=document.createElement('button');nt.id='nt';const lab=()=>nt.innerHTML=`<img src="img/heart.png" alt="">Notes: ${on()?'on':'off'}`;lab();nt.onclick=()=>{store.set('notif',on()?0:1);lab()};$('#start .list').append(nt);
 let k=0;const toast=()=>{if(on()&&!document.hidden&&!$('.toast')){const t=document.createElement('div');t.className='toast';t.innerHTML=`<img src="img/heart-s.png" alt=""><span>${DATA.notifs[k++%DATA.notifs.length]}</span><button>X</button>`;$('#os').append(t);const r=()=>t.remove();$('button',t).onclick=r;setTimeout(r,9000)}setTimeout(toast,(60+Math.random()*60)*1000)};setTimeout(toast,25000);if(location.search.includes('toast'))setTimeout(toast,500)}
addEventListener('load',boot2);
