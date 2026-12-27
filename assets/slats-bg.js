/* Hero and contact background: the mono distortion wallpaper drawn with WebGL.
   It dissolves in with grain over ~1.8s, then drifts slowly and bends around the cursor.
   To remove: delete this file and its <script> tag; the static wallpaper stays as the fallback. */
(function(){
  var layers=[].slice.call(document.querySelectorAll('.streak'));if(!layers.length)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IMG=(document.querySelector('script[src$="slats-bg.js"]').getAttribute('src').replace(/assets\/slats-bg\.js$/,''))+'images/hero-distortion.webp';
  var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS=[
  'precision highp float;',
  'uniform sampler2D X;uniform vec2 R;uniform vec2 S;uniform float T;uniform vec2 M;uniform float P;uniform float H;uniform float F;',
  'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
  'void main(){',
  '  vec2 uv=gl_FragCoord.xy/R;',
  '  float ca=R.x/R.y,ia=S.x/S.y;',
  '  vec2 t=vec2(uv.x,(uv.y-.5)*ia/max(ca,ia*.75)+.5);',
  '  t=(t-.5)*1.08+.5;t.x=1.-t.x;',
  '  t.x+=sin(T*.045)*.025;t.y+=cos(T*.037)*.018;',
  '  vec2 w=vec2(n(uv*2.2+vec2(T*.05,0.)),n(uv*2.2+vec2(0.,T*.04)+7.))-.5;t+=w*.03;',
  '  vec2 d=(uv-M)*vec2(ca,1.);float inf=exp(-dot(d,d)*6.)*H;',
  '  vec2 dir=normalize(vec2(.83,-.56));',
  '  t+=dir*inf*.06+vec2(-dir.y,dir.x)*inf*.02;',
  '  float l=texture2D(X,vec2(t.x,1.-t.y)).r*smoothstep(0.,.14,t.y)*smoothstep(1.,.84,t.y);',
  '  l*=mix(.38,1.,smoothstep(.05,.62,uv.x))*mix(.45,1.,smoothstep(.7,1.2,ca));',
  '  l*=1.+inf*.35;',
  '  float g=h(floor(gl_FragCoord.xy)+floor(T*12.));',
  '  float keep=smoothstep(.06,.32,l);',
  '  float o=l*mix(.18,1.,step(g,keep));',
  '  float diag=clamp((uv.x*.6+(1.-uv.y)*.4),0.,1.);',
  '  float rev=smoothstep(diag*.75,diag*.75+.25,P*1.05);',
  '  float g2=h(floor(gl_FragCoord.xy*.5)+3.1);',
  '  o*=step(g2,rev);',
  '  float fade=smoothstep(.02,.6,uv.y);',
  '  vec3 bg=vec3(.047,.047,.055);',
  '  vec3 c=mix(bg,vec3(o),fade*F);',
  '  c=max(c,bg*fade+bg*(1.-fade));',
  '  gl_FragColor=vec4(c,1.);}'].join('\n');
  var img=new Image();img.decoding='async';img.src=IMG;
  var tgt={x:null,y:null},hasPointer=false;
  addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;hasPointer=true;tgt.x=e.clientX;tgt.y=e.clientY},{passive:true});
  img.onload=function(){
    var items=[];
    layers.forEach(function(el){
      var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
      cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;opacity:1';
      var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return;
      function sh(k,src){var s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null}
      var vs=sh(gl.VERTEX_SHADER,VS),fs=sh(gl.FRAGMENT_SHADER,FS);if(!vs||!fs)return;
      var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
      gl.useProgram(pr);
      var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      var loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      var U={};['R','S','T','M','P','H','F'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
      gl.uniform2f(U.S,img.naturalWidth,img.naturalHeight);
      var it={el:el,cv:cv,gl:gl,U:U,vis:true,flip:/scaleY\(-1\)/.test(el.getAttribute('style')||''),t0:null,h:0};
      el.appendChild(cv);el.classList.add('has-gl');
      if('IntersectionObserver' in window)new IntersectionObserver(function(es){it.vis=es[0].isIntersecting;if(it.vis&&it.t0===null)it.t0=performance.now()}).observe(el);else it.t0=performance.now();
      items.push(it);
    });
    if(!items.length)return;
    var css=document.createElement('style');css.textContent='.streak.has-gl{background:none !important;animation:none !important}';document.head.appendChild(css);
    var last=0,start=performance.now();
    function size(it){var r=it.el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.25),w=Math.max(2,Math.round(r.width*dpr)),hh=Math.max(2,Math.round(r.height*dpr));
      if(it.cv.width!==w||it.cv.height!==hh){it.cv.width=w;it.cv.height=hh;it.gl.viewport(0,0,w,hh)}return r}
    function frame(now){
      var dt=Math.min(.1,(now-(last||now))/1000);last=now;var t=(now-start)/1000;
      items.forEach(function(it){
        if(!it.vis)return;
        var r=size(it),gl=it.gl;
        var mx=.62,my=.55,on=0;
        if(hasPointer&&tgt.x!=null&&!reduce){mx=(tgt.x-r.left)/r.width;my=1-(tgt.y-r.top)/r.height;if(it.flip)my=1-my;on=(mx>-.1&&mx<1.1&&my>-.1&&my<1.1)?1:0}
        it.mx=it.mx==null?mx:it.mx+(mx-it.mx)*Math.min(1,dt*3);it.my=it.my==null?my:it.my+(my-it.my)*Math.min(1,dt*3);
        it.h+=(on-it.h)*Math.min(1,dt*2.5);
        var p=reduce?1:Math.min(1,(now-(it.t0||now))/1800);p=1-Math.pow(1-p,3);
        gl.uniform2f(it.U.R,it.cv.width,it.cv.height);gl.uniform1f(it.U.T,reduce?0.:t);gl.uniform2f(it.U.M,it.mx,it.my);
        gl.uniform1f(it.U.P,p);gl.uniform1f(it.U.H,it.h);gl.uniform1f(it.U.F,it.flip?.5:1.);
        gl.drawArrays(gl.TRIANGLES,0,3);
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
})();
