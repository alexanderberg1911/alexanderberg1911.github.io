/* Settings button (bottom left): inspect mode, theme (dark / light) and accent colour.
   To remove: delete this file, prefs.js and theme.css, and their tags in each page's <head> and before </body>. */
(function(){
  var V=function(n,f){return 'var(--'+n+','+f+')'};
  var BG=V('c-0c0c0e','#0C0C0E'),SF=V('c-141417','#141417'),SF2=V('c-17171b','#17171B'),LN=V('c-33333a','#33333A'),LN2=V('c-26262c','#26262C'),
      TX=V('c-f2f2f0','#F2F2F0'),MU=V('c-8a8a94','#8A8A94'),TX2=V('c-c4c4cc','#C4C4CC'),A=V('c-4d86ff','#4D86FF'),A2=V('c-2f66f5','#2F66F5'),AS=V('c-8fb2ff','#8FB2FF');
  var MONO="'JetBrains Mono',ui-monospace,monospace";
  var canHover=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
  var st=document.createElement('style');
  st.textContent=
  '.pf-fab{position:fixed;left:24px;bottom:24px;z-index:50;width:48px;height:48px;padding:0;border-radius:50%;background:rgba(var(--rgb-bg,12,12,14),.86);border:1.5px solid '+A+';color:'+TX+';display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 8px 24px rgba(var(--rgb-sh,0,0,0),.4);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background-color .25s,border-color .25s,color .25s}'+
  '.pf-fab[aria-expanded=true]{background:'+A2+';border-color:'+A2+';color:#FFFFFF}.pf-fab[aria-expanded=true] svg{transform:rotate(90deg)}'+
  '@media (hover:hover){.pf-fab:hover{background:'+A2+';border-color:'+A2+';color:#FFFFFF}.pf-fab:hover svg{transform:rotate(90deg)}}'+
  '.pf-fab:focus-visible,.pf-panel button:focus-visible{outline:2px solid #FFB067;outline-offset:3px}'+
  '.pf-fab svg{width:20px;height:20px;transition:transform .3s}'+
  '.pf-panel{position:fixed;left:24px;bottom:84px;z-index:51;width:272px;padding:16px;border-radius:16px;background:'+SF+';border:1px solid '+LN+';box-shadow:0 16px 40px rgba(var(--rgb-sh,0,0,0),.45);color:'+TX+';font:14px/1.4 Inter,system-ui,sans-serif;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .2s,transform .2s,visibility 0s linear .2s}'+
  '.pf-panel.is-open{opacity:1;visibility:visible;transform:none;transition:opacity .2s,transform .2s,visibility 0s}'+
  '.pf-sec+.pf-sec{margin-top:16px;padding-top:14px;border-top:1px solid '+LN2+'}'+
  '.pf-lab{margin:0 0 8px;font:12px '+MONO+';color:'+MU+'}'+
  '.pf-row{display:flex;align-items:center;justify-content:space-between;gap:12px}'+
  '.pf-row kbd{margin-left:6px;padding:1px 5px;border:1px solid '+LN+';border-radius:4px;font:11px '+MONO+';color:'+MU+'}'+
  '.pf-sw{position:relative;width:40px;height:24px;flex:none;border-radius:999px;border:1px solid '+LN+';background:'+SF2+';cursor:pointer;transition:background-color .2s,border-color .2s}'+
  '.pf-sw::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:'+MU+';transition:transform .2s,background-color .2s}'+
  '.pf-sw[aria-checked=true]{background:'+A2+';border-color:'+A2+'}.pf-sw[aria-checked=true]::after{transform:translateX(16px);background:#FFFFFF}'+
  '.pf-seg{display:flex;padding:3px;border-radius:10px;background:'+SF2+';border:1px solid '+LN2+'}'+
  '.pf-seg button{flex:1;min-height:32px;border:0;border-radius:7px;background:none;color:'+TX2+';font:500 13px Inter,system-ui,sans-serif;cursor:pointer}'+
  '.pf-seg button[aria-pressed=true]{background:'+SF+';color:'+TX+';box-shadow:0 1px 3px rgba(var(--rgb-sh,0,0,0),.3),inset 0 0 0 1px '+LN+'}'+
  '.pf-acc{display:flex;gap:10px}'+
  '.pf-acc button{display:flex;align-items:center;gap:8px;min-height:34px;padding:0 10px 0 6px;border-radius:999px;border:1px solid '+LN2+';background:none;color:'+TX2+';font:500 13px Inter,system-ui,sans-serif;cursor:pointer}'+
  '.pf-acc button[aria-pressed=true]{border-color:'+TX2+';color:'+TX+'}'+
  '.pf-acc i{width:18px;height:18px;border-radius:50%}'+
  '@media (max-width:560px){.pf-fab{left:16px;bottom:16px;width:44px;height:44px}.pf-panel{left:16px;bottom:72px}}'+
  '@media (prefers-reduced-motion:reduce){.pf-panel,.pf-fab svg{transition:none}}'+
  /* inspect overlay */
  '.ix-on,.ix-on *{cursor:crosshair !important}'+
  '.ix-layer{position:fixed;inset:0;z-index:49;pointer-events:none}'+
  '.ix-pad{position:fixed;background:rgba(61,214,140,.16)}'+
  '.ix-box{position:fixed;border:1.5px solid '+A+';background:rgba(var(--rgb-a,77,134,255),.07)}'+
  '.ix-tag{position:fixed;padding:2px 6px;background:'+A2+';color:#fff;font:11px '+MONO+';white-space:nowrap}'+
  '.ix-card{position:fixed;width:248px;padding:12px 14px;background:'+SF+';border:1px solid '+LN+';border-radius:10px;box-shadow:0 12px 32px rgba(var(--rgb-sh,0,0,0),.5);font:12px/1.6 '+MONO+';color:'+TX2+'}'+
  '.ix-card b{display:block;margin-bottom:6px;color:'+AS+';font-weight:500}'+
  '.ix-row{display:flex;justify-content:space-between;gap:10px}.ix-row span:last-child{color:'+TX+';text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
  '.ix-sw{display:inline-block;width:10px;height:10px;margin-right:6px;border-radius:2px;border:1px solid #777;vertical-align:-1px}'+
  '.ix-hint{position:fixed;left:84px;bottom:36px;z-index:50;padding:6px 10px;border-radius:8px;background:'+SF+';border:1px solid '+LN+';color:'+MU+';font:12px '+MONO+'}';
  document.head.appendChild(st);

  var P=window.pfPrefs||{get:function(){return{theme:'dark',accent:'blue'}},set:function(){}};
  var fab=document.createElement('button');fab.type='button';fab.className='pf-fab';
  fab.setAttribute('aria-label','Display settings');fab.setAttribute('aria-expanded','false');fab.setAttribute('aria-controls','pf-panel');
  fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
  var panel=document.createElement('div');panel.className='pf-panel';panel.id='pf-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Display settings');
  var h='';
  if(canHover)h+='<div class="pf-sec"><div class="pf-row"><span>Inspect mode<kbd>I</kbd></span><button type="button" class="pf-sw" role="switch" aria-checked="false" aria-label="Inspect mode" data-ix></button></div></div>';
  h+='<div class="pf-sec"><p class="pf-lab">theme</p><div class="pf-seg" role="group" aria-label="Theme">'+
     ['dark','light'].map(function(t){return '<button type="button" data-theme-v="'+t+'">'+t.charAt(0).toUpperCase()+t.slice(1)+'</button>'}).join('')+'</div></div>';
  h+='<div class="pf-sec"><p class="pf-lab">accent</p><div class="pf-acc" role="group" aria-label="Accent colour">'+
     [['blue','#2F66F5'],['green','#178A5F'],['orange','#D2570C']].map(function(c){return '<button type="button" data-acc-v="'+c[0]+'"><i style="background:'+c[1]+'"></i>'+c[0].charAt(0).toUpperCase()+c[0].slice(1)+'</button>'}).join('')+'</div></div>';
  panel.innerHTML=h;document.body.appendChild(panel);document.body.appendChild(fab);

  function sync(){var p=P.get();
    panel.querySelectorAll('[data-theme-v]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.themeV===p.theme))});
    panel.querySelectorAll('[data-acc-v]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.accV===p.accent))})}
  sync();
  function open(v){panel.classList.toggle('is-open',v);fab.setAttribute('aria-expanded',String(v));if(v){var f=panel.querySelector('button');f&&f.focus()}}
  fab.addEventListener('click',function(){open(!panel.classList.contains('is-open'))});
  panel.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.themeV){P.set('theme',b.dataset.themeV);sync()}
    else if(b.dataset.accV){P.set('accent',b.dataset.accV);sync()}
    else if(b.hasAttribute('data-ix')){setIx(!on);open(false);fab.focus()}});
  document.addEventListener('click',function(e){if(panel.classList.contains('is-open')&&!panel.contains(e.target)&&!fab.contains(e.target))open(false)});

  /* ---------- inspect mode ---------- */
  var on=false,cur=null,mx=0,my=0,layer,box,tag,card,pads={},hint,sw=panel.querySelector('[data-ix]');
  if(canHover){
    layer=document.createElement('div');layer.className='ix-layer';layer.hidden=true;
    layer.innerHTML='<div class="ix-pad" data-s="t"></div><div class="ix-pad" data-s="r"></div><div class="ix-pad" data-s="b"></div><div class="ix-pad" data-s="l"></div><div class="ix-box"></div><div class="ix-tag"></div><div class="ix-card"></div>';
    document.body.appendChild(layer);
    hint=document.createElement('div');hint.className='ix-hint';hint.hidden=true;hint.textContent='inspecting · links paused · esc to exit';document.body.appendChild(hint);
    box=layer.querySelector('.ix-box');tag=layer.querySelector('.ix-tag');card=layer.querySelector('.ix-card');
    layer.querySelectorAll('.ix-pad').forEach(function(p){pads[p.dataset.s]=p});
  }
  function hex(c){var m=c&&c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(/[ ,\/]+/).map(parseFloat);
    if(p.length>3&&p[3]===0)return null;var x='#'+p.slice(0,3).map(function(v){return ('0'+Math.round(v).toString(16)).slice(-2)}).join('').toUpperCase();
    return p.length>3&&p[3]<1?x+' '+Math.round(p[3]*100)+'%':x}
  function bgOf(el){while(el&&el!==document.documentElement){var b=hex(getComputedStyle(el).backgroundColor);if(b)return b;el=el.parentElement}return hex(getComputedStyle(document.body).backgroundColor)||'—'}
  function px(v){return Math.round(parseFloat(v)*10)/10}
  function name(el){var t=el.tagName.toLowerCase();if(el.getAttribute('aria-label'))return t+' · '+el.getAttribute('aria-label').slice(0,24);
    var x=(el.textContent||'').trim().replace(/\s+/g,' ');return x&&el.children.length<3?t+' · '+x.slice(0,22)+(x.length>22?'…':''):t}
  function row(k,v,c){return '<div class="ix-row"><span>'+k+'</span><span>'+(c?'<i class="ix-sw" style="background:'+c+'"></i>':'')+v+'</span></div>'}
  function mine(el){return fab.contains(el)||panel.contains(el)||el===hint}
  function draw(){
    if(!on||!cur)return;var r=cur.getBoundingClientRect(),cs=getComputedStyle(cur);
    var pt=parseFloat(cs.paddingTop),pr=parseFloat(cs.paddingRight),pb=parseFloat(cs.paddingBottom),pl=parseFloat(cs.paddingLeft);
    Object.assign(box.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
    Object.assign(pads.t.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:pt+'px'});
    Object.assign(pads.b.style,{left:r.left+'px',top:(r.bottom-pb)+'px',width:r.width+'px',height:pb+'px'});
    Object.assign(pads.l.style,{left:r.left+'px',top:(r.top+pt)+'px',width:pl+'px',height:Math.max(0,r.height-pt-pb)+'px'});
    Object.assign(pads.r.style,{left:(r.right-pr)+'px',top:(r.top+pt)+'px',width:pr+'px',height:Math.max(0,r.height-pt-pb)+'px'});
    tag.textContent=Math.round(r.width)+' × '+Math.round(r.height);
    tag.style.left=Math.max(4,r.left)+'px';tag.style.top=(r.top>24?r.top-22:r.bottom+4)+'px';
    var fam=cs.fontFamily.split(',')[0].replace(/["']/g,''),fg=hex(cs.color)||'—',bg=bgOf(cur);
    var s='<b>'+name(cur).replace(/</g,'&lt;')+'</b>'+row('font',fam)+row('weight · size',cs.fontWeight+' · '+px(cs.fontSize)+'px')+
      row('line height',cs.lineHeight==='normal'?'normal':px(cs.lineHeight)+'px')+row('text',fg,fg!=='—'?fg.split(' ')[0]:null)+row('fill',bg,bg!=='—'?bg.split(' ')[0]:null);
    if(pt||pr||pb||pl)s+=row('padding',[pt,pr,pb,pl].map(Math.round).join(' '));
    if(parseFloat(cs.borderTopLeftRadius))s+=row('radius',px(cs.borderTopLeftRadius)+'px');
    if(cs.display.indexOf('flex')>-1||cs.display.indexOf('grid')>-1)s+=row('layout',cs.display+(cs.gap&&cs.gap!=='normal'?' · gap '+cs.gap:''));
    card.innerHTML=s;
    var cx=mx+18,cy=my+18,cw=card.offsetWidth,ch=card.offsetHeight;
    if(cx+cw>innerWidth-8)cx=mx-cw-18;if(cy+ch>innerHeight-8)cy=my-ch-18;
    card.style.left=Math.max(8,cx)+'px';card.style.top=Math.max(8,cy)+'px';
  }
  function move(e){mx=e.clientX;my=e.clientY;var el=document.elementFromPoint(mx,my);if(el&&!mine(el)){cur=el;layer.hidden=false}else layer.hidden=true;draw()}
  function block(e){if(on&&!mine(e.target)){e.preventDefault();e.stopPropagation()}}
  function setIx(v){if(!canHover)return;on=v;sw&&sw.setAttribute('aria-checked',String(v));document.documentElement.classList.toggle('ix-on',v);hint.hidden=!v;
    if(v){addEventListener('mousemove',move,true);addEventListener('scroll',draw,true);addEventListener('click',block,true)}
    else{removeEventListener('mousemove',move,true);removeEventListener('scroll',draw,true);removeEventListener('click',block,true);layer.hidden=true;cur=null}}
  addEventListener('keydown',function(e){
    if(e.key==='Escape'){if(panel.classList.contains('is-open')){open(false);fab.focus();return}if(on){setIx(false);return}}
    var t=e.target;if(e.metaKey||e.ctrlKey||e.altKey||(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))))return;
    if((e.key==='i'||e.key==='I')&&canHover)setIx(!on);
  });
})();
