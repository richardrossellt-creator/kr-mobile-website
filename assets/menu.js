(function(){
  var top=document.querySelector('header.top'); if(!top) return;
  var btn=top.querySelector('.menu-btn'), nav=top.querySelector('nav');
  if(!btn||!nav) return;
  function set(open){
    top.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open?'true':'false');
    document.documentElement.classList.toggle('menu-open',open);
  }
  btn.addEventListener('click',function(){ set(!top.classList.contains('open')); });
  nav.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
  window.addEventListener('resize',function(){ if(window.innerWidth>1020) set(false); });
})();
(function(){
  var bar=document.querySelector('.holiday-bar'); if(!bar) return;
  var until=bar.getAttribute('data-until');
  if(until && new Date() >= new Date(until+'T00:00:00')) bar.remove();
})();
