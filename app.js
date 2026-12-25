const D=window.KAIKOU, $=id=>document.getElementById(id);
const KEY='kaikou_v1';
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
let S=load();
window.KAIKOU_APP={get state(){return S;}};
function load(){
  let s={date:todayStr(),doneScenarios:[],abilities:['开口说第一句英文','点一杯咖啡','餐厅点餐买单','发一条英文消息','用救命句活下来'],saved:[],myWords:[],srs:{},doneSteps:[],spokenTotal:0,daily:{},days:12,voiceMode:'cloud',chosenVoice:'',voiceManual:false,voiceLang:'en-US',topic:0,reviewed:0,pendingPhrase:''};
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
  if(v==='me'){renderBank();renderReview();renderMyWordsBox();renderGrowth();if(window.KAIKOU_FUN)window.KAIKOU_FUN.renderWall();}
  if(v==='map')renderMap();
}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>go(b.dataset.v));
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;');}
function jsStr(s){return esc(String(s||'').replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\r?\n/g,' '));}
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
let listenState={items:[],title:'',rate:0.92,blind:false,idx:0,playing:false,token:0,timer:null};
let listenAudio=null,listenSpeakToken=0;
let listenTab='今日磨耳朵',listenBlind=false,listenOpenId='';
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const cloudAudio=new Audio();
cloudAudio.setAttribute('playsinline','');
cloudAudio.referrerPolicy='no-referrer';
cloudAudio.preload='auto';
let audioUnlocked=false;
function unlockAudio(){
  if(audioUnlocked)return;
  try{
    cloudAudio.src='data:audio/wav;base64,UklGRoQJAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YWAJAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA=';
    const p=cloudAudio.play();
    if(p&&typeof p.then==='function')p.then(()=>{audioUnlocked=true;}).catch(()=>{});
    else audioUnlocked=true;
  }catch(e){}
}
document.addEventListener('touchstart',unlockAudio,{passive:true});
document.addEventListener('click',unlockAudio);
function voiceQuality(v){
  const n=(v&&v.name)||'';
  if(/Premium/i.test(n))return {tag:'高级',score:160};
  if(/Enhanced/i.test(n))return {tag:'增强',score:130};
  if(/Natural|Neural/i.test(n))return {tag:'自然',score:110};
  if(/Siri/i.test(n))return {tag:'Siri',score:95};
  if(/Aria|Jenny|Guy|Zira|Google US English|Microsoft|Samantha|Ava|Allie|Zoe|Serena|Emma/i.test(n))return {tag:'标准',score:45};
  return {tag:'标准',score:20};
}
function scoreVoice(v){
  let s=/^en-US/i.test(v.lang)?100:(/^en-GB/i.test(v.lang)?60:(/^en/i.test(v.lang)?30:0));
  s+=voiceQuality(v).score;
  if(/Huihui|Yaoyao|Kangkang|Chinese|中文|普通话| Tingting|Mei-Jia/i.test(v.name))s-=400;
  return s;
}
function loadVoices(){
  if(!('speechSynthesis' in window))return;
  const all=window.speechSynthesis.getVoices()||[];
  enVoices=all.filter(v=>/^en([-_]|$)/i.test(v.lang)&&scoreVoice(v)>0).sort((a,b)=>scoreVoice(b)-scoreVoice(a));
  if(S.chosenVoice&&!enVoices.some(v=>v.name===S.chosenVoice))S.chosenVoice='';
  // 未手动指定时，自动优选已下载的最高质量音色（下载 Premium 后点「重新检测」即生效）
  if(!S.voiceManual&&enVoices.length)S.chosenVoice=enVoices[0].name;
  const b=$('voiceBtn');
  if(b){
    const c=enVoices.find(v=>v.name===S.chosenVoice)||enVoices[0];
    const q=c?voiceQuality(c).tag:'';
    b.textContent=isIOS?(S.voiceMode==='cloud'?'♫ 在线自然音':(q==='高级'||q==='增强'||q==='自然'?'♫ '+q+'英文':'♫ 本机英文')):(S.voiceMode==='cloud'?'♫ 美式云端':(c?'♫ '+c.name.replace(/^Microsoft\s+/i,'').slice(0,12):'⚠ 无英文音色'));
  }
}
function makeUtterance(clean,rate,overrideVoice){
  const u=new SpeechSynthesisUtterance(clean);
  const v=overrideVoice||enVoices.find(x=>x.name===S.chosenVoice)||enVoices[0];
  if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-US';
  u.rate=rate;u.pitch=1;
  return u;
}
function speakLocal(clean,rate,overrideVoice){
  if(!('speechSynthesis' in window)){toast('当前浏览器不支持朗读');return;}
  if(!enVoices.length)loadVoices();
  try{
    window.speechSynthesis.cancel();
    const u=makeUtterance(clean,rate,overrideVoice);
    let started=false,finished=false,retried=false;
    const done=()=>{if(finished)return;finished=true;notifySpeakDone();};
    u.onstart=()=>{started=true;};
    u.onend=done;u.onerror=done;
    window.speechSynthesis.speak(u);
    setTimeout(()=>{
      if(finished||started||retried)return;
      if(window.speechSynthesis.speaking||window.speechSynthesis.pending)return;
      retried=true;
      try{const u2=makeUtterance(clean,rate,overrideVoice);u2.onend=done;u2.onerror=done;window.speechSynthesis.speak(u2);}catch(e){}
    },900);
  }catch(e){toast('朗读启动失败，点右上角「♫ 音色」检查一下');}
}
function speak(text,rate=0.92){
  if(!text)return;
  if(!/[A-Za-z]/.test(text)){toast('点英文句子旁边的小喇叭来听哦～');return;}
  const clean=normalize(text);
  fallbackFired=false;
  if(!('speechSynthesis' in window)&&!('Audio' in window)){toast('当前浏览器不支持朗读');return;}
  // iPhone / iPad：默认在线自然音（网页读不到系统下载的高级音色），可切回系统离线音
  if(isIOS&&S.voiceMode!=='cloud'){speakLocal(clean,rate);return;}
  if(S.voiceMode==='cloud'){
    const spd=rate<0.85?2:3;
    const urls=[
      'https://fanyi.baidu.com/gettts?lan=en&text='+encodeURIComponent(clean)+'&spd='+spd+'&source=web',
      'https://dict.youdao.com/dictvoice?audio='+encodeURIComponent(clean)+'&type=2'
    ];
    try{
      cloudAudio.pause();
      cloudAudio.onended=()=>notifySpeakDone();
      const tryUrl=i=>{
        if(i>=urls.length){if(!fallbackFired){fallbackFired=true;speakLocal(clean,rate);}return;}
        let done=false,started=false,loadTimer=null;
        const fail=()=>{if(done)return;done=true;clearTimeout(loadTimer);tryUrl(i+1);};
        loadTimer=setTimeout(()=>{if(!started)fail();},4000);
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
  if(S.voiceMode==='cloud'&&'Audio' in window){
    listenSpeak(texts[i],0.92,()=>setTimeout(()=>speakQueue(texts,i+1),250));
    return;
  }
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
function tryVoice(n){
  const v=enVoices.find(x=>x.name===n);
  if(v)speakLocal(normalize('Here is your key card. Breakfast is from seven to ten.'),0.92,v);
}
function openVoice(){
  loadVoices();
  const cur=enVoices.find(v=>v.name===S.chosenVoice)||enVoices[0];
  const list=enVoices.length?enVoices.slice(0,14).map(v=>{
    const q=voiceQuality(v);
    return `<div class="fline" style="display:flex;align-items:center;justify-content:space-between;gap:6px"><span>${v.name} ${q.tag!=='标准'?`<b style="color:var(--pink2);font-size:10px">${q.tag}</b>`:''}<br><small style="color:var(--muted)">${v.lang}</small></span><span style="display:flex;gap:5px;flex-shrink:0"><button class="icon-btn" onclick="tryVoice('${jsStr(v.name)}')">试听</button><button class="btn ${v.name===(cur&&cur.name)?'btn-primary':'btn-white'} btn-sm" onclick="pickVoice('${jsStr(v.name)}')">${v.name===(cur&&cur.name)?'使用中':'选用'}</button></span></div>`;
  }).join(''):'<div class="safe-note"><b>本机还没有英文语音包</b>「在线自然音」可直接使用；若想离线朗读，按下面步骤给 iPhone / Windows 添加英语语音。</div>';
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>小桃的发音音色 ♥</h3><p class="msub">数字和时间自动转成英文单词：7 to 10 → seven to ten</p>
    ${isIOS?`<div class="safe-note" style="margin-bottom:12px"><b>${S.voiceMode==='cloud'?'当前使用在线自然音（推荐）':'当前使用系统离线音'}</b>${S.voiceMode==='cloud'?'联网播放更自然的云端美式发音，比 iPhone 预装的精简音色顺耳；没网或想即时出声时，可切到下方「本机英文音色」。':'离线即时出声、不耗流量。注意：iOS 网页只能读取系统预装音色，你在系统里下载的高级音色（Premium/Enhanced）仅供原生 App 与「朗读屏幕」使用，本应用读不到。'}</div>`:''}
    <div class="tier" style="${S.voiceMode==='cloud'?'border-color:var(--pink);background:var(--pink-pale)':''}"><div class="tier-head"><span class="badge b">${isIOS?'iPhone 推荐 · 默认':'推荐 · 默认'}</span><span class="tier-note">${isIOS?'在线自然音，需联网':'美式自然发音，需联网'}</span></div><div class="tier-en" style="font-size:12px;margin-bottom:7px">${isIOS?'在线自然音':'美式云端自然音色'}</div><div class="btn-row" style="margin-top:0"><button class="icon-btn" onclick="speak('Here is your key card. Breakfast is from seven to ten.',0.9)">♫ 试听 7 to 10</button><button class="btn ${S.voiceMode==='cloud'?'btn-primary':'btn-white'} btn-sm" onclick="setVoiceMode('cloud')">${S.voiceMode==='cloud'?'使用中':'选用'}</button></div></div>
    <div style="font-size:12px;font-weight:700;margin:13px 0 7px">本机英文音色（${isIOS?'离线备用 · 即时':'离线'}）</div><div style="max-height:190px;overflow-y:auto">${list}</div>
    <div style="font-size:12px;font-weight:700;margin:13px 0 6px">关于 iPhone 语音包</div>
    <div class="fline" style="font-size:11px;line-height:1.8"><b>iPhone：</b>苹果限制网页只能读取预装音色，系统下载的 Premium / Enhanced 音色在「朗读屏幕」和原生 App 里有效，网页应用看不到，所以推荐使用上方「在线自然音」<br><b>Windows：</b><a href="ms-settings:speech">点此打开语音设置</a> → 添加语音 → 英语（美国）→ 安装</div>
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="speak('Here is your key card. Breakfast is from seven to ten.',0.9)">♫ 测试一下 7 to 10</button><button class="btn btn-white btn-sm" onclick="loadVoices();openVoice();toast('已重新检测音色')">重新检测音色</button></div>`);
}
function setVoiceMode(m){S.voiceMode=m;save();loadVoices();toast(m==='cloud'?'已切换在线自然音 ♥':'已切换本机离线音 ♥');openVoice();}
function pickVoice(n){S.chosenVoice=n;S.voiceMode='local';S.voiceManual=true;save();loadVoices();toast('已切换本机英文音色 ♥');openVoice();}
function shadow(text){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){speak(text,0.78);toast('先听慢速版，跟着读三遍就很好～');return;}
  const r=new SR();r.lang='en-US';r.interimResults=false;
  toast('在听你说啦，放轻松～');
  r.onresult=e=>{const said=e.results[0][0].transcript;openModal(`<button class="mclose" onclick="closeM()">×</button><h3>说得很棒 ♥</h3><p class="msub">小桃不打分，只帮你听见自己</p><div class="fline">你刚才说的：<b>${said}</b></div><div class="fline">可以这样读：<b>${text}</b></div><button class="btn btn-primary" onclick="closeM();speak('${jsStr(text)}',0.9)">再听一遍标准发音</button>`);};
  r.onerror=()=>toast('没听清也没关系，跟着读三遍就算完成～');
  r.start();
}

/* ============ 语音对话：说英文直接聊 · 说中文自动补词 ============ */
const SR_API=window.SpeechRecognition||window.webkitSpeechRecognition;
let recog=null,recording=false,starting=false,voiceAuto=false,voiceAutoTimer=null,voiceFinal='';
function srSupported(){return !!SR_API;}
function focusKeyboardDictation(){
  const inp=$('chatInput');if(inp)inp.focus();
  toast('点键盘左下角「🎙」开始说，说完点发送 ♥');
}
function micPermissionGuide(){
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>先允许麦克风 ♥</h3><p class="msub">iPhone 需要给这个网页开麦克风，才能录音和小桃说话</p>
    <div class="fline" style="font-size:12px;line-height:1.9"><b>在 Safari 里：</b>点地址栏左侧「Aa / 大小」→「网站设置」→「麦克风」→「允许」，然后刷新页面<br><b>或者：</b>iPhone「设置 → Safari 浏览器 → 麦克风」→ 允许<br><b>如果是在主屏幕图标里打开：</b>先在 Safari 打开本页授权，再回主屏幕使用</div>
    <div class="safe-note" style="margin-top:10px">不想授权也没关系，用 iPhone 键盘自带的 🎙 听写一样能全语音对话，稳定不掉线。</div>
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="closeM();focusKeyboardDictation()">✎ 改用键盘听写</button><button class="btn btn-white btn-sm" onclick="closeM();location.reload()">已授权，刷新重试</button></div>`);
}
function voiceGuide(){
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>用说的和小桃聊 ♥</h3><p class="msub">当前浏览器没开放应用内语音识别，用手机自带听写一样能全语音对话</p>
    <div class="safe-note" style="margin-bottom:12px"><b>iPhone 最稳的做法</b>点下方输入框 → 键盘左下角「麦克风」→ 直接说英文（或说中文，小桃给三档英文）→ 点发送。不用装任何东西，也不受限。</div>
    <div class="fline">① 点输入框，调出键盘<br>② 点键盘上的「🎙 听写」按钮开始说<br>③ 说完点右下角「发送」</div>
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="closeM();focusKeyboardDictation()">好，去说话</button></div>`);
}
function showMicPrompt(){
  const st=$('voiceStatus');
  if(st&&voiceAuto){
    st.style.display='flex';
    st.innerHTML='<span class="wave"><i></i><i></i><i></i></span><button class="mini on" style="border:none;background:transparent;color:inherit;font-weight:700;padding:0" onclick="startRecog()">🎤 点一下继续说</button>';
  }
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
  recording=false;starting=false;voiceFinal='';
  if(!silent)setVoiceUI(false,'');
}
function startRecog(){
  if(!srSupported()){voiceGuide();return false;}
  if(starting||recording)return false;
  stopRecog(true);
  starting=true;
  try{
    const r=new SR_API();
    recog=r;
    r.lang=S.voiceLang||'en-US';
    r.continuous=false;
    r.interimResults=true;
    r.maxAlternatives=1;
    r.onstart=()=>{starting=false;recording=true;setVoiceUI(true,'');};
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
      starting=false;recording=false;setVoiceUI(false,'');
      if(code==='not-allowed'||code==='service-not-allowed'){
        voiceAuto=false;syncVoiceChatBtn();
        toast('需要允许麦克风权限 ♥');
        micPermissionGuide();
        return;
      }
      if(code==='no-speech')toast('没听见声音，再点一次麦克风试试～');
      else if(code==='network')toast('语音识别需要联网，可改用键盘听写');
      else if(code==='audio-capture')toast('没找到麦克风，检查一下设备～');
      else toast('这次没听清，再说一次就好～');
      if(code==='aborted')return;
      if(voiceAuto&&!isIOS)scheduleAutoListen();
      else if(voiceAuto)showMicPrompt();
    };
    r.onend=()=>{
      starting=false;recording=false;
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
      }else if(voiceAuto&&!isIOS)scheduleAutoListen();
      else if(voiceAuto)showMicPrompt();
    };
    r.start();
    return true;
  }catch(e){
    starting=false;recording=false;
    toast('语音启动失败，试试键盘麦克风听写～');voiceGuide();return false;
  }
}
function toggleMic(){if(window.KAIKOU_VISUAL)window.KAIKOU_VISUAL.setTaoMood('listen');if(recording||starting)stopRecog();else startRecog();}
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
    toast(isIOS?'语音对话已开启：小桃说完点「🎤 继续说」就能接着聊 ♥':'免手语音对话已开启：小桃说完会自动听你说 ♥');
    startRecog();
  }else{
    clearTimeout(voiceAutoTimer);stopRecog();
    toast('已切回手动对话');
  }
}
function scheduleAutoListen(){
  if(isIOS){showMicPrompt();return;}
  clearTimeout(voiceAutoTimer);
  if(!voiceAuto||recording)return;
  const mask=$('mask');if(mask&&mask.classList.contains('show'))return;
  voiceAutoTimer=setTimeout(()=>{if(voiceAuto&&!recording)startRecog();},700);
}
function notifySpeakDone(){if(voiceAuto&&!recording){if(isIOS)showMicPrompt();else scheduleAutoListen();}}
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
  if(window.KAIKOU_VISUAL)window.KAIKOU_VISUAL.setTaoMood('cheer');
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
  {name:'今日任务',what:'今天只练一个真实场景，不用自己挑、不用做计划。',out:'一个今天真会用到的场景',act:'去和 AI 演一遍',fn:()=>{go('chat');startScene(todayScenario().id,false);}},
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
  return `<div class="card chunk"><div class="chunk-top"><div><div class="chunk-en">${c[0]}</div><div class="chunk-zh">${c[1]}</div></div>${showTag?`<span class="tag">${c[2]}</span>`:''}</div><div class="chunk-act"><button class="icon-btn" onclick="speak('${jsStr(c[0])}')">♫ 听</button><button class="icon-btn alt" onclick="shadow('${jsStr(c[0])}')">◉ 跟读</button>${S.saved.includes(i)?'<span class="tag pink" style="align-self:center">已收藏</span>':`<button class="icon-btn mint" onclick="S.saved.push(${i});save();renderToday();renderBank();toast('收进句库啦 ♥')">＋ 收藏</button>`}</div></div>`;
}
function renderToday(){
  renderPhase();renderSteps();renderMyWordCount();renderMyWordsBox();
  $('todayChunks').innerHTML=todayChunks().map(i=>chunkCard(i)).join('');
}
renderToday();


/* ============ 意图接话引擎：小桃真的在听 ============ */
const NOUNS=['coffee','latte','tea','water','menu','bill','table','room','key','passport','towel','wifi','breakfast','taxi','train','flight','ticket','bag','luggage','map','gate','meeting','email','file','plan','draft','report','data','update','sandwich','salad','noodles'];
let freeMode=false;
let chatCtx={thing:'',time:'',num:'',lastIntent:'',turn:0,topic:0,used:{}};
function extractSlots(text){
  const low=' '+text.toLowerCase()+' ';
  let fresh=false;
  const tm=low.match(/\b(\d{1,2})\s*to\s*(\d{1,2})\b/)||low.match(/\b(\d{1,2}:\d{2})\b/)||low.match(/\b(\d{1,2})\s*(?:am|pm)\b/)||low.match(/\bat\s+(\d{1,2})\b/);
  if(tm){const t=(tm[2]?tm[1]+' to '+tm[2]:tm[1]).replace(':',' ');if(t!==chatCtx.time){chatCtx.time=t;fresh=true;}}
  const nm=low.match(/\b(\d{1,4})\b/);
  if(nm){const n=numWords(nm[1]);if(n!==chatCtx.num){chatCtx.num=n;fresh=true;}}
  const found=NOUNS.find(n=>low.includes(n));
  if(found&&found!==chatCtx.thing){chatCtx.thing=found;fresh=true;}
  const pm=text.match(/(?:i'd like|i would like|i want|can i have|could i have|could i get|please give me|i need)\s+([a-z ,'-]{2,28})/i);
  if(pm){const ph=pm[1].replace(/\s*(please|thanks|thank you|at|around|for|on|in|to|tomorrow|today)\b.*$/i,'').trim();if(ph.length>1&&ph!==chatCtx.thing){chatCtx.thing=ph;fresh=true;}}
  return fresh;
}
function detectIntent(text){
  const low=' '+text.toLowerCase().replace(/[’']/g,"'").replace(/[.,!?;:]/g,' ')+' ';
  let best={id:'fallback',score:0},generic={id:'fallback',score:0};
  (D.intents||[]).forEach(it=>{
    let sc=0;
    it.k.forEach(k=>{if(low.includes(k))sc+=k.length*2+1;});
    if(sc>best.score&&it.id!=='fallback'&&it.id!=='question')best={id:it.id,score:sc};
    if(it.id==='question'&&sc>generic.score)generic={id:'question',score:sc};
  });
  if(best.id==='fallback')return generic.id;
  return best.id;
}
function pickReply(intent){
  const list=D.intents||[];
  const it=list.find(x=>x.id===intent)||list[list.length-1];
  const used=chatCtx.used[intent]||0;
  const r=it.r[used%it.r.length];
  chatCtx.used[intent]=used+1;
  return r;
}
function fillSlots(en,zh){
  const thing=chatCtx.thing||'that';
  const time=chatCtx.time?normalize(chatCtx.time):'three pm';
  const num=chatCtx.num||'twenty';
  return [en.replace(/\{thing\}/g,thing).replace(/\{time\}/g,time).replace(/\{num\}/g,num),
          zh.replace(/\{thing\}/g,thing).replace(/\{time\}/g,chatCtx.time||'三点').replace(/\{num\}/g,chatCtx.num||'二十')];
}
function replyTo(text){
  const fresh=extractSlots(text);
  const intent=detectIntent(text);
  const pair=fillSlots(...pickReply(intent));
  let en=pair[0],zh=pair[1];
  chatCtx.lastIntent=intent;chatCtx.turn++;
  if(fresh&&chatCtx.thing&&!en.includes(chatCtx.thing)){
    en+=' So, '+chatCtx.thing+' — did I get that right?';
    zh+=' 我记的是「'+chatCtx.thing+'」，对吗？';
  }
  return {en,zh,intent};
}

/* ============ 场景感知接话：接得住，但不脱离角色与业务 ============ */
const BACKCHANNEL_RE=/^(yes|yeah|yep|sure|ok|okay|great|perfect|alright|no|nope|thanks|thank you|sorry|please|really|me too|same|hi|hello|hey)$/i;
const STOP_WORDS=new Set(['the','a','an','is','are','to','for','of','in','on','at','it','this','that','i','you','we','my','your','me','please','thank','thanks','have','has','do','does','can','could','would','will','be','and','or','not','with','some','any','yes','no','ok','okay','hi','hello','good','morning','evening','afternoon','here','go','get','one','two','now','about','from','so','just','very','much','all','right','how','what','where','when','which','who','there','their','they','them','she','he','his','her','our','us','am','was','were','been','but','if','out','up','down']);
function cleanWords(t){
  return (normalize(t||'').toLowerCase().match(/[a-z']{3,}/g)||[]).filter(w=>!STOP_WORDS.has(w)).map(w=>w.replace(/'s$/,''));
}
function sceneVocab(sc){
  let txt=sc.turns.map(t=>t[0]+' '+t[2]).join(' ')+' '+sc.natural.join(' ');
  (sc.altPaths||[]).forEach(p=>p.lines.forEach(l=>{txt+=' '+l[0]+' '+l[1];}));
  return new Set(cleanWords(txt));
}
function sceneMatch(sc,val){
  const v=sceneVocab(sc),ws=cleanWords(val);
  let hit=0;
  for(const w of ws){
    if(v.has(w)||v.has(w.replace(/s$/,''))||v.has(w.replace(/ing$/,''))||v.has(w.replace(/ed$/,'')))hit++;
    else if(w.length>5){for(const x of v){if(x.length>5&&x.slice(0,5)===w.slice(0,5)){hit++;break;}}}
  }
  return hit;
}
function closingTurn(sc){
  const focus=(D.sceneFocus||{})[sc.id]||{en:'this',zh:'当前事项'};
  return ['That is everything for your '+focus.en+'. Is there anything else I can help with?',
          '您的'+focus.zh+'都办妥啦，还需要我帮点别的吗？'];
}
function activeBranch(sc){
  const paths=sc.altPaths||[];
  return paths.find(p=>p.when===chatCtx.branch)||null;
}
function defaultLines(sc){
  const lines=[];
  for(let i=1;i<sc.turns.length;i++)lines.push([sc.turns[i][0],sc.turns[i][1]]);
  lines.push(closingTurn(sc));
  return lines;
}
function sceneLines(sc){
  const br=activeBranch(sc);
  if(!br)return defaultLines(sc);
  const pad=[];for(let i=0;i<(br.at||0);i++)pad.push(null);
  return pad.concat(br.lines);
}
function sceneTotal(sc){return sceneLines(sc).length;}
function aiTurnAt(sc,k){return sceneLines(sc)[k]||closingTurn(sc);}
function lastAiTurn(sc){return chatStep>0?aiTurnAt(sc,chatStep-1):[sc.turns[0][0],sc.turns[0][1]];}
function isNegativeReply(val){
  const low=' '+val.toLowerCase().replace(/[’']/g,"'")+' ';
  if(/no problem|not a problem/i.test(low))return false;
  return /\b(no|nope|not|don't|do not|haven't|have not|without|none|afraid not|not yet)\b/.test(low)||detectIntent(val)==='decline';
}
function checkBranch(sc,val){
  (sc.altPaths||[]).forEach(p=>{
    if(chatStep===p.at){
      if(p.when==='no'&&isNegativeReply(val))chatCtx.branch='no';
      else if(p.when==='yes'&&!isNegativeReply(val))chatCtx.branch='yes';
    }
  });
}
function sceneReply(sc,val){
  checkBranch(sc,val);
  const fresh=extractSlots(val);
  const intent=detectIntent(val);
  const focus=(D.sceneFocus||{})[sc.id]||{en:'this',zh:'当前事项'};
  const back=BACKCHANNEL_RE.test(val.trim().replace(/[.!?]+$/,''));
  const next=aiTurnAt(sc,chatStep);
  if(chatStep+1>=sceneTotal(sc))return {en:next[0],zh:next[1],intent};
  const vocab=sceneVocab(sc);
  const thingWords=cleanWords(chatCtx.thing||'');
  const thingOk=thingWords.length>0&&thingWords.some(w=>vocab.has(w)||vocab.has(w.replace(/s$/,'')));
  const hit=sceneMatch(sc,val);
  const onTopic=hit>0&&(!fresh||!thingWords.length||thingOk);
  let en=next[0],zh=next[1];
  if(!back&&!onTopic){
    en='I hear you! Let us keep to your '+focus.en+' for now. '+next[0];
    zh='我听到啦～我们先把「'+focus.zh+'」办完。'+next[1];
  }else if(!back&&fresh&&chatCtx.time&&cleanWords(chatCtx.time).some(w=>vocab.has(w))){
    en='Noted — '+normalize(chatCtx.time)+'. '+next[0];
    zh='记下了，'+chatCtx.time+'。'+next[1];
  }else if(!back&&fresh&&thingOk&&chatCtx.thing){
    en='Alright — '+chatCtx.thing+'. '+next[0];
    zh='好，'+chatCtx.thing+'。'+next[1];
  }
  return {en,zh,intent};
}


/* ============ 请求裁决：能不能办，当场给明确答复 ============ */
function requestTime(val,fallback){
  const low=' '+val.toLowerCase().replace(/[’']/g,"'")+' ';
  let m=low.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/);
  if(!m)m=low.match(/\b(?:until|till|to)\s+(\d{1,2})(?::(\d{2}))?\b/);
  if(!m)return {hour:14,text:fallback};
  let h=Number(m[1]);
  if(m[3]==='pm'&&h<12)h+=12;
  if(m[3]==='am'&&h===12)h=0;
  const min=m[2]?' '+numWords(m[2]):'';
  return {hour:h,text:numWords(m[1])+min+(m[3]?' '+m[3].toLowerCase():' pm')};
}
function matchRequest(sc,val){
  const low=' '+val.toLowerCase().replace(/[’']/g,"'")+' ';
  const rules=(D.requestRules||[]).filter(r=>(r.scenes||[]).includes(sc.id));
  for(const r of rules){
    if(isNegativeReply(val)&&!r.allowNo)continue;
    if(r.askOnly&&!/\b(do you have|do you offer|what|any|options|choices|can i get|is there)\b|\?/i.test(val))continue;
    if(!r.k.some(k=>low.includes(k)))continue;
    let key='yes',time=r.defaultTime||'';
    if(r.maxHour){
      const t=requestTime(val,r.defaultTime);
      time=t.text;
      if(t.hour>r.maxHour)key='no';
    }
    const en=(r[key+'_en']||r[key]||'').replace(/\{time\}/g,time);
    const zh=(r[key+'Zh']||'').replace(/\{time\}/g,time);
    if(en)return {en,zh};
  }
  return null;
}

function startFreeChat(topicIdx){
  freeMode=true;chatNavToken++;chatStep=0;chatLog=[];$('chatBody').innerHTML='';typing(false);listenStop(false);
  chatCtx={thing:'',time:'',num:'',lastIntent:'',turn:0,topic:0,used:{},branch:null};
  const idx=topicIdx===undefined?Math.floor(Math.random()*D.freeTopics.length):topicIdx%D.freeTopics.length;
  chatCtx.topic=idx;
  const t=D.freeTopics[idx];
  $('chatTitle').textContent='小桃 · 随便聊';
  $('chatSub').textContent='不设剧本 · 你说什么她都接得住';
  if(window.KAIKOU_VISUAL){window.KAIKOU_VISUAL.setTaoMood('listen');window.KAIKOU_VISUAL.syncTheater(null);}
  $('rescueRow').innerHTML=D.rescue.slice(0,4).map(r=>`<button class="rescue" onclick="$('chatInput').value='${jsStr(r)}';sendChat()">${r}</button>`).join('')+
    '<button class="rescue" style="background:var(--pink-pale);color:var(--pink2);border-color:var(--pink-line)" onclick="nextFreeTopic()">↻ 换个话题</button>'+
    `<button class="rescue" style="background:var(--mint-pale);color:#2E9C88;border-color:#CDEEE6" onclick="$('chatInput').value='${jsStr(t.seed[0])}';sendChat()">试着说这句</button>`;
  renderScenes();
  pushMsg('ai',t.open[0],t.open[1],true);
  lastAi=t.open[0];
  toast('随便聊开始啦，说什么都行，小桃不照剧本 ♥');
}
function nextFreeTopic(){startFreeChat(chatCtx.topic+1);}

/* ============ 30 场景演习 ============ */
let sceneFilter='全部',curScene=D.scenarios[0].id,chatStep=0,chatLog=[],lastAi='';
function renderScenes(){
  const cats=['全部','旅行','工作','未完成'];
  $('sceneFilter').innerHTML=cats.map(c=>`<button class="scene-chip ${sceneFilter===c?'active':''}" onclick="sceneFilter='${c}';renderScenes()">${c}</button>`).join('');
  const list=D.scenarios.filter(s=>sceneFilter==='全部'||(sceneFilter==='未完成'?!S.doneScenarios.includes(s.id):s.cat===sceneFilter));
  $('sceneList').innerHTML='<button class="scene-chip '+(freeMode?'active':'')+'" style="'+(freeMode?'':'background:var(--pink-pale);color:var(--pink2);border-color:var(--pink-line)')+'" onclick="startFreeChat()">♥ 随便聊</button>'+list.map(s=>`<button class="scene-chip ${!freeMode&&s.id===curScene?'active':''} ${S.doneScenarios.includes(s.id)?'done':''}" onclick="startScene('${s.id}',true)">${s.icon} ${s.place}</button>`).join('');
  $('sceneProgress').textContent='已练 '+S.doneScenarios.length+' / '+D.scenarios.length;
}
function pushMsg(who,en,zh,showZh){
  chatLog.push({who,en});
  const id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const av=who==='ai'?`<div class="msg-av">${window.KAIKOU_VISUAL?window.KAIKOU_VISUAL.miniTao():'桃'}</div>`:'<div class="msg-av">我</div>';
  if(who==='ai'&&window.KAIKOU_VISUAL)window.KAIKOU_VISUAL.setTaoMood('cheer');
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
  if(window.KAIKOU_VISUAL)window.KAIKOU_VISUAL.setTaoMood(on?'think':'listen');
  if(on)$('chatBody').insertAdjacentHTML('beforeend',`<div id="typingBox" class="msg"><div class="msg-av">${window.KAIKOU_VISUAL?window.KAIKOU_VISUAL.miniTao():'桃'}</div><div class="bubble typing"><i></i><i></i><i></i></div></div>`);
  $('chatBody').scrollTop=$('chatBody').scrollHeight;
}
function startScene(id,autoSpeak){
  freeMode=false;chatNavToken++;chatCtx={thing:'',time:'',num:'',lastIntent:'',turn:0,topic:0,used:{},branch:null};
  curScene=id;chatStep=0;chatLog=[];$('chatBody').innerHTML='';typing(false);listenStop(false);
  const s=D.scenarios.find(x=>x.id===id);
  $('chatTitle').textContent='小桃 · '+s.who+'（'+s.place+'）';
  $('chatSub').textContent='接得住你的话，也办得成这件事';
  if(window.KAIKOU_VISUAL){window.KAIKOU_VISUAL.setTaoMood('listen');window.KAIKOU_VISUAL.syncTheater(s);}
  $('rescueRow').innerHTML=D.rescue.map(r=>`<button class="rescue" onclick="$('chatInput').value='${jsStr(r)}';sendChat()">${r}</button>`).join('');
  renderScenes();
  const first=s.turns[0];
  pushMsg('ai',first[0],first[1],true);lastAi=first[0];
  if(autoSpeak)speak(first[0]);
  toast('已切换到「'+s.place+'」，小桃会接话，也会陪你把事办完 ♥');
}
let chatNavToken=0;
function sendChat(){
  const inp=$('chatInput'),val=inp.value.trim();if(!val)return;
  if(isZh(val)){
    openHelp(val);
    toast('先把中文变成英文，再发给小桃 ♥');
    return;
  }
  inp.value='';pushMsg('me',val);S.spokenTotal=(S.spokenTotal||0)+1;bumpDaily('spoken');save();
  const navToken=++chatNavToken;
  typing(true);
  setTimeout(()=>{
    if(navToken!==chatNavToken)return;
    typing(false);
    if(freeMode){
      const r=replyTo(val);
      pushMsg('ai',r.en,r.zh,false);lastAi=r.en;speak(r.en);
      return;
    }
    const s=D.scenarios.find(x=>x.id===curScene);
    if(/again|slow|repeat|pardon|moment|catch that|write it down/i.test(val)){
      const t=lastAiTurn(s);pushMsg('ai',t[0],t[1],true);lastAi=t[0];speak(t[0],0.76);toast('小桃放慢了语速，再说一遍给你听～');return;
    }
    const req=matchRequest(s,val);
    if(req){pushMsg('ai',req.en,req.zh,true);lastAi=req.en;speak(req.en);return;}
    const intent=detectIntent(val);
    const scriptMode=(intent==='agree'||intent==='thanks'||intent==='sorry'||intent==='repeat')&&BACKCHANNEL_RE.test(val.trim().replace(/[.!?]+$/,''));
    const advance=()=>{
      if(chatStep>=sceneTotal(s)){
        if(!S.doneScenarios.includes(s.id))S.doneScenarios.push(s.id);
        if(s.unlock&&!S.abilities.includes(s.unlock))S.abilities.push(s.unlock);
        bumpDaily('scenarios');
        save();renderToday();renderScenes();renderMap();renderMiniReview();renderGrowth();
        toast('演习完成！解锁能力「'+s.unlock+'」♥ 点「结束」看反馈');
      }
    };
    if(!scriptMode&&chatStep<sceneTotal(s)){
      const r=sceneReply(s,val);
      pushMsg('ai',r.en,r.zh,false);lastAi=r.en;speak(r.en);chatStep++;advance();
      return;
    }
    if(chatStep<sceneTotal(s)){
      checkBranch(s,val);
      const t=aiTurnAt(s,chatStep);
      pushMsg('ai',t[0],t[1],false);lastAi=t[0];speak(t[0]);chatStep++;advance();
    }else{
      const r=sceneReply(s,val);
      pushMsg('ai',r.en,r.zh,false);lastAi=r.en;speak(r.en);
    }
  },520);
}
function captureBetter(mine,better){
  captureWord('更自然的说法：'+mine,better,[simplifyEn(better),better,'Could you say that again, please?']);
  toast('收进词卡，明天会主动回忆一次 ♥');
}
function finishChat(){
  voiceAuto=false;clearTimeout(voiceAutoTimer);stopRecog();syncVoiceChatBtn();
  if(freeMode){
    const said=chatLog.filter(m=>m.who==='me').map(m=>m.en);
    openModal(`<button class="mclose" onclick="closeM()">×</button><h3>聊得很自在 ♥</h3><p class="msub">不设剧本、不打分，你说什么小桃都接住了</p>
      <div class="safe-note" style="margin-bottom:12px"><b>已收 ${(S.myWords||[]).length} 张「我的词卡」</b>卡住时点「这句怎么说」，会自动收词并在明天复现</div>
      <div style="font-size:12px;font-weight:700;margin-bottom:7px">你刚才说出口的 ${said.length} 句</div>
      ${said.length?said.map(x=>`<div class="fline">${esc(x)}</div>`).join(''):'<div class="fline">还没开口，等下试一句就好～</div>'}
      <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="closeM();nextFreeTopic()">↻ 换个话题继续聊</button><button class="btn btn-white btn-sm" onclick="closeM();startScene(todayScenario().id,true)">回到今日场景</button></div>`);
    return;
  }
  const s=D.scenarios.find(x=>x.id===curScene);
  const mine=chatLog.filter(m=>m.who==='me');
  const said=mine.map(m=>m.en);
  const compare=mine.map((m,i)=>{
    const better=(s.natural[Math.min(i,s.natural.length-1)]||s.turns[Math.min(i,s.turns.length-1)][2]||'').trim();
    const norm=t=>t.toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
    const same=better&&norm(better)===norm(m.en);
    return `<div class="compare">
      <div class="mine"><span class="lbl">我说的</span>${esc(m.en)}</div>
      ${same?'<div class="better" style="color:var(--mint)">✓ 和地道说法一致，这句你已经会了！</div>':`<div class="better"><span class="lbl">更自然</span>${esc(better)}</div>`}
      <div class="btn-row"><button class="icon-btn" onclick="speak('${jsStr(m.en)}')">♫ 回听我的</button>${same?'':`<button class="icon-btn alt" onclick="speak('${jsStr(better)}')">♫ 听更自然</button><button class="icon-btn mint" onclick="captureBetter('${jsStr(m.en)}','${jsStr(better)}')">＋ 收进词卡</button>`}</div>
    </div>`;
  }).join('');
  openModal(`<button class="mclose" onclick="closeM()">×</button><h3>演习完成，你真棒 ♥</h3><p class="msub">${s.place} · 小桃全程没有打断你，也没有打一分</p>
    ${window.KAIKOU_VISUAL?window.KAIKOU_VISUAL.celebrateHTML(s):''}
    <div class="safe-note" style="margin-bottom:12px"><b>累计说出口 ${S.spokenTotal||0} 句 · 已收 ${(S.myWords||[]).length} 张词卡</b>下面逐句对照，回听自己说的，再听更自然的版本；不打分，只让你看见进步</div>
    <div style="font-size:12px;font-weight:700;margin-bottom:7px">逐句复盘（${said.length} 句）</div>
    ${said.length?compare:'<div class="fline">还没开口，等下试一句就好～</div>'}
    <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="closeM();startScene('${s.id}',true)">↻ 再演一遍</button><button class="btn btn-white btn-sm" onclick="closeM();go('me')">去主动回忆 ♥</button></div>`);
  if(window.KAIKOU_VISUAL)window.KAIKOU_VISUAL.playCelebrate();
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
function speakItem(k,rate){const c=itemByKey(k);if(c)speak(c.en,rate||0.82);}
let reviewFlipped=false;
function renderReview(){
  const q=dueQueue();
  if(!q.length){$('reviewCard').innerHTML='<div class="empty">今天都复习完啦，去演一个新场景吧 ♥</div>';return;}
  const pos=(S.reviewed%q.length)+1;
  const k=q[S.reviewed%q.length],c=itemByKey(k);
  if(!c){$('reviewCard').innerHTML='<div class="empty">今天都复习完啦 ♥</div>';return;}
  if(!reviewFlipped){
    $('reviewCard').innerHTML=`<span class="tag pink">${c.tag} · 主动回忆 ${pos} / ${q.length}</span>
      <div style="font-size:15px;font-weight:700;margin:10px 0 4px">${esc(c.zh)}</div>
      <div class="recall-hint">先别翻面：看着中文，在心里或出声把英文说出来，再核对 ♥</div>
      <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="reviewFlipped=true;renderReview();renderMiniReview();speakItem(${keyArg(k)},0.82)">说好了，翻面核对 →</button>
      <button class="btn btn-white btn-sm" onclick="speakItem(${keyArg(k)},0.7)">♫ 给点声音提示</button></div>`;
    return;
  }
  $('reviewCard').innerHTML=`<span class="tag pink">${c.tag} · 核对 ${pos} / ${q.length}</span><div class="en">${esc(c.en)}</div><div class="zh">${esc(c.zh)}</div>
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
  S.reviewed++;bumpDaily('reviewed');reviewFlipped=false;save();renderReview();renderMiniReview();
  toast(level==='good'?'太棒了！'+ (interval?interval+' 天后再见':'稍后再见')+' ♥':(level==='hard'?'明天再巩固一次～':'待会儿再来一次～'));
}
function renderMiniReview(){
  const q=dueQueue();
  if(!q.length){$('miniReview').innerHTML='<div class="empty" style="padding:8px">今天复习已清空 ♥</div>';return;}
  const k=q[0],c=itemByKey(k);
  if(!c){$('miniReview').innerHTML='<div class="empty" style="padding:8px">今天复习已清空 ♥</div>';return;}
  $('miniReview').innerHTML=reviewFlipped
    ? `<div style="font-size:12px;font-weight:700">${esc(c.en)}</div><div style="font-size:11px;color:var(--muted)">${esc(c.zh)}</div><div class="btn-row" style="margin-top:8px"><button class="icon-btn" onclick="speak('${jsStr(c.en)}')">♫ 听</button><button class="icon-btn mint" onclick="rateReview(${keyArg(k)},'good')">说得出来</button><button class="icon-btn alt" onclick="rateReview(${keyArg(k)},'hard')">有点卡</button></div>`
    : `<div style="font-size:12px;font-weight:700">先说英文：${esc(c.zh)}</div><div class="btn-row" style="margin-top:8px"><button class="icon-btn mint" onclick="reviewFlipped=true;renderReview();renderMiniReview();speakItem(${keyArg(k)},0.82)">说好了，翻面</button><button class="icon-btn" onclick="speakItem(${keyArg(k)},0.7)">♫ 提示</button></div>`;
}
renderMiniReview();renderReview();

/* ============ AI 邮件 ============ */
let curTopic=S.topic||0;
let writeState={checks:0,lastRaw:'',polished:'',good:false,sent:false};
function renderTopics(){
  $('topicRow').innerHTML=D.emails.map((e,i)=>`<button class="topic ${i===curTopic?'active':''}" onclick="setTopic(${i})">${e.name}</button>`).join('');
}
function renderWriteTask(){
  const e=D.emails[curTopic];
  $('writeTask').innerHTML=`<b>这封信要说的是：</b>${esc(e.draft)}<div style="font-size:11px;color:var(--muted);margin-top:4px">${esc(e.writeHint||'')}${S.writtenTotal?(' · 累计自己写过 '+(S.writtenTotal||0)+' 句'):''}</div>`;
}
function setTopic(i){
  curTopic=i;S.topic=i;save();
  $('draftInput').value=D.emails[i].draft;
  $('writeInput').value='';
  writeState={checks:0,lastRaw:'',polished:'',good:false,sent:false};
  renderWriteTask();
  $('tierArea').innerHTML='<div class="empty">点升级，得到「能懂 / 自然 / 地道」三档表达</div>';
  $('writeFeedback').innerHTML='<div class="empty">先自己写，再让小桃挑 1 处最值得改的地方 ♥</div>';
  $('mailThread').innerHTML='<div class="empty">还没发信哦～ 可以选下面一档，也可以发自己写对的句子</div>';
  $('mailReply').style.display='none';renderTopics();
}
function upgradeDraft(){
  const e=D.emails[curTopic];
  $('tierArea').innerHTML=`<div style="font-size:11px;font-weight:700;color:var(--pink2);margin-bottom:7px">小桃给的 3 档表达（没有红笔批改，只帮你升级）</div>`+
    e.tiers.map((t,i)=>`<div class="tier"><div class="tier-head"><span class="badge ${t.cls}">${t.b}</span><span class="tier-note">${t.note}</span></div><div class="tier-en">${t.en}</div><div class="btn-row" style="margin-top:0"><button class="icon-btn" onclick="speak('${jsStr(t.en)}')">♫ 听</button><button class="btn btn-primary btn-sm" onclick="chooseTier(${i})">选这封「发给 AI」→</button></div></div>`).join('');
}
function mailItem(who,name,body){return `<div class="mail-item ${who==='ai'?'ai':''}"><div class="meta"><b>${name}</b> · ${who==='ai'?'AI 语伴模拟':'我发给 AI'}</div>${body}</div>`;}
function openMailThread(firstMe,aiReply){
  const e=D.emails[curTopic];
  $('mailThread').innerHTML=mailItem('me','To: AI 语伴',firstMe)+mailItem('ai','From: AI 语伴',aiReply);
  $('mailQuick').innerHTML=e.quick.map(q=>`<button class="rescue" onclick="$('mailReplyInput').value='${jsStr(q)}';sendMailReply()">${q}</button>`).join('');
  $('mailReply').style.display='block';
}
function chooseTier(i){
  const e=D.emails[curTopic],t=e.tiers[i];
  openMailThread(t.en,t.reply);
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

/* ============ 真正练写：自己写 → 只改 1 处 → 再写一遍 → 发给 AI ============ */
function normEn(s){return String(s||'').replace(/\s+/g,' ').trim().toLowerCase().replace(/[.!?,;:]+$/g,'');}
function reviewWriting(raw,e){
  const s=String(raw||'').trim();
  if(/[\u4e00-\u9fa5]/.test(s))return {level:'issue',praise:'动笔了就是进步 ♥',issue:'**这句里还有中文**：卡住的地方点「✎ 给个开头」，先用英文试一句',polish:'',starter:e.starter};
  if(!/[A-Za-z]/.test(s))return {level:'empty',issue:'先写一句英文吧～ 哪怕只写 Hi Tom 也算开始',starter:e.starter};
  const norm=normEn(s);
  if((e.tiers||[]).some(t=>normEn(t.en)===norm))return {level:'issue',praise:'这句写得挺顺！',issue:'**这是范文原句哦**：试着换成你自己的词，哪怕只改一两个词也算你自己写的',polish:'',starter:e.starter};
  let fix=s,rule=null;
  const rules=[
    {re:/\b(i|we|you|they)\s+is\b/i,title:'主谓没对上',desc:'I / we / you / they 后面要用 am 或 are，不用 is',fn:x=>x.replace(/\bi\s+is\b/i,'I am').replace(/\b(we|you|they)\s+is\b/gi,'$1 are')},
    {re:/\b(he|she|it)\s+are\b/i,title:'主谓没对上',desc:'he / she / it 后面要用 is，不用 are',fn:x=>x.replace(/\b(he|she|it)\s+are\b/gi,'$1 is')},
    {re:/\b(i\s+am|i'm)\s+(want|need|like|know|think|have|agree|hope|check|send)\b/i,title:'am 后面不接动词原形',desc:'I am want 是中文直译，直接说 I want 就好',fn:x=>x.replace(/\bi\s+am\s+/i,'I ').replace(/\bi'm\s+/i,'I ')},
    {re:/\bvery\s+(like|want|need|hope|agree|know|think|help|check|send|work|meet)\b/i,title:'very 不能修饰动词',desc:'very 放在形容词前，或把 very much 放句尾',fn:x=>x.replace(/\bi\s+very\s+([a-z]+)([^.!?]*)/i,(m,v,tail)=>'I '+v+tail+' very much')},
    {re:/\bto\s+(booking|checking|sending|meeting|having|visiting|reviewing|working)\b/i,title:'to 后面接动词原形',desc:'to 后面不加 -ing，直接说 to book / to check',fn:x=>x.replace(/\bto\s+(\w+)ing\b/gi,'to $1')},
    {re:/\b(two|three|four|five|six|seven|\d+)\s+(night|day|room|ticket|person|week|hour|minute)\b/i,title:'复数忘了加 s',desc:'数字大于 1 时，后面的名词要加 s',fn:x=>x.replace(/\b(two|three|four|five|six|seven|\d+)\s+(night|day|room|ticket|person|week|hour|minute)\b/gi,'$1 $2s')},
    {re:/^\s*(want|need|like|have|hope|would like)\b/i,title:'句子缺了主语',desc:'英文句子前面要有 I / We / You，不能只说动词',fn:x=>'I '+x.charAt(0).toLowerCase()+x.slice(1)}
  ];
  for(const r of rules){if(r.re.test(fix)){rule=r;fix=r.fn(fix);break;}}
  if(!rule&&!/^[A-Z]/.test(fix)){rule={title:'句首忘大写',desc:'英文句子第一个字母要大写'};fix=fix.charAt(0).toUpperCase()+fix.slice(1);}
  if(rule)return {level:'issue',praise:'你写出来了，这一步最不容易 ♥',issue:'**'+rule.title+'**：'+rule.desc,polish:fix,why:'只改这一处，其余都是你的原句'};
  const missing=(e.writeKeys||[]).filter(k=>!k.re.test(s));
  if(missing.length){
    const k=missing[0];
    const pol=/[.!?]$/.test(s)?s+' '+k.add:s+'. '+k.add;
    return {level:'issue',praise:'语法没问题，写得挺顺 ♥',issue:'**还差 1 条关键信息**：'+k.tip,polish:pol,why:'只补这一条，其余保持你原来的写法'};
  }
  let pol=s.replace(/[.!?]+$/,'');
  pol+=/^(could|can|would|do|does|are|is|will|shall|have|has)\b/i.test(pol)?'?':'.';
  return {level:'great',praise:'这一句写得又清楚又自然，真的可以发出去了 ♥',issue:'',polish:pol,why:'我只帮你补了句末标点，内容全是你自己写的'};
}
function renderWritingFeedback(r){
  const fb=$('writeFeedback');
  let h='<div class="write-fb">';
  h+=`<div class="ok">${esc(r.praise||'写出来了 ♥')}</div>`;
  if(r.issue)h+=`<div class="issue"><b>小桃只看 1 处：</b>${esc(r.issue).replace(/&lt;b&gt;/g,'<b>').replace(/&lt;\/b&gt;/g,'</b>')}</div>`;
  if(r.polish)h+=`<div class="polish"><small>${esc(r.why||'最小改动版')}</small>${esc(r.polish)}</div>`+
    `<div class="btn-row"><button class="icon-btn" onclick="speak('${jsStr(r.polish)}')">♫ 听润色版</button>`+
    `<button class="icon-btn alt" onclick="captureBetter($('writeInput').value,writeState.polished)">＋ 收进词卡</button></div>`;
  if(r.starter)h+=`<div class="starter">开头可以借一句：${esc(r.starter)} …</div>`;
  h+='<div class="btn-row">';
  if(r.level==='great')h+=`<button class="btn btn-primary btn-sm" onclick="sendOwnWriting()">➤ 把我写的发给 AI</button>`;
  else h+=`<button class="btn btn-primary btn-sm" onclick="rewriteAgain()">✎ 再写一遍</button>`;
  h+=`<button class="btn btn-white btn-sm" onclick="checkWriting()">🔍 再看 1 处</button></div></div>`;
  fb.innerHTML=h;
}
function checkWriting(){
  const raw=$('writeInput').value.trim(),e=D.emails[curTopic];
  const r=reviewWriting(raw,e);
  writeState.checks++;writeState.lastRaw=raw;writeState.polished=r.polish||'';writeState.good=r.level==='great';
  S.writtenTotal=(S.writtenTotal||0)+1;bumpDaily('written');save();renderWriteTask();
  renderWritingFeedback(r);
  if(r.level==='great')toast('写对了！点「把我写的发给 AI」试试 ♥');
}
function showWriteStarter(){
  const e=D.emails[curTopic],inp=$('writeInput');
  if(!inp.value.trim())inp.value=e.starter+' ';
  $('writeFeedback').innerHTML=`<div class="write-fb"><div class="starter">给你一个开头，后面用你自己的词接下去：${esc(e.starter)} …</div><div class="ok" style="font-weight:400;margin-top:6px">${esc(e.writeHint||'')}</div></div>`;
  inp.focus();
}
function readWriting(){const v=$('writeInput').value.trim();if(!/[A-Za-z]/.test(v)){toast('先用英文写一句，再读给我听哦～');return;}speak(v);}
function rewriteAgain(){
  $('writeInput').value='';
  $('writeFeedback').innerHTML=`<div class="write-fb"><div class="ok">好，把刚才那 1 处改掉，再写一遍 ♥</div><div class="starter">${esc(D.emails[curTopic].writeHint||'')} · 开头可用：${esc(D.emails[curTopic].starter)} …</div></div>`;
  $('writeInput').focus();
}
function sendOwnWriting(){
  if(!writeState.polished)return;
  const e=D.emails[curTopic],mine=writeState.polished;
  openMailThread(mine,e.tiers[1].reply);
  writeState.sent=true;
  if(!S.abilities.includes('写清楚一封邮件')){S.abilities.push('写清楚一封邮件');save();renderMap();}
  toast('这封是你自己写的，小桃收到并回信啦 ♥');
  speak(e.tiers[1].reply);
}
setTopic(curTopic);

/* ============ 能力地图与句库 ============ */
function renderMap(){
  const n=S.abilities.length;
  $('mapCount').textContent=n+' / '+D.abilities.length;
  $('abilityCount').textContent=n;
  $('abilityBar').style.width=Math.round(n/D.abilities.length*100)+'%';
  $('abilityGrid').innerHTML=D.abilities.map(a=>`<div class="card ability ${S.abilities.includes(a.t)?'':'locked'}" onclick="toast('${jsStr(S.abilities.includes(a.t)?'已点亮：'+a.t:'在场景演习里完成对应任务，就会点亮这项能力 ♥')}')"><div class="ability-top"><span class="tag ${a.cat==='工作'?'lav':(a.cat==='基础'?'butter':'pink')}">${a.cat}</span><span class="check">${S.abilities.includes(a.t)?'✓':'·'}</span></div><b>${a.t}</b><small>${a.d}</small></div>`).join('');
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
    ${D.chunks.slice(0,3).map(c=>`<div class="fline">${c[1]}<b>${c[0]}</b><button class="icon-btn" style="margin-top:6px" onclick="speak('${jsStr(c[0])}')">♫ 听我读</button></div>`).join('')}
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
  r.onload=()=>{
    try{
      const o=JSON.parse(r.result);
      if(!o||typeof o!=='object'||Array.isArray(o))throw 0;
      const base=load(),safe={};
      for(const k of Object.keys(base))if(o[k]!==undefined)safe[k]=o[k];
      ['doneScenarios','abilities','saved','myWords'].forEach(k=>{if(!Array.isArray(safe[k]))delete safe[k];});
      ['srs','daily'].forEach(k=>{if(safe[k]&&(typeof safe[k]!=='object'||Array.isArray(safe[k])))delete safe[k];});
      if(safe.daily)for(const [d,v] of Object.entries(safe.daily))if(!v||typeof v!=='object')delete safe.daily[d];
      S=Object.assign(base,safe);
      if(S.date!==todayStr()){S.date=todayStr();S.doneSteps=[];S.reviewed=0;}
      save();location.reload();
    }catch(err){toast('备份文件格式不对哦');}
  };
  r.readAsText(f);
}
/* ============ 每日成长曲线 ============ */
function bumpDaily(field){
  S.daily=S.daily||{};
  const d=todayStr(),row=S.daily[d]||(S.daily[d]={spoken:0,written:0,scenarios:0,reviewed:0});
  row[field]=(row[field]||0)+1;
  renderGrowth();
}
function growthDays(n=14){
  const out=[],base=new Date();
  for(let i=n-1;i>=0;i--){
    const d=new Date(base.getFullYear(),base.getMonth(),base.getDate()-i);
    const key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
    const row=(S.daily||{})[key]||{};
    out.push({key,day:d.getDate(),spoken:row.spoken||0,written:row.written||0,scenarios:row.scenarios||0,reviewed:row.reviewed||0});
  }
  return out;
}
function renderGrowth(){
  const box=$('growthCard');if(!box)return;
  const days=growthDays(14),max=Math.max(1,...days.map(d=>d.spoken));
  const totals=days.reduce((a,d)=>({spoken:a.spoken+d.spoken,written:a.written+d.written,scenarios:a.scenarios+d.scenarios,reviewed:a.reviewed+d.reviewed}),{spoken:0,written:0,scenarios:0,reviewed:0});
  const W=320,H=104,left=8,right=8,top=12,bottom=24,step=(W-left-right)/days.length,bw=Math.max(6,step-6);
  const chart=days.map((d,i)=>{
    const x=left+i*step+(step-bw)/2;
    const h=d.spoken?Math.max(5,Math.round((H-top-bottom)*d.spoken/max)):2;
    const y=H-bottom-h;
    const isToday=i===days.length-1;
    return `<rect x="${x.toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="${h}" rx="3" fill="${d.spoken?(isToday?'var(--pink2)':'var(--pink)'):'var(--line)'}"/>`+
      (d.spoken?`<text x="${(x+bw/2).toFixed(1)}" y="${y-3}" text-anchor="middle" font-size="8" fill="var(--pink2)" font-weight="700">${d.spoken}</text>`:'')+
      (i%2===0||isToday?`<text x="${(x+bw/2).toFixed(1)}" y="${H-7}" text-anchor="middle" font-size="8" fill="var(--muted)">${d.day}</text>`:'');
  }).join('');
  box.innerHTML=`<div style="display:flex;gap:10px;flex-wrap:wrap;font-size:11px;color:var(--muted);margin-bottom:9px">
      <span>近 14 天开口 <b style="color:var(--pink2)">${totals.spoken}</b> 句</span>
      <span>自己写 <b style="color:var(--pink2)">${totals.written}</b> 句</span>
      <span>完成 <b style="color:var(--pink2)">${totals.scenarios}</b> 个场景</span>
      <span>复习 <b style="color:var(--pink2)">${totals.reviewed}</b> 次</span></div>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="近 14 天每日开口句数">
      <line x1="${left}" y1="${H-bottom}" x2="${W-right}" y2="${H-bottom}" stroke="var(--line)" stroke-width="1"/>
      ${chart}</svg>
    <div style="font-size:11px;color:var(--muted);margin-top:6px">${totals.spoken?'每根柱子是你当天真正说出口的句数，断一天也不会清零 ♥':'今天开第一次口，这条曲线就开始长啦 ♥'}</div>`;
}
/* ============ 听力材料库与磨耳朵连播 ============ */
function listenSpeak(text,rate,done){
  const my=++listenSpeakToken;
  const clean=normalize(text||'');
  const fin=(()=>{let f=false;return()=>{if(f||my!==listenSpeakToken)return;f=true;done();};})();
  if(!clean||!/[A-Za-z]/.test(clean)){fin();return;}
  if(S.voiceMode!=='cloud'||!('Audio' in window)){
    if(!('speechSynthesis' in window)){fin();return;}
    try{
      window.speechSynthesis.cancel();
      const u=makeUtterance(clean,rate);
      let started=false,finished=false,retried=false;
      const finOnce=()=>{if(finished)return;finished=true;fin();};
      u.onstart=()=>{started=true;};
      u.onend=finOnce;u.onerror=finOnce;
      window.speechSynthesis.speak(u);
      setTimeout(()=>{
        if(finished||started||retried)return;
        if(window.speechSynthesis.speaking||window.speechSynthesis.pending)return;
        retried=true;
        try{const u2=makeUtterance(clean,rate);u2.onend=finOnce;u2.onerror=finOnce;window.speechSynthesis.speak(u2);}catch(e){finOnce();}
      },900);
    }catch(e){fin();}
    return;
  }
  const urls=[
    'https://fanyi.baidu.com/gettts?lan=en&text='+encodeURIComponent(clean)+'&spd='+(rate<0.85?2:3)+'&source=web',
    'https://dict.youdao.com/dictvoice?audio='+encodeURIComponent(clean)+'&type=2'
  ];
  // iOS 只放行「首次手势里播放过的那个 Audio 元素」，新 new Audio() 在定时器里会被自动播放策略拦截
  const a=isIOS?cloudAudio:new Audio();
  if(a!==cloudAudio){a.setAttribute('playsinline','');a.referrerPolicy='no-referrer';a.preload='auto';}
  else a.pause();
  listenAudio=a;
  const tryUrl=i=>{
    if(my!==listenSpeakToken)return;
    if(i>=urls.length){
      if('speechSynthesis' in window){try{const u=makeUtterance(clean,rate);u.onend=fin;u.onerror=fin;window.speechSynthesis.speak(u);}catch(e){fin();}}
      else fin();
      return;
    }
    let settled=false,startedPlay=false;
    const fail=()=>{if(settled||startedPlay||my!==listenSpeakToken)return;settled=true;clearTimeout(t);tryUrl(i+1);};
    const ok=()=>{if(settled||my!==listenSpeakToken)return;settled=true;clearTimeout(t);fin();};
    const t=setTimeout(fail,15000);
    a.onerror=fail;a.onended=ok;
    a.onplaying=()=>{startedPlay=true;clearTimeout(t);setTimeout(ok,30000);};
    a.src=urls[i];a.load();
    a.play().catch(fail);
  };
  tryUrl(0);
}
function listenStop(rerender=true){
  listenSpeakToken++;
  listenState.playing=false;listenState.idx=0;listenState.token++;
  clearTimeout(listenState.timer);
  try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){}
  try{cloudAudio.pause();}catch(e){}
  try{if(listenAudio){listenAudio.pause();listenAudio.onended=null;listenAudio.onerror=null;listenAudio.onplaying=null;listenAudio=null;}}catch(e){}
  if(rerender)renderListen();
}
function listenPlay(items,title,rate=listenState.rate||0.92,blind=false){
  listenStop(false);
  const token=listenState.token+1;
  listenState={items,title,rate,blind,idx:0,playing:true,token,timer:null};
  renderListen();
  const finishedSteps=new Set();
  const step=()=>{
    if(!listenState.playing||listenState.token!==token)return;
    const cur=listenState.idx;
    if(finishedSteps.has(cur))return;
    if(cur>=items.length){
      listenState.playing=false;listenState.idx=0;renderListen();
      toast('这一组听完啦，再听一遍会更顺 ♥');return;
    }
    renderListen();
    listenSpeak(items[cur],listenState.rate,()=>{
      if(!listenState.playing||listenState.token!==token||finishedSteps.has(cur))return;
      finishedSteps.add(cur);
      listenState.idx=cur+1;
      listenState.timer=setTimeout(step,300);
    });
  };
  step();
}
function dailyListenItems(){
  const sc=todayScenario(),items=[];
  sc.turns.forEach(t=>{items.push(t[0]);items.push(t[2]);});
  todayChunks().forEach(i=>items.push(D.chunks[i][0]));
  items.push(typeof D.rescue[0]==='string'?D.rescue[0]:D.rescue[0][0]);
  return items;
}
function startDailyListen(){
  listenTab='今日磨耳朵';
  listenPlay(dailyListenItems(),'今日磨耳朵 · '+todayScenario().place,0.92,false);
}
function sceneListenItems(id){
  const sc=D.scenarios.find(x=>x.id===id),a=[];
  sc.turns.forEach(t=>{a.push(t[0]);a.push(t[2]);});
  return a;
}
function listenGroup(tab){
  if(tab==='对话')return D.scenarios.map(s=>({id:s.id,title:s.icon+' '+s.place,sub:s.who+' · '+s.turns.length+' 轮',items:sceneListenItems(s.id)}));
  if(tab==='短文')return (D.listens||[]).map(l=>({id:l.id,title:l.title,sub:l.level+' · '+l.en.length+' 句',items:l.en,zh:l.zh,words:l.words}));
  if(tab==='文章')return (D.articles||[]).map(a=>({id:a.id,lv:a.lv,title:a.title,sub:a.lv+' · 约 '+a.words+' 词',
    items:a.en.match(/[^.!?]+[.!?]+/g)||[a.en],full:a.en,zh:a.zh,words:a.key}));
  if(tab==='语块')return [...new Set(D.chunks.map(c=>c[2]))].map(tag=>({id:'c_'+tag,title:tag,sub:D.chunks.filter(c=>c[2]===tag).length+' 句',items:D.chunks.filter(c=>c[2]===tag).map(c=>c[0])}));
  if(tab==='邮件')return D.emails.map((e,i)=>({id:'m'+i,title:e.name,sub:'3 档范文',items:e.tiers.map(t=>t.en)}));
  return [];
}
function listenSpeakAt(tab,id,i){
  const g=(id==='今日'||!id)?{items:dailyListenItems()}:listenGroup(tab).find(x=>x.id===id);
  if(g&&g.items[i])speak(g.items[i],0.88);
}
function renderListen(){
  if(!$('listenTabs'))return;
  const tabs=['今日磨耳朵','对话','短文','文章','语块','邮件'];
  $('listenTabs').innerHTML=tabs.map(t=>`<button class="scene-chip ${listenTab===t?'active':''}" onclick="listenTab='${t}';listenOpenId='';renderListen()">${t}</button>`).join('');
  if($('listenStat'))$('listenStat').textContent='30 段对话 · 12 篇短文 · 16 篇阶梯文章 · 150 语块';
  const pl=$('listenPlayer');
  if(pl){
    const cur=listenState.items[listenState.idx]||'';
    pl.innerHTML=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="font-size:13px;flex:1">${esc(listenState.title||'♫ 先点一段开始听')}</b>
      <button class="icon-btn" onclick="listenState.rate=listenState.rate<0.85?0.92:0.78;renderListen();toast('已切到'+(listenState.rate<0.85?'慢速':'常速')+' ♥')">${listenState.rate<0.85?'🐢 慢速':'♫ 常速'}</button>
      <button class="icon-btn" onclick="listenBlind=!listenBlind;renderListen()">${listenBlind?'👁 盲听中':'👁 盲听'}</button></div>
      ${listenState.playing?`<div style="font-size:12px;color:var(--pink2);font-weight:700;line-height:1.5;margin-bottom:8px">正在听 ${listenState.idx+1} / ${listenState.items.length}${listenBlind?'':(cur?'：'+esc(cur):'')}</div>`:''}
      <div class="btn-row" style="margin-top:0">
        <button class="btn btn-primary btn-sm" onclick="listenPlay(listenState.items.length?listenState.items:dailyListenItems(),listenState.title||'今日磨耳朵',listenState.rate,listenBlind)">▶ ${listenState.playing?'从头重播':'连播'}</button>
        <button class="btn btn-white btn-sm" onclick="listenStop()">■ 停止</button>
        <button class="btn btn-soft btn-sm" onclick="startDailyListen()">♫ 今日磨耳朵</button>
      </div>`;
  }
  const list=$('listenList');if(!list)return;
  if(listenTab==='今日磨耳朵'){
    const sc=todayScenario(),items=dailyListenItems();
    list.innerHTML=`<div class="card" style="padding:13px 14px">
      <div style="font-size:13px;font-weight:700;margin-bottom:5px">今日材料 · ${sc.place}</div>
      <div style="font-size:11px;color:var(--muted);line-height:1.6">完整对话 ${sc.turns.length*2} 句 ＋ 今日 5 个语块 ＋ 1 句救命句，共 ${items.length} 句，约 1 分钟</div>
      <div class="btn-row"><button class="btn btn-primary btn-sm" onclick="listenPlay(dailyListenItems(),'今日磨耳朵 · '+todayScenario().place,0.92,false)">♫ 连播一遍</button>
      <button class="btn btn-white btn-sm" onclick="listenPlay(dailyListenItems(),'今日磨耳朵 · 慢速',0.78,false)">🐢 慢速连播</button></div>
      <div style="font-size:11px;color:var(--muted);margin-top:9px">先不看文字，纯听；第二遍再点开逐句对照 ♥</div>
      <div style="margin-top:10px">${items.map((x,i)=>`<div class="fline" style="margin-bottom:5px"><span class="lbl">${i+1}</span>${listenBlind?'••••••••':esc(x)} <button class="icon-btn" style="padding:2px 7px" onclick="listenSpeakAt('今日','',${i})">♫</button></div>`).join('')}</div>
    </div>`;
    return;
  }
  if(listenTab==='文章'){
    const groups=listenGroup('文章');
    list.innerHTML=(D.articleLevels||[]).map(L=>{
      const cards=groups.filter(g=>g.lv===L.lv).map(g=>{
        const open=listenOpenId===g.id;
        return `<div class="card" style="padding:12px 13px;margin-bottom:9px">
          <div style="display:flex;align-items:center;gap:8px"><b style="font-size:13px;flex:1">${esc(g.title)}</b><span style="font-size:10px;color:var(--muted)">${esc(g.sub)}</span></div>
          <div class="btn-row" style="margin-top:8px">
            <button class="btn btn-primary btn-sm" onclick="listenPlay(listenGroup('文章').find(x=>x.id==='${g.id}').items,'${jsStr(g.title)}',0.92,listenBlind)">♫ 整段连播</button>
            <button class="btn btn-white btn-sm" onclick="listenPlay(listenGroup('文章').find(x=>x.id==='${g.id}').items,'${jsStr(g.title)} · 慢速',0.78,listenBlind)">🐢 慢速</button>
            <button class="icon-btn" onclick="listenOpenId=listenOpenId==='${g.id}'?'':'${g.id}';renderListen()">${open?'收起':'看全文'}</button>
          </div>
          ${open?`<div style="margin-top:10px">
            ${listenBlind?'<div class="fline" style="color:var(--muted)">盲听中：先纯听，再关闭盲听看全文 ♥</div>':`<div class="fline" style="line-height:1.75;font-size:12px">${esc(g.full)}</div>`}
            <div style="font-size:11px;font-weight:700;color:var(--pink2);margin:9px 0 5px">逐句听 / 跟读</div>
            ${g.items.map((x,i)=>`<div class="fline" style="margin-bottom:5px">${listenBlind?'••••••••':esc(x)} <button class="icon-btn" style="padding:2px 7px" onclick="listenSpeakAt('文章','${g.id}',${i})">♫</button>${listenBlind?'':`<button class="icon-btn alt" style="padding:2px 7px" onclick="shadow(listenGroup('文章').find(y=>y.id==='${g.id}').items[${i}])">◉</button>`}</div>`).join('')}
            <div class="safe-note" style="margin-top:8px">${esc(g.zh)}</div>
            ${g.words?`<div style="font-size:11px;color:var(--pink2);font-weight:700;margin-top:8px">重点语块：${g.words.map(esc).join(' · ')}</div>`:''}
          </div>`:''}
        </div>`;
      }).join('');
      return `<div class="sec" style="margin:14px 0 8px"><h3><span class="heart">♥</span> ${L.lv} · ${L.name}</h3><small>${L.goal}</small></div>${cards}`;
    }).join('');
    return;
  }
  const groups=listenGroup(listenTab);
  list.innerHTML=groups.map(g=>{
    const open=listenOpenId===g.id;
    return `<div class="card" style="padding:12px 13px;margin-bottom:9px">
      <div style="display:flex;align-items:center;gap:8px"><b style="font-size:13px;flex:1">${esc(g.title)}</b><span style="font-size:10px;color:var(--muted)">${esc(g.sub)}</span></div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-primary btn-sm" onclick="listenPlay(listenGroup(listenTab).find(x=>x.id==='${g.id}').items,'${jsStr(g.title)}',0.92,listenBlind)">♫ 连播</button>
        <button class="btn btn-white btn-sm" onclick="listenPlay(listenGroup(listenTab).find(x=>x.id==='${g.id}').items,'${jsStr(g.title)} · 慢速',0.78,listenBlind)">🐢 慢速</button>
        <button class="icon-btn" onclick="listenOpenId=listenOpenId==='${g.id}'?'':'${g.id}';renderListen()">${open?'收起':'逐句'}</button>
      </div>
      ${open?`<div style="margin-top:10px">${g.items.map((x,i)=>`<div class="fline" style="margin-bottom:5px">${listenBlind?'••••••••':esc(x)} <button class="icon-btn" style="padding:2px 7px" onclick="listenSpeakAt(listenTab,'${g.id}',${i})">♫</button>${listenBlind?'':`<button class="icon-btn alt" style="padding:2px 7px" onclick="shadow(listenGroup(listenTab).find(y=>y.id==='${g.id}').items[${i}])">◉</button>`}</div>`).join('')}
        ${g.zh?`<div class="safe-note" style="margin-top:8px">${esc(g.zh)}</div>`:''}
        ${g.words?`<div style="font-size:11px;color:var(--pink2);font-weight:700;margin-top:8px">重点语块：${g.words.map(esc).join(' · ')}</div>`:''}</div>`:''}
    </div>`;
  }).join('');
}
renderListen();renderGrowth();
if(window.KAIKOU_VISUAL)window.KAIKOU_VISUAL.initVisual();
loadVoices();initVoiceUI();
if('speechSynthesis' in window){window.speechSynthesis.addEventListener('voiceschanged',loadVoices);setTimeout(loadVoices,1200);}
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));}
