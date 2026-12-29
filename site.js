'use strict';
const $=id=>document.getElementById(id);
const all=sel=>Array.from(document.querySelectorAll(sel));
const svg=name=>'<svg class="icon" aria-hidden="true"><use href="#'+name+'"></use></svg>';
const icon={x64:'win',arm:'win',mac:'apple',android:'droid',ios:'apple'};
const devices={x64:'Windows x64',arm:'Windows ARM64',mac:'Mac',android:'Android',ios:'iPhone'};
const platforms=Object.keys(devices);
const t=(ru,en)=>language==='en'?en:ru;
const langUrl=new URLSearchParams(location.search).get('lang');
let language='ru';
try{if((langUrl||localStorage.getItem('holypad.pages.language')||navigator.language).startsWith('en'))language='en'}catch{}
let guide='x64', manual=false, recommended=null;
let musicalKey='G', fret=0, numbers=false, chords=true;
let releaseList=releaseSnapshot, cached=true;
let savedFocus;
function show(title,content,viewer=false){
 const dialog=$('modal');
 if(!dialog.open)savedFocus=document.activeElement;
 dialog.classList.remove('walk-zoom');
 dialog.classList.toggle('viewer',viewer);
 $('modal-title').textContent=title;
 $('modal-content').innerHTML=content;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('close').focus({preventScroll:true});
}
$('close').onclick=()=>$('modal').close();
$('modal').addEventListener('close',()=>savedFocus?.focus({preventScroll:true}));
$('modal').onclick=e=>{
 if(e.target!==$('modal'))return;
 const r=e.target.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();
};
function toggleNav(open){
 $('menu').classList.toggle('open',open);
 $('mobile-nav').setAttribute('aria-expanded',String(open));
 $('mobile-nav').innerHTML=svg(open?'x':'hamburger');
}
$('mobile-nav').onclick=()=>toggleNav(!$('menu').classList.contains('open'));
document.addEventListener('click',ev=>{if(!ev.composedPath().includes($('mobile-nav'))&&$('menu').classList.contains('open'))toggleNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('menu').classList.contains('open')){toggleNav(false);$('mobile-nav').focus()}});

