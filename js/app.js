// Main App Controller
class QuizApp {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.answered = {};
        this.questions = [];
        this.shuffled = false;
        this.userAnswers = [];
        this.isRandomMode = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadState();
    }

    setupEventListeners() {
        // Random quiz button on index
        const randomQuizBtn = document.getElementById('randomQuizBtn');
        if (randomQuizBtn) {
            randomQuizBtn.addEventListener('click', () => {
                localStorage.setItem('quizMode', 'random');
                window.location.href = 'pages/quizzes.html';
            });
        }
    }

    loadState() {
        const saved = localStorage.getItem('quizState');
        if (saved) {
            const state = JSON.parse(saved);
            this.currentQuestion = state.currentQuestion;
            this.score = state.score;
            this.answered = state.answered;
            this.userAnswers = state.userAnswers || [];
        }
    }

    saveState() {
        localStorage.setItem('quizState', JSON.stringify({
            currentQuestion: this.currentQuestion,
            score: this.score,
            answered: this.answered,
            userAnswers: this.userAnswers
        }));
    }

    startQuiz(questions) {
        this.questions = [...questions];
        this.currentQuestion = 0;
        this.score = 0;
        this.answered = {};
        this.userAnswers = [];

        const mode = localStorage.getItem('quizMode');
        if (mode === 'random') {
            this.questions = this.shuffleArray([...questions]).slice(0, 10);
            this.isRandomMode = true;
            localStorage.removeItem('quizMode');
        }

        this.saveState();
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    shuffleAnswerChoices(question) {
        const indices = [0, 1, 2, 3];
        const shuffled = this.shuffleArray([...indices]);
        const newChoices = shuffled.map(i => question.choices[i]);
        const correctIndex = shuffled.indexOf(question.answer);
        return { choices: newChoices, correctAnswer: correctIndex };
    }

    recordAnswer(answerIndex) {
        const question = this.questions[this.currentQuestion];
        const isCorrect = answerIndex === question.answer;

        this.userAnswers.push({
            questionIndex: this.currentQuestion,
            userAnswer: answerIndex,
            isCorrect: isCorrect,
            question: question.question,
            correctAnswer: question.answer
        });

        if (isCorrect) {
            this.score++;
            this.answered[this.currentQuestion] = 'correct';
        } else {
            this.answered[this.currentQuestion] = 'incorrect';
        }

        this.saveState();
        return isCorrect;
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.saveState();
            return true;
        }
        return false;
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.saveState();
            return true;
        }
        return false;
    }

    getResults() {
        const total = this.questions.length;
        const percentage = (this.score / total) * 100;
        const grade = this.calculateGrade(percentage);
        const passed = percentage >= 70;

        return {
            score: this.score,
            total: total,
            percentage: percentage.toFixed(2),
            grade: grade,
            passed: passed,
            userAnswers: this.userAnswers
        };
    }

    calculateGrade(percentage) {
        if (percentage >= 90) return 'A';
        if (percentage >= 80) return 'B';
        if (percentage >= 70) return 'C';
        if (percentage >= 60) return 'D';
        return 'F';
    }

    resetQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.answered = {};
        this.userAnswers = [];
        this.isRandomMode = false;
        localStorage.removeItem('quizState');
    }
}

// Initialize app
const app = new QuizApp();