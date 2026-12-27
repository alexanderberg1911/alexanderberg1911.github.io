/* Applies the saved theme (system by default) and accent before the page paints. Part of the settings button. */
(function(){var d=document.documentElement,t='system',a='blue';
try{t=localStorage.getItem('pf-theme')||'system';a=localStorage.getItem('pf-accent')||'blue'}catch(e){}
var mq=window.matchMedia?matchMedia('(prefers-color-scheme: light)'):null;
function apply(){var r=t==='system'?(mq&&mq.matches?'light':'dark'):t;d.setAttribute('data-theme',r);
 if(a==='blue')d.removeAttribute('data-accent');else d.setAttribute('data-accent',a)}
apply();if(mq&&mq.addEventListener)mq.addEventListener('change',function(){if(t==='system')apply()});
window.pfPrefs={get:function(){return{theme:t,accent:a}},set:function(k,v){if(k==='theme')t=v;else a=v;try{localStorage.setItem('pf-'+k,v)}catch(e){}apply()}};})();
