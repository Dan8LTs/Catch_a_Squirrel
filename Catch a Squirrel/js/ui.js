class UIManager {
  constructor() {
    this.language = localStorage.getItem("catch-a-squirrel-language") === "ru"
      ? "ru"
      : localStorage.getItem("rechnov-language") === "ru" ? "ru" : "en";
    this.activeStatus = "answerToMove";
    this.lastAnswerResult = null;
    this.viewMode = localStorage.getItem("catch-a-squirrel-view-mode")
      || localStorage.getItem("rechnov-view-mode")
      || (window.matchMedia("(max-width: 660px)").matches ? "mobile" : "desktop");
    this.translations = {
      en: {
        titleCatch: "Catch a", titleSquirrel: "Squirrel", gameTitle: "Catch a Squirrel", menuSubtitle: "Fact or Fake in the forest",
        play: "Play", howToPlay: "How to Play", settings: "Settings", mainMenu: "Main Menu", currentPlayer: "Current player",
        mushrooms: "Mushrooms", stepsLeft: "Steps left", round: "Round", factOrFake: "Fact or Fake", fact: "Fact", fake: "Fake",
        battleComplete: "Battle complete", rounds: "Rounds", squirrel: "Squirrel", fox: "Fox", playAgain: "Play Again",
        boardSize: "Board size", animationSpeed: "Animation speed", fast: "Fast", normal: "Normal", saveSettings: "Save Settings",
        rule1: "The Squirrel collects mushrooms. The Fox tries to catch the Squirrel.",
        rule2: "Answer each Fact or Fake question before moving.", rule3: "A correct answer gives 2 steps. A wrong answer gives 1 step.",
        rule4: "Move up, down, left or right. Choose each step separately.", rule5: "Collect all 5 mushrooms, or catch the Squirrel to win.",
        answerToMove: "Answer the question to move.", noSteps: "No steps remain.", answerBeforeMove: "Answer the question before moving.",
        invalidMove: "Invalid move. Choose a highlighted neighboring cell.", chooseFirst: "Choose your first step.", chooseACell: "Choose a cell.",
        chooseAnother: "Choose another step.", left: "left.", correct: "Correct!", wrong: "Not quite!", step: "step", steps: "steps",
        wins: "wins!", correctShort: "correct", wrongShort: "wrong", squirrelWins: "Squirrel wins!", foxWins: "Fox wins!",
        settingsSaved: "Settings saved. Start a new game to apply them.", restart: "Restart", desktopMode: "Desktop", mobileMode: "Mobile",
        authorLabel: "Programmer", authorName: "Danil Maskin", helpersLabel: "Helpers", helpersName: "FM-11-25 group",
        purposeLabel: "Purpose", purposeText: "This game is an educational aid for improving English language skills for students of Chuvash State University named after I. N. Ulyanov."
      },
      ru: {
        titleCatch: "Catch a", titleSquirrel: "Squirrel", gameTitle: "Catch a Squirrel", menuSubtitle: "Правда или вымысел в лесу",
        play: "Играть", howToPlay: "Как играть", settings: "Настройки", mainMenu: "Главное меню", currentPlayer: "Текущий игрок",
        mushrooms: "Грибы", stepsLeft: "Шагов осталось", round: "Раунд", factOrFake: "Правда или ложь", fact: "Правда", fake: "Ложь",
        battleComplete: "Игра завершена", rounds: "Раундов", squirrel: "Белка", fox: "Лиса", playAgain: "Играть снова",
        boardSize: "Размер поля", animationSpeed: "Скорость анимации", fast: "Быстро", normal: "Обычно", saveSettings: "Сохранить настройки",
        rule1: "Белка собирает грибы. Лиса пытается поймать белку.",
        rule2: "Ответьте на вопрос Правда или Ложь, прежде чем двигаться.", rule3: "Правильный ответ даёт 2 шага. Неправильный ответ даёт 1 шаг.",
        rule4: "Двигайтесь вверх, вниз, влево или вправо. Каждый шаг выбирайте отдельно.", rule5: "Соберите все 5 грибов или поймайте белку.",
        answerToMove: "Ответьте на вопрос, чтобы двигаться.", noSteps: "Шаги закончились.", answerBeforeMove: "Сначала ответьте на вопрос.",
        invalidMove: "Недопустимый ход. Выберите подсвеченную соседнюю клетку.", chooseFirst: "Выберите первый шаг.", chooseACell: "Выберите клетку.",
        chooseAnother: "Выберите следующий шаг.", left: "осталось.", correct: "Верно!", wrong: "Не совсем!", step: "шаг", steps: "шага",
        wins: "победила!", correctShort: "верно", wrongShort: "ошибок", squirrelWins: "Белка победила!", foxWins: "Лиса победила!",
        settingsSaved: "Настройки сохранены. Начните новую игру для применения.", restart: "Перезапустить", desktopMode: "ПК", mobileMode: "Мобильный",
        authorLabel: "Программист", authorName: "Маскин Данил", helpersLabel: "Помогали", helpersName: "группа ФМ-11-25",
        purposeLabel: "Назначение", purposeText: "Игра предназначена как учебное пособие для улучшения знания английского языка у студентов ЧувГУ им. И. Н. Ульянова."
      }
    };
    this.screens = {
      menu: document.getElementById("menu-screen"),
      game: document.getElementById("game-screen"),
      victory: document.getElementById("victory-screen")
    };
  }

  showScreen(name) {
    Object.values(this.screens).forEach(screen => screen.classList.remove("active"));
    this.screens[name].classList.add("active");
  }

  applyViewMode() {
    const gameScreen = this.screens.game;
    gameScreen.classList.toggle("view-mobile", this.viewMode === "mobile");
    gameScreen.classList.toggle("view-desktop", this.viewMode === "desktop");

    const button = document.getElementById("view-mode-button");
    button.textContent = this.viewMode === "mobile"
      ? this.t("desktopMode")
      : this.t("mobileMode");
    button.dataset.i18n = this.viewMode === "mobile" ? "desktopMode" : "mobileMode";
    button.setAttribute("aria-label", this.viewMode === "mobile"
      ? this.t("desktopMode")
      : this.t("mobileMode"));
  }

  toggleViewMode() {
    this.viewMode = this.viewMode === "mobile" ? "desktop" : "mobile";
    localStorage.setItem("catch-a-squirrel-view-mode", this.viewMode);
    this.applyViewMode();
  }

  t(key) {
    return this.translations[this.language][key] || key;
  }

  setLanguage(language) {
    this.language = language === "ru" ? "ru" : "en";
    localStorage.setItem("catch-a-squirrel-language", this.language);
    document.documentElement.lang = this.language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      if (element.id !== "board-status") {
        element.textContent = this.t(element.dataset.i18n);
      }
    });
    this.setBoardStatus(this.activeStatus, false);
    const languageText = this.language === "ru" ? "RU / EN" : "EN / RU";
    document.getElementById("language-button").textContent = languageText;
    document.getElementById("game-language-button").textContent = languageText;

    const turnName = document.getElementById("turn-name");
    if (turnName.textContent === "Squirrel" || turnName.textContent === "Белка") {
      turnName.textContent = this.t("squirrel");
    } else if (turnName.textContent === "Fox" || turnName.textContent === "Лиса") {
      turnName.textContent = this.t("fox");
    }

    const victoryTitle = document.getElementById("victory-title");
    if (victoryTitle.textContent.includes("Squirrel") || victoryTitle.textContent.includes("Белка")) {
      victoryTitle.textContent = this.t("squirrelWins");
    } else if (victoryTitle.textContent.includes("Fox") || victoryTitle.textContent.includes("Лиса")) {
      victoryTitle.textContent = this.t("foxWins");
    }

    if (this.lastAnswerResult) {
      this.showAnswerResult(this.lastAnswerResult.isCorrect, this.lastAnswerResult.steps, this.lastAnswerResult.question);
    } else if (this.currentQuestion) {
      document.getElementById("scientist-name").textContent = this.language === "ru" ? this.currentQuestion.scientistRu : this.currentQuestion.scientist;
      document.getElementById("statement-text").textContent = this.language === "ru" ? this.currentQuestion.statementRu : this.currentQuestion.statement;
    }

    this.applyViewMode();

    const restartButton = document.getElementById("restart-button");
    const restartLabel = this.t("restart");
    restartButton.title = restartLabel;
    restartButton.setAttribute("aria-label", restartLabel);
  }

  showQuestion(question, number, total) {
    this.lastAnswerResult = null;
    this.currentQuestion = question;
    document.getElementById("scientist-name").textContent = this.language === "ru" ? question.scientistRu : question.scientist;
    document.getElementById("statement-text").textContent = this.language === "ru" ? question.statementRu : question.statement;
    document.getElementById("question-progress").textContent = `${number} / ${total}`;
    const result = document.getElementById("answer-result");
    result.className = "answer-result";
    result.innerHTML = "";
    document.getElementById("fact-button").disabled = false;
    document.getElementById("fake-button").disabled = false;
  }

  showAnswerResult(isCorrect, steps, question) {
    this.lastAnswerResult = { isCorrect, steps, question };
    document.getElementById("fact-button").disabled = true;
    document.getElementById("fake-button").disabled = true;
    const result = document.getElementById("answer-result");
    result.className = `answer-result ${isCorrect ? "correct" : "wrong"}`;
    const stepLabel = steps === 1 ? this.t("step") : this.t("steps");
    const explanation = this.language === "ru" ? question.explanationRu : question.explanation;
    result.innerHTML = `<strong>${isCorrect ? this.t("correct") : this.t("wrong")} ${steps} ${stepLabel}</strong>${explanation}`;
  }

  updateTurn(player, stepsLeft, mushroomCount, mushroomTarget, round) {
    const turnName = document.getElementById("turn-name");
    const turnPlayer = document.getElementById("turn-player");
    turnName.textContent = player === "squirrel" ? this.t("squirrel") : this.t("fox");
    turnPlayer.className = `turn-player ${player === "squirrel" ? "squirrel-turn" : "fox-turn"}`;
    document.getElementById("turn-avatar").innerHTML = player === "squirrel"
      ? this.squirrelAvatar()
      : this.foxAvatar();
    document.getElementById("steps-left").textContent = stepsLeft === null ? "—" : stepsLeft;
    document.getElementById("mushroom-count").textContent = `${mushroomCount}/${mushroomTarget}`;
    document.getElementById("round-count").textContent = round;
  }

  setBoardStatus(message, remember = true) {
    if (remember) this.activeStatus = message;

    if (typeof message === "object" && message.key === "chooseAnother") {
      document.getElementById("board-status").textContent = `${this.t("chooseAnother")} ${message.steps} ${this.t("left")}`;
      return;
    }

    document.getElementById("board-status").textContent = this.translations[this.language][message] || message;
  }

  showVictory(winner, round, stats) {
    document.getElementById("victory-title").textContent = winner === "squirrel" ? this.t("squirrelWins") : this.t("foxWins");
    document.getElementById("winner-avatar").innerHTML = winner === "squirrel" ? this.squirrelAvatar(true) : this.foxAvatar(true);
    document.getElementById("final-rounds").textContent = round;
    document.getElementById("squirrel-stats").textContent = `${stats.squirrel.correct} ${this.t("correctShort")} · ${stats.squirrel.wrong} ${this.t("wrongShort")}`;
    document.getElementById("fox-stats").textContent = `${stats.fox.correct} ${this.t("correctShort")} · ${stats.fox.wrong} ${this.t("wrongShort")}`;
    this.showScreen("victory");
  }

  squirrelAvatar() {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M42 8c15 1 20 17 13 29-4 7-13 10-20 7 11 8 13 17 5 18-12 1-20-9-17-21 2-10 9-16 19-33Z" fill="#d66f3f" stroke="#4a3528" stroke-width="2.5"/><path d="M45 15c7 5 8 14 3 21M43 36c5 6 5 12 1 16M37 48c3 4 2 8-1 11" fill="none" stroke="#f1be82" stroke-width="3" stroke-linecap="round"/><ellipse cx="31" cy="43" rx="11" ry="15" fill="#b95f35" stroke="#4a3528" stroke-width="2.5"/><ellipse cx="31" cy="46" rx="6" ry="10" fill="#f2d2a4"/><path d="M22 31c-3-10 3-18 12-18 9 0 16 8 13 17-2 9-11 14-20 11-4-1-6-5-5-10Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2.5"/><path d="M24 16 20 7l10 8ZM38 15l6-9 1 12Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2"/><ellipse cx="31" cy="27" rx="8" ry="7" fill="#e9c9a2"/><circle cx="29" cy="24" r="2.8" fill="#26352e"/><circle cx="39" cy="24" r="2.8" fill="#26352e"/><circle cx="30" cy="23" r=".8" fill="#fff"/><circle cx="40" cy="23" r=".8" fill="#fff"/><ellipse cx="35" cy="31" rx="2.2" ry="1.5" fill="#4a3528"/><path d="M40 36c8 1 12 5 11 9-1 4-6 6-11 4l-5-5Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2"/><ellipse cx="48" cy="42" rx="6" ry="5" fill="#a4773d" stroke="#4a3528" stroke-width="2"/><path d="M23 53c-6 1-8 6-5 8h15c4-2 2-7-2-9ZM38 53c6 0 10 3 9 7H34c-3-2-1-6 4-7Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2"/></svg>`;
  }

  foxAvatar() {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 22 17 5l14 12 14-12 5 17c5 11 1 29-18 29S7 33 12 22Z" fill="#b86a3d" stroke="#4b3a2c" stroke-width="3"/><path d="m14 20 5-9 7 10ZM42 21l7-10 4 12Z" fill="#dda06b" stroke="#4b3a2c" stroke-width="2"/><circle cx="24" cy="31" r="2.5" fill="#26352e"/><circle cx="40" cy="31" r="2.5" fill="#26352e"/><path d="m29 38 3 3 3-3Z" fill="#26352e"/><path d="M18 49c-8 3-9 8-2 10h31c7-2 5-7-2-10Z" fill="#f3dfb7"/></svg>`;
  }
}
