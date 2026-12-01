/* ============================================================
   "ТАЙНА СТАРОГО ОСОБНЯКА"
   Главы I и II.
   ============================================================ */

/* ---------- 1. ДАННЫЕ ИСТОРИИ ---------- */
const story = {
  "0": {
    text: `Вы — частный детектив. Сегодня ночью вам позвонили. На линии — взволнованный молодой женский голос: "Мой отец, мистер Блэквуд, исчез этой ночью. Полиция уже здесь, но они бездействуют — просто ходят по дому и задают вопросы слугам. Я не могу так больше. Пожалуйста, приезжайте. Я верю, что только вы сможете найти правду."
Вы приезжаете к особняку на Холмовой улице. У входа стоят полицейские машины.`,
    choices: [
      { text: "Отправиться в особняк", next: "1" }
    ]
  },

  "1": {
    text: `Перед вами старый особняк. У главного входа дежурят двое полицейских и о чем-то беседуют. Вы замечаете, что с правой стороны дома есть тропинка, ведущая к заднему входу. Там, кажется, никого нет. Как попасть в дом?`,
    choices: [
      { text: "Войти через главный вход", next: "2" },
      { text: "Обойти дом и войти через задний вход", next: "2" }
    ]
  },

  "2": {
    text: `Вы попадаете в просторный холл особняка. Осматриваете диван, столик рядом и комод. На полке шкафа вы случайно замечаете записку. Но вам ли она предназначена?`,
    choices: [
      {
        text: "Взять записку",
        next: "3",
        message: "В записке написано: 'Не доверяй слугам. Они знают больше, чем говорят.' Записка подписана инициалами — 'М.Б.'"
      },
      { text: "Пройти мимо", next: "3" }
    ]
  },

  "3": {
    text: `Вы осмотрели холл и решили продолжить расследование. Перед вами лестница на второй этаж и коридор, уходящий вглубь дома.`,
    choices: [
      { text: "Изучить первый этаж", next: "4a" },
      { text: "Подняться на второй этаж", next: "4b" }
    ]
  },

  "4a": {
    text: `Вы проходите по комнатам первого этажа. Гостиная, столовая, кухня — всё выглядит обычным, но в воздухе висит напряжение. Слуги избегают вашего взгляда.`,
    choices: [
      { text: "Зайти в кабинет хозяина", next: "5a" },
      { text: "Подняться на второй этаж", next: "4b" }
    ]
  },

  "4b": {
    text: `Вы поднимаетесь по скрипучей лестнице. На втором этаже несколько спален и библиотека. В коридорах тихо, лишь где-то в одной из комнат завывает ветер.`,
    choices: [
      { text: "Зайти в спальню хозяина", next: "5b" },
      { text: "Спуститься на первый этаж", next: "4a" }
    ]
  },

  "5a": {
    text: `Кабинет мистера Блэквуда. На массивном дубовом столе разбросаны документы. В углу стоит тяжелый сейф. Кажется, хозяин искал какие-то документы. Или наоборот что-то прятал?`,
    choices: [
      {
        text: "Изучить документы на столе",
        next: "5a",
        message: "Вы просматриваете документы. Это счета, письма от партнеров, налоговые декларации. Ничего необычного."
      },
      { text: "Открыть сейф", action: "safe" },
      { text: "Вернуться в коридор", next: "4a" }
    ]
  },

  "5b": {
    text: `Спальня мистера Блэквуда. Кровать не застелена — похоже, хозяин собирался уехать, но не успел. На прикроватной тумбочке лежит личный дневник в кожаном переплете. В шкафу — личные вещи: часы, портсигар, семейные фотографии.`,
    choices: [
      {
        text: "Прочитать дневник",
        next: "5b",
        message: "Вы открываете дневник и пролистываете его. Неожиданно из дневника выпадает фотография мистера Блэквуда и его жены, на обратной стороне которой надпись: 'Дата смерти - 14.03.1985.'",
        set_state: { code_found: true }
      },
      {
        text: "Изучить личные вещи",
        next: "5b",
        message: "Вы рассматриваете вещи. Часы остановились на 23:47. На обратной стороне портсигара гравировка: 'Моему дорогому мужу. С любовью, твоя Джулия'"
      },
      { text: "Вернуться в коридор", next: "4b" }
    ]
  },

  /* ==================== ГЛАВА II ==================== */

  "6": {
    text: `В комнату входит дочь хозяина. Она выглядит уставшей, но в её глазах мелькает надежда. Она крепко обнимает вас: "Спасибо, что приехали. Я знала, что только вы сможете найти правду. Идёмте, вам нужно поговорить с дворецким!"`,
    choices: [
      { text: "Пойти с девушкой", next: "8a" },
      { text: "Отказаться", next: "7" }
    ]
  },

  "7": {
    text: `Вы вернулись в холл. Справа на столе лежат ваши заметки. Куда направитесь дальше?`,
    summary_action: "logic_table",
    summary_requires: 4,
    choices: [
      { text: "Пойти в библиотеку", next: "8a" },
      { text: "Пойти на кухню", next: "8b" },
      { text: "Пойти в сад", next: "8c" },
      { text: "Пойти в уборную", next: "8d" }
    ]
  },

  "8a": {
    text: `Вы входите в библиотеку. Тяжелые дубовые стеллажи до потолка, запах старых книг и пыли. У окна, перебирая какие-то бумаги, стоит Джон, дворецкий. Он поднимает на вас взгляд: "Чем могу помочь, сэр?"`,
    choices: [
      {
        text: "Где вы были вечером?",
        message: `Детектив: "Джон, расскажите, где вы находились вчера вечером?" Джон задумался, поправив манжеты: "Вечером проводил инвентаризацию на складе."`,
        add_note: { id: 'butler_loc', title: 'Дворецкий', text: 'Вечером проводил инвентаризацию на складе' }
      },
      {
        text: "Что делали ночью?",
        message: `Детектив: "А что вы делали после полуночи?" Джон вздохнул: "В полночь, как и всегда, обходил особняк. Зашёл на кухню выключить оставленный свет."`,
        add_note: { id: 'butler_night', title: 'Дворецкий', text: 'В полночь обходил особняк. Зашёл на кухню выключить свет' }
      },
      {
        text: "Кого вы видели?",
        message: `Детектив: "Кого-нибудь встречали по пути?" Джон кивнул: "Видел в коридоре Горничную."`,
        add_note: { id: 'butler_saw', title: 'Дворецкий', text: 'Видел в коридоре Горничную' }
      },
      { text: "Закончить допрос", next: "7" }
    ]
  },

  "8b": {
    text: `Вы спускаетесь на кухню. Воздух пропитан запахом специй и жареного мяса. У плиты, помешивая что-то в чугунной кастрюле, стоит Мария, кухарка. Она вытирает руки о фартук: "Что вам угодно, детектив?"`,
    choices: [
      {
        text: "Где вы были вечером?",
        message: `Детектив: "Мария, где вы находились вчера вечером?" Мария нахмурилась: "Вечером я уезжала в город, надо было забрать сына из школы."`,
        add_note: { id: 'cook_loc', title: 'Кухарка', text: 'Вечером уезжала в город за сыном' }
      },
      {
        text: "Что делали ночью?",
        message: `Детектив: "А чем занимались ночью?" Мария пожала плечами: "К одиннадцати вернулась на кухню, готовила ужин. Закончила только в час ночи."`,
        add_note: { id: 'cook_night', title: 'Кухарка', text: 'Вернулась к 11, готовила ужин на кухне до 1 часа ночи' }
      },
      {
        text: "Кого вы видели?",
        message: `Детектив: "Кого-нибудь видели за это время?" Мария покачала головой: "Никого не видела, была сильно занята."`,
        add_note: { id: 'cook_saw', title: 'Кухарка', text: 'Никого не видела, была сильно занята' }
      },
      { text: "Закончить допрос", next: "7" }
    ]
  },

  "8c": {
    text: `Вы выходите в сад. Здесь царит идеальный порядок: кусты аккуратно подстрижены, дорожки выметены, клумбы ухожены. У садовой скамейки стоит Иван, садовник. Он кивает вам: "Слушаю вас, сэр."`,
    choices: [
      {
        text: "Где вы были вечером?",
        message: `Детектив: "Иван, где вы находились вчера вечером?" Иван кивнул: "Вечером я был в саду, заканчивал подстригать кусты."`,
        add_note: { id: 'gardener_loc', title: 'Садовник', text: 'Вечером был в саду, подстригал кусты' }
      },
      {
        text: "Что делали ночью?",
        message: `Детектив: "А ночью что делали?" Иван улыбнулся: "Ночью я дежурил, смотрел телевизор. Видел, что в кабинете хозяина горел свет около полуночи."`,
        add_note: { id: 'gardener_night', title: 'Садовник', text: 'Ночью дежурил, смотрел телевизор. Видел свет в кабинете около полуночи' }
      },
      {
        text: "Кого вы видели?",
        message: `Детектив: "Кого-нибудь видели?" Иван почесал затылок: "Помогал вечером кухарке переносить продукты на кухню."`,
        add_note: { id: 'gardener_saw', title: 'Садовник', text: 'Помогал вечером кухарке переносить продукты на кухню' }
      },
      { text: "Закончить допрос", next: "7" }
    ]
  },

  "8d": {
    text: `Вы заходите в уборную. Чистота идеальная — видимо, здесь только что убирались. У раковины, протирающей зеркало, стоит Анна, горничная. Она опускает глаза: "Да, сэр?"`,
    choices: [
      {
        text: "Где вы были вечером?",
        message: `Детектив: "Анна, где вы находились вчера вечером?" Анна опустила глаза: "Ближе к полуночи вытирала пыль в коридоре."`,
        add_note: { id: 'maid_loc', title: 'Горничная', text: 'Ближе к полуночи вытирала пыль в коридоре' }
      },
      {
        text: "Что делали ночью?",
        message: `Детектив: "А после уборки что делали?" Анна вздохнула: "После уборки пошла спать."`,
        add_note: { id: 'maid_night', title: 'Горничная', text: 'После уборки пошла спать' }
      },
      {
        text: "Кого вы видели?",
        message: `Детектив: "Кого-нибудь видели?" Анна кивнула: "Видела, как Дворецкий заходил на кухню."`,
        add_note: { id: 'maid_saw', title: 'Горничная', text: 'Видела, как Дворецкий заходил на кухню' }
      },
      { text: "Закончить допрос", next: "7" }
    ]
  },

  "9": {
    text: `Вы сопоставили все показания и заметили нестыковку. Кухарка утверждала, что уезжала и готовила ужин до часа ночи, но садовник помогал ей с продуктами, а дворецкий заходил на кухню и не видел её там. Она лгала. Она была в кабинете.

Дело приобретает неожиданный оборот...`,
    chapter_end: "КОНЕЦ ВТОРОЙ ГЛАВЫ",
    choices: [
      { text: "Начать расследование заново", action: "restart" }
    ]
  }
};

