"use strict";
(() => {
  if (!courseLessons[lab]) return;
  const area = document.getElementById("practice");
  area.hidden = false;
  const field = area.querySelector("textarea");
  const mode = area.querySelector("select");
  const step = (action, detail, cells = []) => ({action, detail, cells});
  const cell = (name, value, active = false) => ({name, value, active});
  const numbered = (items, index, prefix = "a") => items.map((v, i) => cell(prefix + "[" + (i + 1) + "]", v, i === index));
  const integers = /^[-+]?\d+$/;
  const decimal = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i;
  function real(s) {
    if (!decimal.test(s) || !Number.isFinite(Number(s)) || Math.abs(Number(s)) > 1.7e38)
      throw new Error("Введи конечное число. Дробную часть отделяй точкой.");
    return Number(s);
  }
  const sections = {
    1: {label:"Границы m и n", hint:"Введи два целых числа через пробел. Для пошагового просмотра выбери отрезок до 31 числа.", presets:[["Обычный отрезок","2 6"],["Обратные границы","6 2"],["Через ноль","-3 3"]], build:cycles},
    2: {label:"Элементы массива",hint:"От 1 до 30 чисел через пробел. Дробную часть отделяй точкой.",presets:[["Произведение","2 11 -1"],["Сумма","1 5 2"],["Обнуление","1 4 -2"]],build:arrays},
    5: {label:"Целое число",hint:"Введи число от 1 до 99.",presets:[["Десятки и единицы","43"],["Круглое число","40"],["От 10 до 19","17"]],build:words},
    6: {label:"Строка для проверки",hint:"До 255 символов. Попробуй заглавные буквы, пробелы или пустую строку.",presets:[["Два регистра","Баба"],["Повтор буквы","мама"],["Без совпадений","шип"]],build:letters},
    7: {label:"Модели и цены",hint:"Каждая запись с новой строки. Между моделью и ценой поставь точку с запятой. Можно ввести до 20 записей.",presets:[["Два монитора","Dell P24; 100\nLG 27; 200"],["Одна запись","Acer; 149.50"]],build:files}
  };
  sections[8] = {...sections[2], build:arrays};
  const config = sections[lab];
  function cycles(input) {
    const tokens = input.trim().split(/\s+/);
    if (tokens.length !== 2 || !tokens.every(s => integers.test(s) && Number(s) >= -32768 && Number(s) <= 32767))
      throw new Error("Нужны две целые границы от −32768 до 32767.");
    let [m,n] = tokens.map(Number);
    if (Math.abs(n-m) > 30) throw new Error("Для тренажёра выбери отрезок длиной до 31 числа.");
    const frames = [step("Читаем границы","Сначала программа получает m и n.",[cell("m",m),cell("n",n)])];
    if (m > n) {
      [m,n] = [n,m]; frames.push(step("Меняем границы местами","Переносим прежнее m во временную переменную и ставим меньшую границу первой.",[cell("m",m,true),cell("n",n)]));
    }
    let sum = 0;
    for (let i=m;i<=n;i++) {
      const old=sum, hit=i%3===0;
      if (hit) sum+=i;
      const control={for:"for сам перейдёт к следующему числу.",while:"Условие i ≤ n истинно. После проверки Inc(i) увеличит счётчик.",repeat:"После тела Inc(i) увеличит счётчик. Затем until проверит, пройдена ли граница."};
      frames.push(step("Проверяем число " + i,(hit?"Делится на 3. Прибавляем к сумме. ":"Остаток ненулевой. Пропускаем число. ")+control[mode.value],[cell("i",i,true),cell("до проверки",old),cell("после проверки",sum,true)]));
    }
    frames.push(step("Сверяем три вывода","Все три цикла прошли один и тот же отрезок.",["For","While","Repeat"].map(k=>cell(k,sum,true))));
    return {frames,question:"Какой будет сумма кратных трём для этих границ?",answer:String(sum),hint:"Учитывай обе границы и складывай числа со знаком."};
  }
  function arrays(input) {
    const parts=input.trim().split(/[\s;]+/);
    if (!input.trim() || parts.length>30) throw new Error("Введи от 1 до 30 элементов массива.");
    const a=parts.map(real), modular=lab==="8";
    let max=a[0];
    const frames=[step("Создаём две копии массива","Обе версии получают одинаковые числа.",numbered(a,-1))];
    frames.push(step(modular?"Вызов Classify":"Начинаем поиск максимума","Первый элемент становится текущим максимумом.",numbered(a,0)));
    a.slice(1).forEach((v,i)=>{
      const old=max;max=Math.max(v,max);
      frames.push(step("Сравниваем a["+(i+2)+"] с максимумом",v+" и "+old+". Теперь максимум равен "+max+".",numbered(a,i+1)));
    });
    const branch=max>10?1:max>=5?2:3;
    const method=["","Product","Sum","ZeroAndPrint"][branch];
    frames.push(step(modular?"Classify возвращает "+branch:"Выбираем mode = "+branch,
      ["","Максимум больше 10. Вычисляем произведение.","Максимум от 5 до 10 включительно. Складываем элементы.","Максимум меньше 5. Обнуляем массив."][branch],
      [cell("максимум",max),cell("режим",branch,true)]));
    let answer;
    for (const version of ["CASE","IF"]) {
      const copy=a.slice(), name=version==="CASE"?"aCase":"aIf", proc=version==="CASE"?"ProcessCase":"ProcessIf";
      let acc=branch===1?1:0;
      frames.push(step(modular?proc+" → "+method:version+" выбирает ветвь "+branch,"Обрабатываем копию "+name+".",numbered(copy,-1,name)));
      copy.forEach((v,i)=>{
        const before=acc;
        if (branch===1) acc*=v;
        if (branch===2) acc+=v;
        if (branch===3) copy[i]=0;
        if (!Number.isFinite(acc) || Math.abs(acc)>1.7e38) throw new Error("Результат выходит за диапазон Real. Уменьши значения.");
        const action=branch===3?name+"["+(i+1)+"] := 0":before+(branch===1?" × ":" + ")+v+" = "+Number(acc.toPrecision(12));
        frames.push(step(action,modular?"Выполняется "+method+" для "+proc+".":"Шаг цикла в версии "+version+".",numbered(copy,i,name)));
      });
      answer=branch===3?copy.map(()=> "0.00").join("  "):acc.toFixed(2);
      frames.push(step("Вывод "+version,modular&&branch!==3?method+" возвращает значение в "+proc+".":"Обработка этой копии завершена.",[cell(version,answer,true)]));
    }
    return {frames,question:modular?"Какая подпрограмма обработает этот массив после выбора режима?":"Какой номер ветви CASE получит этот массив?",answer:modular?method:String(branch),hint:modular?"Варианты — Product, Sum или ZeroAndPrint.":"1 — произведение, 2 — сумма, 3 — обнуление."};
  }
  const ones=" один два три четыре пять шесть семь восемь девять".split(" ");
  const teens="десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать".split(" ");
  const tens=["","","двадцать","тридцать","сорок","пятьдесят","шестьдесят","семьдесят","восемьдесят","девяносто"];
  function words(input) {
    const s=input.trim(), n=Number(s);
    if (!integers.test(s)||n<1||n>99) throw new Error("Допустимы только целые числа от 1 до 99.");
    const frames=[step("Проверяем диапазон","Число подходит для типа TNumber.",[cell("value",n,true)])];
    let answer;
    if (n<20) {
      const table=n<10?"Ones":"Teens";answer=n<10?ones[n]:teens[n-10];
      frames.push(step("Выбираем "+table,"Читаем готовое слово из таблицы по индексу "+n+".",[cell(table+"["+n+"]",answer,true)]));
    } else {
      const t=Math.floor(n/10),u=n%10;
      frames.push(step("Находим десятки","Операция div оставляет целую часть.",[cell(n+" div 10",t),cell("Tens["+t+"]",tens[t],true)]));
      frames.push(step("Проверяем единицы",u?"После пробела дописываем слово из Ones.":"Остаток равен нулю. Слово для единиц пропускаем.",[cell(n+" mod 10",u,true),cell("единицы",ones[u]||"—")]));
      answer=tens[t]+(u?" "+ones[u]:"");
    }
    frames.push(step("Читаем строку вывода","WriteLn заканчивает строку.",[cell("ответ",answer,true)]));
    return {frames,question:"Как программа напишет введённое число словами?",answer,hint:"Запиши числительное по-русски, с пробелом между десятками и единицами."};
  }
  function letters(input) {
    if (/[\r\n]/.test(input)||input.length>255||/[^\x20-\x7e\u0400-\u04ff]/u.test(input))
      throw new Error("Введи одну строку до 255 символов из букв, пробелов, цифр и обычных знаков препинания.");
    const voiced="бвгджзйлмнр";let count=0;
    const frames=[step("Обнуляем счётчик","В множестве voiced есть буквы б, в, г, д, ж, з, й, л, м, н, р в обоих регистрах.",[cell("Length",input.length),cell("count",0)])];
    [...input].forEach((c,i)=>{
      const hit=voiced.includes(c.toLowerCase());if(hit)count++;
      frames.push(step("Позиция "+(i+1)+" из "+input.length,hit?"Символ входит в voiced. Выполняем Inc(count).":"Символ отсутствует в voiced. Счётчик сохраняет значение.",[cell("позиция",i+1),cell("символ",c===" "?"пробел":c,true),cell("count",count,hit)]));
    });
    frames.push(step("Выводим count",input.length?"Все символы проверены.":"Строка пуста, цикл пропущен.",[cell("Voiced consonants",count,true)]));
    return {frames,question:"Сколько звонких согласных найдёт программа в этой строке?",answer:String(count),hint:"Сосчитай каждое вхождение буквы из voiced, включая заглавные."};
  }
  function files(input) {
    const lines=input.trim().split(/\r?\n/);
    if (!input.trim()||lines.length>20) throw new Error("Введи от 1 до 20 записей.");
    const records=lines.map((line,i)=>{
      const parts=line.split(";").map(s=>s.trim());
      if(parts.length!==2||!parts[0]||parts[0].length>25) throw new Error("Строка "+(i+1)+". Нужны модель длиной 1–25 символов и цена через точку с запятой.");
      return parts[0]+" · "+real(parts[1]).toFixed(2);
    });
    const frames=[step("Заполняем массив","В каждой записи модель и цена хранятся вместе.",numbered(records,-1,"monitors"))];
    const disk=[],output=[];
    frames.push(step("Assign → Rewrite","В тренажёре моделируем MONITOR.DAT в памяти страницы. В Pascal Rewrite открывает пустой файл на диске.",[cell("MONITOR.DAT","пусто",true)]));
    records.forEach((r,i)=>{disk.push(r);frames.push(step("Write(f, monitors["+(i+1)+"])","Добавляем целую запись в конец файла.",numbered(disk,i,"файл")));});
    frames.push(step("Close → Reset","Закрываем файл после записи и открываем с начала для чтения.",[cell("записей",disk.length),cell("следующая",1,true)]));
    disk.forEach((r,i)=>{output.push(r);frames.push(step("Read(f, one)","Eof(f) = False. Печатаем модель и цену из one.",[cell("one",r,true),...numbered(output,i,"вывод") ]));});
    frames.push(step("Eof(f) = True","Записей для чтения больше нет. Закрываем файл.",numbered(output,-1,"вывод")));
    return {frames,question:"Сколько раз Read(f, one) выполнится для этих данных?",answer:String(disk.length),hint:"Каждый вызов читает ровно одну запись."};
  }
  let run=null,index=0;
  const find=id=>area.querySelector("#"+id);
  const feedback=find("quiz-feedback");
  function render() {
    const current=run?.frames[index];
    find("run-title").textContent=current?.action||"Проверь входные данные";
    find("run-detail").textContent=current?.detail||"";
    find("run-position").textContent=run?"Шаг "+(index+1)+" из "+run.frames.length:"";
    const cells=find("run-cells");cells.replaceChildren();
    for(const {name,value,active} of current?.cells||[]) {
      const box=document.createElement("div"), key=document.createElement("small"), val=document.createElement("strong");
      box.className=active?"marked":"";key.textContent=name;val.textContent=value;box.append(key,val);cells.append(box);
    }
    find("run-prev").disabled=!run||index===0;
    find("run-next").disabled=!run||index===run.frames.length-1;
    find("run-end").disabled=find("run-next").disabled;
    find("run-question").textContent=run?.question||"Сначала введи допустимые данные.";
    find("quiz-check").disabled=!run;
  }
  function restart() {
    index=0;feedback.textContent="";find("quiz-input").value="";
    try {run=config.build(field.value);find("run-error").textContent="";field.removeAttribute("aria-invalid");}
    catch(e){run=null;find("run-error").textContent=e.message;field.setAttribute("aria-invalid","true");}
    [...find("run-presets").children].forEach((b,i)=>b.setAttribute("aria-pressed",String(field.value===config.presets[i][1])));
    render();
  }
  find("run-label").textContent=config.label;
  find("run-hint").textContent=config.hint;
  field.rows=lab==="7"?3:1;
  find("mode-field").hidden=lab!=="1";
  config.presets.forEach(([name,value])=>{const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=name;b.onclick=()=>{field.value=value;restart();};find("run-presets").append(b);});
  field.value=config.presets[0][1];field.addEventListener("input",restart);
  mode.addEventListener("change",restart);
  find("run-prev").onclick=()=>{index--;render();};
  find("run-next").onclick=()=>{index++;render();};
  find("run-end").onclick=()=>{index=run.frames.length-1;render();};
  find("run-reset").onclick=restart;
  find("practice-quiz").addEventListener("submit",e=>{
    e.preventDefault();if(!run)return;
    const norm=v=>v.trim().toLowerCase().replace(/\s+/g," ");
    const right=norm(find("quiz-input").value)===norm(run.answer);
    feedback.className="feedback "+(right?"correct":"incorrect");feedback.textContent=right?"Верно! "+run.answer:"Попробуй ещё раз. "+run.hint;
  });
  restart();
})();
