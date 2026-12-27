/* Animated fluted-glass background with a cursor-following light, drawn with WebGL into each .streak layer.
   To remove: delete this file and its <script> tags; the original background image comes straight back. */
(function(){
  var layers=[].slice.call(document.querySelectorAll('.streak'));if(!layers.length)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS=[
  'precision highp float;',
  'uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 BG;uniform float A;',
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
  'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}',
  'float field(vec2 p){',
  '  float t=T*.06;',
  '  vec2 q=vec2(fbm(p*1.3+vec2(t,-t*.7)),fbm(p*1.3+vec2(-t*.8,t*.5)+4.2));',
  '  float v=fbm(p*1.1+q*1.6+vec2(t*.4,0.));',
  '  v=smoothstep(.45,.85,v)*.8;',
  '  vec2 m=M-p;v+=1.1*exp(-dot(m,m)*4.5);',
  '  return v;}',
  'void main(){',
  '  vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;',
  '  float a=-.72;mat2 rot=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 r=rot*p;',
  '  float w=.19;float id=floor(r.x/w);float f=fract(r.x/w);',
  '  vec2 off=rot*vec2((f-.5)*.32+sin(id*1.7+T*.1)*.06,(h(vec2(id,3.))-.5)*.35);',
  '  float v=field(p+off);',
  '  v=smoothstep(.18,1.05,v);',
  '  float body=smoothstep(.0,.05,f)*(1.-smoothstep(.62,.97,f));',
  '  v*=body;',
  '  v+=.35*smoothstep(.05,.0,f)*smoothstep(.0,.02,f)*v;',
  '  float vig=smoothstep(1.05,.05,length((p-vec2(.42,.06))*vec2(.8,1.1)));',
  '  float left=smoothstep(-.95,.15,p.x);',
  '  v*=vig*mix(.35,1.,left);',
  '  float fade=smoothstep(.05,.7,uv.y);',
  '  v=clamp(v,0.,1.)*fade;',
  '  v+=(h(gl_FragCoord.xy+T)-.5)*.03;',
  '  vec3 c=mix(BG,vec3(.9),v*.68);',
  '  gl_FragColor=vec4(c,1.);}'].join('\n');
  var mouse={x:.35,y:.1},target={x:.35,y:.1},hasPointer=false;
  addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;hasPointer=true;target.cx=e.clientX;target.cy=e.clientY},{passive:true});
  var items=[];
  layers.forEach(function(el){
    var cv=document.createElement('canvas');
    cv.setAttribute('aria-hidden','true');
    cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';
    var gl=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false,powerPreference:'low-power'});
    if(!gl)return;
    function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null}
    var vs=sh(gl.VERTEX_SHADER,VS),fs=sh(gl.FRAGMENT_SHADER,FS);if(!vs||!fs)return;
    var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
    gl.useProgram(pr);
    var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    var loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    var it={el:el,cv:cv,gl:gl,u:{R:gl.getUniformLocation(pr,'R'),T:gl.getUniformLocation(pr,'T'),M:gl.getUniformLocation(pr,'M'),BG:gl.getUniformLocation(pr,'BG')},vis:true,flip:/scaleY\(-1\)/.test(el.getAttribute('style')||'')};
    el.appendChild(cv);el.classList.add('has-gl');
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){it.vis=es[0].isIntersecting}).observe(el);
    items.push(it);
  });
  if(!items.length)return;
  var css=document.createElement('style');css.textContent='.streak.has-gl{background:none !important;animation:none !important}';document.head.appendChild(css);
  function bg(){var c=getComputedStyle(document.body).getPropertyValue('--c-0c0c0e')||getComputedStyle(document.documentElement).getPropertyValue('--c-0c0c0e');
    var m=(c||'').trim().match(/^#([0-9a-f]{6})$/i);var x=m?m[1]:'0C0C0E';
    // the light theme inverts this layer with a CSS filter, so always draw on the dark base
    if(document.documentElement.dataset.theme==='light')x='0C0C0E';
    return [parseInt(x.slice(0,2),16)/255,parseInt(x.slice(2,4),16)/255,parseInt(x.slice(4,6),16)/255]}
  var SCALE=.5,start=performance.now(),last=0;
  function size(it){var r=it.el.getBoundingClientRect(),w=Math.max(2,Math.round(r.width*SCALE)),h=Math.max(2,Math.round(r.height*SCALE));
    if(it.cv.width!==w||it.cv.height!==h){it.cv.width=w;it.cv.height=h;it.gl.viewport(0,0,w,h)}return r}
  function frame(now){
    var t=(now-start)/1000, k=Math.min(1,(now-(last||now))/1000*3.5);last=now;
    var col=bg();
    items.forEach(function(it){
      if(!it.vis&&!reduce)return;
      var r=size(it),gl=it.gl;
      var tx,ty;
      if(hasPointer&&target.cx!=null){tx=(target.cx-r.left-r.width/2)/r.height;ty=(r.height/2-(target.cy-r.top))/r.height;if(it.flip)ty=-ty}
      else{tx=.35+Math.sin(t*.21)*.35;ty=.1+Math.cos(t*.17)*.18}
      it.mx=(it.mx==null?tx:it.mx+(tx-it.mx)*k);it.my=(it.my==null?ty:it.my+(ty-it.my)*k);
      gl.uniform2f(it.u.R,it.cv.width,it.cv.height);gl.uniform1f(it.u.T,reduce?12.:t);gl.uniform2f(it.u.M,it.mx,it.my);gl.uniform3f(it.u.BG,col[0],col[1],col[2]);
      gl.drawArrays(gl.TRIANGLES,0,3);
    });
    if(!reduce)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if(reduce)addEventListener('resize',function(){requestAnimationFrame(frame)});
})();
