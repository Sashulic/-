/* ============================================================
   "ТАЙНА СТАРОГО ОСОБНЯКА"
   Логика повторяет Python-прототип.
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
  }
};

/* ---------- 2. СОСТОЯНИЕ ИГРЫ ---------- */
const state = { code_found: false };
let currentCardId = '0';

/* ---------- 3. DOM И КОНСТАНТЫ ---------- */
const textPage    = document.getElementById('text-page');
const textInner   = document.getElementById('text-inner');
const choicesPage = document.getElementById('choices-page');
const flipper     = document.getElementById('flipper');

const modalOverlay  = document.getElementById('modal-overlay');
const modalClose    = document.getElementById('modal-close');
const modalText     = document.getElementById('modal-text');
const modalContinue = document.getElementById('modal-continue');

const FLIP_MS = 800;   // длительность переворота (синхр. с CSS)

/* Скорость печати.
   Ориентир — средняя скорость чтения взрослого человека (~200-250 слов/мин ≈ 40 мс/символ).
   Берём чуть быстрее, чтобы не утомлять, но заметно медленнее, чем раньше. */
const TYPE_SPEED     = 35;   // карточки
const TYPE_SPEED_MSG = 40;   // модальные сообщения

let isFlipping = false;

/* ---------- 4. ВЕРТИКАЛЬНОЕ ЦЕНТРИРОВАНИЕ ТЕКСТА ----------
   Сдвигаем .text-inner вниз через transform. Благодаря CSS-transition
   любой "перескок" при переносе строки или появлении нового абзаца
   анимируется плавно (0.25s), а не мигает. */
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

  // Пустая страница — держим по центру "нулевой" текст
  const dy = textH < availH ? Math.max(0, (availH - textH) / 2) : 0;
  textInner.style.transform = `translateY(${dy}px)`;
}

/* ---------- 5. ПЕЧАТНАЯ МАШИНКА ----------
   onTick — необязательный колбэк на каждый напечатанный символ. */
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
    btn.className = 'choice-btn';
    btn.textContent = item.text;
    btn.addEventListener('click', () => {
      if (isFlipping) return;
      item.onClick();
    });
    choicesPage.appendChild(btn);
  });

  choicesPage.scrollTop = 0;
}

/* Полностью очистить левую страницу и мгновенно сбросить сдвиг */
function resetTextArea() {
  textInner.replaceChildren();
  textInner.style.transition = 'none';
  textInner.style.transform  = 'translateY(0)';
  void textInner.offsetHeight;   // force reflow
  textInner.style.transition = '';
  textPage.scrollTop = 0;
}

/* ---------- 8. ОТРИСОВКА КАРТОЧКИ ---------- */
async function renderCard(id) {
  const card = story[id];
  if (!card) return;

  resetTextArea();
  choicesPage.replaceChildren();

  const p = document.createElement('p');
  p.className = 'story-text';
  textInner.appendChild(p);

  // Центрируем пустую страницу, чтобы первый символ сразу появился по центру
  scheduleCenter();

  await typeWriter(p, card.text, TYPE_SPEED, () => !p.isConnected, scheduleCenter);
  if (!p.isConnected) return;

  setChoices((card.choices || []).map(choice => ({
    text: choice.text,
    onClick: () => handleChoice(choice)
  })));
}

/* ---------- 9. ЛОГИКА ВЫБОРА ---------- */
function handleChoice(choice) {
  const proceed = () => {
    applyState(choice.set_state);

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

/* ---------- 10. МОДАЛЬНОЕ ОКНО ---------- */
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

/* ---------- 11. СЕЙФ ---------- */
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

/* ---------- 12. КОНЦОВКА ---------- */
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

  // "КОНЕЦ ПЕРВОЙ ГЛАВЫ"
  const end = document.createElement('p');
  end.className = 'chapter-end';
  end.textContent = 'КОНЕЦ ПЕРВОЙ ГЛАВЫ';
  textInner.appendChild(end);

  // Пересчитываем центрирование с учётом нового элемента
  scheduleCenter();

  setChoices([{
    text: 'Начать заново',
    onClick: () => {
      state.code_found = false;
      goTo('0');
    }
  }]);
}

/* ---------- 13. СТАРТ ИГРЫ ---------- */
renderCard('0');