/* ---------- 2. СОСТОЯНИЕ ИГРЫ ---------- */
const state = {
  code_found: false,
  notes: []
};
let currentCardId = '0';

/* ---------- 3. DOM И КОНСТАНТЫ ---------- */
const textPage       = document.getElementById('text-page');
const textInner      = document.getElementById('text-inner');
const choicesPage    = document.getElementById('choices-page');
const flipper        = document.getElementById('flipper');
const notesContainer = document.getElementById('notes-container');

const modalOverlay  = document.getElementById('modal-overlay');
const modalClose    = document.getElementById('modal-close');
const modalText     = document.getElementById('modal-text');
const modalContinue = document.getElementById('modal-continue');

const tableOverlay  = document.getElementById('table-overlay');
const tableClose    = document.getElementById('table-close');
const tableCancel   = document.getElementById('table-cancel');
const tableVerify   = document.getElementById('table-verify');
const tableFeedback = document.getElementById('table-feedback');
const logicTableEl  = document.getElementById('logic-table');

const FLIP_MS = 800;
const TYPE_SPEED     = 35;
const TYPE_SPEED_MSG = 40;

let isFlipping = false;

/* Логическая таблица — константы */
const SUSPECTS  = ['Садовник', 'Кухарка', 'Дворецкий', 'Горничная'];
const LOCATIONS = ['Сад', 'Кухня', 'Коридор', 'Кабинет'];
const SOLUTION = {
  'Садовник':  { 'Сад': true,  'Кухня': false, 'Коридор': false, 'Кабинет': false },
  'Кухарка':   { 'Сад': false, 'Кухня': false, 'Коридор': false, 'Кабинет': true  },
  'Дворецкий': { 'Сад': false, 'Кухня': true,  'Коридор': false, 'Кабинет': false },
  'Горничная': { 'Сад': false, 'Кухня': false, 'Коридор': true,  'Кабинет': false }
};

