const D=window.KAIKOU, $=id=>document.getElementById(id);
const KEY='kaikou_v1';
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
let S=load();
function load(){
  let s={date:todayStr(),doneScenarios:[],abilities:['开口说第一句英文','点一杯咖啡','餐厅点餐买单','发一条英文消息','用救命句活下来'],saved:[],myWords:[],srs:{},doneSteps:[],days:12,voiceMode:'cloud',chosenVoice:'',voiceLang:'en-US',topic:0,reviewed:0,pendingPhrase:''};
  try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r)s=Object.assign(s,r);}catch(e){}
  if(s.date!==todayStr()){s.date=todayStr();s.doneSteps=[];s.reviewed=0;}
  return s;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2300);}
function openModal(html){$('modalBox').innerHTML=html;$('mask').classList.add('show');}
function closeM(){$('mask').classList.remove('show');}
$('mask').onclick=e=>{if(e.target===$('mask'))closeM();};
function go(v){
  document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id==='v-'+v));
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.v===v));
  window.scrollTo({top:0,behavior:'smooth'});
  if(v==='me'){renderBank();renderReview();renderMyWordsBox();}
  if(v==='map')renderMap();
}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>go(b.dataset.v));
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;');}
function jsStr(s){return String(s||'').replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\r?\n/g,' ');}
function keyArg(k){return typeof k==='number'?String(k):"'"+jsStr(k)+"'";}
function isZh(s){return /[\u4e00-\u9fa5]/.test(s||'');}

