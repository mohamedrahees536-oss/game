const choices = ['rock', 'paper', 'scissors'];
const icons = {
    'rock': '🪨',
    'paper': '📄',
    'scissors': '✂️'
};

const WINNING_SCORE = 10;
let playerScore = 0;
let computerScore = 0;
let gameOver = false;

const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const playerChoiceDisplay = document.getElementById('player-choice-display').querySelector('.icon-placeholder');
const computerChoiceDisplay = document.getElementById('computer-choice-display').querySelector('.icon-placeholder');
const resultText = document.getElementById('result-text');
const choiceButtons = document.querySelectorAll('.choice-btn');
const resetButton = document.getElementById('reset-game');

function getComputerChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(player, computer) {
    if (player === computer) return 'draw';
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'player';
    }
    return 'computer';
}

function checkGameOver() {
    if (playerScore === WINNING_SCORE) {
        resultText.innerHTML = '<span class="win-text">🏆 YOU ARE THE CHAMPION! 🏆</span><br>Reached 10 points.';
        gameOver = true;
    } else if (computerScore === WINNING_SCORE) {
        resultText.innerHTML = '<span class="loss-text">💻 COMPUTER WINS! 💻</span><br>Computer reached 10 points.';
        gameOver = true;
    }

    if (gameOver) {
        choiceButtons.forEach(btn => btn.style.pointerEvents = 'none');
        resetButton.innerText = 'Play Again';
        resetButton.style.color = 'var(--accent)';
        resetButton.style.opacity = '1';
    }
}

function updateUI(playerChoice, computerChoice, result) {
    if (gameOver) return;

    // Reset and trigger animations
    playerChoiceDisplay.classList.remove('animate');
    computerChoiceDisplay.classList.remove('animate');
    void playerChoiceDisplay.offsetWidth; // Trigger reflow
    void computerChoiceDisplay.offsetWidth;

    playerChoiceDisplay.innerText = icons[playerChoice];
    computerChoiceDisplay.innerText = icons[computerChoice];

    playerChoiceDisplay.classList.add('animate');
    computerChoiceDisplay.classList.add('animate');

    if (result === 'player') {
        playerScore++;
        resultText.innerHTML = `<span class="win-text">YOU WON!</span> ${playerChoice} beats ${computerChoice}`;
    } else if (result === 'computer') {
        computerScore++;
        resultText.innerHTML = `<span class="loss-text">YOU LOST!</span> ${computerChoice} beats ${playerChoice}`;
    } else {
        resultText.innerHTML = `<span class="draw-text">IT'S A DRAW!</span> Both picked ${playerChoice}`;
    }

    playerScoreEl.innerText = playerScore;
    computerScoreEl.innerText = computerScore;

    checkGameOver();
}

choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (gameOver) return;
        const playerChoice = button.getAttribute('data-choice');
        const computerChoice = getComputerChoice();
        const result = determineWinner(playerChoice, computerChoice);
        updateUI(playerChoice, computerChoice, result);
    });
});

resetButton.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    gameOver = false;
    playerScoreEl.innerText = '0';
    computerScoreEl.innerText = '0';
    playerChoiceDisplay.innerText = '?';
    computerChoiceDisplay.innerText = '?';
    resultText.innerText = 'Choose your weapon!';
    playerChoiceDisplay.classList.remove('animate');
    computerChoiceDisplay.classList.remove('animate');
    choiceButtons.forEach(btn => btn.style.pointerEvents = 'auto');
    resetButton.innerText = 'Reset Game';
    resetButton.style.color = 'var(--text-dim)';
    resetButton.style.opacity = '0.6';
});
