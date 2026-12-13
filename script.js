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

    return humanChoice
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice,computerChoice){
    humanChoiceLowerCase = humanChoice.toLowerCase();

    if(humanChoiceLowerCase === computerChoice){
        console.log(`Game Tied! You both entered: ${computerChoice}`);
    }
    else if ((humanChoiceLowerCase === "rock" && computerChoice === "paper") || 
        (humanChoiceLowerCase === "paper" && computerChoice === "scissors") ||
        (humanChoiceLowerCase === "scissors" && computerChoice === "rock"))
    {
        console.log(`You lose! ${computerChoice} beats ${humanChoiceLowerCase}`);
        computerScore+=1;
    }
    else
    {
        console.log(`You won! ${humanChoiceLowerCase} beats ${computerChoice}`);
        humanScore+=1;
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(`Human Selection: ${humanSelection}, Computer Selection: ${computerSelection}`)

playRound(humanSelection, computerSelection);

console.log(`Human Score: ${humanScore}, Computer Score: ${computerScore}`);