/* 开口 · 连续动机模块（完全隔离：不改动既有语音/TTS/剧场/场景/学习闭环）
 * 三件事：今日真实小事入口 / 小桃记得你 / 连续旅程与声音博物馆
 * 全部 story- 前缀样式；仅通过包装全局函数读取记忆，不修改 app.js。
 */
(function(){
  const D=()=>window.KAIKOU;
  const $=id=>document.getElementById(id);
  const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;');
  const js=s=>esc(String(s||'').replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\r?\n/g,' '));
  const S=()=>(window.KAIKOU_APP&&window.KAIKOU_APP.state)||{};
  const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
  const story=()=>{const s=S();if(!s.story||typeof s.story!=='object')s.story={};const t=s.story;
    if(!Array.isArray(t.lastLines))t.lastLines=[];
    if(!Array.isArray(t.museum))t.museum=[];
    return t;};
  const say=(en,rate)=>{if(typeof window.speak==='function')window.speak(en,rate||0.9);};
  const toast=m=>{if(typeof window.toast==='function')window.toast(m);};
  const go=v=>{if(typeof window.go==='function')window.go(v);};
  const startScene=(id,auto)=>{if(typeof window.startScene==='function')window.startScene(id,auto);};
  const scById=id=>(D().scenarios||[]).find(x=>x.id===id);
  const scName=id=>{const s=scById(id);return s?s.place:'这一幕';};

  /* ===== 连续旅程：30 个场景串成「我在东京的第一周」8 章 ===== */
  const CHAPTERS=[
    {t:'出发那天',sub:'飞机晚点、行李不见，第一句英文就在柜台前',ids:['s03','s10','s11','s05','s06']},
    {t:'落地第一晚',sub:'办入住、点杯咖啡，跟邻座聊上两句',ids:['s01','s02','s04','s15']},
    {t:'漫游与退房',sub:'买票、试穿、退税，还有其他不期而遇',ids:['s14','s08','s09','s12','s13','s07']},
    {t:'第一封邮件',sub:'回到工作，把时间和事情说清楚',ids:['s18','s17','s27','s25']},
    {t:'第一次站会',sub:'听懂要点，也轮到你开口主持',ids:['s16','s20','s19','s24']},
    {t:'有点棘手的下午',sub:'延期、帮忙、不同意见，都有话说',ids:['s21','s22','s23','s30']},
    {t:'交出成果',sub:'发布说明、复盘致谢，这一周收尾',ids:['s28','s29']},
    {t:'新的可能',sub:'如果换一份工作，你已经有底气了',ids:['s26']}
  ];
  const HOOKS={
    s03:'你拖着箱子站在值机柜台前，柜台问你要护照和行李。',
    s10:'屏幕忽然变红：航班延误。地勤问你要不要改签。',
    s11:'到了东京，转盘停了，你的箱子没出来。',
    s05:'走出到达厅，换乘标识全是英文，你问了一下路。',
    s06:'上了出租车，司机问你去哪儿、要不要帮忙放行李。',
    s01:'前台抬头笑了一下：Do you have a reservation?',
    s02:'巷口咖啡馆，咖啡师问：For here or to go?',
    s04:'晚餐时间，服务员递来菜单：Are you ready to order?',
    s15:'邻座女生看到你一个人在看地图，笑着搭了句话。',
    s14:'售票窗口前，你不确定该买哪种票。',
    s08:'试衣间外，店员问尺码和颜色合不合适。',
    s09:'免税柜台要核对护照和小票，还问退现金还是卡。',
    s12:'夜里有点不舒服，药店药剂师问你哪里难受。',
    s13:'翻包时护照不见了，工作人员让你别急、慢慢说。',
    s07:'退房当天，你想确认账单，也许还想多留几个小时。',
    s18:'回到酒店打开电脑，客户 Anna 的邮件等着回。',
    s17:'同事 Tom 发来消息，想约个时间对一下。',
    s27:'纽约的 Chris 跨时区，得把时间说得不产生误会。',
    s25:'客户电话突然打进来，先听懂他到底要什么。',
    s16:'周一同步进度，Emma 问你手上那块卡在哪。',
    s20:'经理 David 语速不慢，你只需要抓住三个要点。',
    s19:'轮到你主持 5 分钟短会，先开口定个调子。',
    s24:'会后把任务分清楚，避免谁都以为对方在做。',
    s21:'有个材料要得急，你得请 Jack 帮个忙。',
    s22:'确实延了两天，怎么说明才不显得不专业？',
    s23:'方案上你有不同看法，可以温和但明确地说。',
    s30:'客户预算不够，一起找一个都接受的替代方案。',
    s28:'版本要发了，用英文写一段清楚的发布说明。',
    s29:'项目告一段落，给帮过你的人一句真心的致谢。',
    s26:'一周下来，你忽然想试试那份一直不敢投的岗位。'
  };

  /* ===== 今日真实小事：中文意图 → 最贴切的现有场景 ===== */
  const GOAL_KEYS=[
    ['会议|站会|开会|汇报|进度|同步|项目|周报|任务分工',['s16','s19','s20','s24']],
    ['邮件|回信|写邮件|发邮件|回复客户',['s18']],
    ['面试|自我介绍|求职|换工作|应聘',['s26']],
    ['客户|电话|接电话|打电话|沟通',['s25','s30']],
    ['约时间|时区|日程|约会议|排期',['s17','s27']],
    ['帮忙|求助|延期|不同意见|协商|替代方案|预算',['s21','s22','s23','s30']],
    ['酒店|入住|前台|订房|房卡|预订',['s01']],
    ['退房|账单|延迟退房|多住|寄存',['s07']],
    ['咖啡|拿铁|点单|星巴克|奶茶',['s02']],
    ['餐厅|点餐|吃饭|买单|菜单|结账',['s04']],
    ['机场|值机|托运|登机|航班| boarding',['s03']],
    ['改签|延误|取消|转机',['s10']],
    ['行李|箱子|丢了|找不到',['s11']],
    ['问路|地铁|车站|换乘|怎么走',['s05']],
    ['打车|出租车|网约车|司机',['s06']],
    ['购物|试穿|买衣服|尺码|店员',['s08']],
    ['退税|开票|发票|免税',['s09']],
    ['药店|买药|感冒|发烧|不舒服',['s12']],
    ['证件|护照丢|钱包丢|求助',['s13']],
    ['景点|门票|购票|入场|博物馆',['s14']],
    ['闲聊|当地人|聊天|交朋友',['s15']]
  ];
  function matchGoal(text){
    const t=String(text||'').trim(),hits=[];
    GOAL_KEYS.forEach(([pat,ids])=>{
      const m=t.match(new RegExp(pat,'i'));
      if(m)hits.push({n:m[0].length,ids});
    });
    hits.sort((a,b)=>b.n-a.n);
    let id=hits.length?hits[0].ids[0]:(window.todayScenario?window.todayScenario().id:'s01');
    const sc=scById(id)||D().scenarios[0];
    const lines=(sc.turns||[]).slice(0,3).map(x=>x[0]);
    return {id,sc,lines,matched:!!hits.length};
  }

  /* ===== 前情提要：上一幕说过的话，影响这一幕的开场 ===== */
  function echoLine(){
    const t=story(),last=(t.lastLines||[]).slice(-1)[0]||'';
    if(!last)return '';
    if(/no reservation|don't have a reservation|do not have a reservation/i.test(last))
      return '前情：你告诉前台没有预订，她正在帮你查空房——这一幕接着往下走。';
    if(/six pm|6 pm|late check-out|check out later/i.test(last))
      return '前情：延迟到 6 点没批下来，行李还得先寄存——这一幕别忘了提。';
    if(/passport|lost|missing/i.test(last))
      return '前情：证件的事刚处理完，小桃一直记着，接下来慢慢说就好。';
    return '前情：上一幕你说的是「'+last.slice(0,70)+(last.length>70?'…':'')+'」，小桃记着呢。';
  }

  function distinctDays(){
    const s=S(),set=new Set();
    Object.keys(s.daily||{}).forEach(k=>set.add(k));
    (story().museum||[]).forEach(x=>{if(x&&x.d)set.add(x.d);});
    return set.size;
  }
  function whisper(){
    const t=story(),last=(t.lastLines||[]).slice(-1)[0]||'';
    const mine=S().myWords||[];
    const gap=last&&t.lastDate?(new Date(todayStr())-new Date(t.lastDate))/86400000:0;
    if(!last&&!mine.length)return {text:'欢迎回来，我是小桃。今天想用英语办成哪件小事？说给我听就好。',speak:''};
    if(gap>=2)return {text:'你回来啦，我一直在这儿。不补进度、也不催，先把上次那句热一下就好 ♥',speak:last};
    if(mine.length){
      const w=mine[mine.length-1];
      const en=(w&&(w.en||w.better||w.text))||'';
      if(en)return {text:'上次「'+en.slice(0,45)+'」卡了一下，今天先把它热一下，慢慢来～',speak:en};
    }
    if(last)return {text:(t.lastDate===todayStr()?'刚才':'昨天')+'你那句「'+last.slice(0,60)+(last.length>60?'…':'')+'」说得挺顺，今天要不要试试不看提示？',speak:last};
    return {text:'今天不用赶，开口一句就算赢 ♥',speak:''};
  }
  function currentChapter(){
    const done=S().doneScenarios||[];
    for(let i=0;i<CHAPTERS.length;i++)
      if(CHAPTERS[i].ids.some(id=>!done.includes(id)))return i;
    return CHAPTERS.length-1;
  }
  function renderWhisper(){
    const box=$('storyWhisper');if(!box)return;
    const w=whisper();
    box.innerHTML=`<div class="story-whisper-top"><span class="story-tao">${window.KAIKOU_VISUAL?window.KAIKOU_VISUAL.miniTao():'♥'}</span><b>小桃记得你</b>${w.speak?'<button class="story-play" onclick="KAIKOU_STORY.replayLast()">♫ 听上次那句</button>':''}</div>
      <p>${esc(w.text)}</p>`;
  }
  function renderGoal(){
    const box=$('storyGoal');if(!box||box.dataset.ready==='1')return;
    box.dataset.ready='1';
    box.innerHTML=`<div class="story-q">今天想用英语办成哪件小事？</div>
      <div class="story-opts">
        <button class="story-opt" onclick="KAIKOU_STORY.pickArrange()"><i>◇</i><b>给我安排</b><small>按今天的进度来</small></button>
        <button class="story-opt" onclick="KAIKOU_STORY.openGoalInput()"><i>✎</i><b>我自己说一句</b><small>对准我真实要用的话</small></button>
        <button class="story-opt" onclick="KAIKOU_STORY.pickMini()"><i>◷</i><b>2 分钟保底</b><small>太累也能赢一次</small></button>
      </div>
      <div id="storyGoalInputBox" style="display:none">
        <div class="story-inrow"><input id="storyGoalInput" placeholder="比如：明天跟美国同事开站会 / 下午要回客户邮件…" onkeydown="if(event.key==='Enter')KAIKOU_STORY.submitGoal()"><button onclick="KAIKOU_STORY.submitGoal()">对准 →</button></div>
        <div class="story-examples">试试：<span onclick="KAIKOU_STORY.useExample('明天要跟美国同事开站会')">明天要跟美国同事开站会</span> · <span onclick="KAIKOU_STORY.useExample('下午要回客户邮件')">下午要回客户邮件</span> · <span onclick="KAIKOU_STORY.useExample('周末去东京办入住')">周末去东京办入住</span></div>
      </div>
      <div id="storyGoalResult"></div>`;
  }
  function renderJourney(){
    const box=$('storyJourney');if(!box)return;
    const ci=currentChapter(),ch=CHAPTERS[ci],done=S().doneScenarios||[];
    const t=story(),echo=echoLine();
    const cur=ch.ids.find(id=>!done.includes(id))||ch.ids[0];
    const chips=ch.ids.map(id=>{
      const s=scById(id);if(!s)return '';
      const got=done.includes(id);
      return `<button class="story-stop ${got?'done':''} ${id===cur?'now':''}" onclick="KAIKOU_STORY.openStop('${id}')" title="${esc(HOOKS[id]||s.place)}"><span>${got?'✓':s.icon}</span><b>${esc(s.place)}</b></button>`;
    }).join('');
    box.innerHTML=`<div class="story-j-head"><b>连续旅程 · 我在东京的第一周</b><small>第 ${ci+1} / ${CHAPTERS.length} 章 · 已走 ${done.length} / ${D().scenarios.length} 幕</small></div>
      <div class="story-rail">${CHAPTERS.map((c,i)=>`<i class="${i<ci?'done':''} ${i===ci?'now':''}" title="${esc(c.t)}"></i>`).join('')}</div>
      <div class="story-ch"><b>第 ${ci+1} 章 · ${esc(ch.t)}</b><p>${esc(ch.sub)}</p></div>
      ${echo?`<div class="story-echo">${esc(echo)}</div>`:''}
      <div class="story-stops">${chips}</div>
      <div class="story-next"><span>${esc(HOOKS[cur]||'')}</span><button class="btn btn-primary btn-sm" onclick="KAIKOU_STORY.openStop('${cur}')">继续这一幕 →</button></div>`;
  }
  function renderMuseum(){
    const box=$('storyMuseum');if(!box)return;
    const list=(story().museum||[]).slice(-8).reverse();
    box.innerHTML=`<div class="story-m-head"><b>我的声音博物馆</b><small>你说出口的每一句，都会留在这里 · 断一天也不清零</small></div>`+
      (list.length?`<div class="story-m-list">${list.map(x=>`<div class="story-m-item"><span class="story-m-day">第 ${x.day||1} 天</span><div class="story-m-txt"><b>${esc(x.scene||'开口')}</b><div>${esc(x.en)}</div></div><button class="story-m-play" onclick="speak('${js(x.en)}',0.9)">♫</button></div>`).join('')}</div>`
        :'<div class="empty">明天说出口的第一句英文，会存进这里。到时回来听听，你会吓一跳。</div>');
  }
  function renderStory(){renderWhisper();renderGoal();renderJourney();renderMuseum();}

  /* ===== 交互入口 ===== */
  function pickArrange(){go('chat');if(typeof window.startScene==='function'){const t=window.todayScenario?window.todayScenario().id:'s01';startScene(t,false);}}
  function pickMini(){if(typeof window.openMini==='function')window.openMini();}
  function openGoalInput(){const b=$('storyGoalInputBox'),i=$('storyGoalInput');if(b)b.style.display='block';if(i)i.focus();}
  function useExample(t){const i=$('storyGoalInput');if(i){i.value=t;submitGoal();}}
  function submitGoal(){
    const i=$('storyGoalInput'),v=i?i.value.trim():'';
    if(!v){toast('先写一句你明天真要用英语办的事～');return;}
    const r=matchGoal(v),t=story();
    t.goal=v;try{window.save&&window.save();}catch(e){}
    $('storyGoalResult').innerHTML=`<div class="story-result">
      <div class="story-result-h">${r.matched?'已经替你对准了':'先给你备好这一幕'} · <b>${esc(r.sc.place)}</b></div>
      <div class="story-result-sub">「${esc(v)}」用得上这 3 句，先听一遍：</div>
      ${r.lines.map((en,k)=>`<div class="story-line"><span>${esc(en)}</span><button onclick="speak('${js(en)}',0.9)">♫</button></div>`).join('')}
      <div class="story-result-act"><button class="btn btn-primary btn-sm" onclick="KAIKOU_STORY.openStop('${r.id}')">去演这一幕 →</button><button class="btn btn-white btn-sm" onclick="KAIKOU_STORY.openGoalInput()">换个事</button></div>
    </div>`;
  }
  function openStop(id){
    const echo=echoLine();
    if(echo)toast(echo);
    go('chat');startScene(id,true);
  }
  function replayLast(){const l=(story().lastLines||[]).slice(-1)[0]||'';if(l)say(l,0.9);}

  /* ===== 记忆采集：只包装全局函数，不改 app.js ===== */
  function wrap(name,after){
    const orig=window[name];if(typeof orig!=='function')return;
    window[name]=function(){
      const args=Array.prototype.slice.call(arguments);
      const before=(name==='sendChat'&&$('chatInput'))?$('chatInput').value.trim():'';
      const r=orig.apply(this,args);
      try{after({args,before,result:r});}catch(e){}
      return r;
    };
  }
  function initStory(){
    story();
    wrap('sendChat',({before})=>{
      if(!before||!/[a-zA-Z]/.test(before))return;
      const t=story(),s=S();
      t.lastLines.push(before);if(t.lastLines.length>6)t.lastLines=t.lastLines.slice(-6);
      t.lastDate=todayStr();
      t.days=distinctDays();
      const scId=t.lastScene||(window.todayScenario?window.todayScenario().id:'s01');
      t.museum.push({d:todayStr(),scene:scName(scId),en:before,day:t.museum.length+1});
      if(t.museum.length>60)t.museum=t.museum.slice(-60);
      try{window.save&&window.save();}catch(e){}
      renderStory();
    });
    wrap('startScene',({args})=>{
      if(!args||!args[0])return;
      const t=story();t.lastScene=args[0];
      try{window.save&&window.save();}catch(e){}
      renderJourney();renderWhisper();
    });
    wrap('go',()=>renderStory());
    renderStory();
  }

  window.KAIKOU_STORY={initStory,renderStory,renderWhisper,renderGoal,renderJourney,renderMuseum,
    pickArrange,pickMini,openGoalInput,useExample,submitGoal,matchGoal,openStop,replayLast,
    CHAPTERS,HOOKS,echoLine,whisper,currentChapter};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initStory);
  else initStory();
})();
