// Code to get the Computer's move
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let compChoice = getRandomInt(3);
    if (compChoice == 0) {
        return('Rock')
    } else if (compChoice == 1) {
        return('Paper')
    } else {
        return('Scissors')
    }
}


// Initialise Scores
let playerScore = 0;
let compScore = 0;


// Main Game Program
while (playerScore != 3 && compScore != 3) {
    
    playerChoice = undefined;
    let compChoice = getComputerChoice();

    while (playerChoice !== "Rock" && playerChoice != "Paper" && playerChoice != "Scissors") {
    playerChoice = prompt("Rock, Paper or Scissors");
    playerChoice = playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1).toLowerCase();

    if (playerChoice !== "Rock" && playerChoice!= "Paper" && playerChoice != "Scissors") {
        alert("Invalid input! Please write 'Rock', 'Paper' or 'Scissors'");
    } 
    }

    console.log('You choose ' + playerChoice);

    if (playerChoice == "Rock") {
        if (compChoice == 'Rock') {
            console.log("You both chose Rock, it's a draw!");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        } else if (compChoice == 'Paper') {
            compScore = compScore + 1;
            console.log("The computer chose Paper, you lose :(");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        } else {
            playerScore = playerScore + 1;
            console.log("The computer chose Scissors, you win!");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        }
    } else if (playerChoice == "Paper") {
        if (compChoice == 'Rock') {
            playerScore = playerScore + 1;
            console.log("The computer chose Rock, you win!");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        } else if (compChoice == 'Paper') {
            console.log("You both chose Paper, it's a draw!");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        } else {
            compScore = compScore + 1;
            console.log("The computer chose Scissors, you lose :(");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        } 
    } else if (playerChoice == "Scissors") {
        if (compChoice == 'Rock') {
            compScore = compScore + 1;
            console.log("The computer chose Rock, you lose :(");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        } else if (compChoice == 'Paper') {
            playerScore = playerScore + 1;
            console.log("The computer chose Paper, you win!");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        } else {
            console.log("You both chose Scissors, it's a draw!");
            console.log(`Scores are: Player: ${playerScore}, Computer: ${compScore}.`);
        }
    }
}
