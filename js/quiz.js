class QuizManager {
  constructor(questionList) {
    this.questions = [...questionList];
    this.queue = [];
    this.questionNumber = 0;
    this.currentQuestion = null;
  }

  shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
  }

  nextQuestion() {
    if (this.queue.length === 0) {
      this.queue = this.shuffle(this.questions);
    }
    this.currentQuestion = this.queue.shift();
    this.questionNumber = ((this.questionNumber % this.questions.length) + 1);
    return this.currentQuestion;
  }

  checkAnswer(answer) {
    if (!this.currentQuestion) return null;
    return answer === this.currentQuestion.isFact;
  }

  reset() {
    this.queue = [];
    this.questionNumber = 0;
    this.currentQuestion = null;
  }
}
