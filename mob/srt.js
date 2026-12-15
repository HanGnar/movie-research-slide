/* #srt 모바일 동작 — 맡은 세션 PM5. 모바일일 때만: if(MOB.on){…}, 바뀔 때: MOB.onChange(function(on){…}) */
/* 전체 보기 창이 열려 있으면 손가락 밀기로 장이 넘어가지 않게(창 안은 스크롤) */
(function(){var R=document.documentElement;['touchstart','touchend'].forEach(function(t){addEventListener(t,function(e){if(R.classList.contains('rtopen'))e.stopImmediatePropagation();},true);});})();
