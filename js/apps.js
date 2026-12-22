const D=DATA,esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const onClose=(b,f)=>b.parentNode._c=f;
const viewer=(b,items,key)=>{const read=store.get(key,[]);const draw=sel=>{b.innerHTML=`<div class="split"><ul class="lst">${items.map((l,i)=>`<li data-i="${i}" class="${i===sel?'sel':''}">${read.includes(i)||i===sel?'':'<img src="img/heart-s.png" alt="">'}${esc(l.title||l.d)}</li>`).join('')}</ul><div class="paper">${sel==null?'Pick one to read it.':esc(items[sel].text||items[sel].t).replace(/\n/g,'<br>')}</div></div>`;
 $$('li',b).forEach(li=>li.onclick=()=>{const i=+li.dataset.i;if(!read.includes(i)){read.push(i);store.set(key,read)}draw(i)})};draw(null)};
const discover=(b,list,key,label)=>{const seen=store.get(key,[0]);let i=seen[seen.length-1];const draw=()=>{b.innerHTML=`<div class="paper c"><div class="big">#${i+1}</div><p>${esc(list[i])}</p><div class="row"><button id="nx">${label}</button></div><small>Found ${seen.length} of ${list.length}</small></div>`;
 $('#nx',b).onclick=()=>{const left=list.map((_,k)=>k).filter(k=>!seen.includes(k));i=left.length?left[Math.random()*left.length|0]:Math.random()*list.length|0;if(!seen.includes(i))seen.push(i);store.set(key,seen);draw()}};draw()};
