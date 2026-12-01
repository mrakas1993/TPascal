"use strict";

const LESSONS = {
  "3": {
    number: "03",
    title: "Как программа умножает матрицы",
    summary: "Мы разберём LAB03.PAS от первой до последней строки. Программа получает размеры и числа двух таблиц, вычисляет каждую клетку третьей таблицы и печатает ответ.",
    file: "LAB03.PAS",
    practice: "./index.html#lab3",
    steps: [
      { from: 1, to: 3, title: "Даём имя программе и описываем матрицу", body: "Первая строка называет программу. MaxSize = 10 ограничивает размер. TMatrix — это таблица 10 × 10, в клетки которой можно класть вещественные числа, например 1.5. Если введены меньшие размеры, программа использует только нужную часть таблицы.", try: "Покажи на рисунке, где будут храниться числа первой таблицы.", visual: "matrix-type" },
      { from: 4, to: 7, title: "Готовим места для данных и счётчики", body: "A и B хранят введённые таблицы, C — ответ. m, n и k описывают размеры. i, j и t — номера, которые меняются в циклах. Слово begin начинает основную часть программы.", try: "Спроси себя: какой переменной понадобится хранить ответ?", visual: "matrix-vars" },
      { from: 8, to: 13, title: "Узнаём размеры и проверяем их", body: "Пользователь вводит m строк A, n столбцов A и одновременно n строк B, затем k столбцов B. Совпадающее n делает умножение возможным. Если хоть один размер вне промежутка от 1 до 10, Halt(1) останавливает программу.", try: "Для A размером 2 × 3 сколько строк должно быть у B? Ответ: 3.", visual: "matrix-size" },
      { from: 15, to: 19, title: "Заполняем таблицу A", body: "Внешний цикл выбирает строку i, внутренний — столбец j. ReadLn кладёт введённое число в ячейку a[i,j]. Сначала заполняется первая строка слева направо, затем следующая.", try: "После A[1,1] какую клетку программа попросит заполнить? Для A 2 × 2 это A[1,2].", visual: "matrix-a" },
      { from: 20, to: 24, title: "Заполняем таблицу B", body: "Похожая пара циклов читает B. У неё n строк и k столбцов. Каждому числу тоже дают адрес в квадратных скобках, например b[2,1].", try: "Найди на рисунке B[2,1]. Это число 7.", visual: "matrix-b" },
      { from: 26, to: 32, title: "Вычисляем каждую клетку ответа", body: "i выбирает строку A и C, j выбирает столбец B и C. Для новой клетки c[i,j] сначала ставим 0. Счётчик t перебирает пары: число из строки A умножается на число из столбца B, произведение прибавляется к клетке C. Для C[1,1] получается 1 × 5 + 2 × 7 = 19.", try: "Найди C[1,2]: 1 × 6 + 2 × 8 = 22.", visual: "matrix-calc" },
      { from: 34, to: 41, title: "Печатаем готовую таблицу", body: "WriteLn сначала печатает заголовок A * B. Циклы выводят клетки C по строкам. Формат :10:2 отводит числу место шириной 10 символов и показывает две цифры после точки. Последний ReadLn ждёт Enter, а end. завершает программу.", try: "Посмотри на ответ: какие числа стоят в первой строке C?", visual: "matrix-output" }
    ],
    notes: {
      1:"Имя программы. Точка с запятой завершает эту команду.",
      2:"Константа MaxSize равна 10. Это самый большой разрешённый размер каждой стороны матрицы.",
      3:"Новый тип TMatrix: таблица с номерами строк и столбцов от 1 до 10. Real разрешает дробные числа.",
      4:"После var перечисляются переменные — ячейки памяти программы.",
      5:"a и b — исходные матрицы, c — матрица результата. Все три имеют тип TMatrix.",
      6:"m — строки A, n — столбцы A и строки B, k — столбцы B. i, j, t — счётчики циклов. Integer хранит целые числа.",
      7:"begin открывает основную часть программы: дальше команды будут выполняться по порядку.",
      8:"Write задаёт вопрос о числе строк A; ReadLn(m) записывает ответ в m.",
      9:"Программа получает n: число столбцов A, которое одновременно является числом строк B.",
      10:"Программа получает k: число столбцов B.",
      11:"Начало проверки m. or означает «или»: достаточно одного неверного размера.",
      12:"Продолжение того же условия: n тоже должно быть от 1 до MaxSize.",
      13:"Проверка k заканчивает условие. Если оно истинно, Halt(1) останавливает программу.",
      15:"Внешний цикл перебирает строки A: i принимает значения от 1 до m.",
      16:"Внутренний цикл для каждой строки перебирает столбцы A: j от 1 до n.",
      17:"begin открывает команды, которые повторятся для каждой клетки A.",
      18:"Программа показывает адрес клетки A[i,j] и считывает введённое число именно в неё.",
      19:"end закрывает блок ввода одной клетки; циклы продолжают обход таблицы.",
      20:"Теперь i перебирает строки B — их n.",
      21:"j перебирает столбцы B — их k.",
      22:"begin открывает блок ввода клетки B.",
      23:"Показать адрес B[i,j] и записать введённое число в эту клетку.",
      24:"end закрывает блок ввода клетки B.",
      26:"Начинается вычисление C. i выбирает её строку, которых m.",
      27:"j выбирает столбец C, которых k.",
      28:"begin открывает расчёт одной клетки C[i,j].",
      29:"Перед сложением произведений в новую клетку обязательно кладут 0.",
      30:"t перебирает пары чисел в строке A и столбце B. Таких пар n.",
      31:"Новое значение C = прежняя сумма + A[i,t] × B[t,j]. Эта строка создаёт результат.",
      32:"end завершает расчёт текущей клетки C; циклы переходят к следующей.",
      34:"WriteLn печатает заголовок перед таблицей результата.",
      35:"i перебирает строки готовой таблицы C.",
      36:"begin открывает вывод одной строки C.",
      37:"j перебирает столбцы C. Формат :10:2 выравнивает число и оставляет две цифры после точки.",
      38:"После всех чисел строки WriteLn переводит вывод на новую строку.",
      39:"end закрывает вывод одной строки; программа переходит к следующей.",
      40:"Пустой ReadLn ждёт Enter, чтобы результат можно было прочитать.",
      41:"end. завершает всю программу. В конце ставится точка."
    },
    concepts: [
      ["array", "Набор пронумерованных клеток. У матрицы адрес состоит из двух номеров: строки и столбца."],
      ["Real", "Число, у которого может быть дробная часть: например 1.5."],
      ["Integer", "Целое число. Размеры и номера клеток не бывают дробными."],
      ["ReadLn(x)", "Считать введённое значение и положить его в x."],
      ["for ... do", "Повторять команду, меняя номер от начального до конечного."],
      ["c[i,j] := 0", "Положить ноль в конкретную клетку ответа перед вычислением."],
      ["* и +", "Умножение и сложение. Они собирают клетку результата из пар чисел."],
      [":10:2", "Вывести число в поле шириной 10 символов с двумя знаками после точки."],
      ["end.", "Последняя команда: основная программа закончилась."]
    ]
  },
  "4": {
    number: "04",
    title: "Как программа хранит записи",
    summary: "Мы разберём LAB04.PAS целиком. Программа получает сведения о мониторах, складывает модель и цену каждого монитора в одну запись и выводит аккуратную таблицу.",
    file: "LAB04.PAS",
    practice: "./index.html#lab4",
    steps: [
      { from: 1, to: 8, title: "Описываем анкету монитора и массив анкет", body: "TMonitor — запись с двумя полями: Model хранит текст до 25 символов, Price хранит число. TMonitorArray — массив из 20 таких записей. Представь ряд пронумерованных анкет, и в каждой анкете два окошка.", try: "В какой части анкеты лежит число 200: Model или Price?", visual: "record-type" },
      { from: 9, to: 12, title: "Заводим память программы", body: "Переменная monitors хранит массив анкет. n показывает, сколько мониторов человек введёт. i будет номером анкеты при повторении действий. begin начинает выполнение команд.", try: "Если n = 2, сколько анкет программа попросит заполнить?", visual: "record-vars" },
      { from: 13, to: 14, title: "Спрашиваем количество мониторов", body: "ReadLn(n) получает число от человека. Условие проверяет, что n не меньше 1 и не больше 20. Если число неверное, Halt(1) останавливает программу: нет смысла заполнять несуществующую или слишком большую таблицу.", try: "Что будет при n = 0? Программа остановится.", visual: "record-count" },
      { from: 15, to: 19, title: "Заполняем анкеты по очереди", body: "Цикл задаёт два вопроса для каждой анкеты: модель и цена. Сначала i = 1, затем i = 2 и так далее до n. Записи monitors[1].Model и monitors[1].Price относятся к одному монитору.", try: "Если i = 2, куда попадёт введённая цена? В monitors[2].Price.", visual: "record-input" },
      { from: 21, to: 23, title: "Печатаем таблицу", body: "Сначала программа показывает заголовки Model и Price. Потом цикл берёт каждую анкету и печатает её модель и цену на одной строке. :25 оставляет место для модели; :12:2 выравнивает цену и показывает две цифры после точки.", try: "Как будет показана цена 100? Как 100.00.", visual: "record-output" },
      { from: 24, to: 25, title: "Ждём Enter и заканчиваем", body: "Последний ReadLn не читает новую анкету: он просто ждёт нажатия Enter, чтобы окно с ответом не закрылось сразу. end. означает, что программа полностью закончена.", try: "Почему в последней строке после end стоит точка? Это конец всей программы.", visual: "record-end" }
    ],
    notes: {
      1:"Имя программы Lab04.",
      2:"MaxN = 20: разрешено не больше двадцати мониторов.",
      3:"После type описываются новые типы данных.",
      4:"TMonitor — тип одной записи. record объединяет несколько связанных полей.",
      5:"Model хранит текст длиной до 25 символов.",
      6:"Price хранит цену как вещественное число Real.",
      7:"end; закрывает описание одной записи.",
      8:"TMonitorArray — массив из записей TMonitor с номерами от 1 до 20.",
      9:"После var объявляются переменные программы.",
      10:"monitors — настоящий массив анкет, который будет заполняться.",
      11:"n — сколько анкет нужно, i — текущий номер в цикле. Оба числа целые.",
      12:"begin начинает основную часть программы.",
      13:"Программа просит количество мониторов и сохраняет его в n.",
      14:"Если n меньше 1 или больше 20, выполнение останавливается.",
      15:"Цикл перебирает анкеты с номерами от 1 до n.",
      16:"begin открывает две команды ввода для одной анкеты.",
      17:"Спросить модель и положить ответ в поле Model анкеты номер i.",
      18:"Спросить цену и положить ответ в поле Price той же анкеты.",
      19:"end закрывает ввод одной анкеты; цикл возьмёт следующую.",
      21:"Печатаются заголовки двух столбцов. Числа 25 и 12 задают ширину мест под них.",
      22:"Цикл перебирает все заполненные анкеты для вывода.",
      23:"На одной строке печатаются модель и цена анкеты i. :12:2 означает две цифры после точки.",
      24:"Пустой ReadLn ждёт Enter, чтобы результат можно было прочитать.",
      25:"end. завершает всю программу."
    },
    concepts: [
      ["record", "Одна анкета с несколькими окошками, которые относятся к одному предмету."],
      ["Model", "Поле анкеты с названием монитора."],
      ["Price", "Поле той же анкеты с ценой."],
      ["String[25]", "Текст длиной не больше 25 символов."],
      ["array[1..20]", "Ряд из двадцати пронумерованных мест для анкет."],
      ["monitors[i].Price", "Открыть анкету номер i и взять из неё цену."],
      ["for i := 1 to n", "Повторить действие для каждой из n анкет."],
      [":25 и :12:2", "Ширина столбцов и количество цифр после точки при печати."],
      ["ReadLn", "С вводом читает ответ человека; без переменной в конце ждёт Enter."]
    ]
  }
};

