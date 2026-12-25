/* 开口 · 趣味与动画模块（完全隔离，不改动既有学习/语音/场景逻辑）
 * 全部内联 SVG，无外部依赖；所有 DOM 与样式均使用 fun- 前缀。
 */
(function(){
  const D=()=>window.KAIKOU;
  const $=id=>document.getElementById(id);
  const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;');
  const js=s=>esc(String(s||'').replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\r?\n/g,' '));
  const S=()=>(window.KAIKOU_APP&&window.KAIKOU_APP.state)||{};
  const V=()=>window.KAIKOU_VISUAL;
  let gameTab='match',matchState=null,quizState=null;

  const CHEERS=['太棒啦，小桃给你鼓掌 ♥','记得越来越牢了，真厉害 ✨','这一下就配对成功，好流畅～','又点亮一颗小星星 ★'];
  const pick=s=>s[Math.floor(Math.random()*s.length)];
  function confetti(container){
    if(!container)return;
    const c=document.createElement('div');c.className='fun-confetti';
    for(let i=0;i<12;i++){
      const e=document.createElement('i');e.textContent=['✿','♥','✧','★','♫'][i%5];
      e.style.left=(6+i*8)+'%';e.style.animationDelay=(i*0.06)+'s';c.appendChild(e);
    }
    container.appendChild(c);
    setTimeout(()=>c.remove(),1900);
  }
  function moodHappy(){
    if(V())V().pickMood('happy');
    setTimeout(()=>{if(V())V().setTaoMood('listen');},2200);
  }

  /* ===== 小游戏 1：语块翻翻乐 ===== */
  function matchInit(){
    const d=D();
    const idxs=(window.todayChunks?window.todayChunks():[0,1,2]).slice(0,3);
    const cards=[];
    idxs.forEach((i,n)=>{
      const c=d.chunks[i];if(!c)return;
      cards.push({id:'e'+n,pair:n,text:c[0],kind:'en'});
      cards.push({id:'z'+n,pair:n,text:c[1],kind:'zh'});
    });
    for(let i=cards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]];}
    matchState={cards,open:[],matched:new Set(),busy:false};
    matchRender();
  }
  function matchRender(){
    const box=$('funGameBody');if(!box||!matchState)return;
    const st=matchState;
    box.innerHTML=`<div class="fun-hint">翻开卡片，把英文和中文配成一对 · 用今天的 3 个语块</div>
      <div class="fun-grid">${st.cards.map((c,i)=>{
        const open=st.open.includes(i)||st.matched.has(c.pair);
        return `<button class="fun-card ${open?(st.matched.has(c.pair)?'fun-done':'fun-open'):''}" data-i="${i}" onclick="KAIKOU_FUN.flip(${i})">
          <span class="fun-back">🍑</span><span class="fun-face">${open?esc(c.text):''}</span>
          ${st.matched.has(c.pair)?'<span class="fun-star">★</span>':''}</button>`;
      }).join('')}</div>
      <div class="fun-score">已配对 <b>${st.matched.size} / 3</b> ${st.matched.size===3?'<span class="fun-win">🎉 今日小游戏完成！</span>':''}</div>
      <div class="fun-again"><button class="btn btn-white btn-sm" onclick="KAIKOU_FUN.matchInit()">↻ 再来一局</button></div>`;
  }
  function flip(i){
    const st=matchState;if(!st||st.busy||st.matched.has(st.cards[i].pair)||st.open.includes(i))return;
    st.open.push(i);
    if(st.open.length===1){matchRender();if(window.speak&&st.cards[i].kind==='en')window.speak(st.cards[i].text,0.9);return;}
    const [a,b]=st.open;
    if(st.cards[a].pair===st.cards[b].pair){
      st.matched.add(st.cards[a].pair);st.open=[];matchRender();
      confetti($('funGameBody'));
      if(st.matched.size===3){moodHappy();if(window.toast)window.toast('三对全配对，小桃太开心啦 ♥');}
      else if(window.toast)window.toast(pick(CHEERS));
    }else{
      st.busy=true;matchRender();
      setTimeout(()=>{st.open=[];st.busy=false;matchRender();},850);
    }
  }

  /* ===== 小游戏 2：听音选句 ===== */
  function quizInit(){
    const d=D(),sc=window.todayScenario?window.todayScenario():d.scenarios[0];
    const line=sc.turns[Math.floor(Math.random()*sc.turns.length)];
    const pool=[];
    d.scenarios.forEach(s=>{if(s.id!==sc.id&&s.turns&&s.turns[0])pool.push(s.turns[0][1]);});
    const wrong=[];while(wrong.length<2&&pool.length){wrong.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);}
    const opts=[line[1],...wrong];
    for(let i=opts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]];}
    quizState={en:line[0],zh:line[1],opts,picked:null,right:false};
    quizRender();
    if(window.speak)window.speak(line[0],0.88);
  }
  function quizRender(){
    const box=$('funGameBody');if(!box||!quizState)return;
    const q=quizState;
    box.innerHTML=`<div class="fun-hint">听一句英文，选出正确的中文意思 · 听不懂可以反复听</div>
      <div class="fun-quiz-play"><button class="btn btn-primary btn-sm" onclick="KAIKOU_FUN.quizReplay()">♫ 再听一遍</button><span class="fun-quiz-tag">${esc((window.todayScenario?window.todayScenario():D().scenarios[0]).place)}</span></div>
      <div class="fun-opts">${q.opts.map((o,i)=>`<button class="fun-opt ${q.picked===i?(o===q.zh?'fun-right':'fun-wrong'):''}" onclick="KAIKOU_FUN.quizPick(${i})">${esc(o)}</button>`).join('')}</div>
      ${q.picked!==null?`<div class="fun-fb ${q.right?'fun-fb-ok':''}">${q.right?'答对啦，耳朵越来越灵 ♥':'没关系，再听一遍慢慢来～'}<div class="fun-fb-en">${esc(q.en)}</div></div>`:''}
      <div class="fun-again"><button class="btn btn-white btn-sm" onclick="KAIKOU_FUN.quizInit()">↻ 换一句</button></div>`;
  }
  function quizPick(i){
    const q=quizState;if(!q||q.picked!==null)return;
    q.picked=i;q.right=q.opts[i]===q.zh;quizRender();
    if(q.right){confetti($('funGameBody'));moodHappy();if(window.toast)window.toast(pick(CHEERS));}
    if(window.speak&&!q.right)setTimeout(()=>window.speak(q.en,0.78),250);
  }
  function quizReplay(){if(quizState&&window.speak)window.speak(quizState.en,0.88);}

  /* ===== 贴纸墙 ===== */
  const WALL=[
    ['s01','🏨','入住达人'],['s02','☕','点单达人'],['s03','✈️','值机达人'],['s07','🧳','退房达人'],
    ['s04','🍝','点餐达人'],['s05','🚇','问路达人'],['s06','🚕','打车达人'],['s08','🛍','穿搭达人'],
    ['s09','🧾','退税达人'],['s10','🛫','改签达人'],['s12','💊','买药达人'],['s16','💼','职场达人']
  ];
  function renderWall(){
    const box=$('funWall');if(!box)return;
    const done=(S().doneScenarios||[]);
    box.innerHTML=`<div class="fun-hint">演完一个场景就收下一枚贴纸 · 点击已解锁的贴纸听那一幕的第一句</div>
      <div class="fun-wall">${WALL.map(([id,icon,name])=>{
        const got=done.includes(id),sc=(D().scenarios||[]).find(x=>x.id===id);
        return `<button class="fun-badge ${got?'fun-got':''}" ${got&&sc?`onclick="KAIKOU_FUN.playBadge('${id}')"`:''}>
          <span class="fun-badge-ico">${icon}</span><b>${name}</b><small>${got?'已收集':'待解锁'}</small></button>`;
      }).join('')}</div>
      <div class="fun-wall-count">已收集 <b>${WALL.filter(x=>done.includes(x[0])).length} / ${WALL.length}</b> 枚 ♥ 断一天也不会掉</div>`;
  }
  function playBadge(id){
    const sc=(D().scenarios||[]).find(x=>x.id===id);
    if(sc&&sc.turns&&sc.turns[0]&&window.speak)window.speak(sc.turns[0][0],0.9);
  }

  /* ===== 今日一句鼓励 + 樱花微动效 ===== */
  const LINES=[
    '今天不用很完美，开口就算赢 ♥','说错也没关系，小桃从来不打分 🌸','先听一遍，再跟着念，慢慢就顺了 ✨',
    '会一句是一句，都是能真用的话 🍑','累了就切 2 分钟保底，明天继续陪你 ♥'
  ];
  function initFun(){
    const d=document.getElementById('funDailyLine');
    if(d)d.textContent=pick(LINES);
    const petals=document.getElementById('funPetals');
    if(petals&&!petals.innerHTML)petals.innerHTML='<i>✿</i><i>✧</i><i>♥</i><i>✿</i>';
    if(document.getElementById('funGameBody')){
      if(gameTab==='quiz')quizInit();else matchInit();
    }
    renderWall();
  }
  function switchGame(t){
    gameTab=t;
    const tabs=document.querySelectorAll('.fun-tab');
    tabs.forEach(b=>b.classList.toggle('on',b.dataset.g===t));
    if(t==='quiz')quizInit();else matchInit();
  }
  window.KAIKOU_FUN={initFun,switchGame,flip,matchInit,quizInit,quizPick,quizReplay,renderWall,playBadge};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initFun);
  else initFun();
})();