/* ============ 发音引擎 ============ */
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function numWords(n){
  n=Number(n);
  if(n<20)return ONES[n]||String(n);
  if(n<100)return TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
  if(n<1000)return ONES[Math.floor(n/100)]+' hundred'+(n%100?' '+numWords(n%100):'');
  return String(n).split('').map(d=>d==='0'?'oh':ONES[Number(d)]).join(' ');
}
function normalize(text){
  if(!text||!/[A-Za-z]/.test(text))return text;
  return text
    .replace(/\b(\d{1,2}):(\d{2})\b/g,(_,h,m)=>numWords(h)+' '+numWords(m))
    .replace(/\b(\d{4})\b/g,(_,n)=>numWords(n))
    .replace(/\b(\d+)([A-Za-z])\b/g,(_,n,l)=>numWords(n)+' '+l)
    .replace(/\b([A-Za-z])(\d+)\b/g,(_,l,n)=>l+' '+numWords(n))
    .replace(/\b(\d+)\b/g,(_,n)=>numWords(n))
    .replace(/\b([ap])\.?m\.?\b/gi,(_,x)=>x.toUpperCase()+' M');
}
let enVoices=[],fallbackFired=false;
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const cloudAudio=new Audio();
cloudAudio.setAttribute('playsinline','');
cloudAudio.preload='auto';
let audioUnlocked=false;
function unlockAudio(){
  if(audioUnlocked)return;audioUnlocked=true;
  try{cloudAudio.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';cloudAudio.play().catch(()=>{});}catch(e){}
}
document.addEventListener('touchstart',unlockAudio,{once:true,passive:true});
document.addEventListener('click',unlockAudio,{once:true});
function scoreVoice(v){
  let s=/^en-US/i.test(v.lang)?100:(/^en-GB/i.test(v.lang)?60:(/^en/i.test(v.lang)?30:0));
  if(/Natural|Online|Enhanced|Premium|Aria|Jenny|Zira|Guy|Google US English|Samantha|Ava|Allie|Microsoft/i.test(v.name))s+=25;
  if(/Huihui|Yaoyao|Kangkang|Chinese|中文|普通话| Tingting|Mei-Jia/i.test(v.name))s-=200;
  return s;
}
function loadVoices(){
  if(!('speechSynthesis' in window))return;
  const all=window.speechSynthesis.getVoices()||[];
  enVoices=all.filter(v=>/^en([-_]|$)/i.test(v.lang)&&scoreVoice(v)>0).sort((a,b)=>scoreVoice(b)-scoreVoice(a));
  if(S.chosenVoice&&!enVoices.some(v=>v.name===S.chosenVoice))S.chosenVoice='';
  const b=$('voiceBtn');
  if(b){const c=enVoices.find(v=>v.name===S.chosenVoice)||enVoices[0];b.textContent=isIOS?'♫ 本机英文':(S.voiceMode==='cloud'?'♫ 美式云端':(c?'♫ '+c.name.replace(/^Microsoft\s+/i,'').slice(0,12):'⚠ 无英文音色'));}
}
function makeUtterance(clean,rate){
  const u=new SpeechSynthesisUtterance(clean);
  const v=enVoices.find(x=>x.name===S.chosenVoice)||enVoices[0];
  if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-US';
  u.rate=rate;u.pitch=1;
  return u;
}
function speakLocal(clean,rate){
  if(!('speechSynthesis' in window)){toast('当前浏览器不支持朗读');return;}
  if(!enVoices.length)loadVoices();
  try{
    window.speechSynthesis.cancel();
    const u=makeUtterance(clean,rate);
    let started=false;
    u.onstart=()=>{started=true;};
    u.onend=()=>{notifySpeakDone();};
    window.speechSynthesis.speak(u);
    setTimeout(()=>{if(!started&&!window.speechSynthesis.speaking){try{const u2=makeUtterance(clean,rate);u2.onend=()=>{notifySpeakDone();};window.speechSynthesis.speak(u2);}catch(e){}}},350);
  }catch(e){toast('朗读启动失败，点右上角「♫ 音色」检查一下');}
}
function speak(text,rate=0.92){
  if(!text)return;
  if(!/[A-Za-z]/.test(text)){toast('点英文句子旁边的小喇叭来听哦～');return;}
  const clean=normalize(text);
  fallbackFired=false;
  if(!('speechSynthesis' in window)&&!('Audio' in window)){toast('当前浏览器不支持朗读');return;}
  // iPhone / iPad：系统英文音色即时出声、不依赖网络，优先使用
  if(isIOS){speakLocal(clean,rate);return;}
  if(S.voiceMode==='cloud'){
    const spd=rate<0.85?2:3;
    const urls=[
      'https://fanyi.baidu.com/gettts?lan=en&text='+encodeURIComponent(clean)+'&spd='+spd+'&source=web',
      'https://dict.youdao.com/dictvoice?audio='+encodeURIComponent(clean)+'&type=2'
    ];
    try{
      cloudAudio.pause();
      const prevEnded=cloudAudio.onended;
      cloudAudio.onended=()=>{if(typeof prevEnded==='function')prevEnded();notifySpeakDone();};
      const tryUrl=i=>{
        if(i>=urls.length){if(!fallbackFired){fallbackFired=true;speakLocal(clean,rate);}return;}
        let done=false,started=false,loadTimer=null;
        const fail=()=>{if(done)return;done=true;clearTimeout(loadTimer);tryUrl(i+1);};
        loadTimer=setTimeout(()=>{if(!started)fail();},2500);
        cloudAudio.onerror=fail;
        cloudAudio.onplaying=()=>{started=true;clearTimeout(loadTimer);};
        cloudAudio.playbackRate=1;cloudAudio.src=urls[i];cloudAudio.load();
        cloudAudio.play().catch(fail);
      };
      tryUrl(0);return;
    }catch(e){speakLocal(clean,rate);return;}
  }
  speakLocal(clean,rate);
}
let queueTimer=null;
function speakQueue(texts,i=0){
  if(i>=texts.length){toast('5 句都读完啦，跟着读三遍吧 ♥');return;}
  if(isIOS&&'speechSynthesis' in window){
    loadVoices();
    window.speechSynthesis.cancel();
    texts.forEach(t=>{try{window.speechSynthesis.speak(makeUtterance(normalize(t),0.92));}catch(e){}});
    toast('小桃依次读给你听～');
    return;
  }
  let done=false;
  const next=()=>{if(done)return;done=true;clearTimeout(queueTimer);setTimeout(()=>speakQueue(texts,i+1),250);};
  cloudAudio.onended=next;
  speak(texts[i]);
  queueTimer=setTimeout(next,3000);
}
function openVoice(){
  loadVoices();
  const cur=enVoices.find(v=>v.name===S.chosenVoice)||enVoices[0];
  const list=enVoices.length?enVoices.slice(0,10).map(v=>`<div class="fline" style="display:flex;align-items:center;justify-content:space-between;gap:6px"><span>${v.name}<br><small style="color:var(--muted)">${v.lang}</small></span><span style="display:flex;gap:5px;flex-shrink:0"><button class="icon-btn" onclick="speak('Here is your key card. Breakfast is from seven to ten.',0.9)">试听</button><button class="btn ${v.name===(cur&&cur.name)?'btn-primary':'btn-white'} btn-sm" onclick="pickVoice('${v.name.replace(/'/g,"\\'")}')">${v.name===(cur&&cur.name)?'使用中':'选用'}</button></span></div>`).join(''):'<div class="safe-note"><b>本机还没有英文语音包</b>「美式云端音色」可直接使用；若想离线朗读，按下面步骤给 iPhone / Windows 添加英语语音。</div>';
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>小桃的发音音色 ♥</h3><p class="msub">数字和时间自动转成英文单词：7 to 10 → seven to ten</p>
    ${isIOS?`<div class="safe-note" style="margin-bottom:12px"><b>iPhone 已启用系统英文音色</b>点任意小喇叭即刻出声，不需要联网等待。若完全无声，请确认手机未静音，并到「设置 → 辅助功能 → 朗读内容 → 声音」下载「英语（美国）」音色后点下方重新检测。</div>`:''}
    ${!isIOS?`<div class="tier" style="${S.voiceMode==='cloud'?'border-color:var(--pink);background:var(--pink-pale)':''}"><div class="tier-head"><span class="badge b">推荐 · 默认</span><span class="tier-note">美式自然发音，需联网</span></div><div class="tier-en" style="font-size:12px;margin-bottom:7px">美式云端自然音色</div><div class="btn-row" style="margin-top:0"><button class="icon-btn" onclick="speak('Here is your key card. Breakfast is from seven to ten.',0.9)">♫ 试听 7 to 10</button><button class="btn ${S.voiceMode==='cloud'?'btn-primary':'btn-white'} btn-sm" onclick="setVoiceMode('cloud')">${S.voiceMode==='cloud'?'使用中':'选用'}</button></div></div>`:''}
    <div style="font-size:12px;font-weight:700;margin:13px 0 7px">本机英文音色（${isIOS?'默认 · 即时':'离线'}）</div><div style="max-height:170px;overflow-y:auto">${list}</div>
    <div style="font-size:12px;font-weight:700;margin:13px 0 6px">添加英语语音包</div>
    <div class="fline" style="font-size:11px;line-height:1.8"><b>iPhone：</b>设置 → 辅助功能 → 朗读内容 → 声音 → 下载「英语（美国）」增强/自然音色<br><b>Windows：</b><a href="ms-settings:speech">点此打开语音设置</a> → 添加语音 → 英语（美国）→ 安装</div>
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="speak('Here is your key card. Breakfast is from seven to ten.',0.9)">♫ 测试一下 7 to 10</button><button class="btn btn-white btn-sm" onclick="loadVoices();openVoice();toast('已重新检测音色')">重新检测音色</button></div>`);
}
function setVoiceMode(m){S.voiceMode=m;save();loadVoices();toast(m==='cloud'?'已切换美式云端音色 ♥':'已切换本机英文音色 ♥');openVoice();}
function pickVoice(n){S.chosenVoice=n;S.voiceMode='local';save();loadVoices();toast('已切换本机英文音色 ♥');openVoice();}
function shadow(text){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){speak(text,0.78);toast('先听慢速版，跟着读三遍就很好～');return;}
  const r=new SR();r.lang='en-US';r.interimResults=false;
  toast('在听你说啦，放轻松～');
  r.onresult=e=>{const said=e.results[0][0].transcript;openModal(`<button class="mclose" onclick="closeM()">×</button><h3>说得很棒 ♥</h3><p class="msub">小桃不打分，只帮你听见自己</p><div class="fline">你刚才说的：<b>${said}</b></div><div class="fline">可以这样读：<b>${text}</b></div><button class="btn btn-primary" onclick="closeM();speak('${text.replace(/'/g,"\\'")}',0.9)">再听一遍标准发音</button>`);};
  r.onerror=()=>toast('没听清也没关系，跟着读三遍就算完成～');
  r.start();
}

