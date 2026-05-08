let playerScore = 0;
let computerScore = 0;

const choices = ['rock', 'paper', 'scissors'];
const emojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

const resultMessages = {
    win: 'You Win! 🎉',
    lose: 'Computer Wins! 🤖',
    draw: 'It\'s a Draw! 🤝'
};

// Get computer's random choice
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Determine the winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'draw';
    }

    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }

    return 'lose';
}

// Display the result
function displayResult(playerChoice, computerChoice, result) {
    document.getElementById('playerChoice').textContent = emojis[playerChoice];
    document.getElementById('computerChoice').textContent = emojis[computerChoice];
    document.getElementById('result').textContent = resultMessages[result];

    // Update scores
    if (result === 'win') {
        playerScore++;
    } else if (result === 'lose') {
        computerScore++;
    }

    document.getElementById('playerScore').textContent = playerScore;
    document.getElementById('computerScore').textContent = computerScore;

    // Apply result styling
    const resultElement = document.getElementById('result');
    resultElement.style.color = 
        result === 'win' ? '#1bd9f6' : 
        result === 'lose' ? '#df6d1c' : 
        '#f39c12';
}

// Handle player choice
function playGame(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);
    displayResult(playerChoice, computerChoice, result);
}

// Reset the game
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById('playerScore').textContent = 0;
    document.getElementById('computerScore').textContent = 0;
    document.getElementById('playerChoice').textContent = '-';
    document.getElementById('computerChoice').textContent = '-';
    document.getElementById('result').textContent = 'Choose a move';
    document.getElementById('result').style.color = '#764ba2';
}

// Add event listeners to choice buttons
document.querySelectorAll('.choice-btn').forEach(button => {
    button.addEventListener('click', function() {
        const playerChoice = this.getAttribute('data-choice');
        playGame(playerChoice);
    });
});

// Optional: Allow keyboard input
document.addEventListener('keydown', function(event) {
    if (event.key.toLowerCase() === 'r') {
        playGame('rock');
    } else if (event.key.toLowerCase() === 'p') {
        playGame('paper');
    } else if (event.key.toLowerCase() === 's') {
        playGame('scissors');
    } else if (event.key.toLowerCase() === 'c') {
        resetGame();
    }
});
