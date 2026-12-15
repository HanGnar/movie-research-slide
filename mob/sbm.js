/* #sbm 모바일 동작 — 맡은 세션 PM3. 모바일일 때만: if(MOB.on){…}, 바뀔 때: MOB.onChange(function(on){…}) */
/* 폰에서 단계가 바뀌면(개선 방향 → 벤치마킹 → 개선 화면 한 대씩) 장 안 스크롤을 맨 위로: 앞 단계에서 내려 둔 자리에 다음 단계가 걸리지 않게 (PM3 12-16) */
(function(){var sc=document.getElementById('sbm');if(!sc||!window.MOB)return;var last='';
  function st(){return (sc.classList.contains('k1')?1:0)+(sc.classList.contains('k2')?1:0)+'|'+((sc.querySelector('.bk2 .pc.cur')||{}).style||{}).cssText;}
  new MutationObserver(function(){if(!MOB.on)return;var s=st();if(s!==last){last=s;sc.scrollTop=0;}}).observe(sc,{attributes:true,attributeFilter:['class'],subtree:true});})();
