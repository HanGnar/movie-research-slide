/* #sdi 모바일 동작 — 맡은 세션 PM2. 모바일일 때만: if(MOB.on){…}, 바뀔 때: MOB.onChange(function(on){…}) */
/* 폰에서: 문제 지점 설명(.dcl) 폭을 폰 오른쪽 남은 자리에 맞춤, 단계(특이사항)가 바뀌면 장 맨 위로 부드럽게 */
(function(){if(!window.MOB)return;var sc=document.getElementById('sdi');if(!sc)return;var co=document.getElementById('dco'),ib=document.getElementById('dib');
  function fit(){if(!MOB.on)return;var R=sc.getBoundingClientRect().right-(parseFloat(getComputedStyle(sc).paddingRight)||20);[].forEach.call(co.querySelectorAll('.dcl'),function(p){p.style.width='10px';p.style.width=Math.max(90,R-p.getBoundingClientRect().left)+'px';});}
  function unfit(){[].forEach.call(co.querySelectorAll('.dcl'),function(p){p.style.width='';});}
  new MutationObserver(fit).observe(co,{childList:true});
  new MutationObserver(function(){if(MOB.on&&sc.classList.contains('mr')&&sc.scrollTop>0)sc.scrollTo({top:0,behavior:'smooth'});}).observe(ib,{childList:true});
  MOB.onChange(function(on){if(on)fit();else unfit();});})();
