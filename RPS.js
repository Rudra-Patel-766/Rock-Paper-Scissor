let buttons = document.querySelectorAll(".circle");
let point = document.querySelector(".score-display");
let reset = document.querySelector(".reset-button");

let playerIcon = document.querySelector("#player-result-icon");
let computerIcon = document.querySelector("#computer-result-icon");
let outcomeText = document.querySelector("#game-outcome-text");

let ComputerMove = '';

let score = {
    wins: 0,
    losses: 0,
    ties: 0,
};

reset.onclick = () => {
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    point.innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
    
    outcomeText.innerHTML = "Make your move.";
    playerIcon.innerHTML = "?";
    computerIcon.innerHTML = "?";
    outcomeText.classList.remove('win-effect', 'lose-effect', 'tie-effect');
};

buttons.forEach((bt) => {
    bt.onclick = () => {
        let playerMove = bt.innerHTML;
        const randomNumber = Math.random();

        if (randomNumber < 1 / 3) {
            ComputerMove = '✊';
        } else if (randomNumber < 2 / 3) {
            ComputerMove = '✋';
        } else {
            ComputerMove = '✌️';
        }

        let result = " ";
        
        outcomeText.classList.remove('win-effect', 'lose-effect', 'tie-effect');

        if (playerMove === ComputerMove) {
            result = "It's a tie!";
            score.ties = score.ties + 1;
            outcomeText.classList.add('tie-effect');

        } else if (
            (playerMove === "✊" && ComputerMove === "✌️") ||
            (playerMove === "✋" && ComputerMove === "✊") ||
            (playerMove === "✌️" && ComputerMove === "✋")
        ) {
            result = "You win!";
            score.wins = score.wins + 1;
            outcomeText.classList.add('win-effect');
            
        } else {
            result = "Computer wins!";
            score.losses = score.losses + 1;
            outcomeText.classList.add('lose-effect');
        }

        playerIcon.innerHTML = playerMove;
        computerIcon.innerHTML = ComputerMove;
        outcomeText.innerHTML = result;
        
        point.innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
    };
});