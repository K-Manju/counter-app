let display = document.querySelector("h1");
let increase = document.querySelector(".increase");
let decrease = document.querySelector(".decrease");
let reset =document.querySelector(".reset")

let count =0;
function add(){
    if(count < 10){
        count += 1;
        display.innerText = count;
    }
    else{
        alert("Reached max limit")
    }
}
increase.addEventListener("click", add);
function del(){
    if(count > 0){
    count -= 1;
    display.innerText = count;
    }
}
decrease.addEventListener("click", del);

function redo(){
    count =0;
    display.innerHTML = count;
}
reset.addEventListener("click",redo)