/* ============ 语音对话：说英文直接聊 · 说中文自动补词 ============ */
const SR_API=window.SpeechRecognition||window.webkitSpeechRecognition;
let recog=null,recording=false,voiceAuto=false,voiceAutoTimer=null,voiceFinal='';
function srSupported(){return !!SR_API;}
function voiceGuide(){
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>用说的和小桃聊 ♥</h3><p class="msub">当前浏览器没开放应用内语音识别，用手机自带听写一样能全语音对话</p>
    <div class="safe-note" style="margin-bottom:12px"><b>iPhone 最稳的做法</b>点下方输入框 → 键盘左下角「麦克风」→ 直接说英文（或说中文，小桃给三档英文）→ 点发送。不用装任何东西，也不受限。</div>
    <div class="fline">① 点输入框，调出键盘<br>② 点键盘上的「🎙 听写」按钮开始说<br>③ 说完点右下角「发送」</div>
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="closeM();$('chatInput').focus()">好，去说话</button></div>`);
}
function setVoiceUI(on,text){
  const btn=$('micBtn'),st=$('voiceStatus');
  if(btn)btn.classList.toggle('on',on);
  if(st){
    st.style.display=on?'flex':'none';
    if(on)st.innerHTML=`<span class="wave"><i></i><i></i><i></i></span><span>${text?esc(text):'在听你说…说完自动发给小桃'}</span>`;
  }
}
function stopRecog(silent){
  if(recog){try{recog.onend=null;recog.onerror=null;recog.abort();}catch(e){}recog=null;}
  recording=false;voiceFinal='';
  if(!silent)setVoiceUI(false,'');
}
function startRecog(){
  if(!srSupported()){voiceGuide();return false;}
  stopRecog(true);
  try{
    const r=new SR_API();
    recog=r;
    r.lang=S.voiceLang||'en-US';
    r.continuous=false;
    r.interimResults=true;
    r.maxAlternatives=1;
    r.onstart=()=>{recording=true;setVoiceUI(true,'');};
    r.onresult=e=>{
      let fin='',tmp='';
      for(let i=0;i<e.results.length;i++){
        const seg=e.results[i][0].transcript||'';
        if(e.results[i].isFinal)fin+=seg;else tmp+=seg;
      }
      voiceFinal=fin.trim();
      setVoiceUI(true,(fin||tmp).trim());
    };
    r.onerror=e=>{
      const code=e&&e.error;
      recording=false;setVoiceUI(false,'');
      if(code==='not-allowed'||code==='service-not-allowed'){
        voiceAuto=false;syncVoiceChatBtn();
        toast('需要允许麦克风权限，或改用键盘自带听写 ♥');
      }else if(code==='no-speech')toast('没听见声音，再点一次麦克风试试～');
      else if(code==='network')toast('语音识别需要联网，可改用键盘听写');
      else if(code==='audio-capture')toast('没找到麦克风，检查一下设备～');
      else toast('这次没听清，再说一次就好～');
      if(code==='aborted')return;
      scheduleAutoListen();
    };
    r.onend=()=>{
      recording=false;
      const txt=(voiceFinal||'').trim();
      voiceFinal='';setVoiceUI(false,'');
      if(txt){
        if(isZh(txt)){
          $('chatInput').value=txt;
          openHelp(txt);
          toast('听到中文啦，小桃给你三档英文 ♥');
        }else{
          $('chatInput').value=txt;
          sendChat();
        }
      }else scheduleAutoListen();
    };
    r.start();
    return true;
  }catch(e){toast('语音启动失败，试试键盘麦克风听写～');voiceGuide();return false;}
}
function toggleMic(){if(recording)stopRecog();else startRecog();}
function syncVoiceChatBtn(){
  const b=$('voiceChatBtn');
  if(b){b.classList.toggle('on',voiceAuto);b.textContent=voiceAuto?'● 语音中':'◎ 语音对话';}
}
function toggleVoiceLang(){
  S.voiceLang=S.voiceLang==='en-US'?'zh-CN':'en-US';save();
  const b=$('vLangBtn');if(b)b.textContent=S.voiceLang==='en-US'?'EN':'中';
  toast(S.voiceLang==='en-US'?'接下来听你说英文':'接下来听你说中文，自动转成三档英文 ♥');
}
function toggleVoiceChat(){
  if(!srSupported()){voiceGuide();return;}
  voiceAuto=!voiceAuto;
  syncVoiceChatBtn();
  if(voiceAuto){
    toast('免手语音对话已开启：小桃说完会自动听你说 ♥');
    startRecog();
  }else{
    clearTimeout(voiceAutoTimer);stopRecog();
    toast('已切回手动对话');
  }
}
function scheduleAutoListen(){
  clearTimeout(voiceAutoTimer);
  if(!voiceAuto||recording)return;
  const mask=$('mask');if(mask&&mask.classList.contains('show'))return;
  voiceAutoTimer=setTimeout(()=>{if(voiceAuto&&!recording)startRecog();},700);
}
function notifySpeakDone(){if(voiceAuto&&!recording)scheduleAutoListen();}
function initVoiceUI(){
  const b=$('vLangBtn');if(b)b.textContent=S.voiceLang==='en-US'?'EN':'中';
  syncVoiceChatBtn();
}

/* ============ P0：中文求助 · 自动收词 · 听不懂救援 ============ */
const TIER_LABEL=[['能懂','先把意思说清楚'],['自然','最顺口的说法'],['地道','更自然有分寸']];
const SIMPLE_MAP=[[/\bwould you mind\b/gi,'can you'],[/\bcould you\b/gi,'can you'],[/\bwould it be possible to\b/gi,'can I'],[/\bshall we\b/gi,'can we'],[/\blet us\b/gi,"let's"],[/\bi would like\b/gi,'I want'],[/\bwe would like\b/gi,'we want'],[/\bappreciate\b/gi,'thank you for'],[/\bcurrently\b/gi,'now'],[/\bapproximately\b/gi,'about'],[/\bprior to\b/gi,'before'],[/\bregarding\b/gi,'about'],[/\brequire\b/gi,'need'],[/\bassist\b/gi,'help'],[/\bavailable\b/gi,'free'],[/\bconfirm\b/gi,'check'],[/\bschedule\b/gi,'time'],[/\bunfortunately\b/gi,'sorry'],[/\bahead of time\b/gi,'early'],[/\bin advance\b/gi,'early'],[/\bend of day\b/gi,'today'],[/\bfrom my point of view\b/gi,'I think'],[/\bin order to\b/gi,'to'],[/\bkeep you posted\b/gi,'tell you']];
function simplifyEn(en){
  let s=String(en||'');
  SIMPLE_MAP.forEach(([re,to])=>{s=s.replace(re,to);});
  if(s.length>75){
    const cut=s.split(/[,;]| and | but | so /i)[0].trim();
    if(cut.split(/\s+/).length>=4)s=cut.replace(/[.,;:\s]+$/,'')+'.';
  }
  return s.charAt(0).toUpperCase()+s.slice(1);
}
function lookupHelp(zh){
  const q=String(zh||'').toLowerCase().replace(/[\s，。！？、,.!?；;：:]/g,'');
  if(!q)return null;
  let best=null,score=0;
  (D.helpPhrases||[]).forEach(p=>{
    let sc=0;
    p.k.forEach(k=>{if(q.includes(k.toLowerCase()))sc+=k.length*2+1;});
    if(sc>score){score=sc;best=p;}
  });
  return score>=3?best:null;
}
function captureWord(zh,en,tiers){
  if(!zh||!en)return;
  S.myWords=S.myWords||[];
  const old=S.myWords.find(x=>x.zh===zh);
  if(old){old.en=en;if(tiers&&tiers.length)old.tiers=tiers;}
  else{
    const id='w_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
    S.myWords.push({id,zh,en,tiers:tiers||[],added:Date.now()});
    S.srs[id]={interval:1,reps:0,due:Date.now()+86400000};
  }
  save();renderMyWordCount();renderMyWordsBox();renderReview();renderMiniReview();
}
function renderMyWordCount(){const el=$('myWordCount');if(el)el.textContent=(S.myWords||[]).length;}
function renderMyWordsBox(){
  const box=$('myWordsBox');if(!box)return;
  const list=S.myWords||[];
  box.innerHTML=list.length
    ?`<div style="font-size:11px;color:var(--muted);margin-bottom:7px">已收 ${list.length} 张 · 明天在「今日必复习」里复现</div>`+
      list.slice(-3).reverse().map(w=>`<div class="word-card"><div style="font-size:11px;color:var(--muted)">${esc(w.zh)}</div><div class="en">${esc(w.en)}</div><div class="btn-row" style="margin-top:5px"><button class="icon-btn" onclick="speak('${jsStr(w.en)}')">♫ 听</button><button class="icon-btn mint" onclick="delWord('${w.id}')">已掌握</button></div></div>`).join('')+
      `<div class="btn-row"><button class="btn btn-soft btn-sm" onclick="openMyWords()">查看全部 ${list.length} 张 →</button></div>`
    :'<div class="empty" style="padding:10px">和小桃聊天时点「这句怎么说」，卡过的词会自动长在这里 ♥</div>';
}
function openHelp(prefill=''){
  const quick=(D.helpQuick||[]).map(q=>`<button class="rescue" onclick="helpLook('${jsStr(q)}')">${q}</button>`).join('');
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>这句怎么用英文说？♥</h3>
    <p class="msub">写中文，小桃给「能懂 / 自然 / 地道」三档，点一下直接发出去，还会自动收进词卡</p>
    <input class="help-input" id="helpInput" placeholder="比如：我对花生过敏 / 我还没做完…" value="${esc(prefill)}" onkeydown="if(event.key==='Enter')helpLook($('helpInput').value)">
    <div class="btn-row" style="margin-top:8px"><button class="btn btn-primary btn-sm" onclick="helpLook($('helpInput').value)">看看三档怎么说</button></div>
    <div style="font-size:11px;font-weight:700;color:var(--muted);margin:13px 0 6px">常卡住的话，点一下试试</div>
    <div class="rescue-row" style="flex-wrap:wrap">${quick}</div>
    <div id="helpTiers" class="help-tiers"></div>`);
  const inp=$('helpInput');if(inp)inp.focus();
  if(prefill)helpLook(prefill);
}
function helpLook(zh){
  const q=String(zh||'').trim();
  const area=$('helpTiers');if(!area)return;
  if(!q){area.innerHTML='<div class="empty" style="padding:10px">先写一句中文哦～</div>';return;}
  const p=lookupHelp(q);
  const tiers=p?p.t:(D.helpFallback||[]);
  window._helpTiers=tiers;window._helpZh=q;window._helpMatched=!!p;
  area.innerHTML=`<div style="font-size:11px;font-weight:700;color:var(--pink2);margin-bottom:7px">${p?'小桃给的 3 档表达 · 已自动收进词卡，明天会复现':'先给你三句救场英文；换个更短的说法再试一次，就能补上这句'}</div>`+
    tiers.map((en,i)=>`<div class="tier"><div class="tier-head"><span class="badge ${['a','b','c'][i]}">${TIER_LABEL[i][0]}</span><span class="tier-note">${TIER_LABEL[i][1]}</span></div><div class="tier-en">${esc(en)}</div><div class="btn-row" style="margin-top:0"><button class="icon-btn" onclick="speak('${jsStr(en)}')">♫ 听</button><button class="btn btn-primary btn-sm" onclick="useHelpTier(${i})">填进输入框 →</button><button class="btn btn-white btn-sm" onclick="useHelpTier(${i},true)">直接发给小桃</button></div></div>`).join('')+
    (p?'':`<div class="btn-row"><button class="btn btn-soft btn-sm" onclick="S.pendingPhrase='${jsStr(q)}';save();closeM();toast('先记下这句中文，下次来补上 ♥')">先记下这句中文</button></div>`);
  if(p)captureWord(q,tiers[1],tiers);
}
function useHelpTier(i,sendNow){
  const en=(window._helpTiers||[])[i];if(!en)return;
  const zh=window._helpZh||'';
  if(window._helpMatched&&zh)captureWord(zh,en,window._helpTiers);
  closeM();
  $('chatInput').value=en;
  if(sendNow){sendChat();if(voiceAuto)scheduleAutoListen();}
  else{toast('已填好，点发送就能直接和小桃说 ♥');$('chatInput').focus();}
}
function openMyWords(){
  const list=S.myWords||[];
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>我的词卡 ♥</h3><p class="msub">只收你真卡过的词，按 1 / 3 / 7 / 21 天自动复现</p>
    ${list.length?list.slice().reverse().map(w=>`<div class="word-card"><div style="font-size:11px;color:var(--muted)">${esc(w.zh)}</div><div class="en">${esc(w.en)}</div><div class="btn-row" style="margin-top:6px"><button class="icon-btn" onclick="speak('${jsStr(w.en)}')">♫ 听</button><button class="icon-btn alt" onclick="closeM();openHelp('${jsStr(w.zh)}')">换个说法</button><button class="icon-btn mint" onclick="delWord('${w.id}')">已掌握，移除</button></div></div>`).join(''):'<div class="empty">还没有词卡～ 和小桃聊天时点「这句怎么说」，卡过的词会自动收进来</div>'}
    ${S.pendingPhrase?`<div class="safe-note"><b>还有一句没补上</b>${esc(S.pendingPhrase)} <div class="btn-row" style="margin-top:6px"><button class="icon-btn" onclick="closeM();openHelp('${jsStr(S.pendingPhrase)}')">现在补上</button></div></div>`:''}`);
}
function delWord(id){
  S.myWords=(S.myWords||[]).filter(w=>w.id!==id);delete S.srs[id];save();renderMyWordCount();renderMyWordsBox();renderReview();renderMiniReview();openMyWords();toast('已移出词卡 ♥');
}
function toggleZh(id){
  const el=document.getElementById(id);if(!el)return;
  const b=el.querySelector('.bubble');if(!b||!b.dataset.zh)return;
  const old=b.querySelector('.zh');
  if(old){old.remove();return;}
  const s=document.createElement('span');s.className='zh';s.textContent=b.dataset.zh;
  const hb=b.querySelector('.helpbar');if(hb)hb.before(s);else b.appendChild(s);
  $('chatBody').scrollTop=$('chatBody').scrollHeight;
}
function saySimpler(id){
  const el=document.getElementById(id);if(!el)return;
  const b=el.querySelector('.bubble');
  const simple=simplifyEn(b&&b.dataset.en);
  if(!simple)return;
  pushMsg('ai',simple,'更简单一点的说法 ♥',true);
  speak(simple,0.8);
}
function markUnsure(id){
  const el=document.getElementById(id);if(!el)return;
  const bubble=el.querySelector('.bubble');
  const en=bubble&&bubble.dataset?bubble.dataset.en:'';
  if(!en)return;
  const tiers=[simplifyEn(en),en,'Could you say that again, please?'];
  captureWord('我自己造的句子：'+en,en,tiers);
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>这句收进词卡啦 ♥</h3><p class="msub">明天会再出现一次，不用现在就改对</p>
    <div class="fline">你刚才说的<b>${esc(en)}</b></div>
    <div style="font-size:12px;font-weight:700;margin:12px 0 7px">可以试试这样说</div>
    ${['更简单的说法','原来的说法','救场说法'].map((lab,i)=>`<div class="fline">${lab}<b>${esc(tiers[i])}</b></div>`).join('')}
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="closeM();speak('${jsStr(tiers[0])}')">♫ 听更简单的版本</button><button class="btn btn-white btn-sm" onclick="closeM()">继续和小桃聊</button></div>`);
}

