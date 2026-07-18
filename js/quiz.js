// Quiz Controller
class QuizController {
    constructor() {
        this.app = new QuizApp();
        this.currentQuestion = 0;
        this.selectedAnswers = {};
        this.answerSubmitted = false;
        this.reviewOpen = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.displayWelcome();
    }

    setupEventListeners() {
        window.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    handleKeyPress(event) {
        if (event.key === 'Enter' && !this.answerSubmitted && !document.getElementById('quizPage').classList.contains('hidden')) {
            this.submitAnswer();
        }
    }

    displayWelcome() {
        document.getElementById('welcomePage').style.display = 'block';
        document.getElementById('quizPage').style.display = 'none';
        document.getElementById('resultsPage').style.display = 'none';
    }

    startNormalQuiz() {
        console.log('Starting normal quiz with', questionBank.length, 'questions');
        this.app.startQuiz(questionBank);
        this.displayQuiz();
    }

    startRandomQuiz() {
        console.log('Starting random quiz...');
        this.app.startQuiz(questionBank);
        this.app.questions = this.app.shuffleArray([...questionBank]).slice(0, 10);
        this.displayQuiz();
    }

    displayQuiz() {
        this.currentQuestion = 0;
        this.selectedAnswers = {};
        this.answerSubmitted = false;
        document.getElementById('welcomePage').style.display = 'none';
        document.getElementById('quizPage').style.display = 'block';
        document.getElementById('resultsPage').style.display = 'none';
        this.loadQuestion();
    }

    loadQuestion() {
        const question = this.app.questions[this.currentQuestion];
        if (!question) {
            this.finishQuiz();
            return;
        }

        this.answerSubmitted = false;
        this.displayQuestion(question);
        this.updateProgress();
    }

    displayQuestion(question) {
        // Update question text and meta
        document.getElementById('questionText').textContent = question.question;
        document.getElementById('questionMeta').textContent = `Question ${this.currentQuestion + 1}`;
        document.getElementById('questionNumber').textContent = 
            `Question ${this.currentQuestion + 1} of ${this.app.questions.length}`;
        
        // Update difficulty badge
        const difficultyBadge = document.getElementById('difficultyBadge');
        difficultyBadge.textContent = question.difficulty;
        difficultyBadge.className = 'question-difficulty';
        difficultyBadge.classList.add(`difficulty-${question.difficulty.toLowerCase()}`);

        // Display choices
        this.displayChoices(question);

        // Clear feedback
        const feedbackBox = document.getElementById('feedbackBox');
        feedbackBox.classList.remove('show');
        feedbackBox.className = 'feedback';

        // Update buttons
        this.updateButtons();
    }

    displayChoices(question) {
        const container = document.getElementById('choicesContainer');
        container.innerHTML = '';

        question.choices.forEach((choice, index) => {
            const choiceDiv = document.createElement('div');
            choiceDiv.className = 'choice';
            choiceDiv.innerHTML = `
                <label>
                    <input type="radio" name="answer" value="${index}">
                    <span>${choice}</span>
                </label>
            `;

            // Set previously selected answer
            if (this.selectedAnswers[this.currentQuestion] === index) {
                choiceDiv.querySelector('input').checked = true;
                choiceDiv.classList.add('selected');
            }

            // Add click handler
            choiceDiv.addEventListener('click', () => {
                this.selectChoice(index, choiceDiv);
            });

            // Add change handler to radio button
            choiceDiv.querySelector('input').addEventListener('change', () => {
                this.selectChoice(index, choiceDiv);
            });

            container.appendChild(choiceDiv);
        });
    }

    selectChoice(index, element) {
        if (this.answerSubmitted) return;

        // Remove selected class from all choices
        document.querySelectorAll('.choice').forEach(choice => {
            choice.classList.remove('selected');
        });

        // Add selected class to clicked choice
        element.classList.add('selected');
        this.selectedAnswers[this.currentQuestion] = index;

        // Enable submit/next button
        document.getElementById('nextBtn').disabled = false;

        // Auto submit after selection
        setTimeout(() => this.submitAnswer(), 300);
    }

    submitAnswer() {
        if (this.answerSubmitted) return;
        
        if (this.selectedAnswers[this.currentQuestion] === undefined) {
            alert('Please select an answer first');
            return;
        }

        this.answerSubmitted = true;
        const answerIndex = this.selectedAnswers[this.currentQuestion];
        const isCorrect = this.app.recordAnswer(answerIndex);

        // Show feedback
        this.showFeedback(isCorrect);

        // Update score display
        this.updateScoreDisplay();

        // Disable all choices
        document.querySelectorAll('.choice').forEach(choice => {
            choice.style.pointerEvents = 'none';
            choice.style.opacity = '0.7';
        });
    }

    showFeedback(isCorrect) {
        const feedbackBox = document.getElementById('feedbackBox');
        const feedbackTitle = document.getElementById('feedbackTitle');
        const feedbackText = document.getElementById('feedbackText');
        const explanationText = document.getElementById('explanationText');
        const question = this.app.questions[this.currentQuestion];

        feedbackBox.className = 'feedback show ' + (isCorrect ? 'correct' : 'incorrect');
        feedbackTitle.textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect';
        feedbackText.textContent = isCorrect ? 'Well done!' : 'Try again next time.';
        explanationText.innerHTML = `<strong>Explanation:</strong> ${question.explanation}`;

        // Add animation
        feedbackBox.classList.add('animate-slide-in');

        // Highlight correct answer
        const choices = document.querySelectorAll('.choice');
        choices[question.answer].classList.add('correct');

        if (!isCorrect) {
            const userAnswer = this.selectedAnswers[this.currentQuestion];
            choices[userAnswer].classList.add('incorrect');
        }
    }

    updateScoreDisplay() {
        let correct = 0;
        for (let i = 0; i <= this.currentQuestion; i++) {
            if (this.selectedAnswers[i] === this.app.questions[i].answer) {
                correct++;
            }
        }
        const incorrect = (this.currentQuestion + 1) - correct;
        const skipped = this.app.questions.length - (this.currentQuestion + 1);

        document.getElementById('correctCount').textContent = correct;
        document.getElementById('incorrectCount').textContent = incorrect;
        document.getElementById('skippedCount').textContent = skipped;
        document.getElementById('scoreDisplay').textContent = `Score: ${correct}`;
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.app.questions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
    }

    updateButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const finishBtn = document.getElementById('finishBtn');

        prevBtn.disabled = this.currentQuestion === 0;
        nextBtn.disabled = !this.answerSubmitted;

        if (this.currentQuestion === this.app.questions.length - 1) {
            nextBtn.style.display = 'none';
            finishBtn.style.display = 'block';
            finishBtn.disabled = !this.answerSubmitted;
        } else {
            nextBtn.style.display = 'block';
            finishBtn.style.display = 'none';
        }
    }

