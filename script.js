function getComputerChoice(){
  randomNumber = Math.floor(Math.random() * 3);
   // console.log(randomNumber);
  if (randomNumber === 0)
    return "rock"
  else if (randomNumber === 1)
    return "paper"
  else 
    return "scissors"
}

function getHumanChoice(){
    humanChoice = prompt("Enter one of: rock, paper, scissors")

    return humanChoice.toLowerCase()
}

function playRound(humanChoice,computerChoice){

    if(humanChoice === computerChoice){
        console.log(`Game Tied! You both entered: ${computerChoice}`);
        return "tied";
    }
    else if ((humanChoice === "rock" && computerChoice === "paper") || 
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock"))
    {
        console.log(`You lose this round! ${computerChoice} beats ${humanChoice}`);
        return "computer";
    }
    else
    {
        console.log(`You won this round! ${humanChoice} beats ${computerChoice}`);
        return "human"
    }
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    let humanSelection;
    let computerSelection;

    for (let i=1; i<=5; i++){
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        console.log(`Round ${i} -> Your Selection: ${humanSelection}, Computer Selection: ${computerSelection}`)

        winner = playRound(humanSelection, computerSelection);

        if (winner === "human")
            humanScore+=1;
        if (winner === "computer")
            computerScore+=1;
    }

    
    if (humanScore > computerScore)
        console.log(`Game Over -> Your Score: ${humanScore}, Computer Score: ${computerScore} -> You Won!Congratulations!`);
    else if (humanScore < computerScore)
        console.log(`Game Over -> Your Score: ${humanScore}, Computer Score: ${computerScore} -> Computer Won!Well Played!`);
    else
        console.log(`Game Over -> Your Score: ${humanScore}, Computer Score: ${computerScore} -> Game Tied!Well Played!`);

}

playGame()


