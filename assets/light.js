/* Soft light that follows the mouse over the hero and contact wallpaper. Nothing moves or warps:
   it only brightens the slats where the cursor is, and eases back when the cursor leaves.
   To remove: delete this file and its <script> tag. */
(function(){
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var layers=[].slice.call(document.querySelectorAll('.streak.hd'));if(!layers.length)return;
  var css=document.createElement('style');
  css.textContent='.streak-light{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .6s ease;'+
    'background:url('+(document.querySelector('script[src$="light.js"]').getAttribute('src').replace(/assets\/light\.js$/,''))+'images/hero-distortion.webp) 62% 30%/cover no-repeat;'+
    'filter:brightness(1.9) contrast(1.05);'+
    '-webkit-mask-image:radial-gradient(520px circle at var(--lx,50%) var(--ly,50%),#000 0%,rgba(0,0,0,.55) 35%,transparent 70%);'+
    'mask-image:radial-gradient(520px circle at var(--lx,50%) var(--ly,50%),#000 0%,rgba(0,0,0,.55) 35%,transparent 70%)}'+
    '.streak-light::after{content:"";position:absolute;inset:0;background:radial-gradient(460px circle at var(--lx,50%) var(--ly,50%),rgba(255,255,255,.045),transparent 70%)}'+
    '.streak-light.on{opacity:.55}';
  document.head.appendChild(css);
  var items=layers.map(function(el){var d=document.createElement('div');d.className='streak-light';el.appendChild(d);
    return {el:el,d:d,flip:/scaleY\(-1\)/.test(el.getAttribute('style')||''),x:null,y:null,tx:0,ty:0,on:false}});
  var raf=0,last=0;
  function tick(now){
    var dt=Math.min(.05,(now-(last||now))/1000);last=now;var moving=false;
    items.forEach(function(it){
      if(it.x===null){it.x=it.tx;it.y=it.ty}
      var k=1-Math.pow(.002,dt);it.x+=(it.tx-it.x)*k;it.y+=(it.ty-it.y)*k;
      if(Math.abs(it.tx-it.x)>.5||Math.abs(it.ty-it.y)>.5)moving=true;
      it.d.style.setProperty('--lx',it.x.toFixed(1)+'px');it.d.style.setProperty('--ly',it.y.toFixed(1)+'px');
    });
    raf=moving?requestAnimationFrame(tick):0;
  }
  addEventListener('pointermove',function(e){
    items.forEach(function(it){
      var r=it.el.getBoundingClientRect();var x=e.clientX-r.left,y=e.clientY-r.top;
      if(it.flip)y=r.height-y;
      var inside=e.clientY>=r.top&&e.clientY<=r.bottom;
      it.tx=x;it.ty=y;
      if(inside!==it.on){it.on=inside;it.d.classList.toggle('on',inside)}
    });
    if(!raf){last=0;raf=requestAnimationFrame(tick)}
  },{passive:true});
  document.addEventListener('mouseleave',function(){items.forEach(function(it){it.on=false;it.d.classList.remove('on')})});
})();