/* ---------- 4. ЦЕНТРИРОВАНИЕ ТЕКСТА ---------- */
let centerRAF = null;

function scheduleCenter() {
  if (centerRAF) return;
  centerRAF = requestAnimationFrame(() => {
    centerRAF = null;
    centerText();
  });
}

function centerText() {
  const cs = getComputedStyle(textPage);
  const availH = textPage.clientHeight
               - parseFloat(cs.paddingTop)
               - parseFloat(cs.paddingBottom);
  const textH = textInner.scrollHeight;
  const dy = textH < availH ? Math.max(0, (availH - textH) / 2) : 0;
  textInner.style.transform = `translateY(${dy}px)`;
}

/* ---------- 5. ПЕЧАТНАЯ МАШИНКА ---------- */
function typeWriter(element, text, speed = TYPE_SPEED, shouldCancel = null, onTick = null) {
  element.textContent = '';

  return new Promise(resolve => {
    let i = 0;
    const finish = () => resolve();

    const tick = () => {
      if (shouldCancel && shouldCancel()) { finish(); return; }
      if (i < text.length) {
        element.textContent += text[i++];
        if (onTick) onTick();
        setTimeout(tick, speed);
      } else {
        finish();
      }
    };

    if (!text) { finish(); return; }
    tick();
  });
}

