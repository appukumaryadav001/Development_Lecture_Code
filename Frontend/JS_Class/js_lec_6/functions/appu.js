// function printHello(){
//     console.log("Hello!");
    
// }
// function print1to5(){
//     for(let i=1; i<=5; i++){
//         console.log(i);
        
//     }
// }

// printHello();
// print1to5();
// function isAdult(){
//     let age = 19;
//     if(age>=18){
//         console.log("adult");
        
//     }else{
//         console.log("Not adult");
        
//     }
// }

// isAdult();



// function isAdult(age){
//     if(age>=18){
//         console.log("adult");
        
//     }else{
//         console.log("Not adult");
        
//     }
// }

// isAdult(19);

// function printInfo(name , age){
//     console.log(`${name} is ${age} years old!`);
    
// }

// printInfo("appu yadav",19);



// function sum(a,b){
//     let sum = a+b;
//     return sum;
// }

// console.log(sum(5,5));


// let greet ="hello";
// function changeGreet(){
//     let greet= "namaste";
//     console.log(greet);

//     function innerGreet(){
//         console.log(greet);
        
//     }
// }

// console.log(greet);//Hello;
// changeGreet();//namaste;


//function expression
// const sum = function(a,b){
//     return a+b;
// }

// console.log(sum(55,58));


//multiple functions as arguments 

// function multipleGreet(func,n){
//     for(let i=1; i<=n; i++){
//         func();
//     }
// }

//  function  greet(){
//     console.log("hello");
    
// }



// //multipleGreet(greet,5)
// multipleGreet(function(){console.log("namaste!");
// },5)



// function oddEvenTest(request){
//     if(request=="odd"){
//         return function(n){
//             console.log(!(n%2==0));
            
//         }
//     }else if(request=="even"){
//         return function(n){
//             console.log(n%2==0);
            
//         }
//     }else{
//         console.log("wrong request!");
        
//     }
// }

// let req = "odd";


//    let func=oddEvenTest(req);
//    console.log(func(8));
   


//Metods
// const calculator= {
//     add: function(a,b){
//         return a+b;
//     },
//     sub: function(a,b){
//         return a-b;
//     },
//     mul: function(a,b){
//         return a*b;
//     }
// };

const calculator={
    add(a,b){
        return a+b;
    },
    sub(a,b){
        return a-b;
    },
    mul(a,b){
        return a*b;
    }

};


console.log(calculator.mul(5,8));
