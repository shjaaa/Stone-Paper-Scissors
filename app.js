let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const userChoiceDisplay = document.querySelector("#user-choice");
const computerChoiceDisplay = document.querySelector("#computer-choice");

const resetBtn = document.querySelector("#reset-btn");


const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIndex = Math.floor(Math.random() * 3);
    return options[randIndex];
};


const drawGame = () => {
    msg.innerText = "Game was Draw. Play Again!";
    msg.style.backgroundColor = "#081b31";
};


const showWinner = (userWin, userChoice, compChoice) => {

    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

    }else{
        compScore++;
        compScorePara.innerText = compScore;

        msg.innerText = `You lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }


    if(userScore === 5){
        msg.innerText = "🎉 Congratulations! You won the match!";
        msg.style.backgroundColor = "green";
    }

    if(compScore === 5){
        msg.innerText = "😢 Computer won the match!";
        msg.style.backgroundColor = "red";
    }

};


const playGame = (userChoice) => {

    const compChoice = genCompChoice();

    userChoiceDisplay.innerText = `Your choice : ${userChoice}`;
    computerChoiceDisplay.innerText = `Computer choice : ${compChoice}`;

    if(userChoice === compChoice){
        drawGame();
    }
    else{

        let userWin = true;

        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }
        else{
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }

};


choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice = choice.getAttribute("id");

        if(userScore < 5 && compScore < 5){
            playGame(userChoice);
        }

    });

});


resetBtn.addEventListener("click", () => {

    userScore = 0;
    compScore = 0;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    userChoiceDisplay.innerText = "Your choice : -";
    computerChoiceDisplay.innerText = "Computer choice : -";

    msg.innerText = "Play your next move";
    msg.style.backgroundColor = "#081b31";

});