function matrixVisual(values, cols, marked) {
  let html = '<div class="viz-matrix" style="--cols:' + cols + '">';
  values.forEach((value, index) => {
    const cls = marked.includes(index) ? ' class="red"' : '';
    html += '<span' + cls + '>' + value + '</span>';
  });
  return html + '</div>';
}

function recordCard(number, model, price, active) {
  return '<div class="viz-record' + (active ? ' active' : '') + '"><b>monitors[' + number + ']</b><div><span>Model</span><strong>' + model + '</strong></div><div><span>Price</span><strong>' + price + '</strong></div></div>';
}

function visualFor(kind) {
  const a = matrixVisual([1,2,3,4], 2, []);
  const b = matrixVisual([5,6,7,8], 2, []);
  const c = matrixVisual([19,22,43,50], 2, [0]);
  switch (kind) {
    case "matrix-type": return '<div class="viz"><span class="viz-label">Места для трёх таблиц</span><div class="viz-row"><div class="viz-matrix-wrap"><b>A</b>' + a + '</div><span class="viz-symbol">×</span><div class="viz-matrix-wrap"><b>B</b>' + b + '</div><span class="viz-symbol">=</span><div class="viz-matrix-wrap"><b>C</b>' + c + '</div></div><p class="viz-sub">Тип TMatrix описывает форму таблицы. A, B и C — три отдельные таблицы такого типа.</p></div>';
    case "matrix-vars": return '<div class="viz"><span class="viz-label">Переменные в памяти</span><div class="viz-storage"><div><small>Строк A и C</small><strong>m = 2</strong></div><div><small>Общее число</small><strong>n = 2</strong></div><div><small>Столбцов B и C</small><strong>k = 2</strong></div><div class="marked"><small>Номер строки</small><strong>i</strong></div><div><small>Номер столбца</small><strong>j</strong></div><div><small>Номер пары</small><strong>t</strong></div></div><p class="viz-sub">m, n, k — размеры. i, j, t — счётчики, которые меняются в циклах.</p></div>';
    case "matrix-size": return '<div class="viz"><span class="viz-label">Проверка размеров</span><div class="viz-check"><span>A: 2 × <strong>2</strong></span><b>×</b><span>B: <strong>2</strong> × 2</span></div><p class="viz-formula"><em>2 = 2</em> → умножать можно</p><p class="viz-sub">Серединные числа должны совпасть. При 0 или 11 программа остановится.</p></div>';
    case "matrix-a": return '<div class="viz"><span class="viz-label">Вводим A по клеткам</span><div class="viz-row"><div class="viz-matrix-wrap"><b>Первая клетка: A[1,1]</b>' + matrixVisual([1,2,3,4],2,[0]) + '</div></div><p class="viz-formula">A[1,1] = <em>1</em></p><p class="viz-sub">Сначала строка 1, столбец 1. Затем столбец 2 и следующая строка.</p></div>';
    case "matrix-b": return '<div class="viz"><span class="viz-label">Вводим B по клеткам</span><div class="viz-row"><div class="viz-matrix-wrap"><b>Клетка B[2,1]</b>' + matrixVisual([5,6,7,8],2,[2]) + '</div></div><p class="viz-formula">B[2,1] = <em>7</em></p><p class="viz-sub">Номера в квадратных скобках всегда означают [строка, столбец].</p></div>';
    case "matrix-calc": return '<div class="viz"><span class="viz-label">Строка A встречает столбец B</span><div class="viz-row"><div class="viz-matrix-wrap"><b>Строка 1 A</b>' + matrixVisual([1,2,3,4],2,[0,1]) + '</div><span class="viz-symbol">×</span><div class="viz-matrix-wrap"><b>Столбец 1 B</b>' + matrixVisual([5,6,7,8],2,[0,2]) + '</div></div><p class="viz-formula"><em>1 × 5</em> + <em>2 × 7</em> = 19</p><p class="viz-sub">Так получается C[1,1]. Для каждой другой клетки выбираются новая строка и новый столбец.</p></div>';
    case "matrix-output": return '<div class="viz"><span class="viz-label">Результат на экране</span><div class="viz-console">A * B:<br>     19.00     22.00<br>     43.00     50.00</div><p class="viz-sub">Две строки и два столбца. Числа выровнены и показаны с двумя знаками после точки.</p></div>';
    case "record-type": return '<div class="viz"><span class="viz-label">Одна анкета и ряд анкет</span><div class="viz-records">' + recordCard(1,"Dell P24","100.00",true) + recordCard(2,"LG 27","200.00",false) + '</div><p class="viz-sub">TMonitor — одна анкета. TMonitorArray — пронумерованный ряд из таких анкет.</p></div>';
    case "record-vars": return '<div class="viz"><span class="viz-label">Что хранится в памяти</span><div class="viz-storage"><div class="marked"><small>Массив анкет</small><strong>monitors</strong></div><div><small>Сколько анкет</small><strong>n = 2</strong></div><div><small>Номер анкеты</small><strong>i = 1</strong></div></div><p class="viz-sub">Пока i = 1, программа работает с первой анкетой. Потом i станет 2.</p></div>';
    case "record-count": return '<div class="viz"><span class="viz-label">Проверка количества</span><div class="viz-check"><span>1 ≤ <strong>n</strong> ≤ 20</span><strong>n = 2 ✓</strong></div><p class="viz-sub">Две анкеты можно заполнить. Ноль и двадцать один не подходят.</p></div>';
    case "record-input": return '<div class="viz"><span class="viz-label">Заполняем поля одной анкеты</span><div class="viz-records">' + recordCard(1,"Dell P24","100.00",true) + recordCard(2,"LG 27","200.00",false) + '</div><p class="viz-sub">Два вопроса для i = 1: модель и цена. Затем те же вопросы для i = 2.</p></div>';
    case "record-output": return '<div class="viz"><span class="viz-label">Таблица из анкет</span><div class="viz-console">                    Model       Price<br>                 Dell P24      100.00<br>                    LG 27      200.00</div><p class="viz-sub">Модель и цена одной анкеты напечатаны в одной строке.</p></div>';
    case "record-end": return '<div class="viz"><span class="viz-label">Программа закончила вывод</span><div class="viz-flow"><span>Таблица готова</span><strong>→</strong><span>Нажми Enter</span><strong>→</strong><span>end.</span></div><p class="viz-sub">Последний ReadLn даёт время прочитать ответ.</p></div>';
    default: return "";
  }
}

