/*!
 * Missis animated pixel companion for I Miss You OS.
 * No dependencies. Place this script after your existing desktop scripts.
 * Original sprite artwork, used with permission of the project's owner.
 */
(() => {
  'use strict';
  const script = document.currentScript;
  const userConfig = window.MISSIS_PET_CONFIG || {};
  const spriteURL = userConfig.sprite || new URL('../img/Missis_Pixel_Sprite_Sheet.png', script ? script.src : location.href).href;
  const CONFIG = {
    size: Math.max(70, Math.min(240, Number(userConfig.size) || 156)),
    speed: Math.max(35, Math.min(250, Number(userConfig.speed) || 95)),
    reducedMotion: Boolean(userConfig.static)
  };
  const ID = 'missis-pet-layer';
  const WALK = [1, 2, 3, 2];
  const WAVE = [4, 5, 6, 5, 6, 5, 4];
  // Each entry is a timed scene. Horizontal positions are resolved per viewport.
  // Hidden and partially off-screen positions produce real clipped peeks.
  const SCENES = [
    {name:'peek', from:'hideR', to:'peekR', ms:800, face:-1, text:'peek'},
    {name:'peek', from:'peekR', to:'peekR', ms:1600, face:-1},
    {name:'enter', from:'peekR', to:'right', ms:950, face:-1},
    {name:'wave', from:'right', to:'right', ms:2800, face:1},
    {name:'walk', from:'right', to:'left', face:-1},
    {name:'idle', from:'left', to:'left', ms:1100, face:-1},
    {name:'peek', from:'left', to:'peekL', ms:700, face:1},
    {name:'peek', from:'peekL', to:'peekL', ms:1700, face:1},
    {name:'peek', from:'peekL', to:'hideL', ms:600, face:1},
    {name:'hidden', from:'hideL', to:'hideL', ms:850, face:1},
    {name:'peek', from:'hideL', to:'peekL', ms:650, face:1},
    {name:'enter', from:'peekL', to:'left', ms:800, face:1},
    {name:'walk', from:'left', to:'middle', face:1},
    {name:'wave', from:'middle', to:'middle', ms:3000, face:1},
    {name:'walk', from:'middle', to:'right', face:1},
    {name:'peek', from:'right', to:'peekR', ms:700, face:-1},
    {name:'peek', from:'peekR', to:'hideR', ms:650, face:-1},
    {name:'hidden', from:'hideR', to:'hideR', ms:950, face:-1}
  ];
  function mount() {
    if (document.getElementById(ID)) return;
    const desktop = document.getElementById('desktop');
    const parent = desktop || document.body;
    if (!parent) return;
    const layer = document.createElement('div');
    layer.id = ID;
    const style = document.createElement('style');
    style.textContent = `
      #${ID}{position:${desktop?'absolute':'fixed'};inset:0;overflow:hidden;pointer-events:none;z-index:auto;contain:layout paint style;user-select:none;}
      #${ID} .mp-pet{all:unset;position:absolute;display:block;left:0;top:0;box-sizing:border-box;pointer-events:auto;cursor:pointer;touch-action:manipulation;will-change:transform;outline:none;box-shadow:none!important;background:transparent!important;}
      #${ID} .mp-pet:focus-visible{outline:2px dashed #e774a5;outline-offset:-12px;border-radius:25px}
      #${ID} .mp-pet canvas{display:block;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;filter:drop-shadow(0 2px 0 rgba(63,27,49,.17))}
      #${ID} .mp-heart{position:absolute;top:8%;left:50%;font:22px monospace;color:#d64c82;text-shadow:2px 2px #fff4f7;opacity:0;pointer-events:none;transform:translate(-50%,0)}
      #${ID} .mp-heart.show{animation:mp-heart-pop 1.3s steps(12) both}
      @keyframes mp-heart-pop{0%{opacity:0;transform:translate(-50%,5px) scale(.6)}18%{opacity:1;transform:translate(-50%,-4px) scale(1.1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-35px) scale(.85)}}
      @media(prefers-reduced-motion:reduce){#${ID} .mp-heart.show{animation:none;opacity:1}}
    `;
    document.head.append(style);
    const pet = document.createElement('button');
    pet.type = 'button';
    pet.className = 'mp-pet';
    pet.hidden = true;
    pet.setAttribute('aria-label','Missis, tap to wave');
    pet.title = 'Tap to wave ♡';
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    canvas.setAttribute('aria-hidden','true');
    const heart = document.createElement('span');
    heart.className = 'mp-heart';
    heart.setAttribute('aria-hidden','true');
    heart.textContent = '♥';
    pet.append(canvas,heart);
    layer.append(pet);
    // Keep desktop icons, windows and taskbar clickable, above the companion.
    parent.insertBefore(layer,parent.firstChild);

    const ctx = canvas.getContext('2d');
    if (!ctx) { layer.remove(); style.remove(); return; }
    const sprite = new Image();
    sprite.decoding = 'async';
    const mql = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    let ready=false, stopped=false, raf=0, last=0, elapsed=0, sceneIndex=0, lastFrame=-1, lastFace=0;
    let currentX=0, currentY=0, width=0, height=0, size=0, clickWave=null, heartTimer=0;
    let frames=[];
    const isStatic = () => CONFIG.reducedMotion || Boolean(mql && mql.matches);
    const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
    const lerp=(a,b,t)=>a+(b-a)*t;
    const smooth=t=>t*t*(3-2*t);
    function geometry() {
      width=layer.clientWidth; height=layer.clientHeight;
      if (!width || !height) return false;
      // Scale down for phones and short displays.
      size=Math.round(Math.min(CONFIG.size, Math.max(72,width*.29), Math.max(60,height*.26)));
      pet.style.width=size+'px'; pet.style.height=size+'px';
      return true;
    }
    function position(name) {
      switch(name){
        case 'hideL': return -size*.56;
        case 'peekL': return -size*.06;
        case 'left': return size*.68;
        case 'middle': return width*.52;
        case 'right': return width-size*.68;
        case 'peekR': return width+size*.06;
        case 'hideR': return width+size*.56;
        default: return width*.5;
      }
    }
    function sceneLength(s) {
      if(s.ms) return s.ms;
      return Math.max(900,Math.abs(position(s.to)-position(s.from))/CONFIG.speed*1000);
    }
    function draw(frame,face) {
      if(frame===lastFrame && face===lastFace) return;
      lastFrame=frame; lastFace=face;
      const box=frames[frame]; if(!box) return;
      ctx.clearRect(0,0,128,128);
      ctx.save(); ctx.imageSmoothingEnabled=false;
      if(face<0){ctx.translate(128,0);ctx.scale(-1,1)}
      // The generated poses have very slightly different baselines. Each
      // frame gets a small explicit alignment correction to keep feet steady.
      ctx.drawImage(sprite,box.x,box.y,box.w,box.h,0,box.dy,128,128);
      ctx.restore();
    }
    function place(x,y) {
      currentX=x; currentY=y;
      pet.style.transform='translate3d('+Math.round(x-size/2)+'px,'+Math.round(y)+'px,0)';
    }
    function burst(){
      clearTimeout(heartTimer);
      heart.classList.remove('show'); void heart.offsetWidth; heart.classList.add('show');
      heartTimer=setTimeout(()=>heart.classList.remove('show'),1400);
    }
    function waveNow(){
      if(!ready) return;
      clickWave={x:clamp(currentX,size*.5,width-size*.5),y:currentY,time:0};
      burst(); pet.focus({preventScroll:true});
    }
    pet.addEventListener('click',waveNow);
    function render(ts){
      if(stopped) return;
      raf=requestAnimationFrame(render);
      const dt=last?Math.min(70,Math.max(0,ts-last)):0;last=ts;
      if(!ready || document.hidden || !geometry()){pet.style.visibility='hidden';return}
      pet.style.visibility='visible';
      const y=Math.max(0,height-size-4);
      if(clickWave){
        pet.style.pointerEvents='auto'; pet.dataset.action='wave';
        clickWave.time+=dt;
        place(clamp(clickWave.x,size*.5,width-size*.5),y);
        draw(WAVE[Math.floor(clickWave.time/220)%WAVE.length],1);
        if(clickWave.time>2250){clickWave=null; /* resume near the tapped position */
          sceneIndex= currentX>width*.56 ? 4 : 12; elapsed=0;
          const s=SCENES[sceneIndex];
          const start=position(s.from),end=position(s.to);
          const t=clamp((currentX-start)/(end-start||1),0,1);
          elapsed=t*sceneLength(s);
        }
        return;
      }
      if(isStatic()){
        pet.style.pointerEvents='auto'; pet.dataset.action='idle';
        draw(4,1); place(position('right'),y); return;
      }
      elapsed+=dt;
      let scene=SCENES[sceneIndex],length=sceneLength(scene);
      while(elapsed>=length){elapsed-=length;sceneIndex=(sceneIndex+1)%SCENES.length;scene=SCENES[sceneIndex];length=sceneLength(scene)}
      const t=clamp(elapsed/length,0,1);
      const linear=scene.name==='walk';
      const x=lerp(position(scene.from),position(scene.to),linear?t:smooth(t));
      let frame=4,face=scene.face,offset=0;
      if(scene.name==='walk'||scene.name==='enter'){frame=WALK[Math.floor(elapsed/150)%WALK.length];offset=-Math.round(Math.abs(Math.sin(elapsed/150*Math.PI))*1.8)}
      else if(scene.name==='peek'){frame=7}
      else if(scene.name==='wave'){frame=WAVE[Math.floor(elapsed/220)%WAVE.length];face=1}
      else if(scene.name==='idle'){frame=0}
      else if(scene.name==='hidden'){frame=7}
      place(x,y+offset);draw(frame,face);
      pet.dataset.action=scene.name;
      pet.style.pointerEvents=scene.name==='hidden'?'none':'auto';
    }
    sprite.onload=()=>{
      const gw=sprite.naturalWidth/4,gh=sprite.naturalHeight/2;
      frames=Array.from({length:8},(_,i)=>{const col=i%4,row=Math.floor(i/4),x=Math.round(col*gw),y=Math.round(row*gh);return{x,y,w:Math.round((col+1)*gw)-x,h:Math.round((row+1)*gh)-y,dy:[0,1,0,1,0,0,0,0][i]}});
      ready=true;pet.hidden=false;
      raf=requestAnimationFrame(render);
    };
    sprite.onerror=()=>{layer.remove();style.remove();console.warn('Missis Companion: sprite sheet not found. Check img/Missis_Pixel_Sprite_Sheet.png.');};
    sprite.src=spriteURL;
    window.MissisPet={
      wave:waveNow,
      destroy(){stopped=true;cancelAnimationFrame(raf);clearTimeout(heartTimer);layer.remove();style.remove();delete window.MissisPet;}
    };
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
