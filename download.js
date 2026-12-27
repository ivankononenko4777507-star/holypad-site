'use strict';
// A successURL is a navigation aid, never evidence of a completed transaction.
// Accept platform identifiers only. No amount, external destination or user ID in the URL.
const query=new URLSearchParams(location.search);
const platform=query.get('device');
function packageVersion(device,requested){
 const mobile=device==='android'||device==='ios';
 const baseline=mobile?'1.10.12':'1.10.13';
 if(mobile&&requested==='1.10.13')return baseline;
 return requested&&requested.localeCompare(baseline,'en',{numeric:true})>=0?requested:baseline;
}
const version=query.get('v');
const devices={x64:'Windows x64',arm:'Windows ARM64',mac:'Mac',android:'Android',ios:'iPhone'};
const known=Object.hasOwn(devices,platform);
const release=/^1\.\d{1,4}\.\d{1,4}$/.test(version||'')?packageVersion(platform,version):null;
const app='https://ivankononenko4777507-star.github.io/holybook/';
const builds='https://github.com/ivankononenko4777507-star/HolyPad/releases/';
const ios=platform==='ios';
const android=platform==='android';
const mac=platform==='mac';
const file=!known||ios?'':mac?'HolyPad.dmg':android?(release?'HolyPad-'+release+'.apk':''):(platform==='arm'?'HolyPadArm.exe':'HolyPad.exe');
const target=ios?app:!file?builds+'latest':builds+(release&&(!mac||release.localeCompare('1.10.11','en',{numeric:true})>=0)?'download/v'+release:'latest/download')+'/'+file;
const el=id=>document.getElementById(id);
let english=query.get('lang')==='en';
const t=(ru,en)=>english?en:ru;
function render(){
 document.documentElement.lang=english?'en':'ru';
 el('lang').textContent=t('EN','RU');
 el('lang').setAttribute('aria-label',t('Switch to English','Переключить на русский'));
 el('thanks').textContent=t('Спасибо за поддержку!','Thank you for your support!');
 el('title').textContent=known?t('HolyPad для ','HolyPad for ')+devices[platform]:t('Скачать HolyPad','Get HolyPad');
 document.title=el('title').textContent;
 el('info').textContent=ios?t('Откройте веб-приложение в Safari и добавьте его на экран «Домой».','Open the web app in Safari and add it to your Home Screen.'):
  !file?t('Выберите файл для своего устройства в последнем выпуске HolyPad.','Choose the file for your device in the latest HolyPad release.'):
  mac?t('Для macOS 13 и новее. Один образ для Intel и Apple Silicon.','For macOS 13 and later. One file for Intel and Apple Silicon.'):
  android?t('Скачайте установочный файл APK и откройте его на телефоне.','Download the APK and open it on your phone.'):
  platform==='arm'?t('Для компьютеров с процессором ARM64, например Snapdragon.','For computers with an ARM64 processor such as Snapdragon.'):
  t('Для 64-разрядных компьютеров с процессором Intel или AMD.','For 64-bit computers with an Intel or AMD processor.');
 const link=el('take-file');
 link.href=target;
 link.querySelector('use').setAttribute('href',ios||!file?'#external':'#down');
 link.querySelector('span').textContent=ios?t('Открыть в Safari','Open in Safari'):!file?t('Открыть загрузки','See downloads'):
  t('Скачать ','Download ')+(mac?'DMG':android?'APK':'EXE');
 link.hidden=false;
 el('filename').textContent=ios?t('Веб-приложение · бесплатно','Web app · free'):[file,release&&!android?'v'+release:''].filter(Boolean).join(' · ');
 el('steps').hidden=!ios&&!file;
 if(mac){
   const help=document.getElementById('mac-help')||document.createElement('a');
   help.id='mac-help';help.href='./?device=mac&lang='+(english?'en':'ru')+'#install';
   help.textContent=t('Инструкция с картинками','Illustrated guide');el('steps').append(help);
 }
 if(platform==='x64'||platform==='arm'){
  const help=el('win-help');
  help.href='./?device='+platform+'&lang='+(english?'en':'ru')+'#install';
  help.textContent=t('Первый запуск и SmartScreen · инструкция с картинками','First launch and SmartScreen · illustrated guide');
  help.hidden=false;
 }
 el('how').textContent=t('Как установить','How to install');
 const lines=ios?t([
  'Если ссылка открылась внутри другого приложения, откройте её в Safari.',
  'В Safari нажмите «…», затем «Поделиться». В некоторых версиях кнопка со стрелкой видна сразу.',
  'Выберите «На экран „Домой“» и нажмите «Добавить». Первый раз запустите HolyPad с иконки при подключении к интернету.'
 ],['If you are in another app’s browser, open the link in Safari.','Tap “…” and then “Share”, or use the Share icon in the toolbar.','Choose “Add to Home Screen”, then “Add”. Open the app from the new icon while connected to the internet.']):
 mac?t(['Откройте HolyPad.dmg из «Загрузок».','Перетащите HolyPad в «Программы» и откройте его оттуда.','При предупреждении о разработчике см. инструкцию с картинками.'],['Open HolyPad.dmg in Downloads.','Drag HolyPad into Applications and open it there.','For a developer warning, see the illustrated guide.']):
 android?t([
  'Откройте '+file+' в разделе «Скачанные файлы» браузера.',
  'Если Android запросит разрешение, проверьте источник файла и разрешите установку для этого браузера.',
  'Нажмите «Установить», затем «Открыть». После установки разрешение можно отключить.'
 ],['Open '+file+' in your browser’s downloads.','If prompted, verify the source and allow installations for this browser.','Tap Install, then Open. You can turn the permission off afterwards.']):
 t(['Если обновляете HolyPad, сначала сохраните резервную копию базы.','При первой установке создайте папку HolyPad в «Документах» и поместите в неё '+file+'.','Запустите файл двойным щелчком. База песен хранится в той же папке.'],
 ['Back up your library before an update.','For a new installation, create a HolyPad folder in Documents and put '+file+' there.','Double-click the file to start HolyPad. Your song library stays in that folder.']);
 el('steps').querySelector('ol').replaceChildren(...lines.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));
}
el('lang').onclick=()=>{english=!english;render()};
render();