const params = new URLSearchParams(location.search);
Object.assign(LESSONS, courseLessons);
const requested = params.get("lab");
const lab = Object.hasOwn(LESSONS, requested) ? requested : "3";
const lesson = LESSONS[lab];
const source = window.PASCAL_SOURCES[lab];
let activeStep = 0;
let selectedLine = lesson.steps[0].from;
const $ = (selector) => document.querySelector(selector);

document.title = "Работа " + lab + " — полный разбор | Понятный Pascal";
$("#lesson-eyebrow").textContent = "Работа " + lab + " · полный разбор";
$("#lesson-title").textContent = lesson.title;
$("#lesson-summary").textContent = lesson.summary;
$("#source-name").textContent = lesson.file;
$("#download-source").href = "./downloads/" + lesson.file;
$("#open-simulator").href = lesson.practice;
$("#practice-link").href = lesson.practice;

function stepForLine(line) {
  return lesson.steps.findIndex(step => line >= step.from && line <= step.to);
}

function renderSource() {
  const list = $("#source-lines");
  list.replaceChildren();
  source.forEach((text, index) => {
    const lineNumber = index + 1;
    const line = document.createElement(text.trim() ? "button" : "div");
    line.className = "source-line" + (text.trim() ? "" : " blank");
    if (text.trim()) {
      line.type = "button";
      line.setAttribute("aria-label", "Строка " + lineNumber + ": " + text.trim());
      line.addEventListener("click", () => {
        const found = stepForLine(lineNumber);
        if (found >= 0) activeStep = found;
        selectedLine = lineNumber;
        renderLesson();
      });
    }
    const num = document.createElement("span");
    num.className = "line-number";
    num.textContent = lineNumber;
    const content = document.createElement("span");
    content.textContent = text || " ";
    line.append(num, content);
    list.append(line);
  });
}

