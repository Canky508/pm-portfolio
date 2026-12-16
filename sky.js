// Camera-space particles over two offline cloud / Milky Way plates. No network or GPU requirement.
(() => {
  const layer = document.querySelector('.sky');
  const canvas = document.querySelector('#sky');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mode = document.querySelector('.mode');
  const stage = document.querySelector('.stage');
  const night = () => document.body.classList.contains('night');
  const tau = Math.PI * 2;
  const stars = Array.from({length:320}, () => ({
    x:Math.random(), y:Math.random(), z:Math.random(), phase:Math.random()*tau
  }));
  let width, height, frame, visible = true, last = 0, clock = 0, mix = +night();
  let x = 0, y = 0, targetX = 0, targetY = 0, burst = null;
  let panX = 0, panY = 0;
  function size() {
    width = layer.clientWidth; height = layer.clientHeight;
    const ratio = Math.min(width < 760 ? 1 : 1.6, devicePixelRatio || 1);
    canvas.width = width * ratio; canvas.height = height * ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    start();
  }
  function gleam(px, py, r, opacity, color) {
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    if (r < 1.5) return ctx.fillRect(px,py,r,r);
    ctx.beginPath();
    ctx.moveTo(px,py-r*1.9);
    for(let j=0;j<4;j++) {
      const a = j * tau / 4;
      ctx.quadraticCurveTo(px,py,px+Math.cos(a)*r*1.4,py+Math.sin(a)*r*1.9);
    }
    ctx.fill();
  }
  function shoot(time, i) {
    const q = ((time+1.7*i+.18) % (5+i)) / 1.55;
    if(q>1) return;
    const px = width*(.65+i*.17-q*.4), py=height*(.005+i*.08+q*.36);
    const dx = Math.min(165,.21*width), dy = -dx*.46;
    const paint = ctx.createLinearGradient(px,py,px+dx,py+dy);
    paint.addColorStop(0,'#fffbe8'); paint.addColorStop(1,'#bdf3ff00');
    ctx.globalAlpha = mix * Math.sin(q*Math.PI)*.9;
    ctx.strokeStyle=paint;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+dx,py+dy);ctx.stroke();
    gleam(px,py,2.9,ctx.globalAlpha,'#fffaee');
  }
  function draw(now) {
    frame = 0;
    if (!reduce.matches && now-last < (width < 760 ? 1000/24 : 1000/45)) { frame=requestAnimationFrame(draw); return; }
    const dt = Math.min(.055,(now-last)/1000);last=now;
    if(!reduce.matches) clock+=dt;
    const target = +night();
    mix = reduce.matches ? target : mix + Math.sign(target-mix)*Math.min(dt*1.5,Math.abs(target-mix));
    x += (targetX-x)*.07; y += (targetY-y)*.07;
    if (Math.abs(targetX-x) < .002) x = targetX;
    if (Math.abs(targetY-y) < .002) y = targetY;
    const nextX = reduce.matches ? 0 : x*13, nextY = reduce.matches ? 0 : y*9;
    if (nextX !== panX || nextY !== panY) {
      panX = nextX; panY = nextY;
      layer.style.setProperty('--pan-x',`${-panX}px`); layer.style.setProperty('--pan-y',`${-panY}px`);
      stage.style.setProperty('--portrait-x',`${panX*.43}px`);stage.style.setProperty('--portrait-y',`${panY*.45}px`);
    }
    ctx.clearRect(0,0,width,height);
    if (burst && now-burst.time > 1350) burst=null;
    const warp = burst ? Math.sin(Math.PI*(now-burst.time)/1350) : 0;
    const count = width < 720 ? 56 : stars.length;
    for(let i=0;i<count;i++) {
      const p = stars[i];
      const d = (p.z+clock*.013)%1, depth = .18 + d*d;
      const u = (p.x-.5)*(1+depth*.24+warp*.15)+.5;
      const v = (p.y-.5)*(1+depth*.24+warp*.15)+.5;
      const px = width*u-panX*depth*2, py=height*v-panY*depth*2;
      const brilliance = .63+.37*Math.sin(clock*1.7+p.phase);
      if (mix && v<.94) {
        const r = i%13===0 ? 2.4+depth*2 : .48+depth*1.35;
        gleam(px,py,r,mix*brilliance*Math.min(1,depth*1.5)*(1-Math.pow(d,22)),i%5===0?'#ffe3af':'#f2fbff');
      }
      if (mix<1 && i%9===0 && (u>.52 || u<.1)) {
        gleam(px,py,1.7+depth*2.4,(1-mix)*brilliance*.9,'#fffdfa');
      }
      if(mix<1 && i%6===0) {
        const ax=((p.x+clock*.012*depth)%1)*width - panX*depth*2;
        const ay=((p.y+clock*.026*depth)%1)*height+Math.sin(clock+p.phase)*12;
        const r = 1.6+p.z*4.2;
        ctx.save(); ctx.translate(ax,ay); ctx.rotate(clock*.65+p.phase); ctx.scale(.4+Math.sin(clock+p.phase)*.6,1);
        ctx.globalAlpha=(1-mix)*(.36+p.z*.48);
        ctx.fillStyle=i%18===0?'#ffa895':'#fffdf1';ctx.beginPath();ctx.ellipse(0,0,r*.48,r,0,0,tau);ctx.fill();ctx.restore();
      }
    }
    if (mix && !reduce.matches) for (let i=0;i<3;i++) shoot(clock,i);
    if (burst && !reduce.matches) {
      const t = (now-burst.time)/1350;
      for(let j=0;j<46;j++) {
        const p=stars[j],a=p.phase;
        const travel=(.3+p.x)*width*(1-(1-t)**3)*.8;
        gleam(burst.x+Math.cos(a)*travel,burst.y+Math.sin(a)*travel,2+4*p.y,Math.max(0,.86*(1-t)),j%2?'#ffdaae':'#f1fbff');
      }
    }
    ctx.globalAlpha = 1;
    if(!reduce.matches) frame = requestAnimationFrame(draw);
  }
  function start() {
    cancelAnimationFrame(frame);
    const halt = !visible || document.hidden || document.body.classList.contains('reading') || document.querySelector('dialog').open;
    layer.classList.toggle('still',halt || reduce.matches);
    if(!halt) frame=requestAnimationFrame(draw);
  }
  addEventListener('pointermove', e=>{
    if(!visible || reduce.matches || e.pointerType==='touch') return;
    targetX=e.clientX/width*2-1;targetY=e.clientY/height*2-1;
  },{passive:true});
  mode.addEventListener('click',()=>{
    const box=mode.getBoundingClientRect();
    burst=reduce.matches?null:{time:performance.now(),x:box.left+box.width/2,y:box.top+box.height/2};
    start();
  });
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start();}).observe(stage);
  const observer = new MutationObserver(start);
  observer.observe(document.body,{attributes:true,attributeFilter:['class']});
  observer.observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
  reduce.addEventListener('change',start);
  document.addEventListener('visibilitychange',start);
  new ResizeObserver(size).observe(layer);
  size();
})();
