'use strict';
// Match the exact published build. Allow this release to be verified offline
// if the GitHub API is unavailable. Never reuse a hash for a later release.
function windowsDigest(v,asset){
 const pinned=v==='1.10.11'?{
  'HolyPad.exe':'e61299e7b1c3dda0bca2246d3d09c1d125fea9c3852ac2dd3590dc07eb06451b',
  'HolyPadArm.exe':'a338cddfc57abdb7dd3e1ca85f9eaa79e8249b53f6a11d8ed6007b2a58f63c19'
 }[asset[0]]:null;
 const actual=asset[4]?.match?.(/^sha256:([a-f0-9]{64})$/i)?.[1].toLowerCase();
 return pinned&&actual&&pinned!==actual?null:pinned||actual||null;
}
function windowsGuide(platform,lang,file,tr){
 const arm=platform==='arm',arch=arm?'ARM64':'x64';
 const asset=installer(platform),v=version(),expected=windowsDigest(v,asset);
 const source='<b>'+file+'</b>';
 const intro='<strong>'+tr('Windows '+arch+' · Первый запуск','Windows '+arch+' · First launch')+'</strong> &nbsp; '+
  tr('Скачайте '+source+' с этой страницы и перенесите в отдельную папку «Документы → HolyPad». Открывайте файл из этой папки. На рисунках показаны примеры окон Windows.',
     'Download '+source+' from this page and move it into a new HolyPad folder in Documents. Open the file there. The illustrations show example Windows dialogs.');
 const properties=tr('Свойства','Properties'),more=tr('Показать дополнительные параметры','Show more options');
 const details=tr('Подробнее','More info'),run=tr('Выполнить в любом случае','Run anyway'),dont=tr('Не выполнять','Don’t run');
 const app=tr('Приложение','App'),publisher=tr('Издатель','Publisher'),unknown=tr('Неизвестный издатель','Unknown publisher');
 const logo='<img src="assets/logo.png" alt="">';
 const mark=s=>'<span class="wg-mark">'+s+'</span>';
 const screen=expanded=>'<span class="wg-screen"><span class="wg-head">'+tr('Система Windows защитила ваш компьютер','Windows protected your PC')+'</span>'+
   '<span class="wg-copy">'+tr('Фильтр SmartScreen защитника Windows предотвратил запуск неопознанного приложения.',
    'Microsoft Defender SmartScreen prevented an unrecognized app from starting.')+'</span>'+
   (expanded?'<span class="wg-meta">'+app+': <strong>'+file+'</strong><br>'+publisher+': '+unknown+'</span>':mark('<u>'+details+'</u>'))+
   '<span class="wg-actions">'+(expanded?mark(run):'')+'<span>'+dont+'</span></span></span>';
 const explorer=(classic)=>'<span class="wg-file">'+logo+file+'</span><span class="wg-menu'+(classic?' wg-old':'')+'">'+
   (classic?
    '<span>'+tr('Отправить','Send to')+'<span>›</span></span><span>'+tr('Создать ярлык','Create shortcut')+'</span><span>'+tr('Переименовать','Rename')+'</span>'+mark(properties):
    '<span>'+tr('Открыть','Open')+'<small>Enter</small></span><span>'+tr('Открыть с помощью','Open with')+'<span>›</span></span><span>'+properties+'<small>Alt + Enter</small></span>'+mark(more))+
   '</span>';
 const box='<span class="wg-props"><span class="wg-caption">'+logo+(lang==='ru'?properties+': '+file:file+' '+properties)+'</span>'+
  '<span class="wg-tabs"><span>'+tr('Общие','General')+'</span>'+tr('Совместимость','Compatibility')+'</span>'+
  '<span class="wg-paper"><span>'+tr('Атрибуты','Attributes')+' &nbsp; □ '+tr('Только чтение','Read-only')+'</span>'+
  '<span class="wg-line">'+tr('Этот файл был получен с другого компьютера и, возможно, был заблокирован.','This file came from another computer and might be blocked.')+'</span>'+
  mark('<span class="wg-tick">✓</span>'+tr('Разблокировать','Unblock'))+'</span>'+
  '<span class="wg-actions"><span>OK</span><span>'+tr('Отмена','Cancel')+'</span>'+mark(tr('Применить','Apply'))+'</span></span>';
 const smart=[
  [tr('Откройте подробности','Show more info'),screen(false),
   tr('Дважды щёлкните по проверенному '+source+'. Если появилась синяя панель «Система Windows защитила ваш компьютер» и речь о неопознанном приложении, нажмите <b>«Подробнее»</b> под текстом. Если HolyPad уже открылся, переходите к шагу 3.',
    'Double-click the verified '+source+'. If a blue “Windows protected your PC” message says the app is unrecognized, select <b>More info</b> below the message. If HolyPad opens, skip to step 3.')],
  [tr('Сверьте имя файла','Check the file name'),screen(true),
   tr('В строке «Приложение» должно быть '+source+'. У этой версии нет цифровой подписи, поэтому издатель может быть неизвестен. Только если источник проверен и файл совпал, нажмите <b>«Выполнить в любом случае»</b>. Если такой кнопки нет, остановитесь.',
    'The app should be '+source+'. This version is unsigned, so Windows may show “Unknown publisher”. Select <b>Run anyway</b> only if you trust the source and the file matched. Stop if that option is missing.')],
  [tr('Откройте каталог','Open your library'),'<img class="wg-shot" alt="" src="assets/windows-'+lang+'.png" loading="lazy">',
   tr('В новой папке HolyPad создаст рядом с программой базу <b>HolyBook.db</b>. При первом запуске вы увидите шесть примеров песен и два списка. Если база уже есть, откроется ваш каталог. Сохраните файл базы при переносе программы.',
      'HolyPad creates <b>HolyBook.db</b> alongside the app in a new folder. A fresh library includes six sample songs and two setlists. If a database already exists, you’ll see your own songs. Keep this file when moving the app.')]
 ];
 const propertiesSteps=[
  [tr('Откройте меню файла','Open the file menu'),explorer(false),
   tr('Если открыто обычное предупреждение о неопознанном приложении, закройте его. В Проводнике щёлкните правой кнопкой по проверенному '+source+'. Если «Свойства» уже видны, выберите их. Иначе нажмите <b>«Показать дополнительные параметры»</b>.',
   'Close the standard unrecognized app prompt if it is open. In File Explorer, right-click the verified '+source+'. Select Properties if it is already visible. Otherwise, select <b>Show more options</b>.')],
  [tr('Выберите «Свойства»','Select Properties'),explorer(true),
   tr('Внизу классического меню выберите <b>«Свойства»</b>. В Windows 10 это меню обычно появляется сразу. Можно также выделить файл и нажать <b>Alt + Enter</b>. Проверьте в заголовке окна, что выбрали '+source+'.',
      'Select <b>Properties</b> near the bottom of the classic menu. In Windows 10 this menu usually appears immediately. You can also select the file and press <b>Alt + Enter</b>. Check that the title bar shows '+source+'.')],
  [tr('Отметьте «Разблокировать»','Select Unblock'),box,
   tr('Внизу вкладки <b>«Общие»</b> отметьте <b>«Разблокировать»</b>, нажмите «Применить» и «ОК». Откройте этот файл двойным щелчком. Если галочки нет, закройте свойства. Для обычного предупреждения доступен способ «В окне SmartScreen».',
      'On the <b>General</b> tab, tick <b>Unblock</b> at the bottom, then select Apply and OK. Double-click this file. If the checkbox is missing, close Properties. For the standard warning, see “In SmartScreen”.')]
 ];
 const methods=[tr('В окне SmartScreen','In SmartScreen'),tr('Через «Свойства» файла','Via file properties')];
 const options='<div class="wg-verify"><div><h3>'+tr('Проверьте скачанный файл','Verify your download')+'</h3><p>'+
   tr('Выберите '+source+' версии '+v+'. Браузер сверит его с выпуском HolyPad по SHA-256 прямо на компьютере. Файл никуда не отправляется.',
      'Select '+source+' version '+v+'. Your browser compares its SHA-256 hash with the HolyPad release on your computer. The file is never uploaded.')+
   '</p></div><input id="wg-file" type="file" accept=".exe" hidden><button type="button" id="wg-check" class="btn secondary">'+
   tr('Проверить EXE','Verify EXE')+'</button><p id="wg-status" role="status" aria-live="polite"></p></div>'+
   '<div class="wg-method"><h3>'+tr('Если сработал SmartScreen','If SmartScreen appears')+'</h3><p>'+
   tr('Выберите <b>один</b> способ для проверенного файла, если Windows пишет, что приложение не распознано. Если обнаружена угроза или запуск запрещён администратором либо системой, <b>не запускайте файл</b>. Оставьте защиту Windows включённой.',
   'Use <b>one</b> method for a verified file only when Windows says it does not recognize the app. If a threat is detected or a policy or security control blocks it, <b>do not run the file</b>. Keep Windows protection on.')+
   '</p><div class="platforms" role="group" aria-label="'+tr('Способ запуска','Launch method')+'">'+methods.map((name,i)=>'<button type="button" aria-pressed="'+(i===0)+'" aria-controls="wg-steps">'+name+'</button>').join('')+'</div></div>';
 const note=tr('<b>Появится ли предупреждение снова?</b> «Разблокировать» снимает отметку о загрузке из интернета только с выбранного файла. После новой загрузки или обновления Windows может снова показать предупреждение. Перед обновлением сохраните копию каталога через «⋯» → «Выгрузить базу…».',
   '<b>Will the warning return?</b> Unblock removes the internet download mark for the selected file only. Windows may show the warning again for another download or update. Back up your library via “⋯” → “Export library…” before updating.');
 const help='https://learn.microsoft.com/'+(lang==='ru'?'ru-ru':'en-us')+'/windows/apps/package-and-deploy/smartscreen-reputation';
 function bind(draw){
  const buttons=all('.wg-method button');
  document.querySelector('#walkthrough .walk-list').id='wg-steps';
  buttons.forEach((button,i)=>button.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   draw(i?propertiesSteps:smart);
  });
  const input=$('wg-file'),check=$('wg-check'),status=$('wg-status');
  const report=(state,msg)=>{status.dataset.state=state;status.textContent=msg};
  const stop=tr('Не запускайте файл.','Do not run the file.');
  const unavailable=tr('Не удалось проверить файл. Обновите страницу и попробуйте ещё раз. ','Unable to verify. Reload this page and try again. ')+stop;
  const mismatch=tr('Файл не совпал с выпуском '+v+' для '+arch+'. Проверьте версию и скачайте файл с этой страницы заново. ',
   'The file does not match version '+v+' for '+arch+'. Check your version and download it again from this page. ')+stop;
  check.onclick=()=>{input.value='';report('','');input.click()};
  input.onchange=async()=>{
   const picked=input.files[0];
   if(!picked)return;
   if(!expected||!window.crypto?.subtle)return report('error',unavailable);
   if(picked.size!==asset[2]||picked.size>128*1024*1024)return report('error',mismatch);
   if(picked.name.toLowerCase()!==file.toLowerCase())return report('error',tr('Выберите файл с именем ','Select the file named ')+file+'. '+stop);
   check.disabled=true;
   report('pending',tr('Проверяем файл…','Checking file…'));
   try{
    const bytes=await crypto.subtle.digest('SHA-256',await picked.arrayBuffer());
    const hash=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
    if(hash===expected)report('ok',tr(file+' совпадает с выпуском '+v+' для '+arch+'. Проверка подтверждает совпадение файла. Антивирусную проверку она не заменяет.',
      file+' matches version '+v+' for '+arch+'. A file match does not replace a malware scan.'));
    else report('error',mismatch);
   }catch{report('error',unavailable)}
   finally{check.disabled=false;input.value=''}
  };
 }
 return {intro,smart,options,note,help,bind};
}
