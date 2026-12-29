/* Animated light-streak background for the homepage: soft grey streaks in three depth layers that drift upward,
   pulse and wrap around, plus a static film grain. Replaces the still streak wallpaper on the homepage.
   Any element with class "beamfx" gets a canvas. To remove: delete this file, its <script> tag and the .beamfx divs. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, root=document.documentElement;
  function grain(){var c=document.createElement('canvas');c.width=c.height=160;var x=c.getContext('2d'),d=x.createImageData(160,160);
    for(var i=0;i<d.data.length;i+=4){var v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=14}x.putImageData(d,0,0);return c.toDataURL()}
  var g=grain();
  function make(el){
    var cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';el.appendChild(cv);
    el.style.backgroundImage='url('+g+')';
    var ctx=cv.getContext('2d'),W=0,H=0,beams=[],raf=0,visible=true,LAYERS=3,PER=8;
    function beam(layer,anyY){return{x:Math.random()*W*1.3-W*0.15,y:anyY?Math.random()*H*1.6-H*0.3:H+50,w:10+layer*5,len:Math.max(H,700)*1.6,
      a:(-35+Math.random()*10)*Math.PI/180,sp:.2+layer*.2+Math.random()*.2,op:.08+layer*.05+Math.random()*.1,ph:Math.random()*6.28,ps:.01+Math.random()*.015,l:layer}}
    function size(){var r=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.5);W=r.width;H=r.height;
      cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);beams=[];
      for(var l=1;l<=LAYERS;l++)for(var i=0;i<PER;i++)beams.push(beam(l,true))}
    function draw(b,rgb){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);
      var o=Math.min(1,b.op*(.8+Math.sin(b.ph)*.4)),gr=ctx.createLinearGradient(0,0,0,b.len);
      gr.addColorStop(0,'rgba('+rgb+',0)');gr.addColorStop(.2,'rgba('+rgb+','+o*.5+')');gr.addColorStop(.5,'rgba('+rgb+','+o+')');
      gr.addColorStop(.8,'rgba('+rgb+','+o*.5+')');gr.addColorStop(1,'rgba('+rgb+',0)');
      ctx.fillStyle=gr;ctx.filter='blur('+(2+b.l*2)+'px)';ctx.fillRect(-b.w/2,0,b.w,b.len);ctx.restore()}
    function frame(){
      var light=root.getAttribute('data-theme')==='light',rgb=light?'40,40,48':'205,208,216';
      ctx.clearRect(0,0,W,H);
      for(var i=0;i<beams.length;i++){var b=beams[i];
        if(!reduce){b.y-=b.sp*(b.l/LAYERS+.5);b.ph+=b.ps;if(b.y+b.len<-50){var n=beam(b.l,false);n.x=Math.random()*W*1.3-W*0.15;beams[i]=b=n}}
        draw(b,rgb)}
      if(!reduce&&visible&&!document.hidden)raf=requestAnimationFrame(frame);else raf=0}
    function kick(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame)}
    size();frame();
    var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){size();if(reduce)frame()},150)});
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(!reduce)kick()}).observe(el);
    document.addEventListener('visibilitychange',function(){if(!reduce)kick()});
    new MutationObserver(function(){if(reduce)frame()}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  }
  function init(){var els=document.querySelectorAll('.beamfx');for(var i=0;i<els.length;i++)make(els[i])}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
