/* Hero ruler: labels the ruler with the real width of the content area on every screen size (0, 100/200 … width)
   and updates the "grid · N col · width · baseline 8" note to match (12 / 8 / 4 columns). */
(function(){
  function run(){
    var rs=document.querySelectorAll('.ruler');
    for(var i=0;i<rs.length;i++){
      var r=rs[i],w=Math.round(r.clientWidth);if(!w)continue;
      var step=w>=900?200:100,vals=[],html='';
      for(var v=0;v<=w;v+=step)vals.push(v);
      if(w-vals[vals.length-1]<step*.6&&vals.length>1)vals.pop();
      if(vals[vals.length-1]!==w)vals.push(w);
      for(var j=0;j<vals.length;j++){var x=vals[j],tf=j===0?'none':j===vals.length-1?'translateX(-100%)':'translateX(-50%)';
        html+='<span style="position:absolute;top:0;left:'+x+'px;transform:'+tf+'">'+x+'</span>'}
      r.style.position='relative';r.style.display='block';r.innerHTML=html;
    }
    var g=document.querySelector('[data-grid]');
    if(g&&rs[0]){var w2=Math.round(rs[0].clientWidth),c=w2>=1000?12:w2>=600?8:4;g.textContent='grid · '+c+' col · '+w2+' · baseline 8'}
  }
  var t;function later(){clearTimeout(t);t=setTimeout(run,120)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  addEventListener('resize',later);
})();
