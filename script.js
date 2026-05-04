"use strict";
let playAgain = true;

while (playAgain) {
    // Generate a random number between 1 and 10
    const secretNumber = Math.floor(Math.random() * 10) + 1;

    let attempts = 0;
    let maxAttempts = 3;
    let guessedCorrectly = false;

    alert("Welcome to the Guessing Game! Guess a number between 1 and 10.");

    while (attempts < maxAttempts && !guessedCorrectly) {
        let userInput = prompt(`Attempt ${attempts + 1} of ${maxAttempts}: Enter your guess:`);

        // Convert the user's input from a string to a number
        let guess = Number(userInput);

        // Input validation
        if (userInput === null) {
            alert("Game cancelled.");
            break;
        } else if (userInput.trim() === "" || isNaN(guess)) {
            alert("Please enter a valid number.");
            continue;
        } else if (guess < 1 || guess > 10) {
            alert("Please enter a number between 1 and 10.");
            continue;
        }

        attempts++;

        // Compare the guess to the secret number
        if (guess === secretNumber) {
            alert(`Congratulations! You guessed the number ${secretNumber} correctly!`);
            guessedCorrectly = true;
        } else if (guess > secretNumber) {
            alert("Too high! Try again.");
        } else {
            alert("Too low! Try again.");
        }
    }

    // If the user used all attempts and did not guess correctly
    if (!guessedCorrectly && attempts === maxAttempts) {
        alert(`You lost! The secret number was ${secretNumber}.`);
    }

    let retry = prompt("Would you like to play again? Type yes or no:");

    if (retry === null || retry.toLowerCase() !== "yes") {
        playAgain = false;
        alert("Thanks for playing!");
    }
}