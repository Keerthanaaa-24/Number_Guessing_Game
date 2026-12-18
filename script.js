
// =========================
// GAME VARIABLES
// =========================

let number = Math.floor(Math.random() * 100) + 1;

let attempts = 7;
let gameOver = false;


// =========================
// HTML ELEMENTS
// =========================

const guessInput = document.getElementById("guessInput");

const message = document.getElementById("message");

const attemptCount = document.getElementById("attemptCount");

const attemptDots = document.getElementById("attemptDots");

const guessButton = document.getElementById("guessButton");

const restartButton = document.getElementById("restartButton");


// =========================
// FEEDBACK FUNCTION
// =========================

function showMessage(icon, text, type = "") {

    message.className = "feedback " + type;

    message.innerHTML = `
        <span class="feedback-icon">${icon}</span>
        <span>${text}</span>
    `;

}


// =========================
// UPDATE ATTEMPTS
// =========================

function updateAttempts() {

    attemptCount.innerText = attempts + " / 7";

    const dots = attemptDots.querySelectorAll(".dot");

    dots.forEach((dot, index) => {

        if (index < attempts) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }

    });

}


// =========================
// CHECK GUESS
// =========================

function checkGuess() {

    if (gameOver) {
        return;
    }

    const value = guessInput.value.trim();

    const guess = Number(value);

    // Validate input

    if (value === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {

        showMessage(
            "⚠️",
            "Invalid input! Enter a number between 1 and 100.",
            "error"
        );

        guessInput.focus();

        return;
    }

    // Reduce attempts

    attempts--;

    updateAttempts();

    // Check number

    if (guess < number) {

        showMessage(
            "📉",
            "Too Low! Try a Higher Number.",
            "error"
        );

    }

    else if (guess > number) {

        showMessage(
            "📈",
            "Too High! Try a Lower Number.",
            "error"
        );

    }

    else {

        showMessage(
            "🎉",
            "Congratulations! You Guessed Correctly!",
            "success"
        );

        gameOver = true;

        finishGame();

        return;
    }


    // Check attempts

    if (attempts === 0) {

        showMessage(
            "😢",
            "Game Over! The Correct Number Was " + number,
            "error"
        );

        gameOver = true;

        finishGame();

        return;
    }

    // Clear input

    guessInput.value = "";

    guessInput.focus();

}


// =========================
// FINISH GAME
// =========================

function finishGame() {

    guessInput.disabled = true;

    guessButton.disabled = true;

    guessButton.innerHTML = "<span>GAME FINISHED</span> 🏁";

}


// =========================
// RESTART GAME
// =========================

function restartGame() {

    number = Math.floor(Math.random() * 100) + 1;

    attempts = 7;

    gameOver = false;

    guessInput.value = "";

    guessInput.disabled = false;

    guessButton.disabled = false;

    guessButton.innerHTML = `
        <span>SUBMIT GUESS</span>
        <span class="button-arrow">➜</span>
    `;

    showMessage(
        "💡",
        "New game started! Enter your first guess!"
    );

    updateAttempts();

    guessInput.focus();

}


// =========================
// BUTTON EVENTS
// =========================

guessButton.addEventListener("click", checkGuess);

restartButton.addEventListener("click", restartGame);


// Enter key support

guessInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkGuess();
    }

});


// Initial setup

updateAttempts();
