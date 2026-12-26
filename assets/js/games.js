
(()=>{
 const shell=document.getElementById('western-game-shell');
 const iframe=shell.querySelector('iframe');
 const launch=document.getElementById('play-western-expedition-link');
 const close=document.getElementById('western-game-close');
 const hash='#play-western-expedition';
 function sync(){
   if(location.hash===hash){
     if(shell.hidden){shell.hidden=false;document.body.classList.add('western-game-open');iframe.src='western-expedition.html';close.focus()}
   }else if(!shell.hidden){try{iframe.contentWindow.autoSave17(true)}catch{}shell.hidden=true;document.body.classList.remove('western-game-open');iframe.src='about:blank';launch.focus({preventScroll:true})}
 }
 close.addEventListener('click',()=>{location.hash='games'});
 window.addEventListener('hashchange',sync);sync();
})();

(()=>{const shell=document.getElementById('adventures-shell'),frame=shell.querySelector('iframe'),back=document.getElementById('adventures-back');
const hash='#play-valoria-adventures';
function sync(){
 if(location.hash===hash){
  if(shell.hidden){shell.hidden=false;document.body.classList.add('adventures-open');frame.src='valoria-adventures.html';}
 }else if(!shell.hidden){shell.hidden=true;document.body.classList.remove('adventures-open');frame.removeAttribute('srcdoc');frame.src='about:blank';}
}
back.addEventListener('click',()=>{location.hash='game-adventures';});
window.addEventListener('hashchange',sync);sync();
})();