// Only pass the platform, language and release. Payments are hosted on a separate HTTPS page.
function chooseSupport(p){
 if(!platforms.includes(p))return;
 const url=new URL('https://ivankononenko4777507-star.github.io/holypad-site/support.html');
 url.searchParams.set('device',p);
 url.searchParams.set('lang',language);
 url.searchParams.set('v',version(p));
 location.assign(url.href);
}
async function detectDevice(){
 const ua=navigator.userAgent;
 const nav=navigator.userAgentData;
 if(/android/i.test(ua))return 'android';
 if(/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))return 'ios';
 if(/Macintosh|Mac OS X/i.test(ua)||/^Mac/.test(navigator.platform))return 'mac';
 if(!/Windows/i.test(ua))return null;
 try{
  const arch=await nav?.getHighEntropyValues(['architecture','bitness']);
  if(arch?.bitness==='64'&&arch.architecture==='arm')return 'arm';
  if(arch?.bitness==='64'&&arch.architecture==='x86')return 'x64';
 }catch{}
 if(/arm64|aarch64/i.test(ua))return 'arm';
 return /Win64|x64|WOW64/i.test(ua)?'x64':null;
}
function filesize(n){
 const mb=n>=1048576;
 const value=(n/(mb?1048576:1024)).toLocaleString(language,{maximumFractionDigits:mb?1:0});
 return value+' '+(mb?t('МБ','MB'):t('КБ','KB'));
}
// A desktop release can ship without a new APK. Select the newest available package per device.
const desktopBuild={"v":"v1.10.13","files":[["HolyPad.exe",0,13227562,null,"sha256:39df9358ed56a1476d326adc9ae5c264ad935c41ae8f2400f1f74dfe1eb542d2"],["HolyPadArm.exe",0,13395875,null,"sha256:4adb5770b23c160e4089f322a41443bb7929ab73d5430b6981bb6927c2629c8e"],["HolyPad.dmg",0,1837562,null,"sha256:746318899fa448e00a1a22d8387138b2fe60323dd98b9553371eaebc75ca2923"]]};
const mobileBuild={"v":"v1.10.12","files":[["HolyPad-1.10.12.apk",0,267436,null,"sha256:612c5aef4273aa002ae5b7b9699d477488be932224bba498570f1f99ab1c6811"]]};
function packageFor(p){
 const mobile=p==='android'||p==='ios', fallback=mobile?mobileBuild:desktopBuild;
 const current=mobile?releaseList.find(r=>installer('android',r)):releaseList[0];
 return current&&current.v.localeCompare(fallback.v,'en',{numeric:true})>=0?current:fallback;
}
function version(p){return packageFor(p).v.slice(1)}
function installer(p,r=packageFor(p)){
 if(p==='ios')return null;
 const name=p==='mac'?'HolyPad.dmg':p==='android'?'HolyPad-'+r.v.slice(1)+'.apk':p==='arm'?'HolyPadArm.exe':'HolyPad.exe';
 return r.files.find(row=>row[0]===name);
}
function linkLabel(p){
 return p==='ios'?t('Открыть в Safari','Open in Safari')+' '+svg('external'):svg('down')+' '+t('Скачать ','Download ')+(p==='mac'?'DMG':p==='android'?'APK':'EXE');
}
// Preserve the frozen history once even if GitHub returns the former repository.
const originals=new Map(originalReleases.map(r=>[r.v,r]));
// Only these 28 assets received both migration checks (HEAD). GitHub batches
// counter updates. Deduct a pass only when it is visible on the entire batch.
const verifiedAssets=new Set([
 891890635,891890630,891890616,891890620,891890075,891890070,891890065,
 891889599,891889606,891889598,891888906,891888908,891888899,891888352,
 891888367,891888359,891887789,891887791,891887780,891887189,891887187,
 891887192,891886522,891886519,891886509,891885771,891885776,891885769
]);
function discountChecks(rows){
 const tested=rows.flatMap(r=>r.files).filter(f=>verifiedAssets.has(f[3]));
 if(new Set(tested.map(f=>f[3])).size!==verifiedAssets.size)return;
 const checks=Math.min(2,...tested.map(f=>f[1]));
 for(const f of tested)f[1]-=checks;
}
function downloads(p){
 const baseline=originalReleases.reduce((n,r)=>n+(installer(p,r)?.[1]||0),0);
 return releaseList.reduce((sum,r)=>{
  const prior=originals.get(r.v);
  if(prior&&r.id===prior.id)return sum;
  const asset=installer(p,r);
  // Preserve the downloads made before the 1.10.13 x64 packaging fix.
  const priorX64=p==='x64' && r.v==='v1.10.13' && asset && asset[3]!==954557296 ? 1 : 0;
  return sum+priorX64+(asset?.[1]||0);
 },baseline);
}
const legacy=['x64','arm','android'];
const binaries=[...legacy,'mac'];
function applyDownloads(){
 all('[data-version]').forEach(node=>node.textContent=version());
 const total=binaries.reduce((sum,p)=>sum+downloads(p),0);
 $('sum').textContent=total.toLocaleString(language);
 const noun={one:'загрузка',few:'загрузки',many:'загрузок'}[new Intl.PluralRules('ru').select(total)];
 $('sum').nextElementSibling.textContent=t(noun+' с GitHub',(total===1?'download':'downloads')+' on GitHub');
 for(const p of platforms){
  const card=$('card-'+p),link=card.querySelector('.file');
  card.classList.toggle('recommended',recommended===p);
  card.querySelector('.reco').hidden=recommended!==p;
  card.querySelector('.size span').textContent=p==='ios'?t('Веб-версия','Web') : filesize(installer(p)[2]);
  link.onclick=()=>chooseSupport(p);link.innerHTML=linkLabel(p);link.setAttribute('aria-label',link.textContent.trim()+' · '+devices[p]);
  card.querySelector('.guide').onclick=()=>{manual=true;guide=p;install()};
 }
 historyCards();install();
}
$('counts').onclick=()=>show(t('Загрузки с GitHub','GitHub downloads'),
 binaries.map(p=>'<div class="countrow"><span>'+svg(icon[p])+devices[p]+'</span><b>'+downloads(p).toLocaleString(language)+'</b></div>').join('')+
 '<p>'+t('Учтены загрузки файлов APK, DMG и EXE всех выпусков HolyPad на GitHub, включая повторные скачивания и обновления. Переходы на iPhone и число установок здесь не учитываются.','Includes APK, DMG and EXE downloads across HolyPad releases on GitHub, including repeat downloads and updates. This does not measure installations or iPhone visits.')+'</p>'+
 (cached?'<p>'+t('Показаны сохранённые данные от 16 декабря 2026 года.','Showing the snapshot from December 16, 2026.')+'</p>':''));
