const ui = new UIManager();
const quiz = new QuizManager(QUESTIONS);
const board = new Board("board", GAME_CONFIG.boardSize);
const game = new Game(ui, quiz, board);

board.onCellClick = (row, col) => game.movePlayer(row, col);

ui.setLanguage(ui.language);
document.getElementById("language-button").addEventListener("click", () => {
  ui.setLanguage(ui.language === "ru" ? "en" : "ru");
});
document.getElementById("game-language-button").addEventListener("click", () => {
  ui.setLanguage(ui.language === "ru" ? "en" : "ru");
});

document.getElementById("view-mode-button").addEventListener("click", () => {
  ui.toggleViewMode();
});

document.getElementById("play-button").addEventListener("click", () => game.start());
document.getElementById("play-again-button").addEventListener("click", () => game.start());
document.getElementById("restart-button").addEventListener("click", () => game.start());
document.getElementById("menu-button").addEventListener("click", () => ui.showScreen("menu"));
document.getElementById("victory-menu-button").addEventListener("click", () => ui.showScreen("menu"));

document.getElementById("how-button").addEventListener("click", () => document.getElementById("how-dialog").showModal());
document.getElementById("settings-button").addEventListener("click", () => document.getElementById("settings-dialog").showModal());

document.querySelectorAll("[data-close-dialog]").forEach(button => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

document.getElementById("save-settings-button").addEventListener("click", () => {
  GAME_CONFIG.boardSize = Number(document.getElementById("board-size-setting").value);
  GAME_CONFIG.mushroomCount = Number(document.getElementById("mushroom-setting").value);
  const speed = document.getElementById("speed-setting").value;
  GAME_CONFIG.animationDuration = speed === "fast" ? 120 : 240;
  document.getElementById("settings-dialog").close();
  ui.setBoardStatus("settingsSaved");
});

document.getElementById("fact-button").addEventListener("click", () => game.answerQuestion(true));
document.getElementById("fake-button").addEventListener("click", () => game.answerQuestion(false));

document.addEventListener("keydown", event => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
  }
  game.handleKeyboard(event.key);
});

const savedSize = localStorage.getItem("catch-a-squirrel-board-size") || localStorage.getItem("rechnov-board-size");
const savedMushrooms = localStorage.getItem("catch-a-squirrel-mushrooms") || localStorage.getItem("rechnov-mushrooms");
if (savedSize) {
  GAME_CONFIG.boardSize = Number(savedSize);
  document.getElementById("board-size-setting").value = String(savedSize);
}
if (savedMushrooms) {
  GAME_CONFIG.mushroomCount = Number(savedMushrooms);
  document.getElementById("mushroom-setting").value = String(savedMushrooms);
}

document.getElementById("save-settings-button").addEventListener("click", () => {
  localStorage.setItem("catch-a-squirrel-board-size", GAME_CONFIG.boardSize);
  localStorage.setItem("catch-a-squirrel-mushrooms", GAME_CONFIG.mushroomCount);
});
