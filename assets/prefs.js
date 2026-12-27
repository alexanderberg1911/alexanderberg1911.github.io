/* Applies the saved theme (dark by default) and accent before the page paints. Part of the settings button. */
(function(){var d=document.documentElement,t='dark',a='blue';
try{t=localStorage.getItem('pf-theme')==='light'?'light':'dark';a=localStorage.getItem('pf-accent')||'blue'}catch(e){}
function apply(){d.setAttribute('data-theme',t);if(a==='blue')d.removeAttribute('data-accent');else d.setAttribute('data-accent',a)}
apply();
window.pfPrefs={get:function(){return{theme:t,accent:a}},set:function(k,v){if(k==='theme')t=v;else a=v;try{localStorage.setItem('pf-'+k,v)}catch(e){}apply()}};})();
