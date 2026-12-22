// Personal update: preserves the original desktop and all unrelated applications.
(() => {
  const $q = (root, selector) => root.querySelector(selector);
  const formatTime = s => Number.isFinite(s) ? Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0') : '0:00';
  const save = (k,v) => store.set(k,v);

  APPS.memories.w=540; APPS.memories.h=520;
  APPS.memories.init = b => {
    let i=0;
    b.innerHTML='<div class="paper c memory-view"><div class="fr real-photo"><img alt=""></div><div class="big photo-caption"></div><small class="photo-date"></small><div class="row"><button class="prev">Previous</button><span class="counter"></span><button class="next">Next</button></div><button class="enlarge">View full photo</button></div>';
    const img=$q(b,'img');
    const draw=()=>{const p=D.photos[i];img.src=p.src;img.alt=p.cap;$q(b,'.photo-caption').textContent=p.cap;$q(b,'.photo-date').textContent=p.date||'';$q(b,'.counter').textContent=(i+1)+' / '+D.photos.length;};
    const step=d=>{i=(i+d+D.photos.length)%D.photos.length;draw()};
    $q(b,'.prev').onclick=()=>step(-1);$q(b,'.next').onclick=()=>step(1);
    const full=()=>{
      const v=document.createElement('div');v.className='memory-lightbox';v.innerHTML='<button aria-label="Close full photo">Close X</button><img alt="">';
      const large=$q(v,'img');large.src=D.photos[i].src;large.alt=D.photos[i].cap;
      document.body.append(v);$q(v,'button').focus();
      const key=e=>{if(e.key==='Escape')close()};const close=()=>{v.remove();document.removeEventListener('keydown',key)};
      $q(v,'button').onclick=close;v.onclick=e=>{if(e.target===v)close()};document.addEventListener('keydown',key);
    };
    $q(b,'.enlarge').onclick=full;img.onclick=full;draw();
  };

  APPS.diary.w=600; APPS.diary.h=470;
  APPS.diary.init=b=>{
    let i=0;const read=store.get('diaryread',[]);
    b.innerHTML='<div class="diary-layout"><nav class="diary-nav" aria-label="Diary entries"></nav><article class="diary-paper"><div class="diary-date"></div><div class="diary-text"></div></article></div><div class="row diary-controls"><button class="prev">Previous</button><small class="diary-count"></small><button class="next">Next</button></div>';
    const nav=$q(b,'.diary-nav');
    const draw=()=>{const entry=D.diary[i];if(!read.includes(i)){read.push(i);save('diaryread',read)};nav.replaceChildren();D.diary.forEach((d,j)=>{const btn=document.createElement('button');btn.textContent=d.d;btn.classList.toggle('on',i===j);btn.onclick=()=>{i=j;draw()};nav.append(btn)});$q(b,'.diary-date').textContent=entry.d;$q(b,'.diary-text').textContent=entry.t;$q(b,'.diary-count').textContent=(i+1)+' / '+D.diary.length;$q(b,'.prev').disabled=i===0;$q(b,'.next').disabled=i===D.diary.length-1;$q(b,'.diary-paper').scrollTop=0;};
    $q(b,'.prev').onclick=()=>{if(i>0){i--;draw()}};$q(b,'.next').onclick=()=>{if(i<D.diary.length-1){i++;draw()}};draw();
  };

  // The exact, previously approved secret letter is re-used as requested.
  APPS.thousand.w=610;APPS.thousand.h=520;
  APPS.thousand.init=b=>{
    let mode='letter',p=0,reason=0;
    const paragraphs=LETTER.split(/\n\s*\n/).filter(Boolean);
    const pages=[];let page='';
    for(const part of paragraphs){if(page && (page+'\n\n'+part).length>490){pages.push(page);page=''}page+=(page?'\n\n':'')+part}if(page)pages.push(page);
    b.innerHTML='<div class="row notebook-tabs"><button class="book-tab on">My letter</button><button class="reason-tab">Little reasons</button></div><div class="notebook-content"></div><div class="row notebook-nav"><button class="previous">Previous</button><span class="page-count"></span><button class="forward">Next</button></div>';
    const content=$q(b,'.notebook-content');
    const draw=()=>{
      content.replaceChildren();
      const paper=document.createElement('article');paper.className='notebook-paper turn-page';
      const h=document.createElement('div');h.className='book-title';h.textContent=mode==='letter'?'A Thousand Ways to Love You':'A little reason I love you';
      const sub=document.createElement('div');sub.className='book-sub';sub.textContent=mode==='letter'?'Every page is a little piece of my heart.':'Reason '+(reason+1);
      const para=document.createElement('div');para.className='book-words';para.textContent=mode==='letter'?pages[p]:D.ways[reason];
      paper.append(h,sub,para);content.append(paper);content.scrollTop=0;
      $q(b,'.book-tab').classList.toggle('on',mode==='letter');$q(b,'.reason-tab').classList.toggle('on',mode==='reasons');
      let n=mode==='letter'?p:reason,max=mode==='letter'?pages.length:D.ways.length;
      $q(b,'.page-count').textContent=(n+1)+' / '+max;$q(b,'.previous').disabled=n===0;$q(b,'.forward').disabled=n===max-1;
    };
    $q(b,'.book-tab').onclick=()=>{mode='letter';draw()};$q(b,'.reason-tab').onclick=()=>{mode='reasons';draw()};
    const step=d=>{if(mode==='letter')p=Math.max(0,Math.min(pages.length-1,p+d));else reason=Math.max(0,Math.min(D.ways.length-1,reason+d));draw()};
    $q(b,'.previous').onclick=()=>step(-1);$q(b,'.forward').onclick=()=>step(1);draw();
  };

  APPS.songs.h=540;APPS.songs.w=480;
  APPS.songs.init=b=>{
    let i=Number(store.get('track',0))%D.playlist.length,shuffle=false,repeat=false;
    const a=new Audio();a.preload='metadata';a.volume=Math.max(0,Math.min(1,Number(store.get('vol',.7))));
    b.innerHTML='<div class="paper c cassette-player"><div class="cas"><img src="img/cassette_big.png" alt="Pixel cassette"><img class="reel l" src="img/reel.png" alt=""><img class="reel r" src="img/reel.png" alt=""></div><div class="big current-song"></div><input class="seek" aria-label="Seek" type="range" min="0" max="1000" value="0"><small class="time">0:00 / 0:00</small><div class="row"><button class="prev">|&lt;</button><button class="play">Play</button><button class="next">&gt;|</button></div><div class="row wrap"><button class="shuffle" aria-pressed="false">Shuffle</button><button class="repeat" aria-pressed="false">Repeat</button><label>Volume <input class="volume" aria-label="Volume" type="range" min="0" max="1" step=".05"></label></div><small class="audio-status" aria-live="polite"></small></div><ul class="lst playlist"></ul>';
    const q=s=>$q(b,s), list=q('.playlist');q('.volume').value=a.volume;
    D.playlist.forEach((t,j)=>{const li=document.createElement('li');const btn=document.createElement('button');btn.textContent=t.title;btn.onclick=()=>set(j,true);li.append(btn);list.append(li)});
    const play=()=>a.play().catch(()=>q('.audio-status').textContent='Tap Play again to start audio.');
    const set=(j,start=false)=>{i=(j+D.playlist.length)%D.playlist.length;save('track',i);a.src=D.playlist[i].file;q('.current-song').textContent=D.playlist[i].title;q('.audio-status').textContent='';q('.seek').value=0;q('.time').textContent='0:00 / 0:00';[...list.children].forEach((li,k)=>li.classList.toggle('sel',k===i));if(start)play()};
    const next=()=>{if(shuffle&&D.playlist.length>1){let j=i;while(j===i)j=Math.floor(Math.random()*D.playlist.length);set(j,true)}else set(i+1,true)};
    a.onplay=()=>{q('.play').textContent='Pause';b.classList.add('playing')};a.onpause=()=>{q('.play').textContent='Play';b.classList.remove('playing')};
    a.onended=()=>{if(repeat){a.currentTime=0;play()}else next()};
    a.onerror=()=>q('.audio-status').textContent='Could not load this track.';
    a.ontimeupdate=a.onloadedmetadata=()=>{q('.seek').value=Number.isFinite(a.duration)?a.currentTime/a.duration*1000:0;q('.time').textContent=formatTime(a.currentTime)+' / '+formatTime(a.duration)};
    q('.seek').oninput=e=>{if(Number.isFinite(a.duration))a.currentTime=a.duration*Number(e.target.value)/1000};
    q('.volume').oninput=e=>{a.volume=Number(e.target.value);save('vol',a.volume)};
    q('.play').onclick=()=>a.paused?play():a.pause();q('.prev').onclick=()=>set(i-1,true);q('.next').onclick=next;
    q('.shuffle').onclick=()=>{shuffle=!shuffle;q('.shuffle').classList.toggle('on',shuffle);q('.shuffle').setAttribute('aria-pressed',shuffle)};
    q('.repeat').onclick=()=>{repeat=!repeat;q('.repeat').classList.toggle('on',repeat);q('.repeat').setAttribute('aria-pressed',repeat)};
    set(i);onClose(b,()=>{a.onended=a.onerror=a.onpause=a.onplay=a.ontimeupdate=a.onloadedmetadata=null;a.pause();a.removeAttribute('src');a.load()});
  };

  const FLOWERS=[
    {id:'rose',name:'Rose',main:'#d64a78',shade:'#a82e59',light:'#ff9bb9',message:'Thank you for all the ordinary moments that became special because of you.'},
    {id:'tulip',name:'Tulip',main:'#f590bf',shade:'#c44b8b',light:'#ffd1e7',message:'I hope you always remember how beautiful and special you are, asaw.'},
    {id:'sunflower',name:'Sunflower',main:'#f6c84f',shade:'#ce842d',light:'#fff0a0',message:'Proud na proud ako sayo palagi, even on your quiet days.'},
    {id:'daisy',name:'Daisy',main:'#fff7ee',shade:'#dbb7b7',light:'#ffffff',message:'Your little stories and your laughter are memories I appreciate.'},
    {id:'baby',name:"Baby’s breath",main:'#f4dded',shade:'#d1aaca',light:'#fffafa',message:'I miss you naaaa. Sana okay ka palagi, missis kooo.'}
  ];
  const POS=[[90,39],[57,57],[123,56],[73,76],[109,77],[45,91],[136,91]];
  const ribbons=['#d9568a','#b78bdb','#ffce63','#7eb99a'];
  function flower(ctx,id,x,y,s=1){
    const f=FLOWERS.find(v=>v.id===id)||FLOWERS[0];
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
    const poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach(([a,b],j)=>j?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill()};
    if(id==='rose'){
      poly([[-11,-4],[-7,-8],[0,-10],[8,-7],[12,-1],[10,7],[4,11],[-6,10],[-12,5]],'#552742');
      poly([[-9,-3],[-5,-6],[2,-8],[9,-4],[10,3],[6,8],[-5,8],[-10,3]],f.main);
      rect(-6,-4,8,3,f.light);rect(1,-4,5,6,f.shade);rect(-4,1,8,3,'#b73362');rect(-3,-2,5,3,'#f87ba4');rect(-5,5,10,2,f.shade);
    } else if(id==='tulip'){
      poly([[-11,-10],[-5,-6],[0,-11],[5,-6],[11,-10],[11,4],[7,9],[0,12],[-7,9],[-11,4]],'#552742');
      poly([[-9,-7],[-4,-3],[0,-8],[4,-3],[9,-7],[9,4],[5,8],[-5,8],[-9,4]],f.main);
      rect(-7,-5,3,10,f.light);rect(4,1,3,6,f.shade);
    } else if(id==='baby'){
      for(const [a,b] of [[-7,-5],[3,-8],[9,0],[-3,4],[-10,5]]){rect(a-3,b-3,7,7,'#97738c');rect(a-2,b-2,5,5,f.main);rect(a-1,b-2,2,2,f.light)}
    } else {
      for(let n=0;n<8;n++){let a=n*Math.PI/4;let px=Math.round(Math.cos(a)*8),py=Math.round(Math.sin(a)*8);rect(px-4,py-4,8,8,f.shade);rect(px-3,py-3,6,6,f.main);rect(px-2,py-3,3,2,f.light)}
      rect(-5,-5,10,10,id==='sunflower'?'#7b4b38':'#db9f40');rect(-3,-3,6,6,id==='sunflower'?'#a16b37':'#ffdf73');rect(-2,-2,2,2,'#f8c45a');
    }
    ctx.restore();
  }
  function bouquet(canvas,chosen,ribbon,finished){
    const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
    const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    const poly=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
    rect(0,0,180,170,'#fff6f9');rect(0,0,180,28,'#f8dce9');
    for(let k=0;k<18;k++){let x=(k*37+11)%176,y=7+(k*23)%151;rect(x,y,2,2,'#e6aecb');if(k%4===0){rect(x-2,y,6,1,'#e8bbd2');rect(x,y-2,1,5,'#e8bbd2')}}
    poly([[38,79],[75,95],[91,84],[108,95],[142,79],[113,151],[68,151]],'#8e536e');
    poly([[41,82],[76,98],[91,88],[108,98],[139,82],[111,148],[70,148]],'#e5abc0');
    chosen.forEach((id,i)=>{
      const [x,y]=POS[i];c.strokeStyle='#386b46';c.lineWidth=4;c.beginPath();c.moveTo(x,y+6);c.lineTo(90,142);c.stroke();
      c.strokeStyle='#80b968';c.lineWidth=1;c.stroke();
      let lx=Math.round(x+(90-x)*.45),ly=Math.round(y+(142-y)*.45);
      poly([[lx,ly],[lx-13,ly-8],[lx-13,ly-3],[lx-7,ly+4],[lx,ly+2]],'#75a86a');
    });
    poly([[38,83],[91,115],[142,83],[112,151],[68,151]],'#a9607a');
    poly([[42,87],[91,119],[138,87],[110,149],[70,149]],'#ffd2df');
    poly([[42,87],[78,112],[70,149],[62,133]],'#f0a9c3');poly([[138,87],[103,112],[110,149],[119,130]],'#f3b2ca');
    poly([[42,87],[85,118],[70,146],[59,126]],'#ffe9ed');poly([[138,87],[96,119],[111,146],[122,126]],'#ffe9ed');
    chosen.forEach((id,i)=>{const [x,y]=POS[i];flower(c,id,x,y,1)});
    const rc=ribbons[ribbon]||ribbons[0];poly([[90,129],[70,119],[69,137],[87,135],[90,142],[96,135],[112,138],[112,119]],'#61374e');
    poly([[90,131],[72,122],[72,134],[88,132],[91,138],[95,132],[110,135],[110,122]],rc);rect(87,127,7,9,'#61374e');rect(88,128,5,7,rc);
    if(!chosen.length){c.font='8px monospace';c.fillStyle='#95617c';c.textAlign='center';c.fillText('Choose your flowers',90,56)}
    if(finished){for(const [x,y] of [[21,33],[151,34],[34,60],[146,74]]){rect(x-4,y,3,3,'#e179a4');rect(x+1,y,3,3,'#e179a4');rect(x-4,y+3,8,3,'#e179a4');rect(x-2,y+6,4,2,'#e179a4');rect(x-1,y+8,2,2,'#e179a4')}}
  }
  APPS.xmas.w=620;APPS.xmas.h=580;
  APPS.xmas.init=b=>{
    // Christmas morning unlock retained; ?gift=1 previews it before December 25.
    const unlock=location.search.includes('gift=1')||Date.now()>=new Date(D.xmas.date+'T00:00:00');
    let state=store.get('bouquet-v1',{chosen:[],ribbon:0,done:false});
    if(!state||!Array.isArray(state.chosen))state={chosen:[],ribbon:0,done:false};
    state.chosen=state.chosen.filter(id=>FLOWERS.some(f=>f.id===id)).slice(0,POS.length);state.ribbon=Math.max(0,Math.min(3,Number(state.ribbon)||0));
    let note='Pick at least three flowers for your bouquet.';
    b.innerHTML='<div class="bouquet-app"><header class="bouquet-heading"><img src="img/gift.png" alt=""><div><div class="big">Christmas Flower Shop</div><small>Build a little bouquet, asaw ♡</small></div></header><div class="bouquet-layout"><div class="bouquet-preview"><canvas class="bouquet-art" width="180" height="170" aria-label="Your pixel flower bouquet"></canvas><div class="bouquet-count"></div></div><div class="bouquet-tools"><div class="big">Choose flowers</div><div class="flower-options"></div><div class="big">Choose ribbon</div><div class="ribbon-options"></div><div class="row wrap"><button class="undo-flower">Undo</button><button class="clear-flower">Reset</button></div></div></div><p class="flower-note" aria-live="polite"></p><button class="finish-bouquet">Wrap my bouquet ♡</button><div class="bouquet-card" hidden><div class="snowfall" aria-hidden="true"></div><div class="big">Merry Christmas, asaw!</div><p></p><button class="letter-shortcut">Open your letter</button></div></div>';
    const q=s=>$q(b,s), canvas=q('.bouquet-art');
    const commit=()=>save('bouquet-v1',state);
    FLOWERS.forEach(f=>{
      const btn=document.createElement('button');btn.className='flower-choice';btn.innerHTML='<canvas width="28" height="28" aria-hidden="true"></canvas><span></span>';q('.flower-options').append(btn);
      btn.querySelector('span').textContent=f.name;flower(btn.querySelector('canvas').getContext('2d'),f.id,14,14,.9);
      btn.onclick=()=>{if(state.chosen.length>=POS.length)return;state.chosen.push(f.id);state.done=false;note=f.message;commit();draw()};
    });
    ribbons.forEach((color,i)=>{const btn=document.createElement('button');btn.className='ribbon-choice';btn.style.setProperty('--ribbon',color);btn.setAttribute('aria-label',['Pink ribbon','Lavender ribbon','Golden ribbon','Green ribbon'][i]);q('.ribbon-options').append(btn);btn.onclick=()=>{state.ribbon=i;state.done=false;commit();draw()}});
    const draw=()=>{
      bouquet(canvas,state.chosen,state.ribbon,state.done);
      q('.bouquet-count').textContent=state.chosen.length+' / '+POS.length+' flowers';q('.flower-note').textContent=note;
      [...q('.ribbon-options').children].forEach((btn,i)=>{btn.classList.toggle('on',i===state.ribbon);btn.setAttribute('aria-pressed',i===state.ribbon)});
      [...q('.flower-options').children].forEach(btn=>btn.disabled=state.chosen.length>=POS.length);
      q('.undo-flower').disabled=!state.chosen.length;q('.clear-flower').disabled=!state.chosen.length;
      q('.finish-bouquet').disabled=state.chosen.length<3;q('.bouquet-card').hidden=!state.done;
      q('.finish-bouquet').textContent=state.done?'Bouquet wrapped!':'Wrap my bouquet ♡';
    };
    q('.undo-flower').onclick=()=>{state.chosen.pop();state.done=false;note='You can add another flower.';commit();draw()};
    q('.clear-flower').onclick=()=>{state={chosen:[],ribbon:0,done:false};note='Pick at least three flowers for your bouquet.';commit();draw()};
    q('.finish-bouquet').onclick=()=>{if(!unlock){note='You can assemble your bouquet now. The Christmas card opens on December 25 ♡';draw();return}if(state.chosen.length<3)return;state.done=true;note='A bouquet made just for you.';commit();draw();q('.bouquet-card').scrollIntoView({block:'nearest',behavior:'smooth'})};
    q('.bouquet-card p').textContent=D.xmas.text;
    for(let i=0;i<14;i++){let s=document.createElement('i');s.style.cssText='left:'+((i*37)%99)+'%;animation-delay:'+(-i*.47)+'s;animation-duration:'+(3+i%4)+'s';q('.snowfall').append(s)}
    q('.letter-shortcut').onclick=()=>openApp('secret');draw();
  };
})();
