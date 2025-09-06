//Qs1. Create a button on the page using javaScript Add an event listerner to the button that changes the button color to green when it is clicked

// let btn = document.querySelector("button");
// btn.addEventListener("click",function(){
//     btn.style.backgroundColor="green";
// })

// //

// Qs2


let h2 = document.querySelector("h2");
let inp= document.querySelector("input");

inp.addEventListener("input",function(){
    let cleanText = inp.value.replace(/[^a-zA-Z]/g,"");

    h2.innerText=cleanText;
})