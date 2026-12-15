/* #smv 모바일 동작 — 맡은 세션 PM. 모바일일 때만: if(MOB.on){…}, 바뀔 때: MOB.onChange(function(on){…}) */
(function(){var sc=document.getElementById('smv');if(!sc||!window.MOB)return;
  var CX=960,CY=540,W=170,H=252,fx=1,fy=1,on=false,ps=null,RE=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/;
  /* 포스터 크기(폰 짧은 변의 20%, 64~104px)로 판 배율을 정하고, 흩뿌린 자리(가로 ±860 · 세로 ±420)가 화면을 고르게 덮도록 가로 · 세로를 따로 늘이거나 줄임 */
  function calc(){var w=innerWidth,h=innerHeight;if(!w||!h)return;var pw=Math.max(64,Math.min(104,Math.min(w,h)*.2)),s=pw/W;
    sc.style.setProperty('--mvs',s.toFixed(4));fx=(w/s/2*.94)/860;fy=(h/s/2*.9)/420;}
  function clr(){(ps||[]).forEach(function(p){p.style.translate='';});}
  function frame(){if(on&&!sc.classList.contains('hide')){if(!ps||!ps.length)ps=[].slice.call(sc.querySelectorAll('.mvp'));
      ps.forEach(function(p){var m=RE.exec(p.style.transform);if(!m)return;var x=+m[1]+W/2,y=+m[2]+H/2;p.style.translate=((x-CX)*(fx-1)).toFixed(1)+'px '+((y-CY)*(fy-1)).toFixed(1)+'px';});}
    requestAnimationFrame(frame);}
  function set(v){on=v;if(on)calc();else{clr();sc.style.removeProperty('--mvs');}}
  /* 강조 단어(b)와 바로 뒤 글자(조사)는 한 줄에 붙여 둠: "어떤 날 / 인가요?"처럼 끊기지 않게 */
  function glue(){[].forEach.call(sc.querySelectorAll('.mvq b.w'),function(b){var n=b.nextSibling;if(!n||n.nodeType!==1||!n.classList.contains('w')||b.parentNode.classList.contains('mvnb'))return;var g=document.createElement('span');g.className='mvnb';b.parentNode.insertBefore(g,b);g.appendChild(b);g.appendChild(n);});}
  if(MOB.on)glue();MOB.onChange(function(v){if(v)glue();});
  MOB.onChange(set);addEventListener('resize',function(){if(on)calc();});
  set(MOB.on);requestAnimationFrame(frame);
})();
