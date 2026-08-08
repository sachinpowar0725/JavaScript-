let userscore = 0 ;
let compscore = 0 ;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
let userscr = document.querySelector("#user-scr");
let compscr = document.querySelector("#comp-scr");


const gencompchoice = () =>
{
    const option = ["rock","paper","scissors"];
    const randomIdx = Math.floor(Math.random()*3);
    return option[randomIdx];
};

const gamedraw = () =>
{
    msg.innerHTML = "Game was draw "
    msg.style.background = "#081b13";
}

const showWinner = (userWin) =>
{
    if (userWin === true )
    {
        msg.innerHTML = "you win ";
        msg.style.background = "green";
        userscore++;
        userscr.innerHTML = userscore;
    }
    else{
        msg.innerHTML = "you lose ";
        msg.style.background = "red";
        compscore++;
        compscr.innerHTML = compscore;
    }
}    
const playgame = (userchoice) =>            
{
    console.log("userchoice = ",userchoice);
    const compchoice = gencompchoice () ;
    console.log("compchoice = ",compchoice);

    if (userchoice === compchoice)
    {
        gamedraw();
    }
    else
    {
        let userWin = true ;
        if (userchoice = "rock" )
        {
            userWin = compchoice === "paper" ? false : true ;
        }
        else if (userchoice = "paper")
        {
            userWin = compchoice === "rock" ? true : false ; 
        }
        else if (userchoice = "scissors")
        {
            userWin = compchoice === "paper" ? false : true ;
        }
        showWinner (userWin);
    }
}


choices.forEach((choice) =>
{
    choice.addEventListener("click",() =>
    {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});
