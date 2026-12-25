/* 开口 · 视觉元素（小桃形象 / 场景插画 / 情景小剧场 / 完成庆祝）
 * 全部内联 SVG，无外部依赖；从视觉样张按原样集成。
 */
(function(){
  let uid=0;
  const U=()=>'vv'+(++uid);
  const D=()=>window.KAIKOU;
  const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;');
  const MOODS={
    listen:['听你说 · listen','耳机旁有轻轻的声波，不打断、不纠错，安静听你讲完。'],
    think:['思考 · think','卡住时她会等你，不急着替你说答案。'],
    happy:['开心 · happy','你独立办成一件事时，她会真的替你高兴。'],
    cheer:['鼓励 · cheer','说得不完美也没关系，她会眨眨眼给你继续的勇气。']
  };
  const MOOD_LABELS={listen:'听你说',think:'思考',happy:'开心',cheer:'鼓励'};

  function taoSVG(mood='listen',id='',fixed=false){
    const g1=U(),g2=U();
    const raw="<svg class=\"tao\" id=\"taoBig\" data-mood=\"listen\" viewBox=\"0 0 120 120\" fill=\"none\">\n        <defs>\n          <linearGradient id=\"taoBg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#FFE6F1\"/><stop offset=\"1\" stop-color=\"#F1ECFF\"/></linearGradient>\n          <linearGradient id=\"taoHair\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#F9B8D8\"/><stop offset=\"1\" stop-color=\"#E882B7\"/></linearGradient>\n        </defs>\n        <circle cx=\"60\" cy=\"60\" r=\"57\" fill=\"url(#taoBg)\"/>\n        <circle cx=\"24\" cy=\"26\" r=\"3\" fill=\"#fff\" opacity=\".8\"/><circle cx=\"98\" cy=\"88\" r=\"4\" fill=\"#fff\" opacity=\".7\"/>\n        <!-- 桃子发饰 -->\n        <g transform=\"translate(88,21)\">\n          <path d=\"M1 4 C4 -5 13 -4 10 4 C8 7 3 7 1 4Z\" fill=\"#8FD3A8\"/>\n          <path d=\"M0 10 C-8 1 8 -1 0 10Z\" fill=\"#8FD3A8\"/>\n          <circle cx=\"0\" cy=\"13\" r=\"8\" fill=\"#FF9EBB\"/>\n          <path d=\"M0 5 Q4 12 0 21\" stroke=\"#F27CA5\" stroke-width=\"1.1\" fill=\"none\"/>\n        </g>\n        <!-- 后发 -->\n        <path d=\"M20 62 C18 30 36 16 60 16 C84 16 102 30 100 62 L102 92 Q60 106 18 92Z\" fill=\"url(#taoHair)\"/>\n        <path d=\"M24 74 Q18 92 28 98\" stroke=\"#E472AA\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".5\"/>\n        <path d=\"M96 74 Q102 92 92 98\" stroke=\"#E472AA\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".5\"/>\n        <!-- 上衣与肩 -->\n        <path d=\"M30 120 C32 96 45 89 60 89 C75 89 88 96 90 120Z\" fill=\"#F4EFFF\"/>\n        <path d=\"M49 90 L60 101 L71 90\" fill=\"#fff\" stroke=\"#E7DCF7\" stroke-width=\"1.2\"/>\n        <rect x=\"54\" y=\"79\" width=\"12\" height=\"14\" rx=\"6\" fill=\"#FFD8C4\"/>\n        <!-- 脸 -->\n        <ellipse cx=\"60\" cy=\"60\" rx=\"30\" ry=\"31\" fill=\"#FFE8D9\"/>\n        <!-- 刘海 -->\n        <path d=\"M29 54 C29 31 44 23 60 23 C76 23 91 31 91 54 C85 43 78 39 70 40 C66 47 54 47 50 40 C42 39 35 43 29 54Z\" fill=\"url(#taoHair)\"/>\n        <!-- 耳机 -->\n        <path d=\"M27 60 C27 27 43 17 60 17 C77 17 93 27 93 60\" stroke=\"#FFF8FC\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n        <rect x=\"20\" y=\"52\" width=\"12\" height=\"23\" rx=\"6\" fill=\"#fff\" stroke=\"#F2C6DC\" stroke-width=\"1.5\"/>\n        <rect x=\"88\" y=\"52\" width=\"12\" height=\"23\" rx=\"6\" fill=\"#fff\" stroke=\"#F2C6DC\" stroke-width=\"1.5\"/>\n        <circle cx=\"26\" cy=\"63\" r=\"3\" fill=\"#F49CC4\"/><circle cx=\"94\" cy=\"63\" r=\"3\" fill=\"#F49CC4\"/>\n        <!-- 腮红 -->\n        <ellipse class=\"blush\" cx=\"42\" cy=\"69\" rx=\"6\" ry=\"3.6\" fill=\"#FFB2CB\" opacity=\".65\"/>\n        <ellipse class=\"blush\" cx=\"78\" cy=\"69\" rx=\"6\" ry=\"3.6\" fill=\"#FFB2CB\" opacity=\".65\"/>\n        <!-- 表情：听你说 -->\n        <g class=\"mood mood-listen\">\n          <ellipse cx=\"49\" cy=\"61\" rx=\"3.4\" ry=\"4.2\" fill=\"#6B4456\"/><circle cx=\"50\" cy=\"59.4\" r=\"1.2\" fill=\"#fff\"/>\n          <ellipse cx=\"71\" cy=\"61\" rx=\"3.4\" ry=\"4.2\" fill=\"#6B4456\"/><circle cx=\"72\" cy=\"59.4\" r=\"1.2\" fill=\"#fff\"/>\n          <path d=\"M55 76 Q60 80 65 76\" stroke=\"#C96B8F\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n          <g class=\"sound\" stroke=\"#F472B6\" stroke-width=\"1.6\" stroke-linecap=\"round\">\n            <path d=\"M104 57 Q108 63 104 69\"/><path d=\"M108 53 Q114 63 108 73\"/>\n          </g>\n        </g>\n        <!-- 表情：思考 -->\n        <g class=\"mood mood-think\">\n          <path d=\"M45 55 Q49 53 53 55\" stroke=\"#9E6E80\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n          <ellipse cx=\"50\" cy=\"61\" rx=\"3.4\" ry=\"4\" fill=\"#6B4456\"/><circle cx=\"51.4\" cy=\"59.6\" r=\"1.2\" fill=\"#fff\"/>\n          <ellipse cx=\"72\" cy=\"61\" rx=\"3.4\" ry=\"4\" fill=\"#6B4456\"/><circle cx=\"73.4\" cy=\"59.6\" r=\"1.2\" fill=\"#fff\"/>\n          <ellipse cx=\"60\" cy=\"77\" rx=\"2.6\" ry=\"3\" fill=\"#D97FA0\"/>\n          <g transform=\"translate(96,36)\"><circle cx=\"0\" cy=\"0\" r=\"9\" fill=\"#fff\" stroke=\"#F2C6DC\"/><text x=\"0\" y=\"4\" text-anchor=\"middle\" font-size=\"11\" fill=\"#E24F9B\" font-weight=\"700\">…</text></g>\n        </g>\n        <!-- 表情：开心 -->\n        <g class=\"mood mood-happy\">\n          <path d=\"M44 63 Q49 57 54 63\" stroke=\"#6B4456\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n          <path d=\"M66 63 Q71 57 76 63\" stroke=\"#6B4456\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n          <path d=\"M53 74 Q60 85 67 74 Z\" fill=\"#E8799F\"/>\n          <g class=\"star\" fill=\"#F6C96B\"><path d=\"M100 42 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z\"/></g>\n        </g>\n        <!-- 表情：鼓励 -->\n        <g class=\"mood mood-cheer\">\n          <ellipse cx=\"49\" cy=\"61\" rx=\"3.4\" ry=\"4.2\" fill=\"#6B4456\"/><circle cx=\"50\" cy=\"59.4\" r=\"1.2\" fill=\"#fff\"/>\n          <path d=\"M66 62 Q71 57 76 62\" stroke=\"#6B4456\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n          <path d=\"M54 75 Q60 81 66 75\" stroke=\"#C96B8F\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n          <path d=\"M100 52 C97 47 90 49 93 55 L100 61 L107 55 C110 49 103 47 100 52Z\" fill=\"#F472B6\"/>\n        </g>\n      </svg>";
    let s=raw.replace(/url\(#taoBg\)/g,'url(#'+g1+')').replace(/url\(#taoHair\)/g,'url(#'+g2+')')
      .replace(/id="taoBg"/g,'id="'+g1+'"').replace(/id="taoHair"/g,'id="'+g2+'"');
    s=s.replace('<svg class="tao"','<svg class="tao"'+(id?' id="'+id+'"':'')+(fixed?' data-fixed="1"':'')+' data-mood="'+mood+'"');
    return s;
  }
  function miniTao(mood='listen'){return taoSVG(mood,'',true);}

  const ARTS={
    hotel:()=>{const g=U();return "<svg class=\"scene-banner\" viewBox=\"0 0 320 110\" fill=\"none\">\n        <defs><linearGradient id=\"hotelBg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#FFE8F2\"/><stop offset=\"1\" stop-color=\"#F6EEFF\"/></linearGradient></defs>\n        <rect width=\"320\" height=\"110\" rx=\"14\" fill=\"url(#hotelBg)\"/>\n        <circle cx=\"280\" cy=\"20\" r=\"30\" fill=\"#fff\" opacity=\".45\"/>\n        <!-- 背景钥匙格墙 -->\n        <rect x=\"20\" y=\"18\" width=\"150\" height=\"56\" rx=\"8\" fill=\"#FFF9FC\" stroke=\"#F3D6E6\"/>\n        <g fill=\"#F8D4E7\"><rect x=\"30\" y=\"27\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"52\" y=\"27\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"74\" y=\"27\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"96\" y=\"27\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"118\" y=\"27\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"140\" y=\"27\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"30\" y=\"42\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"52\" y=\"42\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"74\" y=\"42\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"96\" y=\"42\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"118\" y=\"42\" width=\"16\" height=\"9\" rx=\"2\"/><rect x=\"140\" y=\"42\" width=\"16\" height=\"9\" rx=\"2\"/></g>\n        <!-- 台灯 -->\n        <path d=\"M190 74 L190 46\" stroke=\"#E8B6D2\" stroke-width=\"2.5\"/><path d=\"M180 46 Q190 34 200 46Z\" fill=\"#F6C96B\"/><ellipse cx=\"190\" cy=\"75\" rx=\"10\" ry=\"3\" fill=\"#E8B6D2\"/>\n        <!-- 绿植 -->\n        <path d=\"M260 78 L260 58\" stroke=\"#7FC89B\" stroke-width=\"2\"/><path d=\"M260 64 C248 62 248 50 259 52\" fill=\"#8FD3A8\"/><path d=\"M260 60 C272 58 272 46 261 49\" fill=\"#7FC89B\"/><path d=\"M252 78 h16 l-2 12 h-12Z\" fill=\"#F4B8D2\"/>\n        <!-- 迷你小桃 -->\n        <g transform=\"translate(226,32) scale(.34)\">\n          <circle cx=\"60\" cy=\"60\" r=\"57\" fill=\"#FFE8D9\"/>\n          <path d=\"M20 62 C18 30 36 16 60 16 C84 16 102 30 100 62 L102 92 Q60 106 18 92Z\" fill=\"#E882B7\"/>\n          <ellipse cx=\"60\" cy=\"60\" rx=\"30\" ry=\"31\" fill=\"#FFE8D9\"/>\n          <path d=\"M29 54 C29 31 44 23 60 23 C76 23 91 31 91 54 C85 43 78 39 70 40 C66 47 54 47 50 40 C42 39 35 43 29 54Z\" fill=\"#F9B8D8\"/>\n          <ellipse cx=\"49\" cy=\"61\" rx=\"3.4\" ry=\"4.2\" fill=\"#6B4456\"/><ellipse cx=\"71\" cy=\"61\" rx=\"3.4\" ry=\"4.2\" fill=\"#6B4456\"/>\n          <path d=\"M55 76 Q60 80 65 76\" stroke=\"#C96B8F\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n        </g>\n        <!-- 柜台 -->\n        <rect x=\"12\" y=\"76\" width=\"296\" height=\"34\" rx=\"10\" fill=\"#F9D9E9\"/>\n        <rect x=\"12\" y=\"76\" width=\"296\" height=\"8\" rx=\"4\" fill=\"#fff\" opacity=\".8\"/>\n        <!-- 房卡 -->\n        <g transform=\"translate(150,84) rotate(-8)\"><rect width=\"34\" height=\"21\" rx=\"4\" fill=\"#fff\" stroke=\"#F2C6DC\"/><rect x=\"5\" y=\"6\" width=\"14\" height=\"3\" rx=\"1.5\" fill=\"#F472B6\"/><rect x=\"5\" y=\"12\" width=\"22\" height=\"2\" rx=\"1\" fill=\"#F8D4E7\"/></g>\n        <!-- 对话气泡 -->\n        <g transform=\"translate(30,8)\"><rect width=\"124\" height=\"26\" rx=\"13\" fill=\"#fff\" stroke=\"#F5C9DF\"/><text x=\"62\" y=\"17\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#E24F9B\" font-weight=\"700\">Do you have a reservation?</text></g>\n      </svg>".replace(/hotelBg/g,g);},
    cafe:()=>{const g=U();return "<svg class=\"scene-banner\" viewBox=\"0 0 320 110\" fill=\"none\">\n        <defs><linearGradient id=\"cafeBg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#FFF5E4\"/><stop offset=\"1\" stop-color=\"#FFEAF3\"/></linearGradient></defs>\n        <rect width=\"320\" height=\"110\" rx=\"14\" fill=\"url(#cafeBg)\"/>\n        <!-- 窗户与阳光 -->\n        <rect x=\"20\" y=\"14\" width=\"80\" height=\"52\" rx=\"10\" fill=\"#FFFDF8\" stroke=\"#F3DFC6\"/>\n        <path d=\"M60 14 V66 M20 40 H100\" stroke=\"#F3DFC6\" stroke-width=\"2\"/>\n        <circle cx=\"44\" cy=\"28\" r=\"8\" fill=\"#FFE3A8\" opacity=\".85\"/>\n        <!-- 菜单板 -->\n        <rect x=\"122\" y=\"16\" width=\"58\" height=\"46\" rx=\"7\" fill=\"#4B3440\"/>\n        <text x=\"151\" y=\"32\" text-anchor=\"middle\" font-size=\"8\" fill=\"#FFE1EE\" font-weight=\"700\">MENU</text>\n        <g stroke=\"#F8D4E7\" stroke-width=\"1.5\" stroke-linecap=\"round\"><path d=\"M132 41 h38\"/><path d=\"M132 48 h28\"/><path d=\"M132 55 h34\"/></g>\n        <!-- 咖啡机 -->\n        <rect x=\"196\" y=\"34\" width=\"46\" height=\"42\" rx=\"8\" fill=\"#F3EEFF\" stroke=\"#DFD3F7\"/>\n        <rect x=\"204\" y=\"42\" width=\"30\" height=\"10\" rx=\"3\" fill=\"#fff\"/>\n        <path d=\"M219 56 v9\" stroke=\"#B9A7F5\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"209\" y=\"66\" width=\"20\" height=\"8\" rx=\"3\" fill=\"#fff\"/>\n        <!-- 吧台 -->\n        <rect x=\"12\" y=\"76\" width=\"296\" height=\"34\" rx=\"10\" fill=\"#F3DCC8\"/>\n        <rect x=\"12\" y=\"76\" width=\"296\" height=\"7\" rx=\"3.5\" fill=\"#FFF9F1\"/>\n        <!-- 拿铁 -->\n        <g transform=\"translate(116,58)\">\n          <ellipse cx=\"20\" cy=\"26\" rx=\"20\" ry=\"4\" fill=\"#E8C7A8\" opacity=\".6\"/>\n          <path d=\"M5 6 h30 l-3 20 h-24Z\" fill=\"#fff\" stroke=\"#EBCFB7\" stroke-width=\"1.3\"/>\n          <path d=\"M35 10 c9 -2 9 11 0 10\" stroke=\"#EBCFB7\" stroke-width=\"2.5\" fill=\"none\"/>\n          <ellipse cx=\"20\" cy=\"6\" rx=\"15\" ry=\"4\" fill=\"#D6A87C\"/>\n          <path d=\"M16 6 q4 -3 8 0 q-4 3 -8 0Z\" fill=\"#fff\"/>\n        </g>\n        <!-- 气泡 -->\n        <g transform=\"translate(214,10)\"><rect width=\"94\" height=\"24\" rx=\"12\" fill=\"#fff\" stroke=\"#F3DFC6\"/><text x=\"47\" y=\"16\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#B5822B\" font-weight=\"700\">For here or to go?</text></g>\n      </svg>".replace(/cafeBg/g,g);},
    airport:()=>{const g=U();return "<svg class=\"scene-banner\" viewBox=\"0 0 320 110\" fill=\"none\">\n        <defs><linearGradient id=\"airBg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#EDF1FF\"/><stop offset=\"1\" stop-color=\"#FFEAF4\"/></linearGradient></defs>\n        <rect width=\"320\" height=\"110\" rx=\"14\" fill=\"url(#airBg)\"/>\n        <circle cx=\"285\" cy=\"24\" r=\"28\" fill=\"#fff\" opacity=\".45\"/>\n        <!-- 航班屏 -->\n        <rect x=\"18\" y=\"14\" width=\"118\" height=\"42\" rx=\"8\" fill=\"#4B3440\"/>\n        <text x=\"30\" y=\"29\" font-size=\"8\" fill=\"#F6C96B\" font-weight=\"700\">GATE 12</text>\n        <text x=\"30\" y=\"42\" font-size=\"7.5\" fill=\"#FFE1EE\">TOKYO  ·  BOARDING</text>\n        <circle cx=\"118\" cy=\"27\" r=\"4\" fill=\"#6BCDBA\"/>\n        <!-- 行李箱 -->\n        <g transform=\"translate(204,36)\"><rect x=\"6\" y=\"0\" width=\"10\" height=\"12\" rx=\"3\" stroke=\"#B9A7F5\" stroke-width=\"2\"/><rect width=\"30\" height=\"40\" rx=\"6\" fill=\"#F472B6\"/><path d=\"M9 10 h12 M9 20 h12 M9 30 h12\" stroke=\"#FFE1EE\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"7\" cy=\"43\" r=\"3\" fill=\"#4B3440\"/><circle cx=\"23\" cy=\"43\" r=\"3\" fill=\"#4B3440\"/></g>\n        <!-- 登机牌 -->\n        <g transform=\"translate(252,48) rotate(10)\"><rect width=\"44\" height=\"26\" rx=\"4\" fill=\"#fff\" stroke=\"#DFD3F7\"/><rect x=\"5\" y=\"6\" width=\"22\" height=\"3\" rx=\"1.5\" fill=\"#B9A7F5\"/><rect x=\"5\" y=\"13\" width=\"32\" height=\"2\" rx=\"1\" fill=\"#F8D4E7\"/><circle cx=\"36\" cy=\"21\" r=\"3\" fill=\"#F3EEFF\"/></g>\n        <!-- 柜台 -->\n        <rect x=\"12\" y=\"76\" width=\"296\" height=\"34\" rx=\"10\" fill=\"#DCD8F7\"/>\n        <rect x=\"12\" y=\"76\" width=\"296\" height=\"7\" rx=\"3.5\" fill=\"#fff\" opacity=\".85\"/>\n        <!-- 气泡 -->\n        <g transform=\"translate(148,10)\"><rect width=\"150\" height=\"24\" rx=\"12\" fill=\"#fff\" stroke=\"#DFD3F7\"/><text x=\"75\" y=\"16\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#7A63C9\" font-weight=\"700\">May I see your passport?</text></g>\n      </svg>".replace(/airBg/g,g);}
  };

  function sceneArtKey(sc){
    if(!sc)return null;
    const id=sc.id||'',place=sc.place||'';
    if(/s03|s09|s10|s11|机场|航班|值机|行李|退税/.test(id+place))return 'airport';
    if(/咖啡|餐厅|点单|点餐|闲聊/.test(place))return 'cafe';
    if(/酒店|入住|退房/.test(place))return 'hotel';
    return null;
  }

  function neutralArt(sc){
    const g=U(),first=(sc&&sc.turns&&sc.turns[0])?sc.turns[0][0]:'Let us practice together.';
    const line=first.length>46?first.slice(0,43)+'…':first;
    return `<svg class="scene-banner" viewBox="0 0 320 110" fill="none">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFE8F2"/><stop offset="1" stop-color="#F1ECFF"/></linearGradient></defs>
      <rect width="320" height="110" rx="14" fill="url(#${g})"/>
      <circle cx="282" cy="22" r="30" fill="#fff" opacity=".45"/>
      <circle cx="44" cy="92" r="22" fill="#fff" opacity=".35"/>
      <g transform="translate(18,22) scale(.5)">${taoSVG('listen','',true).replace(/<svg[^>]*>/,'').replace(/<\/svg>/,'')}</g>
      <g transform="translate(96,16)">
        <rect width="204" height="52" rx="14" fill="#fff" stroke="#F5C9DF"/>
        <text x="14" y="22" font-size="10.5" fill="#E24F9B" font-weight="700">${esc((sc&&sc.place)||'情景演习')}</text>
        <text x="14" y="40" font-size="9" fill="#7C6470">${esc(line)}</text>
      </g>
      <rect x="0" y="76" width="320" height="34" rx="10" fill="#F9D9E9" opacity=".85"/>
      <rect x="0" y="76" width="320" height="7" rx="3.5" fill="#fff" opacity=".8"/>
      <circle cx="270" cy="93" r="8" fill="#fff" stroke="#F2C6DC"/>
      <path d="M267 93 l2 2 4-4" stroke="#F472B6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  const DEMO_IDS=['s01','s02','s03'];
  let demoIdx=0,demoOverride=null,timers=[],theaterToken=0;
  function $(id){return document.getElementById(id);}
  function demoScenario(idx){
    const D=window.KAIKOU;
    return (D&&D.scenarios)?D.scenarios.find(s=>s.id===DEMO_IDS[idx%DEMO_IDS.length]):null;
  }
  function stepsFor(sc){
    if(!sc||!sc.turns)return [];
    const steps=[];
    sc.turns.slice(0,3).forEach(t=>{
      if(t[0])steps.push({who:'ai',en:t[0],zh:t[1]||''});
      if(t[2])steps.push({who:'me',en:t[2],zh:t[3]||''});
    });
    return steps;
  }
  function currentDemo(){
    if(demoOverride)return demoOverride;
    const sc=demoScenario(demoIdx);
    return {key:sceneArtKey(sc)||'hotel',neutral:false,sc,steps:stepsFor(sc)};
  }
  function clearTheater(){
    theaterToken++;
    timers.forEach(clearTimeout);timers=[];
    const lines=$('theaterLines');if(lines)lines.innerHTML='';
    const end=$('theaterEnd');if(end){end.className='theater-end';end.innerHTML='';}
    const w=$('theaterWave');if(w)w.classList.remove('on');
    const a=$('theaterTaoSlot');if(a)a.dataset.mood='listen';
    if(typeof window.listenStop==='function')window.listenStop(false);
  }
  function renderTheater(){
    const d=currentDemo();
    const art=$('theaterArtSlot'),tao=$('theaterTaoSlot');
    if(art)art.innerHTML=(d.neutral&&d.sc)?neutralArt(d.sc):ARTS[d.key]();
    if(tao)tao.innerHTML=taoSVG('listen','theaterTao');
    clearTheater();
  }
  function playTheater(){
    clearTheater();
    const my=theaterToken,d=currentDemo(),lines=$('theaterLines'),end=$('theaterEnd'),w=$('theaterWave'),tao=$('theaterTaoSlot');
    if(!lines||!d.steps||!d.steps.length)return;
    function show(i){
      if(my!==theaterToken)return;
      if(i>=d.steps.length){
        if(w)w.classList.remove('on');
        if(tao)tao.dataset.mood='happy';
        if(end){
          end.className='theater-end show';
          end.innerHTML='<span>示范结束 · 现在轮到你亲自演这一幕 ♥</span><button class="btn btn-primary btn-sm" onclick="KAIKOU_VISUAL.goScene()">去演这一幕 →</button>';
        }
        return;
      }
      const st=d.steps[i];
      const row=document.createElement('div');
      row.className='tline '+(st.who==='me'?'me':'ai');
      row.innerHTML='<span class="who">'+(st.who==='me'?'你':'小桃')+'</span><div class="en">'+esc(st.en)+'</div>'+(st.zh?'<div class="zh">'+esc(st.zh)+'</div>':'');
      lines.appendChild(row);
      requestAnimationFrame(()=>row.classList.add('show'));
      if(w)w.classList.toggle('on',st.who==='ai');
      if(tao)tao.dataset.mood=st.who==='me'?'listen':'cheer';
      lines.scrollTop=lines.scrollHeight;
      const next=()=>{if(my!==theaterToken)return;timers.push(setTimeout(()=>show(i+1),280));};
      if(typeof window.listenSpeak==='function'){
        window.listenSpeak(st.en,0.9,next);
      }else if(typeof window.speak==='function'){
        window.speak(st.en,0.9);
        const words=String(st.en||'').split(/\s+/).length;
        timers.push(setTimeout(next,Math.max(1800,words*430)));
      }else{
        timers.push(setTimeout(next,1600));
      }
    }
    timers.push(setTimeout(()=>show(0),200));
  }
  function goScene(){
    const d=currentDemo();
    if(!d.sc)return;
    clearTheater();
    if(typeof window.closeM==='function')window.closeM();
    if(typeof window.go==='function')window.go('chat');
    if(typeof window.startScene==='function')window.startScene(d.sc.id,true);
  }
  function nextSceneDemo(){
    demoOverride=null;demoIdx=(demoIdx+1)%DEMO_IDS.length;renderTheater();playTheater();
  }
  function stopTheater(){clearTheater();}
  function syncTheater(sc){
    if(!sc){renderTheater();return;}
    const artKey=sceneArtKey(sc),key=artKey||'hotel';
    demoOverride={key,neutral:!artKey,sc,steps:stepsFor(sc)};
    const banner=$('sceneBannerSlot');
    if(banner)banner.innerHTML=artKey?ARTS[key]():neutralArt(sc);
    renderTheater();
  }

  function setTaoMood(m){
    if(!MOODS[m])return;
    document.querySelectorAll('.tao:not([data-fixed])').forEach(el=>el.dataset.mood=m);
  }
  function pickMood(m){
    if(!MOODS[m])return;
    document.querySelectorAll('.mood-cell').forEach(c=>c.classList.toggle('on',c.dataset.m===m));
    const desc=$('moodDesc');if(desc)desc.innerHTML='<b>'+MOODS[m][0]+'</b><p>'+MOODS[m][1]+'</p>';
    setTaoMood(m);
  }

  const STICKERS={
    '酒店入住':'入住达人','酒店退房':'退房达人','咖啡店点单':'点单达人','餐厅点餐':'点餐达人',
    '机场值机':'值机达人','航班延误改签':'改签达人','购物试穿':'穿搭达人','问路与地铁':'问路达人',
    '打车去酒店':'打车达人','退税与开票':'退税达人','行李丢失':'找行李达人','药店买药':'买药达人',
    '景点购票入场':'购票达人','与当地人闲聊':'闲聊达人'
  };
  function stickerName(sc){
    if(!sc)return '开口达人';
    return STICKERS[sc.place]||(sc.cat==='工作'?'职场达人':'开口达人');
  }
  function celebrateHTML(sc){
    const cnt=(window.KAIKOU_APP&&window.KAIKOU_APP.state&&window.KAIKOU_APP.state.doneScenarios?window.KAIKOU_APP.state.doneScenarios.length:0);
    const spoken=(window.KAIKOU_APP&&window.KAIKOU_APP.state&&window.KAIKOU_APP.state.spokenTotal)||0;
    return `<div class="card celebrate" id="celebrate">
      <div class="confetti"><i>✿</i><i>♥</i><i>✧</i><i>✿</i><i>♥</i><i>✧</i></div>
      <div class="sticker">
        <svg viewBox="0 0 40 40" fill="none"><rect x="6" y="9" width="28" height="24" rx="5" fill="#fff" stroke="#F4B8D6" stroke-width="1.6"/><path d="M11 17 h18 M11 22 h12" stroke="#F472B6" stroke-width="1.8" stroke-linecap="round"/><circle cx="30" cy="27" r="5" fill="#6BCDBA"/><path d="M28 27 l1.5 1.5 3-3" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <b>${esc(stickerName(sc))}</b>
      </div>
      <div class="cele-txt"><b>演习完成，你真棒 ♥</b><p>${cnt>0?'收集到第 '+cnt+' 枚场景贴纸':'把这一幕演完，就收下「'+esc(stickerName(sc))+'」贴纸'} · 累计说出口 ${spoken} 句</p></div>
    </div>`;
  }
  function playCelebrate(){
    const el=$('celebrate');if(!el)return;
    el.classList.remove('play');void el.offsetWidth;el.classList.add('play');
    pickMood('happy');
  }

  function initVisual(){
    const hero=$('heroTaoSlot');if(hero)hero.innerHTML=taoSVG('listen','heroTao');
    const stage=$('taoStageSlot');if(stage)stage.innerHTML=taoSVG('listen','taoStage');
    const grid=$('moodGrid');
    if(grid)grid.innerHTML=Object.keys(MOODS).map(m=>`<div class="mood-cell ${m==='listen'?'on':''}" data-m="${m}" onclick="KAIKOU_VISUAL.pickMood('${m}')">${taoSVG(m,'',true)}<b>${MOOD_LABELS[m]}</b></div>`).join('');
    const chat=$('chatTao');if(chat)chat.innerHTML=taoSVG('listen','chatTao');
    const desc=$('moodDesc');if(desc)desc.innerHTML='<b>'+MOODS.listen[0]+'</b><p>'+MOODS.listen[1]+'</p>';
    renderTheater();
  }

  window.KAIKOU_VISUAL={taoSVG,miniTao,MOODS,ARTS,sceneArtKey,neutralArt,
    initVisual,pickMood,setTaoMood,renderTheater,playTheater,nextSceneDemo,stopTheater,syncTheater,goScene,
    celebrateHTML,playCelebrate,stickerName};
})();
