class NumberGuessingGame {
    constructor() {
        this.targetNumber = this.generateRandomNumber();
        this.currentGuess = '';
        this.attempts = 0;
        this.maxAttempts = 5;
        this.gameStatus = 'playing'; // 'playing', 'won', 'lost'
        this.score = 0;
        this.feedback = '';
        this.isNearWin = false;
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateUI();
    }

    initializeElements() {
        this.elements = {
            guessInput: document.getElementById('guess-input'),
            guessButton: document.getElementById('guess-button'),
            attemptsLeft: document.getElementById('attempts-left'),
            currentAttempt: document.getElementById('current-attempt'),
            progressFill: document.getElementById('progress-fill'),
            progressContainer: document.getElementById('progress-container'),
            statusIndicators: document.getElementById('status-indicators'),
            inputSection: document.getElementById('input-section'),
            feedbackSection: document.getElementById('feedback-section'),
            feedbackBox: document.getElementById('feedback-box'),
            feedbackText: document.getElementById('feedback-text'),
            scoreSection: document.getElementById('score-section'),
            scorePoints: document.getElementById('score-points'),
            scoreMessage: document.getElementById('score-message'),
            targetReveal: document.getElementById('target-reveal'),
            trophyIcon: document.getElementById('trophy-icon'),
            actionButtons: document.getElementById('action-buttons'),
            playAgainButton: document.getElementById('play-again-button'),
            gameRules: document.getElementById('game-rules'),
            celebration: document.getElementById('celebration')
        };
    }

    attachEventListeners() {
        this.elements.guessButton.addEventListener('click', () => this.makeGuess());
        this.elements.guessInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && this.gameStatus === 'playing') {
                this.makeGuess();
            }
        });
        this.elements.guessInput.addEventListener('input', (e) => {
            this.currentGuess = e.target.value;
            this.updateGuessButton();
        });
        this.elements.playAgainButton.addEventListener('click', () => this.resetGame());
    }

    generateRandomNumber() {
        return Math.floor(Math.random() * 101);
    }

    calculateScore(attempts) {
        switch (attempts) {
            case 1: return 10;
            case 2: return 8;
            case 3: return 6;
            case 4: return 4;
            default: return 0;
        }
    }

    getScoreMessage(score) {
        switch (score) {
            case 10: return 'WOW! Perfect score!';
            case 8: return 'Excellent! Great job!';
            case 6: return 'Good work! Nice try!';
            case 4: return 'Not bad! Keep practicing!';
            default: return 'Try again to have more fun!';
        }
    }

    makeGuess() {
        const guess = parseInt(this.currentGuess);
        
        if (isNaN(guess) || guess < 0 || guess > 100) {
            this.showFeedback('Please enter a valid number between 0-100!', 'hint');
            return;
        }

        this.attempts++;
        const isNearWin = Math.abs(this.targetNumber - guess) === 1;

        if (guess === this.targetNumber) {
            this.score = this.calculateScore(this.attempts);
            this.gameStatus = 'won';
            this.feedback = '🎉 Congratulations! You won the game! 🎉';
            this.showCelebration();
        } else if (this.attempts >= this.maxAttempts) {
            this.gameStatus = 'lost';
            this.feedback = `Sorry! The number was ${this.targetNumber}. Better luck next time!`;
        } else {
            if (isNearWin) {
                this.feedback = '🔥 You are very close to winning the game! 🔥';
                this.isNearWin = true;
            } else if (this.targetNumber > guess) {
                this.feedback = `📈 The number is larger than ${guess}`;
                this.isNearWin = false;
            } else {
                this.feedback = `📉 The number is smaller than ${guess}`;
                this.isNearWin = false;
            }
        }

        this.currentGuess = '';
        this.elements.guessInput.value = '';
        this.updateUI();
    }

    showFeedback(message, type) {
        this.elements.feedbackText.textContent = message;
        this.elements.feedbackBox.className = `feedback-box ${type}`;
        this.elements.feedbackSection.classList.remove('hidden');
    }

    showCelebration() {
        this.elements.celebration.classList.remove('hidden');
        
        // Create confetti
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.animationDelay = Math.random() * 2 + 's';
                confetti.style.animationDuration = (1 + Math.random()) + 's';
                this.elements.celebration.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 100);
        }

        setTimeout(() => {
            this.elements.celebration.classList.add('hidden');
        }, 4000);
    }

    updateGuessButton() {
        this.elements.guessButton.disabled = !this.currentGuess;
    }

    updateUI() {
        // Update attempts and progress
        const remainingAttempts = this.maxAttempts - this.attempts;
        this.elements.attemptsLeft.textContent = `${remainingAttempts} left`;
        this.elements.currentAttempt.textContent = `Attempt ${this.attempts + 1}`;
        
        const progressPercentage = (this.attempts / this.maxAttempts) * 100;
        this.elements.progressFill.style.width = `${progressPercentage}%`;

        // Show/hide sections based on game status
        if (this.gameStatus === 'playing') {
            this.elements.statusIndicators.classList.remove('hidden');
            this.elements.progressContainer.classList.remove('hidden');
            this.elements.inputSection.classList.remove('hidden');
            this.elements.scoreSection.classList.add('hidden');
            this.elements.actionButtons.classList.add('hidden');
            
            if (this.attempts === 0) {
                this.elements.gameRules.classList.remove('hidden');
            } else {
                this.elements.gameRules.classList.add('hidden');
            }
        } else {
            this.elements.statusIndicators.classList.add('hidden');
            this.elements.progressContainer.classList.add('hidden');
            this.elements.inputSection.classList.add('hidden');
            this.elements.scoreSection.classList.remove('hidden');
            this.elements.actionButtons.classList.remove('hidden');
            this.elements.gameRules.classList.add('hidden');
        }

        // Update feedback
        if (this.feedback) {
            let feedbackType = 'hint';
            if (this.gameStatus === 'won') {
                feedbackType = 'won';
            } else if (this.gameStatus === 'lost') {
                feedbackType = 'lost';
            } else if (this.isNearWin) {
                feedbackType = 'near-win';
            }
            
            this.showFeedback(this.feedback, feedbackType);
        }

        // Update score section
        if (this.gameStatus !== 'playing') {
            this.elements.scorePoints.textContent = `${this.score} Points`;
            this.elements.scoreMessage.textContent = this.getScoreMessage(this.score);
            
            if (this.score > 0) {
                this.elements.trophyIcon.classList.remove('no-score');
            } else {
                this.elements.trophyIcon.classList.add('no-score');
            }

            if (this.gameStatus === 'lost') {
                this.elements.targetReveal.innerHTML = `The number was <span class="target-number">${this.targetNumber}</span>`;
                this.elements.targetReveal.classList.remove('hidden');
            } else {
                this.elements.targetReveal.classList.add('hidden');
            }
        }

        this.updateGuessButton();
    }

    resetGame() {
        this.targetNumber = this.generateRandomNumber();
        this.currentGuess = '';
        this.attempts = 0;
        this.gameStatus = 'playing';
        this.score = 0;
        this.feedback = '';
        this.isNearWin = false;
        
        this.elements.guessInput.value = '';
        this.elements.feedbackSection.classList.add('hidden');
        this.elements.celebration.classList.add('hidden');
        
        this.updateUI();
        this.elements.guessInput.focus();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new NumberGuessingGame();
});