/* ---------- 6. ПЕРЕВОРОТ СТРАНИЦ ---------- */
function flipTo(renderFn) {
  if (isFlipping) return;
  isFlipping = true;

  textPage.classList.add('hidden-content');
  choicesPage.classList.add('hidden-content');
  flipper.classList.add('turning');

  setTimeout(() => {
    flipper.classList.remove('turning');
    textPage.classList.remove('hidden-content');
    choicesPage.classList.remove('hidden-content');
    isFlipping = false;
    renderFn();
  }, FLIP_MS + 20);
}

function goTo(id) {
  currentCardId = id;
  flipTo(() => renderCard(id));
}

/* ---------- 7. ХЕЛПЕРЫ ОТРИСОВКИ ---------- */
function setChoices(items) {
  choicesPage.replaceChildren();

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn' + (item.accent ? ' choice-btn-accent' : '');
    btn.textContent = item.text;
    btn.addEventListener('click', () => {
      if (isFlipping) return;
      item.onClick();
    });
    choicesPage.appendChild(btn);
  });

  choicesPage.scrollTop = 0;
}

function resetTextArea() {
  textInner.replaceChildren();
  textInner.style.transition = 'none';
  textInner.style.transform  = 'translateY(0)';
  void textInner.offsetHeight;
  textInner.style.transition = '';
  textPage.scrollTop = 0;
}

/* ---------- 8. ЗАМЕТКИ-СТИКЕРЫ ---------- */
function addNote(note) {
  if (state.notes.some(n => n.id === note.id)) return;
  state.notes.push(note);

  const sticker = document.createElement('div');
  sticker.className = 'sticker';

  const h = document.createElement('h4');
  h.textContent = note.title;

  const p = document.createElement('p');
  p.textContent = note.text;

  sticker.append(h, p);
  notesContainer.appendChild(sticker);
}

