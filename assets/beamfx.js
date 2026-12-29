/* Animated light-streak background for the homepage: soft grey streaks in three depth layers that drift upward,
   pulse and wrap around. Any element with class "beamfx" gets a canvas; add class "fade-up" to fade it towards the top.
   Performance: each layer's blurred streak is pre-rendered once into a sprite, so a frame is just 24 cheap image draws
   (no per-frame blur filters or gradients); the canvas renders at half resolution (the streaks are soft, so it looks the same);
   motion is time-based so speed stays even when a frame is late; it pauses off screen, in hidden tabs and for reduced motion.
   To remove: delete this file, its <script> tag and the .beamfx divs. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, root=document.documentElement;
  var RES=0.5, LAYERS=3, PER=8, SL=600, sprites=[], spriteTheme='';
  function buildSprites(){
    var light=root.getAttribute('data-theme')==='light', rgb=light?'40,40,48':'205,208,216';
    if(spriteTheme===rgb)return; spriteTheme=rgb; sprites=[];
    for(var l=1;l<=LAYERS;l++){
      var w=10+l*5, blur=2+l*2, pad=blur*3, c=document.createElement('canvas');
      c.width=Math.ceil((w+pad*2)*RES); c.height=Math.ceil((SL+pad*2)*RES);
      var x=c.getContext('2d'); x.scale(RES,RES);
      var g=x.createLinearGradient(0,pad,0,pad+SL);
      g.addColorStop(0,'rgba('+rgb+',0)');g.addColorStop(.2,'rgba('+rgb+',.5)');g.addColorStop(.5,'rgba('+rgb+',1)');
      g.addColorStop(.8,'rgba('+rgb+',.5)');g.addColorStop(1,'rgba('+rgb+',0)');
      x.filter='blur('+blur+'px)'; x.fillStyle=g; x.fillRect(pad,pad,w,SL);
      sprites[l]={c:c,w:w+pad*2,h:SL+pad*2,pad:pad};
    }
  }
  function make(el){
    var cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';el.appendChild(cv);
    var ctx=cv.getContext('2d',{alpha:true}),W=0,H=0,beams=[],raf=0,visible=true,last=0,fade=null,up=el.classList.contains('fade-up');
    function beam(l,anyY){return{x:Math.random()*W*1.3-W*0.15,y:anyY?Math.random()*H*1.6-H*0.3:H+50,len:Math.max(H,700)*1.6,
      a:(-35+Math.random()*10)*Math.PI/180,sp:(.2+l*.2+Math.random()*.2)*60,op:.08+l*.05+Math.random()*.1,ph:Math.random()*6.28,ps:(.01+Math.random()*.015)*60,l:l}}
    function size(){var r=el.getBoundingClientRect();W=r.width;H=r.height;
      cv.width=Math.round(W*RES);cv.height=Math.round(H*RES);beams=[];
      fade=ctx.createLinearGradient(0,0,0,H);
      if(up){fade.addColorStop(0,'rgba(0,0,0,0)');fade.addColorStop(.6,'#000')}else{fade.addColorStop(.4,'#000');fade.addColorStop(1,'rgba(0,0,0,0)')}
      for(var l=1;l<=LAYERS;l++)for(var i=0;i<PER;i++)beams.push(beam(l,true))}
    function frame(now){
      var dt=last?Math.min((now-last)/1000,.05):0; last=now;
      buildSprites();
      ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.clearRect(0,0,cv.width,cv.height);
      for(var i=0;i<beams.length;i++){var b=beams[i];
        if(dt){b.y-=b.sp*(b.l/LAYERS+.5)*dt;b.ph+=b.ps*dt;if(b.y+b.len<-50)beams[i]=b=beam(b.l,false)}
        var s=sprites[b.l],k=b.len/SL,cos=Math.cos(b.a)*RES,sin=Math.sin(b.a)*RES;
        ctx.setTransform(cos,sin,-sin,cos,b.x*RES,b.y*RES);
        ctx.globalAlpha=Math.min(1,b.op*(.8+Math.sin(b.ph)*.4));
        ctx.drawImage(s.c,-s.w/2,-s.pad*k,s.w,s.h*k)}
      ctx.setTransform(RES,0,0,RES,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-in';ctx.fillStyle=fade;ctx.fillRect(0,0,W,H);
      if(!reduce&&visible&&!document.hidden)raf=requestAnimationFrame(frame);else{raf=0;last=0}}
    function kick(){if(!raf&&visible&&!document.hidden){last=0;raf=requestAnimationFrame(frame)}}
    size();frame(0);
    var t,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(t);t=setTimeout(function(){size();if(!raf)frame(0)},150)});
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(!reduce)kick()},{rootMargin:'100px'}).observe(el);
    document.addEventListener('visibilitychange',function(){if(!reduce)kick()});
    new MutationObserver(function(){if(!raf)frame(0)}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  }
  function init(){var els=document.querySelectorAll('.beamfx');for(var i=0;i<els.length;i++)make(els[i])}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