/* ============ 阶段与今日 ============ */
function curPhase(){
  const n=S.doneScenarios.length;
  return D.phases.reduce((a,p)=>n>=p.need?p:a,D.phases[0]);
}
function renderPhase(){
  const p=curPhase(),next=D.phases.find(x=>x.n===p.n+1);
  $('phaseChip').textContent='第 '+p.n+' 阶段 · '+p.title;
  $('phaseTitle').textContent='第 '+p.n+' 阶段 · '+p.title;
  $('phaseCount').textContent=next?(S.doneScenarios.length+' / '+next.need+' 场景解锁下一阶段'):(S.doneScenarios.length+' / 30 场景 · 已到最终阶段');
  const start=p.n===1?0:D.phases[p.n-2].need;
  const pct=next?Math.min(100,Math.round((S.doneScenarios.length-start)/(next.need-start)*100)):100;
  $('phaseBar').style.width=pct+'%';
  $('phaseGrid').innerHTML=D.phases.map(x=>`<div class="phase-cell ${x.n<=p.n?'on':''}"><b>${x.range}</b>${x.title}</div>`).join('');
  $('headSub').textContent=p.goal;
}
function todayScenario(){
  const done=S.doneScenarios;
  const p=curPhase().n;
  const pool=p===1?D.scenarios.slice(0,12):(p===2?D.scenarios.slice(0,22):D.scenarios);
  return pool.find(s=>!done.includes(s.id))||D.scenarios[new Date().getDate()%D.scenarios.length];
}
function todayChunks(){
  const idx=[];
  const due=D.chunks.map((c,i)=>i).filter(i=>S.srs[i]&&S.srs[i].due<=Date.now());
  const fresh=D.chunks.map((c,i)=>i).filter(i=>!S.srs[i]);
  const start=(new Date().getDate()*5)%fresh.length;
  for(let k=0;k<3&&fresh.length;k++)idx.push(fresh[(start+k)%fresh.length]);
  for(let k=0;k<2&&due.length;k++)idx.push(due[k]);
  return [...new Set(idx)].slice(0,5);
}
const STEPS=[
  {name:'今日任务',what:'今天只练一个真实场景，不用自己挑、不用做计划。',out:'一个今天真会用到的场景',act:'去和 AI 演一遍',fn:()=>go('chat')},
  {name:'预装弹药',what:'只给 5 个语块，先听慢速再听常速，跟读三遍。只纠正影响听懂的音。',out:'5 句能直接开口的话',act:'依次听 5 句',fn:()=>{queueIdx=0;speakQueue(todayChunks().map(i=>D.chunks[i][0]));}},
  {name:'AI 角色演习',what:'小桃扮演真实对手，全语音聊天。卡住就点「救命句」，对话不中断、不弹纠错。',out:'一次完整办成事的对话',act:'开始角色演习',fn:()=>{go('chat');startScene(todayScenario().id,false);}},
  {name:'和 AI 聊邮件',what:'不用真的发给同事。先用中文说要什么，小桃给三档英文，选一档「发给 AI」再聊两轮。',out:'一封练完的英文邮件',act:'去练一封邮件',fn:()=>go('mail')},
  {name:'留种复习',what:'点「这句怎么说」或说错时收进「我的词卡」，按 1 / 3 / 7 / 21 天再出现，用「听后复述」复习。',out:'两颗明天的种子',act:'现在复习',fn:()=>go('me')}
];
let activeStep=0;
function renderSteps(){
  const sc=todayScenario();
  $('heroK').textContent='今日场景 · '+sc.place;
  $('stepTabs').innerHTML=STEPS.map((s,i)=>`<button class="step-tab ${i===activeStep?'active':''} ${S.doneSteps.includes(i)?'done':''}" onclick="activeStep=${i};renderSteps()">${S.doneSteps.includes(i)?'✓ ':''}${i+1}. ${s.name}</button>`).join('');
  const s=STEPS[activeStep];
  $('stepBox').innerHTML=`<h4>${s.name}</h4><p>${s.what}</p><div class="out">产出：${s.out}</div><div class="btn-row"><button class="btn btn-primary btn-sm" onclick="STEPS[${activeStep}].fn();if(!S.doneSteps.includes(${activeStep}))S.doneSteps.push(${activeStep});save();renderSteps()">${s.act}</button></div>`;
}
function chunkCard(i,showTag=true){
  const c=D.chunks[i];
  return `<div class="card chunk"><div class="chunk-top"><div><div class="chunk-en">${c[0]}</div><div class="chunk-zh">${c[1]}</div></div>${showTag?`<span class="tag">${c[2]}</span>`:''}</div><div class="chunk-act"><button class="icon-btn" onclick="speak('${c[0].replace(/'/g,"\\'")}')">♫ 听</button><button class="icon-btn alt" onclick="shadow('${c[0].replace(/'/g,"\\'")}')">◉ 跟读</button>${S.saved.includes(i)?'<span class="tag pink" style="align-self:center">已收藏</span>':`<button class="icon-btn mint" onclick="S.saved.push(${i});save();renderToday();renderBank();toast('收进句库啦 ♥')">＋ 收藏</button>`}</div></div>`;
}
function renderToday(){
  renderPhase();renderSteps();renderMyWordCount();renderMyWordsBox();
  $('todayChunks').innerHTML=todayChunks().map(i=>chunkCard(i)).join('');
}
renderToday();

