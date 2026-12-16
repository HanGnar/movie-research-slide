/* 모바일 판 바탕(PM4 12-16). 장별 모바일 배치는 mob/<장 id>.css · mob/<장 id>.js(장을 맡은 세션이 씀).
   장 css에 `#<id>{--mready:1}`을 넣으면 그 장은 모바일 배치를 마친 장(.mr)으로 바뀜.
   window.MOB = {on, ids, edges(el), wheelOK(e), onChange(fn)} */
(function(){
  var R=document.documentElement,Q=location.search,FORCE=/[?&]mob\b/.test(Q)?1:/[?&]desk\b/.test(Q)?-1:0;
  var SC=[].slice.call(document.querySelectorAll('.scene')),IDS=SC.map(function(s){return s.id;}),loaded=false,fns=[];
  var M=window.MOB={on:false,ids:IDS,onChange:function(f){fns.push(f);}};
  /* 12-16 사용자 "PC면 PC, 태블릿이면 태블릿, 모바일이면 모바일 … PC로 틀었는데 모바일 화면을 띄워주는 거는 뭐야?": 창 크기만 보지 않고, 손가락 기기(마우스 없는 폰 · 태블릿)일 때만 폰 배치. PC는 창 · iframe이 좁아도 PC 화면(축소판) */
  var TOUCH=matchMedia('(pointer: coarse)').matches&&!matchMedia('(any-pointer: fine)').matches;
  M.touch=TOUCH;
  function want(){if(FORCE)return FORCE>0;return TOUCH&&(innerWidth<900||innerHeight<500);}
  function mark(){SC.forEach(function(s){s.classList.toggle('mr',getComputedStyle(s).getPropertyValue('--mready').trim()==='1');});sync();}
  function cur(){var v=null;SC.forEach(function(s){if(!s.classList.contains('hide'))v=s;});return v;}
  function sync(){var c=cur();R.classList.toggle('mfull',!!(M.on&&c&&c.classList.contains('mr')));R.classList.toggle('mdark',!!(M.on&&c&&DARK.indexOf(c.id)>-1));}
  var DARK=['sgl','send'];   /* 어두운 사진 바탕인데 html.dark가 안 켜지는 장: 폰에서 늘 펼친 메뉴를 어두운 색으로(12-16 HPP3 QA 11장) */
  function load(){if(loaded)return;loaded=true;var v='?v='+(window.MOB_V||18);
    var l=document.createElement('link');l.rel='stylesheet';l.href='mob/base.css'+v;l.onload=mark;document.head.appendChild(l);
    IDS.forEach(function(id){var c=document.createElement('link');c.rel='stylesheet';c.href='mob/'+id+'.css'+v;c.onload=mark;document.head.appendChild(c);
      var j=document.createElement('script');j.src='mob/'+id+'.js'+v;j.async=false;document.body.appendChild(j);});}
  function apply(){var on=want(),was=M.on;M.on=on;R.classList.toggle('mob',on);R.style.setProperty('--mvh',innerHeight+'px');R.style.setProperty('--mpf',Math.min(1,(innerHeight*.86-74)/981.05,(innerWidth-24)/481.33).toFixed(4));
    if(on)load();mark();if(on!==was)fns.forEach(function(f){try{f(on);}catch(e){}});
    try{dispatchEvent(new CustomEvent('mobchange',{detail:on}));}catch(e){}}
  /* 손가락 밀기: 장 안에서 아직 더 내려갈(올라갈) 글이 있으면 장을 넘기지 않고 스크롤만 */
  function scroller(el){for(;el&&el!==document.body&&el.nodeType===1;el=el.parentElement){var o=getComputedStyle(el).overflowY;if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+2)return el;}return null;}
  M.edges=function(el){var s=scroller(el);if(!s)return null;return [s.scrollTop<=1,s.scrollTop+s.clientHeight>=s.scrollHeight-2];};
  M.wheelOK=function(e){if(!M.on)return false;var s=scroller(e.target);if(!s)return false;return e.deltaY>0?s.scrollTop+s.clientHeight<s.scrollHeight-2:s.scrollTop>1;};
  new MutationObserver(sync).observe(document.getElementById('slide'),{subtree:true,attributes:true,attributeFilter:['class']});
  /* 메뉴: 지금 탭을 가운데로, 지금 탭을 다시 누르면 장 목록 열기 · 닫기 */
  function center(){if(!M.on)return;var r=document.querySelector('.ctn .ctr'),b=r&&r.querySelector('button.cur');if(b)r.scrollLeft=b.offsetLeft-(r.clientWidth-b.offsetWidth)/2;}
  var ctr=document.querySelector('.ctn .ctr');
  if(ctr)new MutationObserver(function(){setTimeout(center,30);}).observe(ctr,{subtree:true,attributes:true,attributeFilter:['class']});
  if(ctr)ctr.addEventListener('click',function(e){if(!M.on)return;var b=e.target.closest('button');if(!b||!b.classList.contains('cur'))return;e.stopPropagation();var i=[].indexOf.call(ctr.querySelectorAll('button'),b);
    var D=window.DECK;if(!D)return;if(document.querySelector('.ctn').classList.contains('dd'))D.ddClose();else D.ddOpen(i);},true);
  addEventListener('resize',apply);addEventListener('orientationchange',function(){setTimeout(apply,250);});
  apply();setTimeout(center,300);
})();

