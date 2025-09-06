// async function greet() {
//     // throw "some random error"
//     return "hello world!"; // return a promise
// }


// let hello = async () =>{}; //return a promise

// greet()
// .then((data)=>{
//     console.log(data);
    
//     console.log("promise was resolved");
    
// })
// .catch((err)=>{
//     console.log("promise was rejected wit err ",err);
    
// });
   
// function colorChange(color,delay){

//    return new Promise((resolve, reject)=>{
//        setTimeout(() => {
//             if(!CSS.supports("color",color)){
//                 reject(`Invalid color : ${color}`);
//                 return;
//             }

//             let h1 = document.querySelector("h1");
//             h1.style.color=color;
//             resolve();
//        }, delay);
//    })
// }

//  async function show(){

//     try{
//            await colorChange("violet",1000);
//       await colorChange("indigo",1000);
//       await colorChange("green",1000);
//       await colorChange("yellow",1000);
//       await colorChange ("orange",1000);
//       await colorChange("blue",1000);
     
      
//     }catch(err){
//         console.log("promise was reject : error : ",err);
        
//     }
     
// }

// show();


// function getNum(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             let num = Math.floor(Math.random()*10)+1;
//             console.log(num);
//             resolve();
            
//         }, 1000);
//     });
// }

// async function demo() {
//   await  getNum();
//   await  getNum();
//   await  getNum();
//          getNum();
// }

//  demo();


