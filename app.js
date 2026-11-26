"use strict";

const $ = (selector) => document.querySelector(selector);
const numberText = (value) => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(3)));

const matrix = {
  m: 2, n: 2, k: 2,
  a: [[1, 2], [3, 4]],
  b: [[5, 6], [7, 8]],
  step: 0
};

function defaultGrid(rows, cols, start) {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => start + r * cols + c));
}

function setMatrixPreset(name) {
  if (name === "rect") {
    Object.assign(matrix, {
      m: 2, n: 3, k: 2,
      a: [[1, 2, 3], [4, 5, 6]],
      b: [[1, 2], [3, 4], [5, 6]],
      step: 0
    });
  } else {
    Object.assign(matrix, {
      m: 2, n: 2, k: 2,
      a: [[1, 2], [3, 4]],
      b: [[5, 6], [7, 8]],
      step: 0
    });
  }
  $("#rows-a").value = matrix.m;
  $("#shared-size").value = matrix.n;
  $("#cols-b").value = matrix.k;
  document.querySelectorAll("[data-matrix-preset]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.matrixPreset === name);
  });
  clearMatrixFeedback();
  renderMatrix();
}

function clearMatrixFeedback() {
  $("#matrix-feedback").textContent = "";
  $("#matrix-feedback").className = "feedback";
  $("#matrix-answer").value = "";
}

function cellSum(row, col, terms) {
  let total = 0;
  for (let t = 0; t < terms; t++) total += matrix.a[row][t] * matrix.b[t][col];
  return total;
}

function createInputMatrix(container, values, rows, cols, name, activeRow, activeCol, activeTerm) {
  container.style.setProperty("--cols", cols);
  container.replaceChildren();
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const wrap = document.createElement("div");
      wrap.className = "matrix-cell";
      if ((name === "A" && row === activeRow) || (name === "B" && col === activeCol)) wrap.classList.add("highlight");
      if ((name === "A" && row === activeRow && col === activeTerm) ||
          (name === "B" && row === activeTerm && col === activeCol)) wrap.classList.add("pair");
      const input = document.createElement("input");
      input.type = "number";
      input.step = "any";
      input.value = values[row][col];
      input.setAttribute("aria-label", name + "[" + (row + 1) + "," + (col + 1) + "]");
      input.addEventListener("change", () => {
        const value = Number(input.value);
        values[row][col] = Number.isFinite(value) ? value : 0;
        matrix.step = 0;
        document.querySelectorAll("[data-matrix-preset]").forEach(b => b.classList.remove("is-active"));
        clearMatrixFeedback();
        renderMatrix();
      });
      wrap.append(input);
      container.append(wrap);
    }
  }
}

function renderMatrix() {
  const total = matrix.m * matrix.k * matrix.n;
  matrix.step = Math.max(0, Math.min(total, matrix.step));
  const finished = matrix.step === total;
  const cellIndex = finished ? matrix.m * matrix.k - 1 : Math.floor(matrix.step / matrix.n);
  const row = Math.floor(cellIndex / matrix.k);
  const col = cellIndex % matrix.k;
  const term = finished ? -1 : matrix.step % matrix.n;

  $("#a-size").textContent = matrix.m + " × " + matrix.n;
  $("#b-size").textContent = matrix.n + " × " + matrix.k;
  $("#c-size").textContent = matrix.m + " × " + matrix.k;
  createInputMatrix($("#matrix-a"), matrix.a, matrix.m, matrix.n, "A", finished ? -1 : row, col, term);
  createInputMatrix($("#matrix-b"), matrix.b, matrix.n, matrix.k, "B", row, finished ? -1 : col, term);

  const result = $("#matrix-c");
  result.style.setProperty("--cols", matrix.k);
  result.replaceChildren();
  for (let r = 0; r < matrix.m; r++) {
    for (let c = 0; c < matrix.k; c++) {
      const index = r * matrix.k + c;
      const completedTerms = Math.max(0, Math.min(matrix.n, matrix.step - index * matrix.n));
      const cell = document.createElement("div");
      cell.className = "matrix-cell";
      if (completedTerms === matrix.n) cell.classList.add("done");
      else if (!finished && index === cellIndex) cell.classList.add("active-result");
      else cell.classList.add("pending");
      cell.textContent = completedTerms > 0 ? numberText(cellSum(r, c, completedTerms)) :
        (!finished && index === cellIndex ? "0" : "·");
      cell.setAttribute("aria-label", "C[" + (r + 1) + "," + (c + 1) + "]: " +
        (completedTerms > 0 ? cell.textContent : "ещё не вычислена"));
      result.append(cell);
    }
  }

  $("#matrix-step-count").textContent = "Шаг " + matrix.step + " из " + total;
  $("#matrix-progress").style.width = (matrix.step / total * 100) + "%";
  $("#matrix-prev").disabled = matrix.step === 0;
  $("#matrix-next").disabled = finished;
  if (finished) {
    $("#matrix-variables").textContent = "Все клетки готовы";
    $("#matrix-explanation").textContent = "Готово. Каждая клетка C получилась из одной строки A и одного столбца B. Измени число или размеры, чтобы попробовать ещё раз.";
    $("#matrix-equation").textContent = "C = A × B";
  } else {
    const before = cellSum(row, col, term);
    const left = matrix.a[row][term];
    const right = matrix.b[term][col];
    const after = before + left * right;
    $("#matrix-variables").textContent = "i = " + (row + 1) + " · j = " + (col + 1) + " · t = " + (term + 1);
    $("#matrix-explanation").textContent = (term === 0 ? "Начинаем клетку C[" + (row + 1) + "," + (col + 1) + "] с нуля. " : "В клетке C[" + (row + 1) + "," + (col + 1) + "] уже есть " + numberText(before) + ". ") +
      "Следующий шаг умножит A[" + (row + 1) + "," + (term + 1) + "] на B[" + (term + 1) + "," + (col + 1) + "] и прибавит результат.";
    $("#matrix-equation").textContent = numberText(before) + " + " + numberText(left) + " × " + numberText(right) + " = " + numberText(after);
  }
}

