let randomnumber = Math.floor(Math.random() * 100) + 1;
let tries = 0;

function Checkguess() {
    const guess = Number(document.getElementById("guess").value);
    const message = document.getElementById("message");
    const attempt = document.getElementById("attempt");

    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "Please Enter Number between 1 to 100!";
        return;
    }

    tries++;

    if (guess === randomnumber) {
        message.textContent = "Congratulations! You guessed it correctly 🎉";
        attempt.textContent = `Attempts: ${tries}`;

        document.body.style.backgroundColor = "lightgreen";
    } 
    else if (guess < randomnumber) {
        message.textContent = "Too low! Try again";
        attempt.textContent = `Attempts: ${tries}`;
    } 
    else {
        message.textContent = "Too high! Try again";
        attempt.textContent = `Attempts: ${tries}`;
    }
}

function restartgame() {
    randomnumber = Math.floor(Math.random() * 100) + 1;
    tries = 0;

    document.getElementById("message").textContent = "";
    document.getElementById("attempt").textContent = "";
    document.getElementById("guess").value = "";
    document.body.style.backgroundColor = "lightseagreen";
}
