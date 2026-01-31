let userScore =0;
let computerScore =0;
const choices = document.querySelectorAll('.choice');
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");

const genComputerChoice = () => {
    //rock,paper,,scissors
    const options = ['rock','paper','scissors'];
    const randomInd = Math.floor(Math.random()*3);
    return options[randomInd];
}

const drawGame = () =>{
    msg.innerText = " its a draw";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        
        msg.innerText = `you win the match ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        computerScore++;
        compScorePara.innerText = computerScore;
        msg.innerText = `you lose the match ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}
    

const playGame = (userChoice) => {
        console.log("user choice is :",userChoice);
        // generate computer choice
        const compChoice = genComputerChoice();
        console.log("computer choice is :",compChoice);

        if(userChoice === compChoice){
            drawGame();
        }
        else{
            let userWin = true;
             if(userChoice === "rock"){
                //paper,scissors
                userWin = compChoice === "paper" ? false : true;
             }
             else if(userChoice === "paper"){
                //rock,scissors
                userWin = compChoice === "scissors" ? false : true;

             }
             else{
                //rock,paper
                userWin = compChoice === "rock" ? false : true;
             }
             showWinner(userWin,userChoice,compChoice);
        }
        
}
 
choices.forEach((choice) => {
   
    choice.addEventListener("click",() => {
        const userChoice = choice.getAttribute("id");
       console.log("choice was clicked" ,userChoice);
       playGame(userChoice);
    });
});
