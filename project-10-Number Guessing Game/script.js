let randomNumber = Math.floor(Math.random() * 100) + 1;

const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const outputMessage = document.getElementById('output-message');
const restartBtn = document.getElementById('restart-btn');

function checkGuess() {
  const userGuess = parseInt(guessInput.value);

  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    outputMessage.style.color = 'red';
    outputMessage.innerText = 'Please enter a valid number between 1 and 100.';
    return;
  }

  if (userGuess === randomNumber) {
    outputMessage.style.color = 'green';
    outputMessage.innerText = 'Correct Answer!';
    guessBtn.disabled = true;
    guessInput.disabled = true;
    restartBtn.style.display = 'block';
  } else if (userGuess > randomNumber) {
    outputMessage.style.color = 'orange';
    outputMessage.innerText = 'Too High!';
  } else {
    outputMessage.style.color = 'orange';
    outputMessage.innerText = 'Too Low!';
  }

  guessInput.value = '';
  guessInput.focus();
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  outputMessage.innerText = '';
  guessInput.value = '';
  guessBtn.disabled = false;
  guessInput.disabled = false;
  restartBtn.style.display = 'none';
  guessInput.focus();
}

guessBtn.addEventListener('click', checkGuess);
guessInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    checkGuess();
  }
});
restartBtn.addEventListener('click', resetGame);
