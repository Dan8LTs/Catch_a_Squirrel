const GAME_CONFIG = {
  boardSize: 10,
  mushroomCount: 5,
  correctAnswerSteps: 2,
  wrongAnswerSteps: 1,
  animationDuration: 240
};

class Game {
  constructor(ui, quiz, board) {
    this.ui = ui;
    this.quiz = quiz;
    this.board = board;
    this.reset();
  }

  reset() {
    this.actionToken = (this.actionToken || 0) + 1;
    const size = GAME_CONFIG.boardSize;
    this.squirrel = { row: 0, col: 0 };
    this.fox = { row: size - 1, col: size - 1 };
    this.mushrooms = this.generateMushrooms(size, GAME_CONFIG.mushroomCount);
    this.currentPlayer = "squirrel";
    this.stepsLeft = null;
    this.isAnswered = false;
    this.isAnimating = false;
    this.isFinished = false;
    this.round = 1;
    this.collectedMushrooms = 0;
    this.stats = {
      squirrel: { correct: 0, wrong: 0 },
      fox: { correct: 0, wrong: 0 }
    };
    this.quiz.reset();
  }

  start() {
    this.reset();
    this.board.size = GAME_CONFIG.boardSize;
    this.ui.showScreen("game");
    this.showNextQuestion();
    this.renderBoard();
    this.ui.updateTurn(this.currentPlayer, null, this.collectedMushrooms, GAME_CONFIG.mushroomCount, this.round);
  }

  generateMushrooms(size, count) {
    const mushrooms = new Set();
    const reserved = new Set(["0-0", `${size - 1}-${size - 1}`]);

    while (mushrooms.size < count) {
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);
      const key = `${row}-${col}`;
      if (!reserved.has(key) && !mushrooms.has(key)) mushrooms.add(key);
    }
    return mushrooms;
  }

  showNextQuestion() {
    this.isAnswered = false;
    this.stepsLeft = null;
    const question = this.quiz.nextQuestion();
    this.ui.showQuestion(question, this.quiz.questionNumber, this.quiz.questions.length);
    this.ui.setBoardStatus("answerToMove");
  }

  answerQuestion(answer) {
    if (this.isFinished || this.isAnswered || this.isAnimating) return;

    const isCorrect = this.quiz.checkAnswer(answer);
    if (isCorrect) {
      this.stats[this.currentPlayer].correct += 1;
      this.stepsLeft = GAME_CONFIG.correctAnswerSteps;
    } else {
      this.stats[this.currentPlayer].wrong += 1;
      this.stepsLeft = GAME_CONFIG.wrongAnswerSteps;
    }

    this.isAnswered = true;
    this.ui.showAnswerResult(isCorrect, this.stepsLeft, this.quiz.currentQuestion);
    this.ui.updateTurn(this.currentPlayer, this.stepsLeft, this.collectedMushrooms, GAME_CONFIG.mushroomCount, this.round);
    this.highlightMoves();
    this.ui.setBoardStatus(this.stepsLeft === 1 ? "chooseACell" : "chooseFirst");
  }

  highlightMoves() {
    if (!this.isAnswered || this.stepsLeft <= 0 || this.isFinished) {
      this.renderBoard();
      return;
    }
    const position = this.currentPlayer === "squirrel" ? this.squirrel : this.fox;
    const blockedKeys = this.currentPlayer === "fox"
      ? Array.from(this.mushrooms)
      : [`${this.fox.row}-${this.fox.col}`];
    const availableMoves = this.board.getAvailableMoves(position, blockedKeys);
    this.renderBoard(availableMoves);
  }

  movePlayer(row, col) {
    if (!this.isAnswered || this.stepsLeft <= 0 || this.isAnimating || this.isFinished) {
      this.ui.setBoardStatus(this.isAnswered ? "noSteps" : "answerBeforeMove");
      return;
    }

    const position = this.currentPlayer === "squirrel" ? this.squirrel : this.fox;
    const blockedKeys = this.currentPlayer === "fox"
      ? Array.from(this.mushrooms)
      : [`${this.fox.row}-${this.fox.col}`];
    const availableMoves = this.board.getAvailableMoves(position, blockedKeys);
    const valid = availableMoves.some(move => move.row === row && move.col === col);
    if (!valid) {
      this.ui.setBoardStatus("invalidMove");
      return;
    }

    this.isAnimating = true;
    const actionToken = this.actionToken;
    position.row = row;
    position.col = col;
    this.stepsLeft -= 1;

    if (this.currentPlayer === "squirrel" && this.mushrooms.has(`${row}-${col}`)) {
      this.board.animateMushroom(row, col);
      this.mushrooms.delete(`${row}-${col}`);
      this.collectedMushrooms += 1;
    }

    this.renderBoard();
    this.board.animateCharacter(row, col);
    this.ui.updateTurn(this.currentPlayer, this.stepsLeft, this.collectedMushrooms, GAME_CONFIG.mushroomCount, this.round);

    setTimeout(() => {
      if (actionToken !== this.actionToken) return;
      this.isAnimating = false;
      if (this.checkWinConditions()) return;

      if (this.stepsLeft > 0) {
        this.highlightMoves();
        this.ui.setBoardStatus({ key: "chooseAnother", steps: this.stepsLeft });
      } else {
        this.endTurn();
      }
    }, GAME_CONFIG.animationDuration);
  }

  checkWinConditions() {
    if (this.squirrel.row === this.fox.row && this.squirrel.col === this.fox.col) {
      this.finishGame("fox");
      return true;
    }
    if (this.collectedMushrooms >= GAME_CONFIG.mushroomCount) {
      this.finishGame("squirrel");
      return true;
    }
    return false;
  }

  endTurn() {
    if (this.currentPlayer === "fox") this.round += 1;
    this.currentPlayer = this.currentPlayer === "squirrel" ? "fox" : "squirrel";
    this.isAnswered = false;
    this.stepsLeft = null;
    this.ui.updateTurn(this.currentPlayer, null, this.collectedMushrooms, GAME_CONFIG.mushroomCount, this.round);
    this.showNextQuestion();
    this.renderBoard();
  }

  finishGame(winner) {
    this.isFinished = true;
    this.stepsLeft = 0;
    this.renderBoard();
    const actionToken = this.actionToken;
    setTimeout(() => {
      if (actionToken !== this.actionToken) return;
      this.ui.showVictory(winner, this.round, this.stats);
    }, 280);
  }

  renderBoard(availableMoves = []) {
    this.board.render({
      squirrel: this.squirrel,
      fox: this.fox,
      mushrooms: this.mushrooms,
      availableMoves
    });
  }

  handleKeyboard(key) {
    if (this.isFinished || this.ui.screens.game.classList.contains("active") === false) return;
    const offsets = {
      ArrowUp: { row: -1, col: 0 },
      ArrowDown: { row: 1, col: 0 },
      ArrowLeft: { row: 0, col: -1 },
      ArrowRight: { row: 0, col: 1 }
    };
    if (!offsets[key]) return;

    const position = this.currentPlayer === "squirrel" ? this.squirrel : this.fox;
    const target = {
      row: position.row + offsets[key].row,
      col: position.col + offsets[key].col
    };
    this.movePlayer(target.row, target.col);
  }
}
