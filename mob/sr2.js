/* #sr2 모바일 동작 — 맡은 세션 PM3. 모바일일 때만: if(MOB.on){…}, 바뀔 때: MOB.onChange(function(on){…}) */
/* 폰에서 단계가 바뀌면(인사이트 상자가 새로 그려짐) 장 안 스크롤을 맨 위로: 표까지 내려 본 뒤 다음 단계로 넘겨도 새 시나리오 · 폰부터 보이게.
   화면 크기가 바뀌면 폰 옆 설명 위치를 새 폰 크기로 다시 계산(R2 가 offsetWidth 로 계산하므로 지금 단계를 그대로 다시 그림) (PM3 12-16) */
(function(){var sc=document.getElementById('sr2'),ib=document.getElementById('r2ib');if(!sc||!ib||!window.MOB)return;
  new MutationObserver(function(){if(MOB.on&&!sc.classList.contains('hide'))sc.scrollTop=0;}).observe(ib,{childList:true});})();
