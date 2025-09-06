//Qs1. Write an arrow function that return the square of a number 'n'.

const sqr = (n)=> n*n;
console.log(sqr(6));


//Qs2.  Write a function prints "Hello World" 5 times a intervals of 2s each..
let count=1;
let id = setInterval(() => {
    console.log("Hello world!");
    count++;

    if(count>5){
        clearInterval(id);
        console.log("Stop!");
        
    }
    
}, 2000);