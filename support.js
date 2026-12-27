'use strict';
// Hosted exclusively by this HTTPS site. No account credentials or payer data.
const checkout='https://ivankononenko4777507-star.github.io/holypad-site/support.html';
const forms={
 fixed:'https://pay.cloudtips.ru/p/5f5b0ed0',
 custom:new URL('./donate.html',checkout).href
};
const names={x64:'Windows x64',arm:'Windows ARM64',mac:'Mac',android:'Android',ios:'iPhone'};
const devices=Object.keys(names);
const params=new URLSearchParams(location.search);
const id=name=>document.getElementById(name);
const t=(ru,en)=>language==='en'?en:ru;
const releaseRoot='https://github.com/ivankononenko4777507-star/HolyPad/releases/';
const appURL='https://ivankononenko4777507-star.github.io/holybook/';
const versionPattern=/^\d{1,4}\.\d{1,4}\.\d{1,4}$/;
let version=versionPattern.test(params.get('v')||'')?params.get('v'):'1.10.11';
let language=(params.get('lang')||navigator.language).startsWith('en')?'en':'ru';
let platform=devices.includes(params.get('device'))?params.get('device'):null;
let resumed=false;
const safePage=()=>window.isSecureContext&&window.top===window.self&&location.origin+location.pathname===checkout;
function packageVersion(device,requested){
 const mobile=device==='android'||device==='ios';
 const baseline=mobile?'1.10.12':'1.10.13';
 if(mobile&&requested==='1.10.13')return baseline;
 return requested&&requested.localeCompare(baseline,'en',{numeric:true})>=0?requested:baseline;
}
function downloadURL(){
 const number=packageVersion(platform,version);
 if(platform==='ios')return appURL;
 const file=platform==='mac'?'HolyPad.dmg':platform==='android'?'HolyPad-'+number+'.apk':platform==='arm'?'HolyPadArm.exe':'HolyPad.exe';
 if(platform==='mac' && version.localeCompare('1.10.11','en',{numeric:true})<0)return releaseRoot+'latest/download/HolyPad.dmg';
 return releaseRoot+'download/v'+number+'/'+file;
}
function saveState(){
 const url=new URL(checkout);
 if(platform)url.searchParams.set('device',platform);
 url.searchParams.set('lang',language);
 url.searchParams.set('v',packageVersion(platform,version));
 if(resumed)url.hash='download';
 try{history.replaceState(resumed?{resume:true}:null,'',url)}catch{}
}
function icon(name){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const use=document.createElementNS(s.namespaceURI,'use');
 use.setAttribute('href','#'+name);s.setAttribute('aria-hidden','true');s.append(use);return s;
}
function draw(){
 if(!safePage())return;
 document.documentElement.lang=language;
 document.title=t('Поддержать HolyPad','Support HolyPad')+(platform?' · '+names[platform]:'');
 id('lang').textContent=t('EN','RU');
 id('lang').setAttribute('aria-label',t('Switch to English','Переключить на русский'));
 id('eyebrow').textContent=t('Бесплатный песенник','Free songbook');
 id('title').textContent=platform?t('HolyPad для ','HolyPad for ')+names[platform]:t('Выберите устройство','Choose your device');
 id('mac-help').hidden=platform!=='mac';
 const winHelp=id('win-help');
 winHelp.hidden=platform!=='x64'&&platform!=='arm';
 if(!winHelp.hidden){
  winHelp.href='./?device='+platform+'&lang='+language+'#install';
  winHelp.textContent=t('Первый запуск и SmartScreen · инструкция с картинками','First launch and SmartScreen · illustrated guide');
 }
 id('switch').hidden=!platform;
 id('switch').textContent=t('Другое устройство','Change device');
 id('devices').hidden=!!platform;
 id('options').hidden=!platform||resumed;
 id('resume').hidden=!platform||!resumed;
 id('intro').textContent=!platform?t('Выберите версию, чтобы скачать HolyPad или поддержать проект.','Select your version to download HolyPad or support the project.'):
  resumed?t('Всё готово. HolyPad доступен бесплатно, даже если вы отменили перевод.','You’re ready to go. HolyPad is free even if you cancelled the donation.'):
  t('HolyPad бесплатный. Если хотите поддержать проект, выберите 100 ₽ или укажите свою сумму в CloudTips.','HolyPad is free. To support the project, choose 100 ₽ or enter your own amount in CloudTips.');
 if(!platform){
  id('devices').replaceChildren(...devices.map(p=>{
   const b=document.createElement('button');b.type='button';b.dataset.device=p;
   b.append(icon(p==='ios'||p==='mac'?'apple':p==='android'?'droid':'win'),names[p],icon('arrow'));
   b.onclick=()=>{platform=p;resumed=false;saveState();draw()};return b;
  }));
 }else{
  const ios=platform==='ios';
  const label=ios?t('Открыть в Safari','Open in Safari'):t('Скачать ','Download ')+(platform==='mac'?'DMG':platform==='android'?'APK':'EXE');
  const instructions=id('mac-help');
  instructions.href='./?device=mac&lang='+language+'#install';
  instructions.textContent=t('Как установить на Mac · с картинками','Mac installation guide with pictures');
  id('take-file').href=downloadURL();
  id('take-file').replaceChildren(icon(ios?'external':'down'),label);
  id('choice').textContent=t('Вернуться к выбору','Back to options');
  const paid=ios?t('Открыть HolyPad и поддержать проект','Open HolyPad & support the project'):t('Скачать HolyPad и поддержать проект','Download HolyPad & support the project');
  for(const key of Object.keys(forms)){
   const link=id(key);
   link.href=forms[key];
   link.querySelector('span').textContent=paid;
  }
  id('custom').querySelector('strong').textContent=t('Другая сумма','Other amount');
  id('free').href=downloadURL();
  id('free').querySelector('use').setAttribute('href',ios?'#external':'#down');
  id('later').textContent=t('Уже поддержал или поддержу позже.','I’ve donated or will support later.');
  id('now').textContent=ios?t('Открыть сейчас','Open now'):t('Скачать сейчас','Download now');
  id('safety').textContent=t('В CloudTips можно отключить возмещение комиссии. Закройте вкладку CloudTips, чтобы вернуться к кнопке «'+label+'», даже если отменили перевод.','You can turn off fee coverage in CloudTips. Close the CloudTips tab to return to “'+label+'”, even if you cancelled.');
 }
 id('warning').hidden=true;
 id('content').hidden=false;
}
function start(){
 if(!safePage())return;
 id('content').append(id('controls').content.cloneNode(true));
 // Keep the download in this tab, independently of the result in CloudTips.
 for(const [key,url] of Object.entries(forms)){
  const leave=ev=>{
   if(ev.type==='auxclick'&&ev.button!==1)return;
   if(!safePage()||!devices.includes(platform)||resumed||ev.currentTarget.href!==url){
    ev.preventDefault();return;
   }
   resumed=true;saveState();draw();
   id('take-file').focus();
  };
  id(key).addEventListener('click',leave);
  id(key).addEventListener('auxclick',leave);
 }
 window.addEventListener('pageshow',()=>{
  if(history.state?.resume&&platform){resumed=true;draw()}
 });
 id('lang').onclick=()=>{language=t('en','ru');saveState();draw()};
 id('switch').onclick=()=>{platform=null;resumed=false;saveState();draw()};
 id('choice').onclick=()=>{resumed=false;saveState();draw()};
 resumed=!!platform&&(location.hash==='#download'||!!history.state?.resume);
 draw();
 // Direct visits without a version use the most recent complete release if available.
 if(!versionPattern.test(params.get('v')||'')){
  fetch('https://api.github.com/repos/ivankononenko4777507-star/HolyPad/releases/latest',{credentials:'omit'})
  .then(r=>r.ok?r.json():null).then(r=>{
   const v=r?.tag_name?.slice(1);
   if(!versionPattern.test(v||'')||r.tag_name!=='v'+v||r.draft||r.prerelease||resumed||history.state?.resume)return;
   const required=['HolyPad.dmg','HolyPad.exe','HolyPadArm.exe'];
   if(v!=='1.10.13')required.push('HolyPad-'+v+'.apk');
   if(!required.every(n=>r.assets?.some(a=>a.name===n&&a.state==='uploaded')))return;
   if(v.localeCompare(version,'en',{numeric:true})>0){version=v;saveState();draw()}
  }).catch(()=>{});
 }
}
start();
