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

console.log(getComputerChoice());


// Code to get the Player's move
let playerChoice;

while (playerChoice !== "Rock" && playerChoice != "Paper" && playerChoice != "Scissors") {
    playerChoice = prompt("Rock, Paper or Scissors");
    playerChoice = playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1).toLowerCase();

    if (playerChoice !== "Rock" && playerChoice!= "Paper" && playerChoice != "Scissors") {
        alert("Invalid input! Please write 'Rock', 'Paper' or 'Scissors'");
    } 
}

console.log('You choose ' + playerChoice);

let outcome;

while (outcome !== true && outcome != false) {
    if (playerChoice == "Rock" && comp) 
}