/* ---------- 9. ОТРИСОВКА КАРТОЧКИ ---------- */
async function renderCard(id) {
  const card = story[id];
  if (!card) return;

  resetTextArea();
  choicesPage.replaceChildren();

  const p = document.createElement('p');
  p.className = 'story-text';
  textInner.appendChild(p);

  scheduleCenter();

  await typeWriter(p, card.text, TYPE_SPEED, () => !p.isConnected, scheduleCenter);
  if (!p.isConnected) return;

  // Надпись «КОНЕЦ ГЛАВЫ» (если задана в карточке)
  if (card.chapter_end) {
    const end = document.createElement('p');
    end.className = 'chapter-end';
    end.textContent = card.chapter_end;
    textInner.appendChild(end);
    scheduleCenter();
  }

  const items = (card.choices || []).map(choice => ({
    text: choice.text,
    onClick: () => handleChoice(choice)
  }));

  // Динамическая кнопка «Подвести итоги»
  if (card.summary_action === 'logic_table' &&
      state.notes.length >= (card.summary_requires || 0)) {
    items.push({
      text: 'Подвести итоги',
      accent: true,
      onClick: () => openLogicTable()
    });
  }

  setChoices(items);
}

/* ---------- 10. ЛОГИКА ВЫБОРА ---------- */
function handleChoice(choice) {
  const proceed = () => {
    if (choice.action === 'restart') {
      state.code_found = false;
      state.notes = [];
      notesContainer.replaceChildren();
      goTo('0');
      return;
    }

    applyState(choice.set_state);
    if (choice.add_note) addNote(choice.add_note);

    if (choice.action === 'safe') {
      openSafe();
      return;
    }
    if (choice.next && choice.next !== currentCardId) {
      goTo(choice.next);
    }
  };

  if (choice.message) {
    showMessage(choice.message, proceed);
  } else {
    proceed();
  }
}

function applyState(patch) {
  if (!patch) return;
  Object.keys(patch).forEach(key => { state[key] = patch[key]; });
}

/* ---------- 11. МОДАЛЬНОЕ ОКНО (диалоги / сообщения) ---------- */
async function showMessage(text, onContinue) {
  modalText.textContent = '';
  modalContinue.classList.remove('visible');
  modalOverlay.classList.add('show');

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    modalOverlay.classList.remove('show');
    modalContinue.onclick = null;
    modalClose.onclick = null;
    modalOverlay.onclick = null;
    if (onContinue) setTimeout(onContinue, 260);
  };

  modalContinue.onclick = close;
  modalClose.onclick = close;
  modalOverlay.onclick = (e) => {
    if (e.target === modalOverlay) close();
  };

  await typeWriter(
    modalText,
    text,
    TYPE_SPEED_MSG,
    () => !modalOverlay.classList.contains('show')
  );
  if (!closed) modalContinue.classList.add('visible');
}

/* ---------- 12. СЕЙФ ---------- */
function openSafe() {
  if (!state.code_found) {
    showMessage(
      'Сейф заперт. На панели мигает красный индикатор — требуется код.',
      null
    );
    return;
  }
  flipTo(renderSafePanel);
}

async function renderSafePanel() {
  resetTextArea();
  choicesPage.replaceChildren();

  const p = document.createElement('p');
  p.className = 'story-text';
  textInner.appendChild(p);

  scheduleCenter();

  await typeWriter(
    p,
    'Вы стоите перед тяжелым сейфом. На панели мигает красный индикатор — замок ждет код.',
    TYPE_SPEED,
    () => !p.isConnected,
    scheduleCenter
  );
  if (!p.isConnected) return;

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'code-input';
  input.placeholder = 'Введите код';
  input.maxLength = 12;
  input.autocomplete = 'off';
  input.inputMode = 'numeric';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'choice-btn';
  btn.textContent = 'Открыть сейф';

  const submit = () => {
    if (isFlipping) return;

    if (input.value.trim() === '14031985') {
      flipTo(showEnding);
    } else {
      showMessage(
        'Код неверный. Сейф остаётся запертым.',
        () => goTo('5a')
      );
    }
  };

  btn.addEventListener('click', submit);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

  choicesPage.append(input, btn);
  input.focus();
}