document.querySelectorAll("[data-matrix-preset]").forEach(button =>
  button.addEventListener("click", () => setMatrixPreset(button.dataset.matrixPreset)));
["rows-a", "shared-size", "cols-b"].forEach(id => {
  $("#" + id).addEventListener("change", () => {
    matrix.m = Number($("#rows-a").value);
    matrix.n = Number($("#shared-size").value);
    matrix.k = Number($("#cols-b").value);
    matrix.a = defaultGrid(matrix.m, matrix.n, 1);
    matrix.b = defaultGrid(matrix.n, matrix.k, 1);
    matrix.step = 0;
    document.querySelectorAll("[data-matrix-preset]").forEach(b => b.classList.remove("is-active"));
    clearMatrixFeedback();
    renderMatrix();
  });
});
$("#matrix-prev").addEventListener("click", () => { matrix.step--; renderMatrix(); });
$("#matrix-next").addEventListener("click", () => { matrix.step++; renderMatrix(); });
$("#matrix-reset").addEventListener("click", () => { matrix.step = 0; renderMatrix(); });
$("#matrix-quiz").addEventListener("submit", event => {
  event.preventDefault();
  const answer = Number($("#matrix-answer").value);
  const correct = cellSum(0, 0, matrix.n);
  const feedback = $("#matrix-feedback");
  if (Math.abs(answer - correct) < 0.000001) {
    feedback.textContent = "Верно! C[1,1] = " + numberText(correct) + ".";
    feedback.className = "feedback correct";
  } else {
    feedback.textContent = "Пока не совпало. Умножь числа первой строки A на числа первого столбца B по парам и сложи.";
    feedback.className = "feedback incorrect";
  }
});
renderMatrix();

const records = {
  items: [{ model: "Dell P24", price: 100 }, { model: "LG 27", price: 200 }],
  step: 0
};

function recordTotal() { return records.items.length * 2 + 1; }

function renderRecordCards() {
  const container = $("#monitor-cards");
  container.replaceChildren();
  const n = records.items.length;
  records.items.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "monitor-card";
    const inputActive = records.step >= 1 && records.step <= n && index === records.step - 1;
    const outputActive = records.step > n + 1 && index === records.step - n - 2;
    if (inputActive || outputActive) card.classList.add("active");
    else if (records.step > index + 1) card.classList.add("stored");

    const number = document.createElement("span");
    number.className = "record-index";
    number.textContent = String(index + 1).padStart(2, "0");
    card.append(number);

    const modelLabel = document.createElement("label");
    modelLabel.textContent = "Model";
    const modelInput = document.createElement("input");
    modelInput.type = "text";
    modelInput.maxLength = 25;
    modelInput.value = item.model;
    modelInput.setAttribute("aria-label", "Модель монитора " + (index + 1));
    modelInput.addEventListener("change", () => { item.model = modelInput.value; records.step = 0; renderRecords(); });
    modelLabel.append(modelInput);
    card.append(modelLabel);

    const priceLabel = document.createElement("label");
    priceLabel.textContent = "Price";
    const priceInput = document.createElement("input");
    priceInput.type = "number";
    priceInput.step = "any";
    priceInput.value = item.price;
    priceInput.setAttribute("aria-label", "Цена монитора " + (index + 1));
    priceInput.addEventListener("change", () => {
      const value = Number(priceInput.value);
      item.price = Number.isFinite(value) ? value : 0;
      records.step = 0;
      renderRecords();
    });
    priceLabel.append(priceInput);
    card.append(priceLabel);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-monitor";
    remove.textContent = "×";
    remove.title = "Удалить монитор " + (index + 1);
    remove.setAttribute("aria-label", remove.title);
    remove.disabled = n <= 1;
    remove.addEventListener("click", () => { records.items.splice(index, 1); records.step = 0; renderRecords(); });
    card.append(remove);
    container.append(card);
  });
}

