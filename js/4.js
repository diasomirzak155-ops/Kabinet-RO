
(()=>{
 const canvas=document.getElementById('zplSnowCanvas');if(!canvas)return;
 const ctx=canvas.getContext('2d',{alpha:true});let w=0,h=0,dpr=1,flakes=[],raf=0,last=0;
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const count=()=>Math.min(155,Math.max(70,Math.round(innerWidth/9)));
 function resize(){dpr=Math.min(devicePixelRatio||1,1.6);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:count()},()=>({x:Math.random()*w,y:Math.random()*h,r:.65+Math.random()*2.05,v:.42+Math.random()*1.45,drift:(Math.random()-.5)*.55,phase:Math.random()*Math.PI*2,alpha:.3+Math.random()*.55,twinkle:.006+Math.random()*.018}));}
 function draw(t){if(!ctx)return;const dt=Math.min(2,(t-last)/16.67||1);last=t;ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.v*dt;f.x+=(f.drift+Math.sin(t*.0007+f.phase)*.24)*dt;f.phase+=f.twinkle*dt;if(f.y>h+4){f.y=-5;f.x=Math.random()*w}if(f.x>w+5)f.x=-5;if(f.x< -5)f.x=w+5;const a=f.alpha*(.78+.22*Math.sin(f.phase));ctx.beginPath();const grad=ctx.createRadialGradient(f.x-f.r*.28,f.y-f.r*.32,.1,f.x,f.y,f.r*1.25);grad.addColorStop(0,'rgba(255,255,255,'+Math.min(1,a+.22)+')');grad.addColorStop(.62,'rgba(240,249,255,'+a+')');grad.addColorStop(1,'rgba(210,232,248,'+(a*.22)+')');ctx.fillStyle=grad;ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();if(f.r>1.5){ctx.beginPath();ctx.strokeStyle='rgba(205,239,255,'+(a*.35)+')';ctx.lineWidth=.45;ctx.moveTo(f.x-f.r*1.8,f.y);ctx.lineTo(f.x+f.r*1.8,f.y);ctx.stroke();}}
 if(!reduced)raf=requestAnimationFrame(draw);
 }
 resize();addEventListener('resize',resize,{passive:true});if(reduced){draw(0)}else{raf=requestAnimationFrame(draw)}
 const pad=n=>String(n).padStart(2,'0');
 function tick(){const now=Date.now(),target=new Date('2027-01-01T00:00:00+05:00').getTime(),left=Math.max(0,target-now),s=Math.floor(left/1000);const days=Math.floor(s/86400),hours=Math.floor(s%86400/3600),minutes=Math.floor(s%3600/60),seconds=s%60;document.getElementById('zplDays').textContent=pad(days);document.getElementById('zplHours').textContent=pad(hours);document.getElementById('zplMinutes').textContent=pad(minutes);document.getElementById('zplSeconds').textContent=pad(seconds);if(left===0)document.querySelector('#zplNewYearCountdown .zpl-count-label').textContent='✦ С Новым 2027 годом! ✦';}
 tick();setInterval(tick,1000);
})();