    nextQuestion() {
        if (this.currentQuestion < this.app.questions.length - 1) {
            this.currentQuestion++;
            this.loadQuestion();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.loadQuestion();
        }
    }

    finishQuiz() {
        const results = this.app.getResults();
        this.displayResults(results);
    }

    displayResults(results) {
        document.getElementById('quizPage').style.display = 'none';
        document.getElementById('resultsPage').style.display = 'block';

        // Calculate grade
        const percentage = parseFloat(results.percentage);
        const grade = results.grade;

        // Set grade badge color
        const gradeBadge = document.getElementById('gradeBadge');
        gradeBadge.textContent = `Grade: ${grade}`;
        gradeBadge.className = `grade-badge grade-${grade.toLowerCase()}`;

        // Display results
        document.getElementById('finalScore').textContent = `${results.score}/${results.total}`;
        document.getElementById('resultMessage').textContent = 
            results.passed ? '🎉 Congratulations! You passed!' : '📚 Keep practicing!';
        document.getElementById('resultCorrect').textContent = results.score;
        document.getElementById('resultIncorrect').textContent = results.total - results.score;
        document.getElementById('resultPercentage').textContent = results.percentage + '%';
        document.getElementById('resultTotal').textContent = results.total;

        // Display review
        this.displayReview(results);
    }

    displayReview(results) {
        const reviewItems = document.getElementById('reviewItems');
        reviewItems.innerHTML = '';

        this.app.questions.forEach((question, index) => {
            const userAnswerIndex = this.selectedAnswers[index];
            const isCorrect = userAnswerIndex === question.answer;

            const reviewItem = document.createElement('div');
            reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
            reviewItem.innerHTML = `
                <div class="review-question">
                    <strong>Question ${index + 1}:</strong> ${question.question}
                </div>
                <div class="review-answer">
                    <strong>Your Answer:</strong> ${question.choices[userAnswerIndex] || 'Not answered'}
                    <span class="review-answer-status ${isCorrect ? 'correct' : 'incorrect'}">
                        ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                </div>
                ${!isCorrect ? `
                    <div class="review-answer">
                        <strong>Correct Answer:</strong> ${question.choices[question.answer]}
                    </div>
                ` : ''}
                <div class="review-answer">
                    <strong>Explanation:</strong> ${question.explanation}
                </div>
            `;
            reviewItems.appendChild(reviewItem);
        });
    }

    toggleReview() {
        const reviewItems = document.getElementById('reviewItems');
        const toggleBtn = document.getElementById('toggleReview');

        this.reviewOpen = !this.reviewOpen;
        reviewItems.classList.toggle('show');
        toggleBtn.textContent = this.reviewOpen ? 'Hide Answers' : 'Show Answers';
    }

    restartQuiz() {
        this.app.resetQuiz();
        this.selectedAnswers = {};
        this.answerSubmitted = false;
        this.currentQuestion = 0;
        this.reviewOpen = false;
        this.displayWelcome();
    }
}

// Global quiz controller instance
let quizController = null;

// Initialize quiz controller when page loads
function initializeQuiz() {
    console.log('Initializing quiz...');
    quizController = new QuizController();
    console.log('Quiz initialized:', quizController);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeQuiz);
} else {
    initializeQuiz();
}

// Global functions for onclick handlers
function startNormalQuiz() {
    console.log('startNormalQuiz called');
    if (quizController) {
        quizController.startNormalQuiz();
    } else {
        console.error('Quiz controller not initialized');
    }
}

function startRandomQuiz() {
    console.log('startRandomQuiz called');
    if (quizController) {
        quizController.startRandomQuiz();
    } else {
        console.error('Quiz controller not initialized');
    }
}

function nextQuestion() {
    if (quizController) quizController.nextQuestion();
}

function previousQuestion() {
    if (quizController) quizController.previousQuestion();
}

function finishQuiz() {
    if (quizController) quizController.finishQuiz();
}

function toggleReview() {
    if (quizController) quizController.toggleReview();
}

function restartQuiz() {
    if (quizController) quizController.restartQuiz();
}