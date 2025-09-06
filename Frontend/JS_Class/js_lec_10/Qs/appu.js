let h3 = document.querySelector("h3");
let btn = document.querySelector("button");
let div = document.querySelector(".box");

function generateRnadomColor(){
    let r = Math.floor(Math.random()*255);
    let g = Math.floor(Math.random()*255);
    let b = Math.floor(Math.random()*255);
    
     return  `rgb(${r},${g},${b})`;
    
    
}

btn.addEventListener("click",function(){
    let color = generateRnadomColor();
    h3.innerText=color;
    div.style.backgroundColor = color;

});

