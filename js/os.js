const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('loveos.'+k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem('loveos.'+k,JSON.stringify(v))}catch{}}};
const wins={};let z=10,cascade=0;
function focusWin(id){Object.values(wins).forEach(w=>w.el.classList.remove('active'));const w=wins[id];if(!w)return;w.el.style.zIndex=++z;w.el.classList.add('active');w.el.hidden=false;w.btn.classList.add('on')}
function openApp(id){
 closeStart();const a=APPS[id];if(!a)return;
 if(wins[id]){wins[id].el.hidden=false;return focusWin(id)}
 const el=document.createElement('div');el.className='win';el.style.width=a.w+'px';el.style.height=a.h+'px';
 const o=(cascade++%6)*28;el.style.left=Math.max(8,innerWidth/2-a.w/2+o-70)+'px';el.style.top=Math.max(8,60+o)+'px';
 el.innerHTML=`<div class="tb"><img src="img/${a.icon}.png" alt=""><b>${a.title}</b><button class="min" title="Minimize">_</button><button class="x" title="Close">X</button></div><div class="body"></div>`;
 $('#desktop').append(el);const btn=document.createElement('button');btn.className='task';btn.innerHTML=`<img src="img/${a.icon}.png" alt=""><span>${a.title}</span>`;$('#tasks').append(btn);
 wins[id]={el,btn};a.init($('.body',el),id);
 el.addEventListener('pointerdown',()=>focusWin(id));
 $('.x',el).onclick=()=>{el._c&&el._c();el.remove();btn.remove();delete wins[id]};
 $('.min',el).onclick=e=>{e.stopPropagation();el.hidden=true;btn.classList.remove('on')};
 btn.onclick=()=>{const w=wins[id];if(!w.el.hidden&&w.el.classList.contains('active')){w.el.hidden=true;btn.classList.remove('on')}else focusWin(id)};
 const tb=$('.tb',el);let s=null;
 tb.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;s={x:e.clientX-el.offsetLeft,y:e.clientY-el.offsetTop};tb.setPointerCapture(e.pointerId)});
 tb.addEventListener('pointermove',e=>{if(!s)return;el.style.left=Math.min(innerWidth-60,Math.max(-el.offsetWidth+80,e.clientX-s.x))+'px';el.style.top=Math.min(innerHeight-80,Math.max(0,e.clientY-s.y))+'px'});
 tb.addEventListener('pointerup',()=>s=null);
 focusWin(id)}
function closeStart(){$('#start').hidden=true;$('#startbtn').classList.remove('on')}
function buildDesktop(){
 const ids=Object.keys(APPS).filter(k=>!APPS[k].hidden);
 $('#icons').innerHTML=ids.map(i=>`<button class="ico" data-id="${i}"><img src="img/${APPS[i].icon}.png" alt=""><span>${APPS[i].title}</span></button>`).join('');
 $('#start .list').innerHTML=ids.map(i=>`<button data-id="${i}"><img src="img/${APPS[i].icon}.png" alt="">${APPS[i].title}</button>`).join('')+'<hr><button id="off"><img src="img/heart.png" alt="">Shut Down</button>';
 const coarse=matchMedia('(pointer:coarse)').matches;
 $$('.ico').forEach(b=>{b.onclick=()=>{if(coarse||b.classList.contains('sel'))openApp(b.dataset.id);else{$$('.ico').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}};b.ondblclick=()=>openApp(b.dataset.id)});
 $$('#start [data-id]').forEach(b=>b.onclick=()=>openApp(b.dataset.id));$('#off').onclick=()=>location.reload();
 $('#startbtn').onclick=e=>{e.stopPropagation();const h=$('#start').hidden;$('#start').hidden=!h;$('#startbtn').classList.toggle('on',h)};
 $('#desktop').addEventListener('pointerdown',e=>{if(!e.target.closest('.ico'))$$('.ico').forEach(x=>x.classList.remove('sel'));if(!e.target.closest('#start,#startbtn'))closeStart()});
 const clock=()=>{$('#clock').textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})};clock();setInterval(clock,10000);
 const fx=$('#fx');for(let i=0;i<7;i++){const h=document.createElement('i');h.className='h';h.style.cssText=`left:${5+i*14}%;animation-duration:${9+i%4*3}s;animation-delay:${-i*2.3}s`;fx.append(h)}
 for(let i=0;i<5;i++){const b=document.createElement('i');b.className='bf';b.style.cssText=`top:${12+i*11}%;animation-duration:${22+i*5}s,${3+i}s,.35s;animation-delay:${-i*6}s,0s,0s`;fx.append(b)}}

if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
