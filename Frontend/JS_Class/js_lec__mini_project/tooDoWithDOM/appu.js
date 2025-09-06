

let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

function addTask(){
   
   if(inp.value.trim()!=""){
         let item = document.createElement("li");
    item.innerText= inp.value;
    ul.appendChild(item);
         let delbtn = document.createElement("button");
     delbtn.innerText="delete";
     delbtn.classList.add("delete");
     item.appendChild(delbtn);
   }
    
    inp.value="";
}

btn.addEventListener("click",addTask);

inp.addEventListener("keydown",function(event){
    if(event.key==="Enter"){
        addTask();
    }
    
});

// let delbtns = document.querySelectorAll(".delete");
// for(delbtn of delbtns){
//     delbtn.addEventListener("click",function(){
//         this.parentElement.remove();
//     });
// }
// ul.addEventListener("click", function (event) {
//     if (event.target.classList.contains("delete")) {
//         event.target.parentElement.remove(); // li delete hoga
//     }
// });

ul.addEventListener("click",function(event){
    if(event.target.classList.contains("delete")){
       
        event.target.parentElement.remove();
        
        
    }
});


