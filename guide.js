'use strict';
// Each guide pairs a screenshot of HolyPad with simplified examples of system controls.
function renderGuide(platform,lang,file,openChoice){
 const tr=(ru,en)=>lang==='en'?en:ru;
 const iphone=platform==='ios';
 const container=$('walkthrough');
 const picture=(name,alt='')=>'<img alt="'+alt+'" src="assets/'+name+'.png" loading="lazy">';
 const logo=picture('logo');
 const card='<span class="walk-capture">'+picture('card-'+platform+'-'+lang)+'</span>';
 const lib=picture('library-'+lang);
 const shareIcon='<svg viewBox="0 0 24 24"><path d="M12 15V2m-5 5 5-5 5 5M7 10H4v12h16V10h-3"/></svg>';
 const pageIcon='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="10" rx="2"/><path d="M3 17h18M3 21h18"/></svg>';
 const addIcon='<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="4"/><path d="M12 6v12M6 12h12"/></svg>';
 const panel=body=>'<span class="os-panel">'+body+'</span>';
 const line=(left,right='')=>'<span class="os-line">'+left+right+'</span>';
 const mark=(content,wide=false)=>'<span class="os-highlight'+(wide?' wide':'')+'">'+content+'</span>';
 const head=label=>'<span class="os-head">'+label+'</span>';
 const caption=label=>'<span class="os-caption">'+label+'</span>';
 const buttons=(left,right)=>'<span class="os-buttons"><span>'+left+'</span>'+mark('<strong>'+right+'</strong>')+'</span>';
 const toggle=(on=true)=>'<span class="os-switch'+(on?'':' off')+'"></span>';
 const app=tr('Открыть как веб-приложение','Open as Web App');
 const home=tr('На экран «Домой»','Add to Home Screen');
 const allow=tr('Разрешить установку из этого источника','Allow from this source');
 const cancel=tr('Отмена','Cancel');
 const open=tr('Открыть','Open');
 const mac=platform==='mac';
 const applications=tr('Программы','Applications');
 const win=(title,body)=>'<span class="finder"><span class="mac-head"><span class="lights"><i></i><i></i><i></i></span>'+title+'</span><span class="mac-content">'+body+'</span></span>';
 const application='<span class="mac-obj">'+logo+'HolyPad</span>';
 const folder='<span class="mac-obj"><span class="mac-folder"><strong>A</strong></span>'+applications+'</span>';
 const downloads=tr('Загрузки','Downloads');
 const settings=tr('Системные настройки','System Settings');
 const security=tr('Конфиденциальность и безопасность','Privacy &amp; Security');
 const allowMac=tr('Всё равно открыть','Open Anyway');
 const pc=(platform==='x64'||platform==='arm')?windowsGuide(platform,lang,file,tr):null;
 let instructions=pc?pc.smart:mac?[
  [tr('Скачайте образ','Download the disk image'),
   win('HolyPad · GitHub Pages', '<span class="mac-card">'+logo+'<b>HolyPad · Mac</b><span>macOS 13+ · Intel / Apple Silicon</span><strong class="mac-go">↓ '+tr('Скачать DMG','Download DMG')+'</strong></span>'),
   tr('В разделе «Скачать» нажмите <b>Mac → Скачать DMG</b>. На следующей странице выберите «Скачать сейчас» или поддержите проект и вернитесь на вкладку HolyPad. Файл называется <b>HolyPad.dmg</b>.',
      'Choose <b>Mac → Download DMG</b>. On the next page, choose Download now or support the project and return to the HolyPad tab. The file is <b>HolyPad.dmg</b>.')],
  [tr('Откройте HolyPad.dmg','Open HolyPad.dmg'),
   win(downloads,'<span class="mac-highlight"><span class="mac-obj"><span class="drive"><i></i></span>HolyPad.dmg</span></span>'),
   tr('Откройте <b>Finder → Загрузки</b> и дважды нажмите HolyPad.dmg. Дождитесь окна с приложением и папкой Applications. Если его нет, выберите диск HolyPad в боковой панели Finder.',
      'Open <b>Finder → Downloads</b> and double-click HolyPad.dmg. Wait for the window with the app and the Applications folder. Otherwise select the HolyPad disk in the Finder sidebar.')],
  [tr('Перенесите приложение','Copy the app'),
   win('HolyPad',application+'<span class="drag-dir">⟶</span>'+folder),
   tr('Перетащите <b>значок HolyPad</b> на папку <b>«Программы» (Applications)</b>. Дождитесь копирования. Если обновляете приложение, сначала экспортируйте каталог через «⋯» и закройте HolyPad.',
      'Drag the <b>HolyPad icon</b> onto <b>Applications</b> and wait for copying to finish. If updating, first export your catalog from the ⋯ menu and quit HolyPad.')],
  [tr('Запустите из «Программ»','Launch from Applications'),
   win(applications, '<span class="mac-highlight">'+application+'</span><span class="mac-obj"><span class="mac-folder"></span>'+tr('Утилиты','Utilities')+'</span>'),
   tr('Извлеките диск HolyPad в Finder. Откройте <b>Finder → Программы</b> (⇧⌘A) и дважды нажмите HolyPad. Если появится обычное окно подтверждения, нажмите «Открыть». Если каталог уже открылся, перейдите к шагу 6.',
      'Eject the HolyPad disk in Finder. Open <b>Finder → Applications</b> (⇧⌘A) and double-click HolyPad. Confirm Open if prompted. If the library opens, skip to step 6.')],
  [tr('Если Mac не узнал разработчика','If the developer is unverified'),
   win(settings,'<span class="mac-security"><b>'+security+'</b><span>HolyPad</span><strong class="mac-highlight">'+allowMac+'</strong></span>'),
   tr('Только если вы доверяете источнику и скачали файл с этой страницы, после попытки запуска откройте <b>Системные настройки → Конфиденциальность и безопасность</b>. Внизу рядом с HolyPad нажмите <b>«Всё равно открыть»</b> или «Подтвердить вход». Подтвердите действие, если согласны. При сообщении о повреждении или угрозе остановитесь.',
      'Only if you trust this source and downloaded the file here, after the first launch attempt go to <b>System Settings → Privacy &amp; Security</b>. Scroll down to HolyPad and choose <b>Open Anyway</b>. Confirm only if you agree. Stop if macOS reports damage or malware.')],
  [tr('Откройте первую песню','Open your first song'),
   '<span class="mac-screen">'+picture('mac-library','HolyPad · Mac')+'</span>',
   tr('При первом запуске появятся <b>шесть демопесен</b>. Нажмите <b>«На служение»</b>, чтобы увидеть два списка. В меню «⋯» можно выбрать ночную тему. При обновлении существующая база сохраняется, а удалённые примеры не возвращаются.',
      'You get <b>six demo songs</b> at first launch. Choose <b>Setlists</b> to see two examples. Switch to night mode in the ⋯ menu. Updates keep your library and do not restore deleted examples.')]
 ]:iphone?[
  [tr('Откройте HolyPad в Safari','Open HolyPad in Safari'),card,
   tr('Откройте эту страницу в <b>Safari</b>. В разделе «Скачать» выберите <b>iPhone → Открыть в Safari</b>. Если выбрали поддержку проекта, закройте вкладку CloudTips и нажмите «Открыть в Safari». Чтобы сразу перейти к приложению, выберите третью кнопку «Открыть сейчас».',
      'Open this page in <b>Safari</b>. Under Download, tap <b>iPhone → Open in Safari</b>. If you chose to support the project, close the CloudTips tab and tap “Open in Safari”. To go straight to the app, use the third option, “Open now”.')],
  [tr('Найдите меню Safari','Find the Safari menu'),
   '<span class="scene-body">'+lib+'<span class="screenbar">'+pageIcon+'<span class="address">'+new URL(phoneApp).host+'</span>'+mark('<b class="safari-more">…</b>')+'</span></span>',
   tr('Дождитесь загрузки HolyPad. В Safari нажмите значок <b>«…»</b>. Откройте меню.',
      'Wait for HolyPad to load. Tap <b>“…”</b> in Safari to open the menu.')],
  [tr('Нажмите «Поделиться»','Tap Share'),
   panel(line(logo,'<b>HolyPad</b>')+mark(tr('Поделиться','Share')+shareIcon,true)+line(tr('Добавить закладку','Add Bookmark'),'☆')),
   tr('Нажмите <b>«Поделиться»</b> — квадрат со стрелкой вверх. В некоторых версиях Safari эта кнопка видна сразу рядом с адресом.',
      'Tap <b>Share</b>, the square with an upward arrow. Some Safari layouts show it directly next to the address.')],
  [tr('Выберите «На экран „Домой“»','Choose Add to Home Screen'),
   panel(line(tr('Скопировать','Copy'),'▢')+line(tr('Добавить в избранное','Add to Favorites'),'☆')+mark(home+addIcon,true)+line(tr('Редактировать действия','Edit Actions'))),
   tr('Проведите пальцем вверх по списку и нажмите <b>«На экран „Домой“»</b>. Если пункта нет, откройте «Редактировать действия» внизу и добавьте его.',
      'Swipe up in the share sheet and tap <b>Add to Home Screen</b>. If it’s missing, scroll to the bottom, tap Edit Actions and add it.')],
  [tr('Подтвердите добавление','Confirm Add'),
   panel(line(cancel,mark('<strong>'+tr('Добавить','Add')+'</strong>'))+line(logo,'<b>HolyPad</b>')+line('<span>'+app+'</span>',toggle())),
   tr('Проверьте название <b>HolyPad</b>. Если есть переключатель «Открыть как веб-приложение», включите его. Нажмите <b>«Добавить»</b> вверху справа.',
      'Check that the name is <b>HolyPad</b>. If you see Open as Web App, switch it on. Tap <b>Add</b> at the top right.')],
  [tr('Запустите с иконки','Launch from the icon'),
   '<span class="home-demo"><span class="icon-title">'+mark(logo)+'HolyPad</span>'+lib+'</span>',
   tr('Вернитесь на экран «Домой». Пока есть интернет, нажмите на значок HolyPad и дождитесь появления песен. Теперь открывайте каталог <b>через эту иконку</b> даже без сети.',
      'Go to the Home Screen. While connected to the internet, tap HolyPad and wait for your library to appear. Use <b>this icon</b> to open the app, even offline.')]
 ]:[
  [tr('Скачайте APK','Download the APK'),card,
   tr('Откройте эту страницу в <b>Chrome</b>. Выберите <b>Android → Скачать APK</b>. Если выбрали поддержку проекта, закройте вкладку CloudTips и нажмите «Скачать APK». Для прямой загрузки выберите третью кнопку «Скачать сейчас». Файл загрузится с GitHub.',
      'Open this page in <b>Chrome</b>. Choose <b>Android → Download APK</b>. If you chose to support the project, close the CloudTips tab and tap “Download APK”. For a direct download, use the third option, “Download now”. The file comes from GitHub.')],
  [tr('Откройте загруженный файл','Open the download'),
   panel(head(tr('Скачанные файлы','Downloads'))+mark('<span>↓ &nbsp;'+file+'</span>',true)+buttons('Chrome',open)),
   tr('Нажмите <b>«Открыть»</b> в уведомлении о загрузке. Если оно исчезло, в Chrome нажмите <b>⋮ → Скачанные файлы</b> и выберите <b>'+file+'</b>.',
      'Tap <b>Open</b> in the download notification. If it disappeared, go to <b>⋮ → Downloads</b> in Chrome and tap <b>'+file+'</b>.')],
  [tr('Если Android запросил доступ','If Android asks for permission'),
   panel(head('Chrome')+caption(tr('Установка приложений из этого источника запрещена.','Your phone can’t install apps from this source.'))+buttons(cancel,tr('Настройки','Settings'))),
   tr('Если сразу появилась кнопка <b>«Установить»</b>, переходите к шагу 5. Если Android просит разрешение на установку из этого источника, нажмите <b>«Настройки»</b>.',
      'If <b>Install</b> is already available, skip to step 5. If Android asks for permission to install apps from this source, tap <b>Settings</b>.')],
  [tr('Дайте временный доступ','Allow this source temporarily'),
   panel(head(tr('Установка приложений','Install unknown apps'))+line('<b>Chrome</b>')+line('<span>'+allow+'</span>',mark(toggle()))),
   tr('Убедитесь, что выбран именно тот браузер или файловый менеджер, в котором открыт APK. Включите <b>«Разрешить установку из этого источника»</b> и вернитесь назад.',
      'Make sure you selected the browser or file manager that opened the APK. Turn on <b>Allow from this source</b> for that app, then go back.')],
  [tr('Установите HolyPad','Install HolyPad'),
   panel(line(logo,'<b>HolyPad</b>')+caption(tr('Установить это приложение?','Do you want to install this app?'))+buttons(cancel,tr('Установить','Install'))),
   tr('Проверьте название приложения и нажмите <b>«Установить»</b> или «Обновить». Если окно закрылось, снова откройте APK из загрузок. После установки нажмите <b>«Открыть»</b>.',
      'Check the app name and tap <b>Install</b> or Update. If the prompt closed, reopen the APK from Downloads. Once installation is complete, tap <b>Open</b>.')],
  [tr('Верните настройку обратно','Restore the permission'),
   panel(head('Chrome')+line('<span>'+allow+'</span>',mark(toggle(false)))) ,
   tr('Если вы включали разрешение, откройте <b>Настройки → Приложения → Специальный доступ → Установка неизвестных приложений</b>. Выберите тот же браузер или файловый менеджер и выключите разрешение.',
      'If you turned permission on, open <b>Settings → Apps → Special app access → Install unknown apps</b>. Select the same browser or file manager and switch permission off.')]
 ];
 const intro=pc?pc.intro:mac?tr('Бета для macOS 13 Ventura и новее. Один файл для Intel и Apple Silicon. У приложения пока нет подписи Developer ID и нотариального заверения Apple. На рисунках показаны основные действия.','Beta for macOS 13 Ventura or later. One file for Intel and Apple Silicon. The app does not yet have a Developer ID signature or Apple notarization. Illustrations show the main steps.'):iphone?tr('Если ссылка открылась в Telegram или другом мессенджере, выберите «Открыть в Safari». Добавляйте на экран «Домой» страницу со списком песен.',
   'From a messaging app, choose Open in Safari. Add the page showing your song library to the Home Screen.'):
  tr('Для Android 8 и новее. Названия пунктов могут отличаться в зависимости от модели телефона.',
     'For Android 8 and later. Menu names may vary by device.');
 const common=tr('Нажмите на любую картинку, чтобы рассмотреть шаги крупнее.',
   'Tap any picture to enlarge the steps.');
 const note=pc?pc.note:mac?tr('Не отключайте защиту Mac. При предупреждении об угрозе или повреждении файла не открывайте его. Перед обновлением сохраните копию каталога.', 'Keep Mac security enabled. Do not open a file reported as damaged or harmful. Back up your library before updates.'):iphone?tr('Добавляйте песни через значок на экране «Домой». У Safari и приложения могут быть разные каталоги. Для переноса используйте резервную копию.',
    'Add songs from the Home Screen app. Safari and the installed app can have separate libraries. Use a backup to move your songs.'):
   tr('Оставьте Play Защиту включённой. Если телефон сообщает об угрозе или установку запрещает администратор, остановитесь.',
      'Keep Play Protect on. Stop if your phone detects a threat or your administrator blocks the installation.');
 const help=pc?pc.help:mac?'https://support.apple.com/'+(lang==='ru'?'ru-ru/':'en-us/')+'102445':iphone?'https://support.apple.com/'+(lang==='ru'?'ru-ru/':'')+'guide/iphone/iphea86e5236/ios':'https://support.google.com/pixelphone/answer/7391672?hl='+lang;
 const button='<button type="button" class="btn primary walk-download">'+linkLabel(platform)+'</button>';
 const scene=body=>'<span aria-hidden="true" class="walk-scene '+platform+'"><span class="walk-frame">'+body+'</span></span>';
 const cards=()=>instructions.map(([title,body,text],i)=>
   '<li class="walk-card"><button class="walk-picture" type="button" aria-label="'+tr('Увеличить. Шаг ','Enlarge step ')+(i+1)+' · '+title+'">'+scene(body)+svg('zoom')+'</button>'+
   '<h3 class="walk-title"><span>'+(i+1)+'</span>'+title+'</h3><p>'+text+'</p></li>').join('');
 container.innerHTML='<div class="walk-intro"><p>'+intro+' '+common+'</p>'+button+'</div>'+(pc?pc.options:'')+'<ol class="walk-list"></ol>'+
  '<div class="walk-end"><p class="advice">'+note+' <a target="_blank" rel="noopener noreferrer" href="'+help+'">'+tr('Справка ','Help from ')+(pc?'Microsoft':iphone||mac?'Apple':'Google')+' ↗</a></p>'+button+'</div>';
 const zoom=i=>{
  const [title,body,text]=instructions[i],last=i===instructions.length-1;
  show((i+1)+' · '+title,scene(body)+'<p>'+text+'</p><div class="walk-nav">'+
    '<button class="btn secondary" id="walk-prev" '+(i===0?'disabled':'')+'>'+tr('Назад','Back')+'</button>'+
    '<span>'+(i+1)+' / '+instructions.length+'</span><button class="btn primary" id="walk-next">'+(last?tr('Готово','Done'):tr('Далее','Next'))+'</button></div>');
  $('modal').classList.add('walk-zoom');
  $('walk-prev').onclick=()=>zoom(i-1);
  $('walk-next').onclick=()=>last?$('modal').close():zoom(i+1);
 };
 const drawSteps=steps=>{
  instructions=steps;
  container.querySelector('.walk-list').innerHTML=cards();
  all('.walk-picture').forEach((el,i)=>el.onclick=()=>zoom(i));
 };
 drawSteps(instructions);
 if(pc)pc.bind(drawSteps);
 all('.walk-download').forEach(el=>el.onclick=openChoice);
}
