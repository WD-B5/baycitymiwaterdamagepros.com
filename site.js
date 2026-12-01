(function(){
var b=document.getElementById('menubtn'),m=document.getElementById('mobmenu');
if(!b||!m)return;
function close(){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu';document.documentElement.style.overflow='';}
b.addEventListener('click',function(){
var o=m.classList.toggle('open');
b.setAttribute('aria-expanded',o?'true':'false');
b.textContent=o?'Close':'Menu';
document.documentElement.style.overflow=o?'hidden':'';
});
m.addEventListener('click',function(e){if(e.target.tagName==='A')close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
window.addEventListener('resize',function(){if(window.innerWidth>900)close();});
})();