function renderRecords() {
  const n = records.items.length;
  const total = recordTotal();
  records.step = Math.max(0, Math.min(total, records.step));
  renderRecordCards();
  $("#record-count").textContent = "n = " + n;
  $("#add-monitor").disabled = n >= 20;
  $("#record-step-count").textContent = "Шаг " + records.step + " из " + total;
  $("#record-progress").style.width = (records.step / total * 100) + "%";
  $("#record-prev").disabled = records.step === 0;
  $("#record-next").disabled = records.step === total;

  const outputRows = Math.max(0, records.step - n - 1);
  $("#record-output-count").textContent = outputRows + (outputRows === 1 ? " строка" : outputRows >= 2 && outputRows <= 4 ? " строки" : " строк");
  const output = $("#monitor-output");
  output.replaceChildren();
  if (records.step <= n) {
    const placeholder = document.createElement("div");
    placeholder.className = "console-placeholder";
    placeholder.textContent = "Пока программа заполняет массив. После ввода появится таблица.";
    output.append(placeholder);
  } else {
    const header = "Model".padStart(25) + "Price".padStart(12);
    const lines = [header];
    for (let i = 0; i < outputRows; i++) {
      const item = records.items[i];
      lines.push(item.model.padStart(25) + Number(item.price).toFixed(2).padStart(12));
    }
    output.textContent = lines.join("\n");
  }

  const variable = $("#record-variable");
  const explanation = $("#record-explanation");
  if (records.step === 0) {
    variable.textContent = "n = " + n;
    explanation.textContent = "Сначала программа получает количество мониторов n и проверяет, что оно от 1 до 20. Нажми «Следующий шаг», чтобы сохранить первую анкету.";
  } else if (records.step <= n) {
    const i = records.step;
    variable.textContent = "i = " + i;
    explanation.textContent = "Программа прочитала monitors[" + i + "].Model и monitors[" + i + "].Price. Эти два значения лежат вместе в записи номер " + i + ".";
  } else if (records.step === n + 1) {
    variable.textContent = "i = —";
    explanation.textContent = "Все анкеты заполнены. Программа печатает заголовки Model и Price, выделяя для них место в строке.";
  } else {
    const i = records.step - n - 1;
    variable.textContent = "i = " + i;
    explanation.textContent = "Цикл вывел запись номер " + i + ": модель из поля Model и цену из поля Price. Цена показана с двумя цифрами после точки." +
      (records.step === total ? " Таблица готова." : "");
  }
}

$("#add-monitor").addEventListener("click", () => {
  if (records.items.length >= 20) return;
  records.items.push({ model: "Монитор " + (records.items.length + 1), price: 150 });
  records.step = 0;
  renderRecords();
});
$("#record-prev").addEventListener("click", () => { records.step--; renderRecords(); });
$("#record-next").addEventListener("click", () => { records.step++; renderRecords(); });
$("#record-reset").addEventListener("click", () => { records.step = 0; renderRecords(); });
document.querySelectorAll("#record-quiz button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#record-quiz button").forEach(b => b.classList.remove("chosen-right", "chosen-wrong"));
    const correct = button.dataset.answer === "right";
    button.classList.add(correct ? "chosen-right" : "chosen-wrong");
    const feedback = $("#record-feedback");
    feedback.textContent = correct ? "Верно! monitors[2] — вторая запись, .Price — её цена." :
      "Посмотри на имя поля: Model хранит название, Price хранит цену.";
    feedback.className = "feedback " + (correct ? "correct" : "incorrect");
  });
});
renderRecords();