/* ============ 30 场景演习 ============ */
let sceneFilter='全部',curScene=D.scenarios[0].id,chatStep=0,chatLog=[],lastAi='';
function renderScenes(){
  const cats=['全部','旅行','工作','未完成'];
  $('sceneFilter').innerHTML=cats.map(c=>`<button class="scene-chip ${sceneFilter===c?'active':''}" onclick="sceneFilter='${c}';renderScenes()">${c}</button>`).join('');
  const list=D.scenarios.filter(s=>sceneFilter==='全部'||(sceneFilter==='未完成'?!S.doneScenarios.includes(s.id):s.cat===sceneFilter));
  $('sceneList').innerHTML=list.map(s=>`<button class="scene-chip ${s.id===curScene?'active':''} ${S.doneScenarios.includes(s.id)?'done':''}" onclick="startScene('${s.id}',true)">${s.icon} ${s.place}</button>`).join('');
  $('sceneProgress').textContent='已练 '+S.doneScenarios.length+' / '+D.scenarios.length;
}
function pushMsg(who,en,zh,showZh){
  chatLog.push({who,en});
  const id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const av=who==='ai'?'<div class="msg-av">桃</div>':'<div class="msg-av">我</div>';
  const play=`<button class="play" onclick="speak('${jsStr(en)}')">♫</button>`;
  const unsure=who==='me'?`<button class="play" onclick="markUnsure('${id}')">？</button>`:'';
  const help=who==='ai'?`<div class="helpbar"><button onclick="speak('${jsStr(en)}',0.72)">慢速</button><button onclick="saySimpler('${id}')">更简单</button><button onclick="toggleZh('${id}')">中文</button></div>`:'';
  const z=(zh&&showZh)?`<span class="zh">${esc(zh)}</span>`:'';
  const zhAttr=zh?` data-zh="${esc(zh)}"`:'';
  $('chatBody').insertAdjacentHTML('beforeend',`<div class="msg ${who==='me'?'me':''}" id="${id}">${av}<div class="bubble" data-en="${esc(en)}"${zhAttr}>${esc(en)}${play}${unsure}${z}${help}</div></div>`);
  $('chatBody').scrollTop=$('chatBody').scrollHeight;
}
function typing(on){
  const old=$('typingBox');if(old)old.remove();
  if(on)$('chatBody').insertAdjacentHTML('beforeend',`<div id="typingBox" class="msg"><div class="msg-av">桃</div><div class="bubble typing"><i></i><i></i><i></i></div></div>`);
  $('chatBody').scrollTop=$('chatBody').scrollHeight;
}
function startScene(id,autoSpeak){
  curScene=id;chatStep=0;chatLog=[];$('chatBody').innerHTML='';
  const s=D.scenarios.find(x=>x.id===id);
  $('chatTitle').textContent='小桃 · '+s.who+'（'+s.place+'）';
  $('rescueRow').innerHTML=D.rescue.map(r=>`<button class="rescue" onclick="$('chatInput').value='${r}';sendChat()">${r}</button>`).join('');
  renderScenes();
  const first=s.turns[0];
  pushMsg('ai',first[0],first[1],true);lastAi=first[0];
  if(autoSpeak)speak(first[0]);
  toast('已切换到「'+s.place+'」，说错也完全没关系 ♥');
}
function sendChat(){
  const inp=$('chatInput'),val=inp.value.trim();if(!val)return;
  if(isZh(val)){
    openHelp(val);
    toast('先把中文变成英文，再发给小桃 ♥');
    return;
  }
  inp.value='';pushMsg('me',val);
  const s=D.scenarios.find(x=>x.id===curScene);
  if(/again|slow|repeat|pardon|moment|catch that|write it down/i.test(val)){
    typing(true);
    setTimeout(()=>{typing(false);const t=s.turns[Math.min(chatStep,s.turns.length-1)];pushMsg('ai',t[0],t[1],true);speak(t[0],0.76);toast('小桃放慢了语速，再说一遍给你听～');},420);
    return;
  }
  typing(true);
  setTimeout(()=>{
    typing(false);
    if(chatStep<s.turns.length){
      const t=s.turns[chatStep];
      pushMsg('ai',t[2],t[3],false);lastAi=t[2];speak(t[2]);chatStep++;
      if(chatStep===s.turns.length){
        if(!S.doneScenarios.includes(s.id))S.doneScenarios.push(s.id);
        if(s.unlock&&!S.abilities.includes(s.unlock))S.abilities.push(s.unlock);
        save();renderToday();renderScenes();renderMap();renderMiniReview();
        toast('演习完成！解锁能力「'+s.unlock+'」♥ 点「结束」看反馈');
      }
    }else{
      const end='That was great! Shall we try another scene?';
      pushMsg('ai',end,'说得很顺！要不要换个场景再练一轮？',true);lastAi=end;
    }
  },520);
}
function finishChat(){
  voiceAuto=false;clearTimeout(voiceAutoTimer);stopRecog();syncVoiceChatBtn();
  const s=D.scenarios.find(x=>x.id===curScene);
  const said=chatLog.filter(m=>m.who==='me').map(m=>m.en);
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>演习完成，你真棒 ♥</h3><p class="msub">${s.place} · 小桃全程没有打断你，也没有打一分</p>
    <div class="safe-note" style="margin-bottom:12px"><b>已收 ${(S.myWords||[]).length} 张「我的词卡」</b>只收你真卡过的词，明天会在「今日必复习」里自动复现</div>
    <div style="font-size:12px;font-weight:700;margin-bottom:7px">你刚才说出口的 ${said.length} 句</div>
    ${said.length?said.map(x=>`<div class="fline">${x}</div>`).join(''):'<div class="fline">还没开口，等下试一句就好～</div>'}
    <div style="font-size:12px;font-weight:700;margin:13px 0 7px">3 句更自然的说法</div>
    ${s.natural.map((x,i)=>`<div class="fline">${['开场','推进','收尾'][i]}<b>${x}</b></div>`).join('')}
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="closeM();toast('已收进句库，明天会再出现 ♥')">收进句库</button><button class="btn btn-white btn-sm" onclick="closeM();startScene('${s.id}',true)">再演一遍</button></div>`);
}
startScene(todayScenario().id,false);

/* ============ SRS 间隔复习 ============ */
function itemByKey(k){
  if(typeof k==='number')return {en:D.chunks[k][0],zh:D.chunks[k][1],tag:D.chunks[k][2]};
  const w=(S.myWords||[]).find(x=>x.id===k);
  return w?{en:w.en,zh:w.zh,tag:'我的词卡'}:null;
}
function dueQueue(){
  const now=Date.now();
  const all=[...(S.myWords||[]).map(w=>w.id),...D.chunks.map((c,i)=>i)];
  const mine=all.filter(k=>S.srs[k]&&S.srs[k].due<=now);
  let due=mine;
  if(!due.length)due=all.filter(k=>!S.srs[k]).slice(0,5);
  return due.slice(0,5);
}
function renderReview(){
  const q=dueQueue();
  if(!q.length){$('reviewCard').innerHTML='<div class="empty">今天都复习完啦，去演一个新场景吧 ♥</div>';return;}
  const k=q[S.reviewed%q.length],c=itemByKey(k);
  if(!c){$('reviewCard').innerHTML='<div class="empty">今天都复习完啦 ♥</div>';return;}
  $('reviewCard').innerHTML=`<span class="tag pink">${c.tag} · 待复现 ${S.reviewed+1} / ${q.length}</span><div class="en">${esc(c.en)}</div><div class="zh">${esc(c.zh)}</div>
    <div class="btn-row"><button class="btn btn-white btn-sm" onclick="speak('${jsStr(c.en)}',0.78)">♫ 慢速听</button>
    <button class="btn btn-primary btn-sm" onclick="rateReview(${keyArg(k)},'good')">说得出来 ♥</button>
    <button class="btn btn-soft btn-sm" onclick="rateReview(${keyArg(k)},'hard')">有点卡</button>
    <button class="btn btn-white btn-sm" onclick="rateReview(${keyArg(k)},'again')">再来一次</button></div>`;
}
function rateReview(k,level){
  const old=S.srs[k]||{interval:0,reps:0};
  const step=[1,3,7,21];
  let interval=level==='again'?0:(level==='hard'?1:step[Math.min(old.reps,step.length-1)]);
  S.srs[k]={interval,reps:level==='good'?old.reps+1:Math.max(0,old.reps-1),due:Date.now()+(interval?interval*86400000:600000)};
  S.reviewed++;save();renderReview();renderMiniReview();
  toast(level==='good'?'太棒了！'+ (interval?interval+' 天后再见':'稍后再见')+' ♥':(level==='hard'?'明天再巩固一次～':'待会儿再来一次～'));
}
function renderMiniReview(){
  const q=dueQueue();
  if(!q.length){$('miniReview').innerHTML='<div class="empty" style="padding:8px">今天复习已清空 ♥</div>';return;}
  const k=q[0],c=itemByKey(k);
  if(!c){$('miniReview').innerHTML='<div class="empty" style="padding:8px">今天复习已清空 ♥</div>';return;}
  $('miniReview').innerHTML=`<div style="font-size:12px;font-weight:700">${esc(c.en)}</div><div style="font-size:11px;color:var(--muted)">${esc(c.zh)}</div><div class="btn-row" style="margin-top:8px"><button class="icon-btn" onclick="speak('${jsStr(c.en)}')">♫ 听</button><button class="icon-btn mint" onclick="rateReview(${keyArg(k)},'good')">说得出来</button><button class="icon-btn alt" onclick="rateReview(${keyArg(k)},'hard')">有点卡</button></div>`;
}
renderMiniReview();renderReview();

/* ============ AI 邮件 ============ */
let curTopic=S.topic||0;
function renderTopics(){
  $('topicRow').innerHTML=D.emails.map((e,i)=>`<button class="topic ${i===curTopic?'active':''}" onclick="setTopic(${i})">${e.name}</button>`).join('');
}
function setTopic(i){curTopic=i;S.topic=i;save();$('draftInput').value=D.emails[i].draft;$('tierArea').innerHTML='<div class="empty">点升级，得到「能懂 / 自然 / 地道」三档表达</div>';$('mailThread').innerHTML='<div class="empty">还没发信哦～ 左边挑一档试试</div>';$('mailReply').style.display='none';renderTopics();}
function upgradeDraft(){
  const e=D.emails[curTopic];
  $('tierArea').innerHTML=`<div style="font-size:11px;font-weight:700;color:var(--pink2);margin-bottom:7px">小桃给的 3 档表达（没有红笔批改，只帮你升级）</div>`+
    e.tiers.map((t,i)=>`<div class="tier"><div class="tier-head"><span class="badge ${t.cls}">${t.b}</span><span class="tier-note">${t.note}</span></div><div class="tier-en">${t.en}</div><div class="btn-row" style="margin-top:0"><button class="icon-btn" onclick="speak('${t.en.replace(/'/g,"\\'")}')">♫ 听</button><button class="btn btn-primary btn-sm" onclick="chooseTier(${i})">选这封「发给 AI」→</button></div></div>`).join('');
}
function mailItem(who,name,body){return `<div class="mail-item ${who==='ai'?'ai':''}"><div class="meta"><b>${name}</b> · ${who==='ai'?'AI 语伴模拟':'我发给 AI'}</div>${body}</div>`;}
function chooseTier(i){
  const e=D.emails[curTopic],t=e.tiers[i];
  $('mailThread').innerHTML=mailItem('me','To: AI 语伴',t.en)+mailItem('ai','From: AI 语伴',t.reply);
  $('mailQuick').innerHTML=e.quick.map(q=>`<button class="rescue" onclick="$('mailReplyInput').value='${q}';sendMailReply()">${q}</button>`).join('');
  $('mailReply').style.display='block';
  toast('小桃收到并回信啦，继续聊两轮试试 ♥');
}
function sendMailReply(){
  const v=$('mailReplyInput').value.trim();if(!v)return;
  $('mailReplyInput').value='';
  $('mailThread').insertAdjacentHTML('beforeend',mailItem('me','To: AI 语伴',v));
  const rs=['Sounds good! Thanks for getting back to me so quickly.','Perfect, that works for me. See you then!','Great, I will keep an eye on my inbox. Talk soon!'];
  const r=rs[Math.floor(Math.random()*rs.length)];
  setTimeout(()=>{$('mailThread').insertAdjacentHTML('beforeend',mailItem('ai','From: AI 语伴',r));speak(r);},420);
}
function readDraft(){const v=$('draftInput').value.trim();if(!/[A-Za-z]/.test(v)){toast('中文草稿不用读哦～点「升级」听小桃的英文版本');return;}speak(v);}
setTopic(curTopic);