function renderLesson() {
  const step = lesson.steps[activeStep];
  $("#lesson-step-number").textContent = "Шаг " + (activeStep + 1) + " из " + lesson.steps.length;
  $("#lesson-lines").textContent = "Строки " + step.from + "–" + step.to;
  $("#lesson-progress-fill").style.width = ((activeStep + 1) / lesson.steps.length * 100) + "%";
  const visual = $("#lesson-visual");
  if (step.cells) {
    const figure = document.createElement("div");
    figure.className = "viz";
    const label = document.createElement("span");
    label.className = "viz-label";
    label.textContent = "Разбор примера";
    const cells = document.createElement("div");
    cells.className = "example-strip";
    for (const value of step.cells) {
      const item = document.createElement("code");
      item.textContent = value;
      cells.append(item);
    }
    figure.append(label, cells);
    visual.replaceChildren(figure);
  } else {
    visual.innerHTML = visualFor(step.visual);
  }
  $("#lesson-step-title").textContent = step.title;
  $("#lesson-step-body").textContent = step.body;
  $("#lesson-step-try").textContent = "Попробуй ответить: " + step.try;
  $("#lesson-prev").disabled = activeStep === 0;
  $("#lesson-next").disabled = activeStep === lesson.steps.length - 1;
  const lines = Array.from($("#source-lines").children);
  lines.forEach((element, index) => {
    const number = index + 1;
    element.classList.toggle("in-step", number >= step.from && number <= step.to);
    element.classList.toggle("selected", number === selectedLine);
  });
  $("#line-explanation").textContent = "Строка " + selectedLine + ": " +
    (lesson.notes[selectedLine] || (source[selectedLine - 1].trim() ? step.body : "Пустая строка отделяет части программы и помогает читать код."));
  const chosen = lines[selectedLine - 1];
  if (chosen) {
    const list = $("#source-lines");
    list.scrollTop = Math.max(0, chosen.offsetTop - list.offsetTop - 90);
  }
}

function moveStep(direction) {
  activeStep = Math.max(0, Math.min(lesson.steps.length - 1, activeStep + direction));
  selectedLine = lesson.steps[activeStep].from;
  renderLesson();
}

$("#lesson-prev").addEventListener("click", () => moveStep(-1));
$("#lesson-next").addEventListener("click", () => moveStep(1));
$("#copy-source").addEventListener("click", async () => {
  const button = $("#copy-source");
  try {
    await navigator.clipboard.writeText(source.join("\n") + "\n");
    button.textContent = "Код скопирован";
  } catch {
    button.textContent = "Скачай файл .PAS";
  }
});

const glossary = $("#concept-list");
lesson.concepts.forEach(([term, meaning]) => {
  const item = document.createElement("div");
  item.className = "concept-item";
  const name = document.createElement("code");
  name.textContent = term;
  const detail = document.createElement("p");
  detail.textContent = meaning;
  item.append(name, detail);
  glossary.append(item);
});

renderSource();
renderLesson();
