let btns = document.querySelectorAll("button");
console.dir(btns);
// btn.onclick=function(){
//     alert("button was clicked");
    
// };
function sayHello(){
    alert("Hello!");
    
}

function sayName(){
    alert("AppuKumarYadav");
    
}
// for( let btn of btns){
//     btn.onclick=sayHello;
//     // btn.onmouseenter=sayHello;
// //    btn.onclick=sayName;//
// }

// for(let btn of btns){
//     btn.addEventListener("click",sayHello);
//     btn.addEventListener("click",sayName);
// }
let btn1 = document.querySelector(".btn1");
// btn1.addEventListener("dblclick",sayHello);

// let p = document.querySelector("p");
// p.addEventListener("click",function(){
//     console.log("para was clicked");
    
// });
// btn1.addEventListener("dblclick",function(ev){
//     console.log(ev);
    
//     console.log("button clicked");
    
// })
// let inp = document.querySelector("input");

// inp.addEventListener("keydown",function(e){
//     console.log(e.key);
//     console.log(e.code);
    
    
//     console.log("key was press");
    
// });

let form = document.querySelector("form");
form.addEventListener("submit",function(e){
e.preventDefault();
// let user = document.querySelector("#user");
// let pass = document.querySelector("#pass");
// let user = this.elements[0];
// let pass=this.elements[1];

// alert(`Hi ${user.value} your is set to ${pass.value} `)


    
});


let user = document.querySelector("#user");
user.addEventListener("change",function(){
    
    console.log("input change");
    
});