/* #sps 모바일 동작 — 맡은 세션 PM2. 모바일일 때만: if(MOB.on){…}, 바뀔 때: MOB.onChange(function(on){…}) */
/* 폰에서: 장에 들어올 때 폰 다섯 대 줄을 맨 앞(T1)으로. 사파리는 옆 스크롤 줄이 끝에서 시작하는 일이 있음 */
(function(){if(!window.MOB)return;var sc=document.getElementById('sps');if(!sc)return;var pr=sc.querySelector('.pr'),was=true;
  function home(){if(!MOB.on)return;var st=pr.style.scrollSnapType;pr.style.scrollSnapType='none';pr.scrollLeft=0;sc.scrollTop=0;requestAnimationFrame(function(){pr.style.scrollSnapType=st;});}
  new MutationObserver(function(){var h=sc.classList.contains('hide');if(was&&!h)home();was=h;}).observe(sc,{attributes:true,attributeFilter:['class']});
  MOB.onChange(function(on){if(on)home();});setTimeout(home,400);})();
