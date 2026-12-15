/* #sq 모바일 동작 — 맡은 세션 PM2. 모바일일 때만: if(MOB.on){…}, 바뀔 때: MOB.onChange(function(on){…}) */
/* 폰 배치 CSS가 들어온 뒤 말풍선 높이(--h)를 다시 잼: 장 스크립트의 fitH가 resize에 걸려 있음 */
(function(){var n=0;function w(){var s=document.getElementById('sq');if(s&&getComputedStyle(s).getPropertyValue('--mready').trim()==='1'){dispatchEvent(new Event('resize'));return;}if(++n<80)setTimeout(w,100);}
if(window.MOB){w();MOB.onChange(function(){setTimeout(function(){dispatchEvent(new Event('resize'));},50);});}})();