async function liveReleases(){
 // Keep the verified links working if the GitHub API is offline or rate limited.
 const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),12000);
 try{
  const latest=[];
  for(let page=1; ;page++){
   const res=await fetch('https://api.github.com/repos/'+repo+'/releases?per_page=100&page='+page,{signal:stop.signal,credentials:'omit'});
   if(!res.ok)return;
   const rows=await res.json();
   if(!Array.isArray(rows))return;
   for(const r of rows){
    if(r.draft||r.prerelease||!/^v\d+\.\d+\.\d+$/.test(r.tag_name)||!r.published_at)continue;
    const files=r.assets.filter(f=>f.state==='uploaded'&&Number.isSafeInteger(f.download_count)&&f.download_count>=0&&f.size>0).map(f=>[f.name,f.download_count,f.size,f.id,f.digest]);
    const release={id:r.id,v:r.tag_name,date:originals.get(r.tag_name)?.date||r.published_at,name:r.name,files};
    if(legacy.every(p=>installer(p,release)) || ['x64','arm','mac'].every(p=>installer(p,release)))latest.push(release);
   }
   if(rows.length<100)break;
  }
  latest.sort((a,b)=>b.v.localeCompare(a.v,'en',{numeric:true}));
  if(!latest.length||!installer("mac",latest[0])||latest[0].v.localeCompare(releaseSnapshot[0].v,'en',{numeric:true})<0)return;
  discountChecks(latest);
  releaseList=latest;cached=false;applyDownloads();
 }catch{}finally{clearTimeout(timer)}
}
function historyCards(){
 const notes={
  'v1.10.11':t('Выпустили бета-версию для Mac. Добавили ночную тему, шесть новых демопесен и два списка для первого запуска.','The Mac beta is here. Try night mode, six new demo songs and two setlists on first launch.'),
  'v1.10.10':t('Исправили ошибки и обновили интерфейс.','Fixed bugs and updated the interface.'),
  'v1.10.09':t('Си теперь обозначается H. На телефонах вернули две колонки, а в Windows добавили настройку размера шрифта при печати.','B natural now appears as H. Phones support two columns again, and Windows lets you change the print size.'),
  'v1.10.08':t('Добавили английский интерфейс. Перенесли размер шрифта над песней на телефоне.','Added English menus and moved the font controls above the song on mobile.'),
  'v1.10.07':t('Добавили печать с аккордами и без них, импорт и выгрузку базы в Windows.','Print lyrics with or without chords. Import and export a library on Windows.'),
  'v1.10.06':t('Добавили обновление с перезапуском в обе версии для Windows.','Both Windows editions can now update and restart from the app.')
 };
 $('history').replaceChildren();
 for(const r of releaseList.slice(0,3)){
  const item=document.createElement('article');
  const date=document.createElement('time');
  date.dateTime=r.date;date.textContent=new Date(r.date).toLocaleDateString(language,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const link=document.createElement('b');link.className='release-name';link.textContent=r.v.slice(1);
  const p=document.createElement('p');p.className='history-text';p.textContent=notes[r.v]||t('Обновление HolyPad.','HolyPad update.');
  item.append(date,link,p);$('history').append(item);
 }
}
function systemAdvice(){
 return t('Откройте «Параметры» → «Система» → «О системе» и найдите строку «Тип системы».','Open Settings → System → About and look for System type.');
}
$('which').onclick=()=>show(t('Как выбрать версию Windows','Choose a Windows build'),
 '<p>'+systemAdvice()+'</p><p><b>x64</b> — '+t('для 64-разрядного компьютера с процессором Intel или AMD.','for a 64-bit PC with an Intel or AMD processor.')+'</p><p><b>ARM64</b> — '+t('для компьютера с процессором ARM, например Snapdragon.','for an ARM processor, such as Snapdragon.')+'</p><p>'+t('Версии для 32-разрядной Windows пока нет.','There is no 32-bit Windows version yet.')+'</p>');
function platformTabs(){
 $('platforms').replaceChildren();
 for(const p of platforms){
  const button=document.createElement('button');
  button.innerHTML=svg(icon[p])+devices[p];
  button.dataset.os=p;
  button.onclick=()=>{manual=true;guide=p;install()};
  $('platforms').append(button);
 }
}
function install(){
 const p=guide;
 all('#platforms button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.os===p)));
 const build=installer(p);
 // Keep the user's verification result and selected method when only the counters refresh.
 const key=JSON.stringify([p,language,version(),build?.[2],build&&windowsDigest(version(),build)]);
 if($('walkthrough').dataset.guide===key)return;
 renderGuide(p,language,build?.[0],()=>chooseSupport(p));
 $('walkthrough').dataset.guide=key;
}
function showScreens(key){
 const screens={windows:'Windows',android:'Android',ios:'iPhone',library:t('Каталог','Library'),sets:t('Списки','Setlists')};
 show('HolyPad · '+screens[key],'<img src="assets/'+key+'-'+language+'.png" alt="HolyPad · '+screens[key]+'"><div class="platforms">'+
 Object.keys(screens).map(k=>'<button data-img="'+k+'" aria-pressed="'+(k===key)+'">'+screens[k]+'</button>').join('')+'</div>',true);
 all('[data-img]').forEach(button=>button.onclick=()=>showScreens(button.dataset.img));
}

$('enlarge').onclick=()=>showScreens(matchMedia('(max-width:760px)').matches?'android':'windows');

function songDemo(){
 const song=exampleSongs[language];
 $('song-name').textContent=song.title;
 $('key').replaceChildren(...Chords.keys.map(k=>new Option(k,k,false,k===musicalKey)));
 $('capo').replaceChildren(...Array.from({length:13},(_,i)=>new Option(
  (i===0?t('Без капо','No capo'):t(i+' лад','Fret '+i))+' · '+Chords.capoKey(musicalKey,i),i,false,i===fret)));
 $('hide').textContent=chords?t('Скрыть аккорды','Hide chords'):t('Показать аккорды','Show chords');
 $('hide').setAttribute('aria-pressed',String(chords));
 $('notation').textContent=numbers?t('Буквы A–H','Letters A–H'):t('Ступени 1–7','Numbers 1–7');
 $('notation').setAttribute('aria-pressed',String(numbers));
 $('notation').disabled=!chords;
 const shapes=Chords.capoKey(musicalKey,fret);
 $('played').textContent=t('Выбрана ','Selected ')+musicalKey+' · '+t('Играть ','Play ')+shapes;
 $('song').replaceChildren();
 for(const [type,txt] of Chords.sheet(song.body.split('\n\n')[0],'G',shapes,numbers,chords)){
  const line=document.createElement('div');line.className=type;line.textContent=txt;
  $('song').append(line);
 }
}
$('key').onchange=e=>{musicalKey=e.target.value;songDemo()};
$('capo').onchange=e=>{fret=Number(e.target.value);songDemo()};
$('hide').onclick=()=>{chords=!chords;songDemo()};
$('notation').onclick=()=>{numbers=!numbers;songDemo()};
function questions(){
 const faq=t([
  ['Сколько стоит HolyPad?', 'Все функции и обновления бесплатны. Можно поддержать проект через CloudTips на 100 ₽ или выбрать другую сумму. Закройте вкладку CloudTips, чтобы вернуться к скачиванию. Если хотите сразу получить приложение, выберите третью кнопку.'],
  ['Почему Windows показывает предупреждение SmartScreen?', 'У EXE пока нет цифровой подписи. Windows может не распознать приложение, особенно после обновления или новой загрузки. В разделе «Как установить» выберите свою версию Windows, сверьте файл и посмотрите инструкцию с картинками. Не отключайте защиту компьютера. Если обнаружена угроза, не запускайте файл.'],
  ['Как установить HolyPad на Mac?', 'Для Mac с Intel или Apple Silicon и macOS 13 и новее выберите «Mac → Скачать DMG». Откройте HolyPad.dmg и перенесите приложение в «Программы». В разделе «Как установить» есть инструкция с картинками, в том числе для первого запуска.'],
  ['Как включить ночную тему?', 'Откройте меню «⋯» и выберите «Ночь» рядом с месяцем. Чтобы вернуться к светлой теме, выберите «День». Приложение запомнит выбор.'],
  ['Можно пользоваться без интернета?', 'Да. Каталог, списки, смена тональности и каподастр работают без сети. Интернет нужен для загрузки приложения, проверки обновлений и доступа к HolyChords. На iPhone сначала откройте приложение с экрана «Домой» при подключении к сети.'],
  ['Как перенести песни с компьютера на телефон?', 'В Windows откройте «⋯» → «Выгрузить базу…» и отправьте файл .db на телефон. На Android выберите «⋯» → «Импорт базы песен (.db)». На iPhone используйте «Восстановить из файла .db». Восстановление на iPhone заменяет текущий каталог, поэтому сначала сохраните отдельную резервную копию. Автоматической синхронизации между устройствами нет.'],
  ['Что будет с моими песнями при обновлении?', 'Шесть демопесен и два списка устанавливаются только при первом запуске. HolyPad сохраняет каталог на устройстве. После обычного обновления песни остаются, удалённые примеры не возвращаются. Перед переустановкой, очисткой данных или сменой устройства сохраните резервную копию через «⋯».'],
  ['Как добавить песню с HolyChords на Mac?', 'В редакторе нажмите «Из HolyChords.pro». Автоматический перенос пока в разработке. Над песней на сайте нажмите значок двух страниц. Вернитесь в HolyPad, нажмите «Из буфера» и проверьте аккорды перед сохранением.'],
  ['Как добавить песню с HolyChords на iPhone?', 'В Safari откройте нужную песню с аккордами и нажмите значок двух листов над текстом. В HolyPad выберите «+ Добавить песню» → «Из буфера». Проверьте тональность и сохраните. В веб-приложении автоматическая загрузка по ссылке недоступна.'],
  ['Как показать песню в две колонки?', 'Нажмите «#». На телефоне кнопка находится под текстом между переключателем аккордов и редактированием. Нажмите ещё раз, чтобы вернуться к одной колонке.'],
  ['Как включить английский язык?', 'Откройте меню «⋯» в HolyPad и нажмите «Language RU». Чтобы вернуться к русскому, выберите «Language EN». Выбор языка не меняет тексты песен.'],
  ['Как распечатать песню без аккордов?', 'В Windows нажмите значок принтера над песней. На телефоне откройте песню, затем «⋯» → «Печать». Выберите «Без аккордов». В Windows кнопка «− аА +» меняет размер текста на бумаге.']
 ],[
  ['How much does HolyPad cost?', 'All features and updates are free. You can donate 100 ₽ or choose another amount via CloudTips. Close the CloudTips tab to return to your download. To get the app immediately, use the third button.'],
  ['Why does Windows show a SmartScreen warning?', 'The EXE is currently unsigned. Windows may not recognize it, especially after an update or a fresh download. In “How to install”, choose your Windows version, verify the file and follow the illustrated guide. Keep Windows protection on. If a threat is detected, do not run the file.'],
  ['How do I install HolyPad on a Mac?', 'On an Intel or Apple Silicon Mac running macOS 13 or later, choose Mac → Download DMG. Open HolyPad.dmg and drag HolyPad into Applications. See the illustrated guide for the first launch.'],
  ['How do I turn on night mode?', 'Open the ⋯ menu and select Night next to the moon. Choose Day to switch back. HolyPad remembers your choice.'],
  ['Can I use HolyPad offline?', 'Yes. Your library, setlists, transposition and capo work offline. Go online to download the app, check for updates or visit HolyChords. On iPhone, open the app from the Home Screen while online the first time.'],
  ['How do I transfer songs from my computer?', 'On Windows, choose “⋯” → “Export library…” and send the .db file to your phone. On Android select “⋯” → “Import library (.db)”. On iPhone choose “Restore from a .db file”. Restoring on iPhone replaces the current library, so save a separate backup first. Devices do not sync automatically.'],
  ['Will I keep my songs after an update?', 'Only a fresh install gets six demo songs and two setlists. Your library stays on your device during a normal update. Deleted sample songs stay deleted. Before reinstalling, clearing app data or changing devices, save a backup from the “⋯” menu.'],
  ['How do I copy songs from HolyChords on Mac?', 'Automatic import is in development. Choose From HolyChords.pro in the editor. Click the two-page copy button above the song on the website, come back and choose Paste. Check the chords before saving.'],
  ['How do I add a song from HolyChords on iPhone?', 'Open the song with chords in Safari and tap the two-page icon above the lyrics. In HolyPad, choose “+ Add song” → “Paste”. Check the key and save. The web app cannot import songs from a link automatically.'],
  ['How do I show a song in two columns?', 'Tap “#”. On a phone, find it below the song between the chord switch and Edit. Tap it again to return to a single column.'],
  ['How can I change the language?', 'Open the “⋯” menu and choose “Language RU” to switch to English. Choose “Language EN” to switch back to Russian. Your songs stay in their original language.'],
  ['How do I print lyrics without chords?', 'On Windows select the printer icon above the song. On mobile open a song, then select “⋯” → “Print”. Choose “Without chords”. On Windows, use “− aA +” to change the print size.']
 ]);
 const open=all('#qa details').map(d=>d.open);
 $('qa').innerHTML=faq.map(([q,a],i)=>'<details'+(open[i]?' open':'')+'><summary>'+q+svg('plus')+'</summary><p class="faq-text">'+a+'</p></details>').join('');
}
function share(){
 const url=siteAddress;
 const text=t('HolyPad — бесплатный песенник для Windows, Mac, Android и iPhone','HolyPad — a free songbook for Windows, Mac, Android and iPhone');
 const qr=
  '<a class="save-code" href="assets/HolyPad-QR.png?v=4" download="HolyPad-QR.png"><img class="qr" src="assets/HolyPad-QR.png?v=4" alt="QR HolyPad"><span>'+svg('down')+t('Сохранить QR-код','Save QR code')+'</span></a>';
 show(t('Поделиться HolyPad','Share HolyPad'),'<p>'+t('Покажите QR-код или отправьте ссылку на сайт участникам команды.','Show the QR code or send the website link to your team.')+'</p>'+qr+
 '<input id="address" readonly aria-label="URL"><div class="modal-actions"><button class="btn primary" id="copy-link">'+svg('copy')+t('Скопировать','Copy link')+'</button>'+
 '<a class="btn secondary" rel="noopener noreferrer" target="_blank" id="send-link">Telegram '+svg('external')+'</a>'+
 (navigator.share?'<button id="native-share" class="btn">'+t('Ещё…','More…')+'</button>':'')+'</div><p role="status" id="copied"></p>');
 $('address').value=url;$('address').onclick=e=>e.target.select();
 $('send-link').href='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(text);
 $('copy-link').onclick=async()=>{
  let copied=false;
  try{await navigator.clipboard.writeText(url);copied=true}catch{
   $('address').focus();$('address').select();try{copied=document.execCommand('copy')}catch{}
  }
  $('copied').textContent=copied?t('Ссылка скопирована','Link copied'):t('Выделите ссылку и скопируйте её вручную.','Select the link and copy it manually.');
 };
 if($('native-share'))$('native-share').onclick=()=>navigator.share({url,title:'HolyPad',text}).catch(()=>{});
}
all('[data-share]').forEach(button=>{button.setAttribute('aria-label','Поделиться HolyPad / Share HolyPad');button.onclick=share});
function localize(){
 document.documentElement.lang=language;
 document.title=t('HolyPad — песни и аккорды для служения','HolyPad — songs and chords for worship');
 all('[data-en]').forEach(n=>{
  if(!n.dataset.ru)n.dataset.ru=n.textContent;
  n.textContent=n.dataset[language];
 });
 all('[data-shot]').forEach(img=>img.src='assets/'+img.dataset.shot+'-'+language+'.png');
 const labels=$('lang').querySelectorAll('span');
 labels[0].textContent=language.toUpperCase();labels[1].textContent=t('EN','RU');
 $('lang').title=t('Switch to English','Переключить на русский');
 questions();applyDownloads();songDemo();
}
$('lang').onclick=()=>{
 language=t('en','ru');
 try{localStorage.setItem('holypad.pages.language',language)}catch{}
 if(langUrl)try{const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u)}catch{}
 localize();
};
const requestedDevice=new URLSearchParams(location.search).get('device');
if(platforms.includes(requestedDevice)){manual=true;guide=requestedDevice}
platformTabs();localize();
detectDevice().then(id=>{
 if(!id)return;
 recommended=id;if(!manual)guide=id;
 applyDownloads();
});
liveReleases();
