const $ = (id) => document.getElementById(id);
const screens = [...document.querySelectorAll('.screen')];
const STORAGE_KEY = 'sbr-ussr-game-v4';
const TOTAL_SECONDS = 15 * 60;
const introPages = [
  {src:'assets/manga-announcement.jpg',title:'Объявление гонки',caption:'ОБЪЯВЛЕНИЕ ГОНКИ'},
  {src:'assets/manga-zhenya-past-1.jpg',title:'Прошлое Жени',caption:'ПРОШЛОЕ ЖЕНИ · I'},
  {src:'assets/manga-zhenya-past-2.webp',title:'Прошлое Жени · часть II',caption:'ПРОШЛОЕ ЖЕНИ · II'},
  {src:'assets/manga-zhenya-past-3.png',title:'Прошлое Жени · часть III',caption:'ПРОШЛОЕ ЖЕНИ · III'},
  {src:'assets/manga-train.jpg',title:'Поезд',caption:'ДОРОГА К СТАРТУ'},
  {src:'assets/manga-race-start.png',title:'Старт гонки',caption:'СТАРТ ГОНКИ'}
];
const interludes = {
  2:{src:'assets/menu-bg.jpg',title:'Передышка на маршруте',caption:'ПРОМЕЖУТОЧНАЯ СЦЕНА'},
  3:{src:'assets/manga-scene-2.jpg',title:'Сцена номер два',caption:'СЦЕНА II'},
  4:{src:'assets/manga-scene-3.jpg',title:'Сцена номер три',caption:'СЦЕНА III'}
};
const finalRaceScene = {src:'assets/manga-scene-4.jpg',title:'Последний рывок',caption:''};
const variants = {
  1:[
    {title:'Задача 1',answerWord:'RUZA',desc:'Вычислите произведение матриц A × B. Введите все элементы результата AB по строкам.',tag:'УМНОЖЕНИЕ · 2×2',matrices:[{name:'A',v:[[21,18],[1,26]]},{name:'B',v:[[0,1],[1,0]]}],answer:'18 21 26 1',answerMode:'numbers',rule:'Введите все элементы AB по строкам: 4 числа. Английский алфавит: A = 1, …, Z = 26. Здесь нужно указать именно числа, не название города.'},
    {title:'Задача 2',answerWord:'MOSCOW',desc:'Вычислите произведение матриц A × B. Для ответа понадобятся элементы первых двух строк AB.',tag:'УМНОЖЕНИЕ · 3×3',matrices:[{name:'A',v:[[13,2,19],[3,12,23],[5,7,4]]},{name:'B',v:[[1,1,0],[0,1,0],[0,0,1]]}],answer:'13 15 19 3 15 23',answerMode:'numbers',rule:'Введите элементы первой и второй строк AB: 6 чисел. Записывайте числа по строкам слева направо.'},
    {title:'Задача 3',answerWord:'NOVGOROD',desc:'Найдите произведение матриц A × B. Из результата возьмите первые две строки и два первых элемента третьей строки.',tag:'УМНОЖЕНИЕ · 3×3',matrices:[{name:'A',v:[[14,15,8],[7,15,11],[15,4,6]]},{name:'B',v:[[1,0,1],[0,1,0],[0,0,1]]}],answer:'14 15 22 7 15 18 15 4',answerMode:'numbers',rule:'Введите первую и вторую строки AB, затем два первых элемента третьей строки: всего 8 чисел. Порядок ввода: слева направо, сверху вниз.'},
    {title:'Задача 4',answerWord:'FINISH',desc:'Умножьте матрицы A и B. Для ответа используйте первую и последнюю строки полученной матрицы AB.',tag:'УМНОЖЕНИЕ · 3×3',matrices:[{name:'A',v:[[9,14,6],[2,5,7],[19,8,9]]},{name:'B',v:[[0,1,0],[0,0,1],[1,0,0]]}],answer:'6 9 14 9 19 8',answerMode:'numbers',rule:'Введите первую строку AB, затем последнюю строку AB: всего 6 чисел. Сохраняйте порядок элементов в строках.'},
    {title:'Задача 5',answerWord:'VOLOKOLAMSK',desc:'Последнее умножение матриц на маршруте. Найдите AB и выпишите требуемые элементы.',tag:'УМНОЖЕНИЕ · 4×4',matrices:[{name:'A',v:[[7,15,12,15],[10,15,12,1],[10,19,11,3],[4,8,2,6]]},{name:'B',v:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[1,0,0,1]]}],answer:'22 15 12 15 11 15 12 1 13 19 11',answerMode:'numbers',rule:'Введите первую и вторую строки AB, затем три первых элемента третьей строки: всего 11 чисел. Записывайте по строкам слева направо.'}
  ],
  2:[
    {title:'Контрольный пункт №1',desc:'Вычислите произведение матриц A × B. Введите слово, полученное из элементов первой и второй строк AB.',tag:'УМНОЖЕНИЕ · 3×3',matrices:[{name:'A',v:[[13,2,17],[3,12,11],[1,2,3]]},{name:'B',v:[[1,1,0],[0,1,1],[0,0,1]]}],answer:'MOSCOW',rule:'Введите элементы первой и второй строк AB: 6 чисел. Перевод: 1 = A, 2 = B, …, 26 = Z. В ответ впишите только слово.'},
    {title:'Контрольный пункт №2',desc:'Умножьте матрицы A и B. Получите четыре числа и восстановите слово.',tag:'УМНОЖЕНИЕ · 2×2',matrices:[{name:'A',v:[[2,18],[0,5]]},{name:'B',v:[[1,0],[1,1]]}],answer:'TREE',rule:'Введите элементы AB по строкам слева направо: 4 числа. Переведите их в буквы английского алфавита.'},
    {title:'Контрольный пункт №3',desc:'Найдите произведение A × B. Извлеките угловые элементы результата по часовой стрелке.',tag:'УМНОЖЕНИЕ · 3×3',matrices:[{name:'A',v:[[23,2,5],[3,1,4],[20,6,19]]},{name:'B',v:[[1,1,0],[0,1,0],[0,0,1]]}],answer:'WEST',rule:'Введите угловые элементы AB по часовой стрелке, начиная с верхнего левого: 4 числа. Затем прочитайте полученное слово.'},
    {title:'Контрольный пункт №4',desc:'Умножьте матрицы и восстановите слово, зашифрованное перестановкой столбцов.',tag:'УМНОЖЕНИЕ · 2×2',matrices:[{name:'A',v:[[1,18],[5,3]]},{name:'B',v:[[0,1],[1,0]]}],answer:'RACE',rule:'Введите элементы AB по строкам слева направо: 4 числа. Переведите числа в буквы.'},
    {title:'Контрольный пункт №5',desc:'Последнее вычисление перед финишем. Найдите произведение матриц и восстановите итоговое слово.',tag:'УМНОЖЕНИЕ · 3×3',matrices:[{name:'A',v:[[16,2,7],[26,1,2],[5,3,1]]},{name:'B',v:[[1,1,0],[0,1,1],[0,0,1]]}],answer:'PRIZE',rule:'Введите первую строку AB, затем два оставшихся элемента первого столбца: 5 чисел. Переведите их в буквы.'}
  ]
};
const checkpointNames=['Стартовая линия','Первый перегон','Середина пути','Последний перегон','Финиш в Москве'];
let game=null, timerInterval=null, soundEnabled=true, currentMangaPages=[], mangaIndex=0, afterMangaAction=null;
const audio={menu:$('menuAudio'),manga:$('mangaAudio'),ending:$('endingAudio')};
let activeAudio=null;
function syncAudioForScreen(id){
  const which=(id==='menu'||id==='variants'||id==='about')?'menu':id==='manga'?'manga':id==='ending'?'ending':null;
  Object.entries(audio).forEach(([key,a])=>{
    a.muted=!soundEnabled;
    if(key!==which||!soundEnabled)a.pause();
  });
  if(!soundEnabled||!which){activeAudio=null;return;}
  const a=audio[which];activeAudio=which;a.volume=.48;a.muted=false;
  if(a.paused)a.play().catch(()=>{});
}
function showScreen(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));$('topTimer').classList.toggle('hidden',id!=='task'&&id!=='map');syncAudioForScreen(id);window.scrollTo({top:0,behavior:'instant'});}
function stopAudio(){Object.values(audio).forEach(a=>{a.pause();a.muted=!soundEnabled;});activeAudio=null;}
function playAudio(which){syncAudioForScreen(which==='menu'?'menu':which==='manga'?'manga':'ending');}
function updateSoundButton(){const button=$('soundToggle');button.innerHTML=soundEnabled?'♫ <span>ЗВУК</span>':'♪ <span>ВЫКЛ.</span>';button.setAttribute('aria-pressed',String(!soundEnabled));button.setAttribute('aria-label',soundEnabled?'Выключить звук':'Включить звук');}
$('soundToggle').addEventListener('click',()=>{
  soundEnabled=!soundEnabled;
  updateSoundButton();
  const active=document.querySelector('.screen.active')?.id;
  if(!soundEnabled){
    activeAudio=null;
    Object.values(audio).forEach(a=>{a.muted=true;a.pause();});
  }else{
    Object.values(audio).forEach(a=>{a.muted=false;});
    syncAudioForScreen(active);
  }
});
document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.screen)));
$('brandHome').addEventListener('click',e=>{e.preventDefault();if(confirm('Вернуться в главное меню? Текущий заезд сохранится.'))showScreen('menu');});
$('newGameBtn').addEventListener('click',()=>showScreen('variants'));
$('resumeBtn').addEventListener('click',resumeGame);
document.querySelectorAll('[data-variant]').forEach(b=>b.addEventListener('click',()=>startGame(Number(b.dataset.variant))));
function saveGame(){if(game)localStorage.setItem(STORAGE_KEY,JSON.stringify(game));}
function loadGame(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'null')}catch{return null}}
function updateResume(){const saved=loadGame();$('resumeBtn').classList.toggle('hidden',!(saved&&saved.status==='playing'&&remainingFor(saved)>0));}
function remainingFor(g){if(!g)return 0;const base=Number.isFinite(g.remainingSeconds)?g.remainingSeconds:Math.max(0,Math.ceil(((g.deadline||0)-Date.now())/1000));if(g.timerRunning&&g.lastTickAt)return Math.max(0,base-Math.floor((Date.now()-g.lastTickAt)/1000));return Math.max(0,base);}
function startGame(variant){game={variant,task:0,score:0,status:'playing',answered:false,remainingSeconds:TOTAL_SECONDS,timerRunning:false,lastTickAt:null,elapsed:0};saveGame();openManga(introPages,()=>{renderTask();showScreen('task');startTimer();});}
function resumeGame(){const saved=loadGame();if(!saved||saved.status!=='playing'){updateResume();return;}game=saved;if(remaining()<=0){finishGame(true);return;}renderTask();showScreen('task');if(!game.answered)startTimer();else pauseTimer();}
function openManga(pages,callback){currentMangaPages=pages;mangaIndex=0;afterMangaAction=callback;renderManga();showScreen('manga');}
function renderManga(){const p=currentMangaPages[mangaIndex];$('mangaImage').src=p.src;$('mangaImage').alt=p.title;$('mangaHeading').textContent=p.title;$('mangaCaption').textContent=p.caption;$('mangaCounter').textContent=`${String(mangaIndex+1).padStart(2,'0')} / ${String(currentMangaPages.length).padStart(2,'0')}`;$('mangaPrev').disabled=mangaIndex===0;$('mangaNext').textContent=mangaIndex===currentMangaPages.length-1?(currentMangaPages===introPages?'READY · НАЧАТЬ ГОНКУ →':'ПРОДОЛЖИТЬ →'):'ДАЛЕЕ →';$('mangaHint').textContent=afterMangaAction?'ПРОЛОГ · ПЕРЕД СТАРТОМ':'СЮЖЕТНАЯ ВСТАВКА';}
$('mangaPrev').addEventListener('click',()=>{mangaIndex=Math.max(0,mangaIndex-1);renderManga();});
$('mangaNext').addEventListener('click',()=>{if(mangaIndex<currentMangaPages.length-1){mangaIndex++;renderManga();}else{const cb=afterMangaAction;afterMangaAction=null;if(cb)cb();else{renderTask();showScreen('task');}}});
function matrixHTML(name,m){return `<div class="matrix-block"><span class="matrix-name">${name}</span><table class="matrix">${m.map(row=>`<tr>${row.map(n=>`<td>${n}</td>`).join('')}</tr>`).join('')}</table></div>`;}
function renderTask(){if(!game)return;const tasks=variants[game.variant],t=tasks[game.task];$('variantLabel').textContent=`ВАРИАНТ 0${game.variant}`;$('taskIndex').textContent=String(game.task+1).padStart(2,'0');$('taskTag').textContent=t.tag;$('taskTitle').textContent=t.title;$('taskDescription').textContent=t.desc;$('taskRule').textContent=t.rule;$('matrixArea').innerHTML=t.matrices.map((m,i)=>`${i?'<span class="matrix-operator">×</span>':''}${matrixHTML(m.name,m.v)}`).join('');$('answerInput').value='';$('answerInput').disabled=!!game.answered;$('answerInput').placeholder=game.variant===1?'Введите числа через пробел…':'Введите полученное слово…';$('answerFeedback').textContent=game.answered?(game.lastCorrect?'ВЕРНО':'НЕВЕРНО') :'';$('answerFeedback').className=`answer-feedback ${game.answered?(game.lastCorrect?'good':'bad'):''}`;$('submitAnswer').classList.toggle('hidden',!!game.answered);$('continueBtn').classList.toggle('hidden',!game.answered);$('continueBtn').textContent=game.task===4?'К ФИНИШУ →':'СЛЕДУЮЩИЙ ЭТАП →';updateProgress();saveGame();}
function updateProgress(){const done=game.task;const percent=done/5*100;$('progressFill').style.width=`${percent}%`;$('progressLabel').innerHTML=`ТВЕРЬ <i>→</i> МОСКВА · ${done} / 5`;$('routeStage').textContent=`${done} / 5 ЭТАПОВ`;const coords=[[45,30],[92,67],[145,105],[210,145],[275,180]];const [x,y]=coords[done];$('routeRider').setAttribute('transform',`translate(${x} ${y})`);const path=$('routeDone');const routeLength=path.getTotalLength();path.style.strokeDasharray=routeLength;path.style.strokeDashoffset=routeLength*(1-done/5);const [lx,ly]=[[90,80],[205,125],[330,170],[500,240],[700,300]][done];$('largeRider').setAttribute('transform',`translate(${lx} ${ly})`);const largePath=$('largeRouteDone');const largeLength=largePath.getTotalLength();largePath.style.strokeDasharray=largeLength;largePath.style.strokeDashoffset=largeLength*(1-done/5);renderCheckpoints();}
function renderCheckpoints(){const wrap=$('checkpointList');if(!wrap)return;wrap.innerHTML=checkpointNames.map((n,i)=>`<div class="checkpoint ${i<game.task?'done':''}"><b>0${i+1}</b><span>${n.toUpperCase()}</span></div>`).join('');}
function parseAnswer(s){return s.toUpperCase().replace(/[^A-ZА-Я0-9]/g,'');}
function normalizeNumberSequence(s){const parts=s.trim().split(/[\s,;]+/).filter(Boolean);if(!parts.length||parts.some(part=>!/^\d+$/.test(part)))return '';return parts.map(part=>String(Number(part))).join(' ');}
$('submitAnswer').addEventListener('click',()=>{if(!game||game.answered)return;const t=variants[game.variant][game.task];const raw=$('answerInput').value;const entered=game.variant===1?normalizeNumberSequence(raw):parseAnswer(raw);const decodedWord=game.variant===1?parseAnswer(raw):'';if(!entered&&!decodedWord){$('answerFeedback').textContent='Введите ответ перед отправкой.';$('answerFeedback').className='answer-feedback bad';return;}game.answered=true;pauseTimer();const correct=game.variant===1?(entered===normalizeNumberSequence(t.answer)||decodedWord===t.answerWord):entered===parseAnswer(t.answer);game.lastCorrect=correct;if(correct)game.score++;$('answerInput').disabled=true;$('submitAnswer').classList.add('hidden');$('answerFeedback').textContent=correct?'ВЕРНО':'НЕВЕРНО';$('answerFeedback').className=`answer-feedback ${correct?'good':'bad'}`;$('continueBtn').classList.remove('hidden');$('continueBtn').textContent=game.task===4?'К ФИНИШУ →':'СЛЕДУЮЩИЙ ЭТАП →';saveGame();});
$('continueBtn').addEventListener('click',()=>{if(!game||!game.answered)return;pauseTimer();const completed=game.task+1;game.task=completed;game.answered=false;if(completed>=5){finishGame(false);return;}const page=interludes[completed];const beginNextTask=()=>{saveGame();renderTask();showScreen('task');startTimer();};if(page){openManga([page],beginNextTask);}else beginNextTask();});
function formatTime(s){s=Math.max(0,s);return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;}
function remaining(){return remainingFor(game);}
function pauseTimer(){if(!game)return;game.remainingSeconds=remaining();game.timerRunning=false;game.lastTickAt=null;clearInterval(timerInterval);saveGame();renderTimer();}
function renderTimer(){if(!game)return;const t=formatTime(remaining());$('taskTimer').textContent=t;$('topTimer').querySelector('b').textContent=t;}
function startTimer(){clearInterval(timerInterval);if(!game||game.answered)return;if(!game.timerRunning){game.timerRunning=true;game.lastTickAt=Date.now();saveGame();}renderTimer();timerInterval=setInterval(()=>{if(!game)return;renderTimer();if(remaining()<=0){game.remainingSeconds=0;game.timerRunning=false;game.lastTickAt=null;saveGame();clearInterval(timerInterval);finishGame(true);}},250);}
function finishGame(timedOut){
  pauseTimer();if(!game)return;
  const elapsed=TOTAL_SECONDS-remaining();
  game.status='finished';game.elapsed=elapsed;game.remainingSeconds=remaining();game.timerRunning=false;game.lastTickAt=null;localStorage.setItem(STORAGE_KEY,JSON.stringify(game));
  const perfect=!timedOut&&game.task>=5&&game.score===5,good=!timedOut&&game.task>=5&&game.score>=3;
  const ending=perfect
    ?{winPage:{src:'assets/ending-zhora-alt.jpg',title:'Победа Жоры',caption:''},img:'assets/ending-gyro.jpg',stamp:'ПОБЕДА',title:'Жора Цепелев',text:'Жора Цепелев, молодой майор НКВД, стал победителем, который сделал то, чего желал: смягчил закон о расстреле. Всё благодаря его славе как победителя в гонке. А Женя… он стал его другом по окончании гонки, и оба работают над тем, как вернуть честное имя Евгения.'}
    :good
      ?{winPage:{src:'assets/ending-zhenya-alt.jpg',title:'Победа Жени',caption:''},img:'assets/ending-johnny.jpg',stamp:'ФИНИШ',title:'Женя Звездаков',text:'Евгений Звёздаков вернул своё имя, власть признала его старания и потому простила за его критику. Позже он переехал жить в Москву. А Жора… что ж, не всем везёт: по причине того, что он стал вторым, его просьбу о смягчении закона не приняли. Зато он обрёл друга по имени Женя в этой самой гонке.'}
      :{img:'assets/ending-fail.jpg',stamp:'ПОРАЖЕНИЕ',title:'Гонка не покорилась',text:'По окончании гонки ни Жора, ни Женя не смогли обрести счастье. Жору уволили за позорный провал, а Женя потратил все деньги на участие в гонке. И оба блуждают в этой непроглядной тьме, где отчаяние их побороло…'};
  if(timedOut)ending.text='Время вышло. '+ending.text;
  const showFinal=()=>{
    $('endingImage').src=ending.img;$('endingStamp').textContent=ending.stamp;$('endingTitle').textContent=ending.title;$('endingText').textContent=ending.text;
    $('endingKicker').textContent=timedOut?'ВРЕМЯ ИСТЕКЛО':'ГОНКА ЗАВЕРШЕНА';
    $('finalScore').textContent=`${game.score} / 5`;$('finalTime').textContent=formatTime(elapsed);$('finalVariant').textContent=`0${game.variant}`;
    showScreen('ending');updateResume();
  };
  const showConditionalEnding=()=>{if(ending.winPage)openManga([ending.winPage],showFinal);else showFinal();};
  if(timedOut)showFinal();else openManga([finalRaceScene],showConditionalEnding);
}
$('mapOpen').addEventListener('click',()=>{renderCheckpoints();showScreen('map');});$('mapBack').addEventListener('click',()=>{showScreen('task');startTimer();});
$('endingMenu').addEventListener('click',()=>{clearInterval(timerInterval);game=null;updateResume();showScreen('menu');});
$('answerInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!$('submitAnswer').classList.contains('hidden'))$('submitAnswer').click();});
// Restore a running race after refresh. The deadline is absolute, so time continues while the page is closed.
window.addEventListener('load',()=>{updateSoundButton();const saved=loadGame();if(saved&&saved.status==='playing'){game=saved;if(remaining()<=0){finishGame(true);}else{$('resumeBtn').classList.remove('hidden');}}else updateResume();});