/* ---------- 13. КОНЕЦ ПЕРВОЙ ГЛАВЫ ---------- */
async function showEnding() {
  resetTextArea();
  choicesPage.replaceChildren();

  const p = document.createElement('p');
  p.className = 'story-text';
  textInner.appendChild(p);

  scheduleCenter();

  await typeWriter(
    p,
    'Вы вводите код 14031985. Сейф открывается с тяжелым щелчком. ' +
    'Внутри — папка с документами. Вы быстро просматриваете их: поддельные ' +
    'завещания, фиктивные переводы крупных сумм на оффшорные счета... ' +
    'И тут раздается стук в дверь. Расследование только начинается...',
    TYPE_SPEED,
    () => !p.isConnected,
    scheduleCenter
  );
  if (!p.isConnected) return;

  const end = document.createElement('p');
  end.className = 'chapter-end';
  end.textContent = 'КОНЕЦ ПЕРВОЙ ГЛАВЫ';
  textInner.appendChild(end);

  scheduleCenter();

  setChoices([{
    text: 'Продолжить расследование',
    onClick: () => goTo('6')
  }]);
}

/* ---------- 14. ЛОГИЧЕСКАЯ ТАБЛИЦА (в модальном окне) ---------- */
function openLogicTable() {
  if (isFlipping) return;
  buildLogicTable();
  tableFeedback.textContent = '';
  tableOverlay.classList.add('show');
}

function buildLogicTable() {
  logicTableEl.replaceChildren();

  // thead
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  headRow.appendChild(document.createElement('th'));
  LOCATIONS.forEach(loc => {
    const th = document.createElement('th');
    th.textContent = loc;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  logicTableEl.appendChild(thead);

  // tbody с кастомными ячейками
  const tbody = document.createElement('tbody');
  SUSPECTS.forEach(suspect => {
    const tr = document.createElement('tr');

    const th = document.createElement('th');
    th.textContent = suspect;
    tr.appendChild(th);

    LOCATIONS.forEach(loc => {
      const td = document.createElement('td');
      td.className = 'table-cell';
      td.dataset.state = 'empty';
      td.dataset.suspect = suspect;
      td.dataset.location = loc;

      td.addEventListener('click', () => {
        const cur = td.dataset.state;
        const next = cur === 'empty' ? 'plus'
                   : cur === 'plus'  ? 'minus'
                                     : 'empty';
        td.dataset.state = next;
        td.textContent = next === 'plus'  ? '+'
                       : next === 'minus' ? '−'
                                          : '';
      });

      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
  logicTableEl.appendChild(tbody);
}

function closeLogicTable() {
  tableOverlay.classList.remove('show');
}

function verifyLogicTable() {
  const cells = logicTableEl.querySelectorAll('.table-cell');
  let allMatch = true;

  for (const cell of cells) {
    const suspect = cell.dataset.suspect;
    const loc     = cell.dataset.location;
    const marked  = cell.dataset.state === 'plus';   // «+» = «был там»
    if (marked !== SOLUTION[suspect][loc]) {
      allMatch = false;
      break;
    }
  }

  if (allMatch) {
    tableFeedback.textContent = '';
    closeLogicTable();
    setTimeout(() => goTo('9'), 260);
  } else {
    tableFeedback.textContent = 'Пока не сходится. Перепроверьте выводы.';
  }
}

/* Подключаем обработчики модалки таблицы один раз */
tableVerify.addEventListener('click', verifyLogicTable);
tableCancel.addEventListener('click', closeLogicTable);
tableClose.addEventListener('click', closeLogicTable);
tableOverlay.addEventListener('click', e => {
  if (e.target === tableOverlay) closeLogicTable();
});

/* ---------- 15. СТАРТ ИГРЫ ---------- */
renderCard('0');