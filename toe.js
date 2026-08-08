let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let mescontainer = document.querySelector(".mescontainer");
let mess = document.querySelector(".msg");
let newbtn = document.querySelector("#newbtn");


const winpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

const resetbt = () =>{
    turn0 = true ;
    enablebtn();
    mescontainer.classList.add("hide");
}

let turn0 = true ;
let count = 0 ;

boxes.forEach((box) =>
{
    box.addEventListener("click",() =>
    {
        if(turn0){
            box.innerText = "O";
            box.style.color = "#b0413e";
            turn0 = false ;
        }
        else{
            box.innerText = "X";
            box.style.color = " #b0413e";
            turn0 = true ;
        }
        box.disabled = true ;

        count++ ;
        checkwinner();

        let iswinner = checkwinner();

        if (count === 9 && !iswinner)
        {
            showdraw();
            count = 0 ;
        }

    })
})

const disablebtn = () =>
{
    for (let box of boxes ){
        box.disabled = true ;
    }
}

const enablebtn = () =>
    {
        for (let box of boxes ){
            box.disabled = false ;
            box.innerText = "" ;
    }
}

const showwin = (winner) =>
{
    msg.innerText = `congratulation !! Winner is ${winner}`;
    mescontainer.classList.remove("hide");
    disablebtn();
    count = 0 ;
}
const showdraw = () =>
{
    msg.innerText = "DRAW";
    mescontainer.classList.remove("hide");
    disablebtn ();
}


const  checkwinner = () =>{
    for (pattern of winpatterns){
        let pose1val =boxes[pattern[0]].innerText;
        let pose2val =boxes[pattern[1]].innerText;
        let pose3val =boxes[pattern[2]].innerText;

        if(pose1val != "" && pose2val != "" && pose3val != ""){
            if(pose1val === pose2val && pose2val === pose3val) {
                console.log("winner",pose1val);
                showwin(pose1val);
            }
        }
    }
}

reset.addEventListener("click",resetbt);
newbtn.addEventListener("click",resetbt);

