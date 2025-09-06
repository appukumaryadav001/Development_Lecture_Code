//Qs1. Create a new input and button element on the page using javaScript set the text of button to "Click Me".
let body = document.querySelector("body");
let input = document.createElement("input");
body.append(input);
let btn = document.createElement("button");
btn.innerText="Click Me!";
body.append(btn);

//Qs2. Add following attributes to the elment:
    // - change placeholder value of input to "username";
    // - change the id of button to "btn"

    input.setAttribute("placeholder","username");
    btn.setAttribute("id","btn");

//Qs3. Acces the btn using the querySelector and button id. change the button background color to blue and text color to white.
    let changeColor = document.querySelector("#btn");
    changeColor.style.backgroundColor= "blue";
    changeColor.style.color="white";

 //Qs4. Create an h1 element on the page and set it text t "DOM Practice " underlined change its color to purple
    let h1 = document.createElement("h1");
    h1.innerText="DOM Practice";
    h1.style.textDecoration="purple underline"
    body.prepend(h1);
 

 //Qs5. Create a p tag on the page and set its to "Appu Kumar Yadav", where name is bold.

 let name = document.createElement("p");
 name.innerText="Appu Kumar Yadav";
 name.style.fontWeight="bold";
 body.append(name);