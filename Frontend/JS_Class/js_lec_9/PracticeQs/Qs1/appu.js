//Qs  Add the folllwing element to the container using only javaScript and the DOM methods.
//(I) a <p> with red text that says "Hey i'm red!"
//(II) an <h3> with blue text that says "i'm a blue h3!"
//(III) a <div> with a black border and pink background color with the following element inside of it: 
   // * another <h1> that says "i'm in a div"
   // *  a <p> that say "ME TOO!"

let para = document.createElement("p");

para.innerText="Hey I'm red!";
let body = document.querySelector("body");
body.append(para);
// para.style.color="red";
para.classList.add("red");

let h3 = document.createElement("h3");
h3.innerText="I'm a blue h3!";
// h3.style.color="blue";
h3.classList.add("blue")
body.append(h3);
let div = document.createElement("div");
// div.innerHTML="<h1> I'm in a div</h1> <p>ME TOO!</p>"
let h1 = document.createElement("h1");
h1.innerText="I'm in a div";

let para1=document.createElement("p");
para1.innerText="ME TOO!";
div.append(h1);
div.append(para1);
body.append(div);
div.classList.add("box")

