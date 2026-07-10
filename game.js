let boxes= document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let winner=document.querySelector(".winner");
let msg=document.querySelector("#msg");
let winSound = new Audio("win.mp3");
let newGameBtn = document.querySelector("#newGame");
console.log(newGameBtn);


let turn0= true;

const winPattern= [
    [0,1,2],
    [3,4,5], 
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8],
];

const resetGame=()=>{
    turn0 =true;
    enabledBoxes();
    winner.classList.add("hide");
    winSound.pause();      // stop sound
    winSound.currentTime = 0; 
}


boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        console.log("button was clicked");
        
        if (turn0){
            box.innerText="x";
            turn0 = false;
        }
        else{
            box.innerText="o";
            turn0 =true;
        }
        box.disabled=true;
        checkWinner();
    });
});
const disableBoxes=()=>{
     for(let box of boxes){
        box.disabled= true;
     }
}
const enabledBoxes=()=>{
     for(let box of boxes){
        box.disabled= false;
        box.innerText="";
     }
}
const showWinner=(player)=>{
    msg.innerText= `Congratulations! Winner is ${player}`;
    winner.classList.remove("hide");
    winSound.play(); 
}



const checkWinner=()=>{
    for (let pattern of winPattern){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
    
    if(pos1val!=""&&pos2val!=""&&pos3val!=""){
        if(pos1val===pos2val&&pos2val===pos3val){
            console.log("winner",pos1val);
            disableBoxes();
            showWinner(pos1val);
        }
    }
    }
};

newGameBtn.addEventListener("click",resetGame)
reset.addEventListener("click",resetGame)