/* ============ 能力地图与句库 ============ */
function renderMap(){
  const n=S.abilities.length;
  $('mapCount').textContent=n+' / '+D.abilities.length;
  $('abilityCount').textContent=n;
  $('abilityBar').style.width=Math.round(n/D.abilities.length*100)+'%';
  $('abilityGrid').innerHTML=D.abilities.map(a=>`<div class="card ability ${S.abilities.includes(a.t)?'':'locked'}" onclick="toast('${S.abilities.includes(a.t)?'已点亮：'+a.t:'在场景演习里完成对应任务，就会点亮这项能力 ♥'}')"><div class="ability-top"><span class="tag ${a.cat==='工作'?'lav':(a.cat==='基础'?'butter':'pink')}">${a.cat}</span><span class="check">${S.abilities.includes(a.t)?'✓':'·'}</span></div><b>${a.t}</b><small>${a.d}</small></div>`).join('');
}
let chunkFilter='全部';
function renderBank(){
  const tags=['全部','救急','点餐','问路','酒店','机场','购物','工作消息','会议','邮件','协商','闲聊','突发','数字时间','问候','自我介绍'];
  $('chunkFilter').innerHTML=tags.map(t=>`<button class="scene-chip ${chunkFilter===t?'active':''}" onclick="chunkFilter='${t}';renderBank()">${t}</button>`).join('');
  const list=D.chunks.map((c,i)=>({c,i})).filter(x=>chunkFilter==='全部'||x.c[2]===chunkFilter);
  $('chunkStat').textContent='已收藏 '+S.saved.length+' / '+D.chunks.length;
  $('chunkBank').innerHTML=list.map(x=>chunkCard(x.i)).join('');
}
renderMap();renderBank();

/* ============ 2 分钟保底 / 备份 ============ */
function openMini(){
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>2 分钟保底模式 ♥</h3><p class="msub">今天太累也没关系，读三句就算完成，连续天数永不清零</p>
    ${D.chunks.slice(0,3).map(c=>`<div class="fline">${c[1]}<b>${c[0]}</b><button class="icon-btn" style="margin-top:6px" onclick="speak('${c[0].replace(/'/g,"\\'")}')">♫ 听我读</button></div>`).join('')}
    <button class="btn btn-primary" style="width:100%;margin-top:8px" onclick="closeM();if(!S.doneSteps.includes(1))S.doneSteps.push(1);save();renderSteps();toast('今天也算完成啦，好好休息 ♥')">我读完啦，今天完成</button>`);
}
function exportData(){
  const blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='开口-学习备份.json';a.click();
  toast('备份已导出 ♥');
}
function importData(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||typeof o!=='object')throw 0;S=Object.assign(load(),o);save();location.reload();}catch(err){toast('备份文件格式不对哦');}};
  r.readAsText(f);
}
loadVoices();initVoiceUI();
if('speechSynthesis' in window){window.speechSynthesis.addEventListener('voiceschanged',loadVoices);setTimeout(loadVoices,1200);}
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));}