const APPS={
iloveyou:{title:'I Miss You.exe',icon:'iloveyou',w:440,h:320,init(b){let i=store.get('miss',0)%D.miss.length;const draw=()=>{b.innerHTML=`<div class="paper c"><img class="big-ico" src="img/hug.png" alt=""><p class="msg">${esc(D.miss[i])}</p><div class="row"><button id="pv">&lt;</button><span>${i+1} / ${D.miss.length}</span><button id="nx">&gt;</button></div></div>`;
 $('#pv',b).onclick=()=>{i=(i+D.miss.length-1)%D.miss.length;store.set('miss',i);draw()};$('#nx',b).onclick=()=>{i=(i+1)%D.miss.length;store.set('miss',i);draw()}};draw()}},
memories:{title:'Our Memories',icon:'album',w:480,h:440,init(b){let i=0;const draw=()=>{const p=D.photos[i];b.innerHTML=`<div class="paper c"><div class="fr"><img src="${p.src}" alt=""></div><div class="big">${esc(p.cap)}</div><small>${esc(p.date||'')}</small><div class="row"><button id="pv">&lt;</button><span>${i+1} / ${D.photos.length}</span><button id="nx">&gt;</button></div></div>`;
 $('#pv',b).onclick=()=>{i=(i+D.photos.length-1)%D.photos.length;draw()};$('#nx',b).onclick=()=>{i=(i+1)%D.photos.length;draw()}};draw()}},
unsent:{title:'Things I Wish I Could Tell You',icon:'letters',w:560,h:380,init(b){viewer(b,D.unsent,'unsent')}},
songs:{title:'Songs That Remind Me of You',icon:'cassette',w:440,h:470,init(b){
 let i=store.get('track',0)%D.playlist.length,a=new Audio();a.volume=store.get('vol',.7);
 b.innerHTML=`<div class="paper c"><div class="cas"><img src="img/cassette_big.png" alt=""><img class="reel l" src="img/reel.png" alt=""><img class="reel r" src="img/reel.png" alt=""></div><div id="np" class="big"></div><div class="prog"><i></i></div><div class="row"><button id="pv">|&lt;</button><button id="pp">Play</button><button id="nx">&gt;|</button><input id="vol" type="range" min="0" max="1" step=".05" value="${a.volume}"></div><div id="msg"></div></div><ul class="lst d">${D.playlist.map((t,j)=>`<li data-i="${j}">${esc(t.title)}</li>`).join('')}</ul>`;
 const set=(j,p)=>{i=(j+D.playlist.length)%D.playlist.length;store.set('track',i);a.src=D.playlist[i].file;$('#np',b).textContent=D.playlist[i].title;$$('li',b).forEach((l,k)=>l.classList.toggle('sel',k===i));$('#msg',b).textContent='';if(p)a.play().catch(()=>{})};
 a.onplay=()=>{$('#pp',b).textContent='Pause';b.classList.add('playing')};a.onpause=()=>{$('#pp',b).textContent='Play';b.classList.remove('playing')};a.onended=()=>set(i+1,1);
 a.onerror=()=>$('#msg',b).textContent='Put your MP3 in the music/ folder and list it in js/data.js';a.ontimeupdate=()=>$('.prog i',b).style.width=(a.currentTime/(a.duration||1)*100)+'%';
 $('.prog',b).onclick=e=>{if(a.duration)a.currentTime=a.duration*e.offsetX/e.currentTarget.offsetWidth};
 $('#vol',b).oninput=e=>{a.volume=+e.target.value;store.set('vol',a.volume)};$('#pp',b).onclick=()=>a.paused?a.play().catch(()=>{}):a.pause();$('#nx',b).onclick=()=>set(i+1,1);$('#pv',b).onclick=()=>set(i-1,1);
 $$('li',b).forEach(l=>l.onclick=()=>set(+l.dataset.i,1));set(i,0);onClose(b,()=>{a.pause();a.src=''})}},
diary:{title:'My Daily Diary',icon:'diary',w:520,h:380,init(b){viewer(b,D.diary.map(x=>({title:x.d,text:x.t})),'diaryread')}},
hug:{title:'Virtual Hug',icon:'hugicon',w:500,h:400,init(b){
 const n=()=>store.get('hugs',0);b.innerHTML=`<div class="paper c"><div class="stage" id="st"><img class="boy" src="img/boy.png" alt=""><img class="girl" src="img/girl.png" alt=""><img class="hg" src="img/hug.png" alt="" hidden></div><div id="tx" class="big">Someone needs a hug...</div><button id="hb">Hug me, asaw.</button><small>Hugs given: <span id="n">${n()}</span></small></div>`;
 const st=$('#st',b),hb=$('#hb',b);let hugged=0;hb.onclick=()=>{if(hugged){hugged=0;st.className='stage';$('.hg',b).hidden=true;$('.boy',b).hidden=$('.girl',b).hidden=false;hb.textContent='Hug me, asaw.';$('#tx',b).textContent='Someone needs a hug...';return}
  st.className='stage walk';hb.disabled=true;setTimeout(()=>{$('.boy',b).hidden=$('.girl',b).hidden=true;$('.hg',b).hidden=false;st.className='stage done';store.set('hugs',n()+1);$('#n',b).textContent=n();$('#tx',b).textContent='Virtual hug from your poging asawa';hb.textContent='Hug again';hb.disabled=false;hugged=1},1800)}}},
dream:{title:'Our Dream Home',icon:'manor',w:520,h:400,init(b){b.innerHTML='<div class="paper c"><div class="scene"><img src="img/dream.png" alt=""><i class="bf" style="top:12%;animation-duration:16s,3s,.35s"></i><i class="bf" style="top:30%;animation-duration:24s,4s,.35s;animation-delay:-9s,0s,0s"></i><i class="h" style="left:46%;animation-duration:7s"></i><i class="h" style="left:58%;animation-duration:9s;animation-delay:-4s"></i></div><div class="big">Someday soon: a garden, our dogs, and quiet mornings.</div></div>'}},
thousand:{title:'A Thousand Ways to Love You',icon:'reasons',w:440,h:320,init(b){discover(b,D.ways,'ways','Another way')}},
xmas:{title:'Christmas Gift',icon:'xmas',w:460,h:440,init(b){
 const open=location.search.includes('gift=1')||Date.now()>=new Date(D.xmas.date+'T00:00:00');let got=store.get('gift',0);
 b.innerHTML=`<div class="xs"><canvas id="sn"></canvas><img class="tree" src="img/tree.png" alt="">${Array.from({length:14},(_,k)=>`<i class="lt" style="left:${150+Math.sin(k*1.7)*38}px;top:${60+k*13}px;animation-delay:${k*.2}s"></i>`).join('')}<button id="gb" class="gbx"><img src="img/gift.png" alt="Gift"></button><div id="gm" class="gmsg" hidden></div></div>`;
 const c=$('#sn',b),x=c.getContext('2d');c.width=115;c.height=110;const fl=Array.from({length:50},()=>({x:Math.random()*115,y:Math.random()*110,s:.2+Math.random()*.4}));let raf;
 const tick=()=>{x.clearRect(0,0,115,110);x.fillStyle='#fff';fl.forEach(f=>{f.y+=f.s;f.x+=Math.sin(f.y/9)*.15;if(f.y>110){f.y=-2;f.x=Math.random()*115}x.fillRect(f.x|0,f.y|0,1,1)});raf=requestAnimationFrame(tick)};tick();
 const gm=$('#gm',b);const show=()=>{gm.hidden=false;gm.innerHTML=`<div class="big">${esc(D.xmas.title)}</div><p>${esc(D.xmas.text)}</p>`};if(got)show();
 $('#gb',b).onclick=()=>{if(!open){gm.hidden=false;gm.innerHTML=`<p>Not yet! Open me on ${D.xmas.date}.</p>`;return}store.set('gift',1);show()};onClose(b,()=>cancelAnimationFrame(raf))}},
secret:{hidden:1,title:'Secret Letter',icon:'letters',w:540,h:540,init(b){
 store.set('found',1);b.innerHTML='<div class="paper c"><img class="envimg" id="ev" src="img/env_closed.png" alt=""><p>A letter, just for you.</p><button id="op">Open</button></div>';
 let tm,au;onClose(b,()=>{clearInterval(tm);au&&au.pause()});
 $('#op',b).onclick=()=>{const ev=$('#ev',b);ev.src='img/env_open.png';ev.classList.add('shake');setTimeout(letter,1000)};
 const letter=()=>{b.innerHTML=`<div class="paper pink"><div class="fl">${'<i class="h"></i>'.repeat(6)}</div><pre id="ltr"></pre></div><div class="row"><button id="sk">Skip</button><label><input type="checkbox" id="mu" ${store.get('lm',0)?'checked':''}> Soft music</label></div><button id="last" hidden>One last thing, asaw ♡</button><img class="hugsp" src="img/hug.png" alt="">`;
  const el=$('#ltr',b);let n=0;const fin=()=>{clearInterval(tm);el.textContent=LETTER;$('#sk',b).hidden=true;$('#last',b).hidden=false};tm=setInterval(()=>{el.textContent=LETTER.slice(0,++n);el.parentNode.scrollTop=1e5;if(n>=LETTER.length)fin()},22);$('#sk',b).onclick=fin;
  $$('.fl .h',b).forEach((h,k)=>h.style.cssText=`left:${8+k*16}%;animation-duration:${8+k}s;animation-delay:${-k*2}s`);
  au=new Audio('music/letter.wav');au.loop=true;au.volume=.5;const m=()=>{store.set('lm',+$('#mu',b).checked);$('#mu',b).checked?au.play().catch(()=>{}):au.pause()};$('#mu',b).onchange=m;if(store.get('lm',0))m();
  $('#last',b).onclick=night}}}};
