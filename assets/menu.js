/* Mobile full-screen menu: burger toggles, links close the menu and scroll to their section. */
(function(){
  var root=document.documentElement,btn=document.querySelector('.burger'),nav=document.getElementById('mnav');if(!btn||!nav)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function set(open){
    root.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',String(open));
    btn.setAttribute('aria-label',open?'Close menu':'Open menu');nav.setAttribute('aria-hidden',String(!open));
    if('inert' in nav)nav.inert=!open;
    if(open){var f=nav.querySelector('a');f&&setTimeout(function(){f.focus({preventScroll:true})},60)}
  }
  if('inert' in nav)nav.inert=true;
  btn.addEventListener('click',function(){set(!root.classList.contains('menu-open'))});
  nav.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    if(a.hasAttribute('data-mlink')){
      e.preventDefault();var id=a.getAttribute('href'),t=document.querySelector(id);set(false);btn.focus({preventScroll:true});
      if(t)requestAnimationFrame(function(){t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});history.replaceState(null,'',id)});
    }else set(false);
  });
  addEventListener('keydown',function(e){
    if(!root.classList.contains('menu-open'))return;
    if(e.key==='Escape'){set(false);btn.focus();return}
    if(e.key==='Tab'){var f=[btn].concat([].slice.call(nav.querySelectorAll('a')));var i=f.indexOf(document.activeElement);
      if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}
  });
  matchMedia('(min-width:901px)').addEventListener('change',function(m){if(m.matches)set(false)});
})();