/* 포트폴리오(바깥 창)에 지금 보는 장 알림 — 12-16 사용자 "허기가 내가 웹에서 보는 화면도 설명해주게" · HPP4 요청.
   장이 바뀔 때 · 장 안 단계가 바뀔 때 · 처음 한 번 · 바깥이 {mrs:'ask'}를 보낼 때 parent.postMessage({mrs:'scene',n,id,title,step,text}).
   23장 엔딩 크레딧은 참가자 실명이 있어 text 빈 값. 결과 보기 창 글은 넣지 않음(장 글만). 17장은 비교 페이지에서 고른 기능 · 설명을 넣음 */
(function(){
  if(window.parent===window)return;
  var last=null,stp=0,tm=0;
  function cur(){var D=window.DECK;if(!D)return null;var n=D.step();return n?{n:n,el:D.scenes[n-1].el}:{n:0,el:null};}
  function txt(c){if(!c.el||c.el.id==='send')return '';var t=c.el.innerText||'';
    if(c.el.id==='sfn'){try{var d=c.el.querySelector('.fnif').contentDocument,o=d.querySelector('.sc.on');t=(o?'고른 기능: '+o.innerText+'\n':'')+[].map.call(d.querySelectorAll('.side-t'),function(x){return x.innerText;}).join('\n');}catch(e){}}
    return t.replace(/\s+/g,' ').trim().slice(0,800);}
  function send(){var c=cur();if(!c)return;var D=window.DECK;
    try{parent.postMessage({mrs:'scene',n:c.n,id:c.el?c.el.id:'',title:c.n?(D.PG[c.n-1]||''):'',step:stp,text:txt(c)},'*');}catch(e){}}
  function later(){clearTimeout(tm);tm=setTimeout(send,700);}
  window.MRS_PING=function(d){var c0=cur();if(!c0)return;var n0=c0.n;setTimeout(function(){var c=cur();if(c.n===n0){stp=Math.max(0,stp+(d>0?1:-1));}else{stp=0;}last=c.n;later();},0);};
  new MutationObserver(function(){var c=cur();if(c&&c.n!==last){last=c.n;stp=0;later();}}).observe(document.getElementById('slide'),{subtree:true,attributes:true,attributeFilter:['class']});
  addEventListener('message',function(e){var m=e.data;if(m&&m.ns==='cmpembed'&&m.ev==='run')later();if(m&&m.mrs==='ask')send();});
  setTimeout(function(){var c=cur();last=c?c.n:null;send();},1200);
})();

/* 숨은 장은 초점을 못 잡게(inert) — 미리 받는 엔딩 크레딧 iframe이 초점을 가져가 포트폴리오 안에서 22장 다음 Enter가 안 먹던 것(12-16 HPP3 QA).
   예전 판은 blur() + window.focus()로 되돌렸는데, 크롬에서 iframe 안 문서는 window.focus()로 초점을 못 되찾아 초점이 포트폴리오 BODY로 빠졌음 → blur 쓰지 않음 */
(function(){
  var sl=document.getElementById('slide');if(sl&&!sl.hasAttribute('tabindex'))sl.setAttribute('tabindex','-1');
  function lock(){[].forEach.call(document.querySelectorAll('.scene'),function(s){var h=s.classList.contains('hide');if(h!==!!s.inert)s.inert=h;});}
  new MutationObserver(lock).observe(sl,{subtree:true,attributes:true,attributeFilter:['class']});lock();
  addEventListener('blur',function(){setTimeout(function(){var a=document.activeElement;if(!a||a.tagName!=='IFRAME')return;var sc=a.closest&&a.closest('.scene');if(sc&&sc.classList.contains('hide')&&sl)sl.focus({preventScroll:true});},0);});
})();
/* 포트폴리오 안에서 Esc: 발표 웹 안 창(결과 보기 · 프로토타입 · 회고 전체 보기 · 메뉴 장 목록)이 열려 있으면 그 창만 닫고, 없으면 바깥에 {hg:'esc'} → 포트폴리오가 상세를 닫음(12-16 HPP 요청 · HPP3 QA) */
(function(){
  if(window.parent===window)return;
  var R=document.documentElement,ctn=document.querySelector('.ctn'),pgn=document.querySelector('.pgn'),lastOpen=0;
  function open(){return R.classList.contains('ivopen')||R.classList.contains('rtopen')||(ctn&&ctn.classList.contains('dd'))||(pgn&&pgn.classList.contains('open'));}
  var was=open(),mo=new MutationObserver(function(){var o=open();if(was&&!o)lastOpen=performance.now();was=o;});
  mo.observe(R,{attributes:true,attributeFilter:['class']});if(ctn)mo.observe(ctn,{attributes:true,attributeFilter:['class']});if(pgn)mo.observe(pgn,{attributes:true,attributeFilter:['class']});
  addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(open()||performance.now()-lastOpen<250)return;try{parent.postMessage({hg:'esc'},'*');}catch(x){}});
})();
/* 23장 엔딩 크레딧이 돌 때 유튜브 플레이어가 재생 · 멈춤마다 초점을 가져가 포트폴리오 안에서 ← · Enter가 안 먹던 것(12-16 HPP3 재검).
   크레딧 장에서 키를 누른 뒤 3초 안에 덱이 초점을 잃으면(유튜브가 가져간 것) 덱으로 되찾음. 일부러 바깥(허기 입력창 등)을 누른 경우는 키 직후가 아니라 건드리지 않음 */
