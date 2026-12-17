(() => {
  // В каждой записи идут вопрос, пример, варианты, правильный ответ и пояснение.
  const questions = [
    ["Какой тег задаёт заголовок первого уровня?", "<??>Мой сайт</??>",
      ["<p>", "<h1>", "<title>", "<header>"], "<h1>", "У заголовков шесть уровней, от <h1> до <h6>."],
    ["Какой тег нужен для абзаца?", "<??>Привет, мир!</??>",
      ["<p>", "<br>", "<span>", "<div>"], "<p>", "Тег <p> создаёт абзац, а <br> переносит строку."],
    ["Какой атрибут задаёт адрес ссылки?", '<a ??="about.html">Обо мне</a>',
      ["src", "link", "href", "url"], "href", "В href указывают, куда ведёт ссылка."],
    ["Какой тег вставляет изображение?", '<?? src="cat.jpg" alt="Кот">',
      ["<pic>", "<image>", "<src>", "<img>"], "<img>", "Тег <img> выводит картинку по пути из src."],
    ["Какой тег создаёт нумерованный список?", "<??>\n  <li>Чай</li>\n  <li>Кофе</li>\n</??>",
      ["<ul>", "<ol>", "<li>", "<list>"], "<ol>", "В <ol> пункты <li> получают номера."],
    ["Как изменить цвет текста на синий?", "p { ??: blue; }",
      ["color", "background", "font-color", "text-style"], "color", "Свойство color меняет цвет текста, background — фон."],
    ["Как выбрать все элементы с классом card?", "?? { padding: 16px; }",
      ["#card", "card", ".card", "*card"], ".card", "Перед именем класса ставят точку."],
    ["Какое свойство задаёт размер шрифта?", "h1 { ??: 32px; }",
      ["font-weight", "font-size", "text-size", "line-height"], "font-size", "Размер букв задаёт font-size, высоту строки — line-height."],
    ["Как добавить отступ внутри кнопки?", "button { ??: 12px; }",
      ["margin", "gap", "border", "padding"], "padding", "Внутренний отступ задаёт padding, внешний — margin."],
    ["Как скруглить углы карточки?", ".card { ??: 20px; }",
      ["border-radius", "border-width", "corner", "outline-offset"], "border-radius", "Свойство border-radius задаёт радиус скругления."]
  ];

  const ranks = [
    { minScore: 10, name: "Босс вёрстки" },
    { minScore: 8, name: "Сеньор" },
    { minScore: 5, name: "Мидл" },
    { minScore: 2, name: "Джун" },
    { minScore: 0, name: "Skill Issue" },
  ];

  const quiz = document.querySelector(".web-quiz");
  const intro = quiz.querySelector(".intro");
  const form = quiz.querySelector("form");
  const questionNumber = form.querySelector(".question-number");
  const progress = form.querySelector("progress");
  const questionTitle = form.querySelector("h2");
  const example = form.querySelector("code");
  const answers = form.querySelector(".answers");
  const next = form.querySelector("button");
  const result = quiz.querySelector(".result");
  const resultTitle = result.querySelector("h2");
  const resultRank = result.querySelector("#result-rank");
  const details = result.querySelector("details");
  const review = result.querySelector("ol");
  const total = questions.length;
  let index = 0;
  let score = 0;

  progress.max = total;

  function start() {
    index = 0;
    score = 0;
    intro.hidden = true;
    result.hidden = true;
    details.open = false;
    review.replaceChildren();
    form.hidden = false;
    showQuestion();
  }

  function showQuestion() {
    const [title, code, options] = questions[index];
    questionNumber.textContent = `Вопрос ${index + 1} из ${total}`;
    progress.value = index;
    questionTitle.textContent = title;
    example.textContent = code;
    next.disabled = true;
    next.textContent = index === total - 1 ? "Узнать результат" : "Дальше →";

    answers.replaceChildren();
    for (const option of options) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = option;
      input.required = true;

      const optionCode = document.createElement("code");
      optionCode.textContent = option;
      label.append(input, optionCode);
      answers.append(label);
    }
    questionTitle.focus();
  }

  answers.addEventListener("change", () => {
    next.disabled = !form.elements.answer.value;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const [title, , , correct, note] = questions[index];
    const choice = form.elements.answer.value;
    const isCorrect = choice === correct;
    if (isCorrect) score++;

    const item = document.createElement("li");
    const feedback = isCorrect
      ? `Верно — ${correct}`
      : `Выбрано ${choice}. Правильно — ${correct}`;
    item.textContent = `${title}\n${feedback}. ${note}`;
    review.append(item);

    index++;
    if (index < total) {
      showQuestion();
      return;
    }

    form.hidden = true;
    result.hidden = false;
    resultTitle.textContent = `Результат: ${score} из ${total}`;
    const rank = ranks.find(({ minScore }) => score >= minScore);
    resultRank.textContent = `Ранг: ${rank.name}`;
    resultTitle.focus();
  });

  intro.querySelector("button").addEventListener("click", start);
  result.querySelector("button").addEventListener("click", start);
})();