function night(){const o=document.createElement('div');o.id='night';o.innerHTML=`<canvas></canvas><div class="nm"><p style="--d:2s">In this little world I made, every pixel reminds me of you.</p><p style="--d:7s">ilove yousoo much asaw</p><p style="--d:11s">always remmeber minamahal kita wantawsantaym</p></div><button id="back">Back to the desktop</button>`;document.body.append(o);
 const c=$('canvas',o),W=160,H=Math.max(90,Math.round(160*innerHeight/innerWidth));c.width=W;c.height=H;const x=c.getContext('2d'),hi=new Image();hi.src='img/heart-s.png';
 const st=Array.from({length:70},()=>[Math.random()*W,Math.random()*H*.7,Math.random()*6]),ff=Array.from({length:16},()=>[Math.random()*W,H*.6+Math.random()*H*.35,Math.random()*6]),hs=Array.from({length:7},(_,i)=>[i*23%W,H+i*17]);let raf;
 const f=t=>{t/=1000;x.fillStyle='#14123f';x.fillRect(0,0,W,H);x.fillStyle='#2a2260';x.fillRect(0,0,W,H*.35);
  st.forEach(s=>{x.fillStyle=Math.sin(t*2+s[2])>0?'#fff6c8':'#8c86c4';x.fillRect(s[0]|0,s[1]|0,1,1);if(s[2]>5.4&&Math.sin(t*2+s[2])>.6)x.fillRect((s[0]|0)-1,s[1]|0,3,1)});
  x.fillStyle='#1d3a3c';x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=2)x.lineTo(i,H*.82+Math.sin(i/22)*5);x.lineTo(W,H);x.fill();
  ff.forEach(p=>{const a=Math.sin(t*2+p[2]);x.fillStyle=a>0?'#ffee7a':'#6b6a3a';x.fillRect((p[0]+Math.sin(t*.6+p[2])*8)|0,(p[1]+Math.cos(t*.5+p[2])*5)|0,1,1)});
  hs.forEach(h=>{h[1]-=.12;if(h[1]<-8)h[1]=H+4;x.drawImage(hi,(h[0]+Math.sin(t+h[1]/9)*4)|0,h[1]|0)});raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);
 $('#back',o).onclick=()=>{cancelAnimationFrame(raf);o.remove()}}
