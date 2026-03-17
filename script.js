function getComputerChoice(){
    options=["rock","paper","scissor"];
    let idx=Math.floor(Math.random()*3)+1;

    return options[idx];
}

function getHumanChoice(){
    let choice=prompt("Enter your choice : ");
    return choice;
}

function playGame(){

    function playRound(humanChoice,computerChoice){
        let humanChoiceL=humanChoice.toLowerCase();
        if(humanChoiceL=="rock"){
            if(computerChoice=="rock"){
                console.log("Both Rock! This round is a Draw");
            }
            else if(computerChoice=="paper"){
                console.log("You lose! Paper beats Rock");
                computerScore++;
            }
            else{
                console.log("You Win! Rock beats Scissors");
                humanScore++;
            }
        }
        else if(humanChoiceL=="paper"){
            if(computerChoice=="paper"){
                console.log("Both Paper! This round is a Draw");
            }
            else if(computerChoice=="scissor"){
                console.log("You lose! Scissor beats Paper");
                computerScore++;
            }
            else{
                console.log("You Win! Paper beats Rock");
                humanScore++;
            }
        }
        else{
            if(computerChoice=="scissor"){
                console.log("Both Scissor! This round is a Draw");
            }
            else if(computerChoice=="Rock"){
                console.log("You lose! Rock beats Scissor");
                computerScore++;
            }
            else{
                console.log("You Win! Scissor beats");
                humanScore++;
            }
        }
    }

    let humanScore=0;
    let computerScore=0;

    for(let i=0;i<5;i++){
        console.log(`Round ${i+1} : `);
        let humanSelection=getHumanChoice();
        let computerSelection=getComputerChoice();
        playRound(humanSelection,computerSelection);
        
    }
    console.log("Computer : ",computerScore);
    console.log("Human : ",humanScore);
    if(humanScore>computerScore){
        console.log("You won the Game!");
    }
    else{
        console.log("You Lost the Game!");
    }
}

playGame();