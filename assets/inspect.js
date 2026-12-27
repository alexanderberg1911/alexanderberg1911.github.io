/* Inspect mode: a Figma Dev Mode style overlay for the portfolio.
   To remove: delete this file and its <script> tags. Nothing else depends on it. */
(function(){
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  var MONO="'JetBrains Mono',ui-monospace,monospace";
  var css=document.createElement('style');
  css.textContent=
  '.ix-btn{position:fixed;left:24px;bottom:24px;z-index:60;display:flex;align-items:center;gap:8px;height:44px;padding:0 16px;border-radius:999px;background:rgba(12,12,14,.86);border:1.5px solid #33333A;color:#F2F2F0;font:500 13px '+MONO+';cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 8px 24px rgba(0,0,0,.4);transition:border-color .2s,background-color .2s}'+
  '.ix-btn:hover{border-color:#4D86FF}.ix-btn[aria-pressed=true]{background:#2F66F5;border-color:#2F66F5}'+
  '.ix-btn:focus-visible{outline:2px solid #FFB067;outline-offset:3px}'+
  '.ix-btn kbd{font:inherit;font-size:11px;opacity:.6}'+
  '.ix-on,.ix-on *{cursor:crosshair !important}'+
  '.ix-layer{position:fixed;inset:0;z-index:59;pointer-events:none}'+
  '.ix-pad{position:fixed;background:rgba(61,214,140,.16)}'+
  '.ix-box{position:fixed;border:1.5px solid #4D86FF;background:rgba(77,134,255,.07)}'+
  '.ix-tag{position:fixed;padding:2px 6px;background:#2F66F5;color:#fff;font:11px '+MONO+';white-space:nowrap}'+
  '.ix-card{position:fixed;width:248px;padding:12px 14px;background:#141417;border:1px solid #33333A;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.5);font:12px/1.6 '+MONO+';color:#C4C4CC}'+
  '.ix-card b{display:block;margin-bottom:6px;color:#8FB2FF;font-weight:500}'+
  '.ix-row{display:flex;justify-content:space-between;gap:10px}.ix-row span:last-child{color:#F2F2F0;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
  '.ix-sw{display:inline-block;width:10px;height:10px;margin-right:6px;border-radius:2px;border:1px solid #444;vertical-align:-1px}'+
  '.ix-hint{position:fixed;left:24px;bottom:78px;z-index:60;padding:6px 10px;border-radius:8px;background:#141417;border:1px solid #33333A;color:#A6A6AF;font:12px '+MONO+'}';
  document.head.appendChild(css);

  var btn=document.createElement('button');
  btn.type='button';btn.className='ix-btn';btn.setAttribute('aria-pressed','false');
  btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l7 17 2.5-7.5L21 11z"/></svg>inspect <kbd>I</kbd>';
  btn.title='Inspect mode: hover anything to see its specs (press I to toggle, Esc to exit)';
  document.body.appendChild(btn);

  var layer=document.createElement('div');layer.className='ix-layer';layer.hidden=true;
  layer.innerHTML='<div class="ix-pad" data-s="t"></div><div class="ix-pad" data-s="r"></div><div class="ix-pad" data-s="b"></div><div class="ix-pad" data-s="l"></div><div class="ix-box"></div><div class="ix-tag"></div><div class="ix-card"></div>';
  document.body.appendChild(layer);
  var hint=document.createElement('div');hint.className='ix-hint';hint.hidden=true;hint.textContent='hover to inspect · links paused · esc to exit';document.body.appendChild(hint);
  var box=layer.querySelector('.ix-box'),tag=layer.querySelector('.ix-tag'),card=layer.querySelector('.ix-card'),pads={};
  layer.querySelectorAll('.ix-pad').forEach(function(p){pads[p.dataset.s]=p});
  var on=false,cur=null,mx=0,my=0;

  function hex(c){var m=c&&c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(/[ ,\/]+/).map(parseFloat);
    if(p.length>3&&p[3]===0)return null;var h='#'+p.slice(0,3).map(function(v){return ('0'+Math.round(v).toString(16)).slice(-2)}).join('').toUpperCase();
    return p.length>3&&p[3]<1?h+' '+Math.round(p[3]*100)+'%':h}
  function bgOf(el){while(el&&el!==document.documentElement){var b=hex(getComputedStyle(el).backgroundColor);if(b)return b;el=el.parentElement}return '#0C0C0E'}
  function px(v){return Math.round(parseFloat(v)*10)/10}
  function name(el){var t=el.tagName.toLowerCase();if(el.getAttribute('aria-label'))return t+' · '+el.getAttribute('aria-label').slice(0,24);
    var txt=(el.childNodes.length&&el.textContent||'').trim().replace(/\s+/g,' ');return txt&&el.children.length<3?t+' · '+txt.slice(0,22)+(txt.length>22?'…':''):t}
  function row(k,v,sw){return '<div class="ix-row"><span>'+k+'</span><span>'+(sw?'<i class="ix-sw" style="background:'+sw+'"></i>':'')+v+'</span></div>'}
  function pick(x,y){var el=document.elementFromPoint(x,y);if(!el||el===btn||btn.contains(el)||el===hint)return null;return el}
  function draw(){
    if(!on||!cur)return;var r=cur.getBoundingClientRect(),cs=getComputedStyle(cur);
    var pt=parseFloat(cs.paddingTop),pr=parseFloat(cs.paddingRight),pb=parseFloat(cs.paddingBottom),pl=parseFloat(cs.paddingLeft);
    Object.assign(box.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
    Object.assign(pads.t.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:pt+'px'});
    Object.assign(pads.b.style,{left:r.left+'px',top:(r.bottom-pb)+'px',width:r.width+'px',height:pb+'px'});
    Object.assign(pads.l.style,{left:r.left+'px',top:(r.top+pt)+'px',width:pl+'px',height:Math.max(0,r.height-pt-pb)+'px'});
    Object.assign(pads.r.style,{left:(r.right-pr)+'px',top:(r.top+pt)+'px',width:pr+'px',height:Math.max(0,r.height-pt-pb)+'px'});
    tag.textContent=Math.round(r.width)+' × '+Math.round(r.height);
    var ty=r.top>24?r.top-22:r.bottom+4;tag.style.left=Math.max(4,r.left)+'px';tag.style.top=ty+'px';
    var fam=cs.fontFamily.split(',')[0].replace(/["']/g,''),fg=hex(cs.color)||'—',bg=bgOf(cur);
    var h='<b>'+name(cur).replace(/</g,'&lt;')+'</b>'+
      row('font',fam)+row('weight · size',cs.fontWeight+' · '+px(cs.fontSize)+'px')+
      row('line height',cs.lineHeight==='normal'?'normal':px(cs.lineHeight)+'px')+
      row('text',fg,fg!=='—'?fg.split(' ')[0]:null)+row('fill',bg,bg.split(' ')[0]);
    if(pt||pr||pb||pl)h+=row('padding',[pt,pr,pb,pl].map(Math.round).join(' '));
    if(parseFloat(cs.borderTopLeftRadius))h+=row('radius',px(cs.borderTopLeftRadius)+'px');
    if(cs.display.indexOf('flex')>-1||cs.display.indexOf('grid')>-1)h+=row('layout',cs.display+(cs.gap&&cs.gap!=='normal'?' · gap '+cs.gap:''));
    card.innerHTML=h;
    var cx=mx+18,cy=my+18,cw=card.offsetWidth,ch=card.offsetHeight;
    if(cx+cw>innerWidth-8)cx=mx-cw-18;if(cy+ch>innerHeight-8)cy=my-ch-18;
    card.style.left=Math.max(8,cx)+'px';card.style.top=Math.max(8,cy)+'px';
  }
  function move(e){mx=e.clientX;my=e.clientY;var el=pick(mx,my);if(el){cur=el;layer.hidden=false}else{layer.hidden=true}draw()}
  function block(e){if(!on)return;if(e.target===btn||btn.contains(e.target))return;e.preventDefault();e.stopPropagation()}
  function set(v){on=v;btn.setAttribute('aria-pressed',String(v));document.documentElement.classList.toggle('ix-on',v);hint.hidden=!v;
    if(v){addEventListener('mousemove',move,true);addEventListener('scroll',draw,true);addEventListener('click',block,true)}
    else{removeEventListener('mousemove',move,true);removeEventListener('scroll',draw,true);removeEventListener('click',block,true);layer.hidden=true;cur=null}}
  btn.addEventListener('click',function(){set(!on)});
  addEventListener('keydown',function(e){
    if(e.key==='Escape'&&on){set(false);return}
    var t=e.target;if(e.metaKey||e.ctrlKey||e.altKey||(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))))return;
    if(e.key==='i'||e.key==='I'){set(!on)}
  });
})();