(function(){
  if(window.parent===window)return;
  var tk=0;
  function onCredit(){var D=window.DECK;return D&&D.step()===D.N&&D.scenes[D.N-1].el.id==='send';}
  addEventListener('keydown',function(){if(onCredit())tk=performance.now();},true);
  addEventListener('message',function(e){if(e.data&&e.data.ec&&onCredit())tk=performance.now();});
  addEventListener('blur',function(){if(!onCredit()||performance.now()-tk>3000)return;setTimeout(function(){if(!document.hasFocus()){try{window.focus();}catch(x){}}},30);});
})();
/* 폰에서 밀기가 바깥 페이지(포트폴리오) 스크롤로 새면 브라우저가 touchend 대신 touchcancel을 보내 장이 안 넘어가던 것(12-16 HPP3 · HPP QA, 폰 가로 844×334).
   장 안에 그 방향으로 더 스크롤할 글이 없으면 세로 밀기의 기본 스크롤을 막고(바깥으로 안 샘), 그래도 touchcancel이 오면 마지막 손가락 위치로 장을 넘김. 가로 밀기(표 · 카드 줄)는 그대로 */
(function(){
  var M=window.MOB,sy=null,sx=0,ly=0,lx=0,st=null;
  function scroller(el){for(;el&&el!==document.body&&el.nodeType===1;el=el.parentElement){var o=getComputedStyle(el).overflowY;if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+2)return el;}return null;}
  addEventListener('touchstart',function(e){if(!M.on||e.touches.length>1){sy=null;return;}sy=ly=e.touches[0].clientY;sx=lx=e.touches[0].clientX;st=scroller(e.target);},{passive:true,capture:true});
  addEventListener('touchmove',function(e){if(!M.on||sy===null)return;var y=e.touches[0].clientY,x=e.touches[0].clientX,dy=ly-y;ly=y;lx=x;
    if(Math.abs(x-sx)>Math.abs(y-sy))return;
    if(st&&(dy>0?st.scrollTop+st.clientHeight<st.scrollHeight-1:st.scrollTop>0))return;
    if(e.cancelable)e.preventDefault();},{passive:false,capture:true});
  addEventListener('touchend',function(){sy=null;},{passive:true,capture:true});
  addEventListener('touchcancel',function(){if(!M.on||sy===null)return;var d=sy-ly,dx=sx-lx;sy=null;if(Math.abs(d)<=40||Math.abs(dx)>Math.abs(d))return;
    var D=window.DECK;if(!D)return;if(st&&(d>0?st.scrollTop+st.clientHeight<st.scrollHeight-2:st.scrollTop>1))return;D.go(d>0?1:-1);},{passive:true,capture:true});
})();
/* 브라우저가 첫 손가락 때 바깥 스크롤을 정해 버리면 touchmove를 막을 수 없음 → 폰에서는 처음부터 touch-action으로 정함:
   스크롤할 글이 없는 장은 none(밀기는 장 넘김만), 글이 넘치는 장은 pan-y, 장 안 가로로 넘치는 표 · 줄은 pan-x(세로 스크롤 장이면 pan-x pan-y). 메뉴 탭 줄은 pan-x */
(function(){
  var M=window.MOB;
  function ta(){var on=M.on;[].forEach.call(document.querySelectorAll('.scene'),function(s){
      if(!on){s.style.touchAction='';return;}
      var ns=!(/(auto|scroll)/.test(getComputedStyle(s).overflowY)&&s.scrollHeight>s.clientHeight+2);s.style.touchAction=ns?'none':'pan-y';
      [].forEach.call(s.querySelectorAll('*'),function(el){var c=getComputedStyle(el);if(/(auto|scroll)/.test(c.overflowX)&&el.scrollWidth>el.clientWidth+2)el.style.touchAction=ns?'pan-x':'pan-x pan-y';});});
    var r=document.querySelector('.ctn .ctr');if(r)r.style.touchAction=on?'pan-x':'';}
  var tm=0;function later(){if(tm)return;tm=setTimeout(function(){tm=0;ta();},500);}   /* 장 안 class가 계속 바뀌어도 0.5초 안에 한 번은 적용(미루기만 하면 끝내 안 돌았음) */
  new MutationObserver(later).observe(document.getElementById('slide'),{subtree:true,attributes:true,attributeFilter:['class']});
  addEventListener('resize',later);M.onChange(later);addEventListener('load',later);later();
})();
