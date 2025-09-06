// setTimeout(function(){
//     console.log("appu Yadav");

    
// },2000);

// console.log("Hello ....");

// let a = 25;
// console.log(a);
// let b= 10;
// console.log(b);
// console.log(a+b);

// h1 = document.querySelector("h1");
// function colorChange(color,delay,nextColorChange){
//     setTimeout(() => {
//          h1.style.color = color;
//          if(nextColorChange){
//            nextColorChange();
//          }
        
//     },delay);
// }


// function starColor(){
//         colorChange("red",1000,()=>{
//     colorChange("green",1000,()=>{
//         colorChange("blue",1000,()=>{
//             colorChange("orange",1000,()=>{
//                 colorChange("pink",1000)
               
//             });
//         });
//     });
// });

// }
// starColor();


// function saveToDb(data , succes, failure){
//     let internetSpeed = Math.floor(Math.random()*10)+1;
//     if(internetSpeed>4){
//         succes();
        
//     }else{
//         failure();
//     }
// }

// saveToDb(
//     "appuyadav",
//     ()=>{
//         console.log("success : your data was saved");
//         saveToDb(
//             "apanaCollege",
//             ()=>{
//                 console.log("success2 : data2");
//                 saveToDb(
//                     "appu",
//                     ()=>{
//                         console.log("success3: data 3");
                        
//                     },()=>{
//                         console.log("failure 3 : weak connection");
                        
//                     }
//                 );
                
//             },()=>{
//                 console.log("failure 2 : weak conneaction");
                
//             }
//         );
        
//     },()=>{
//         console.log("failure : weak connection ");
        
//     }
// );


function saveToDb(data){
    return new Promise((resolve,reject)=>{
        let internetSpeed = Math.floor(Math.random()*10)+1;
        if(internetSpeed>4){
            resolve("success : data was saved");
        }else{
            reject("failure : weak connection ");
        }
    });
}

// let request = saveToDb("appu");

// request
// .then(()=>{
//     console.log("promise  resolve");
    
// })
// .catch((err)=>{
//     console.log("promise rejected");
//     console.log(err);
    
// })

// saveToDb("appu")
// .then(()=>{
//     console.log("promise1 resolved");
//     return saveToDb("yadav");
// })
// .then(()=>{
//     console.log("promise2 resolved");
//     return saveToDb("kumar");
// })
// .then(()=>{
//     console.log("promised3 resolved");
    
// })
// .catch(()=>{
//     console.log("some promise rejected");
    
// });

//  h1 = document.querySelector("h1");
// function colorChange(color,delay){
//     return new Promise((resolve, reject)=>{

//              setTimeout(() => {

//                 if(!(CSS.supports("color",color))){
//                     reject(`invalid color ${color}`);
//                     return;
//                 }
//          h1.style.color = color;
//         resolve();
//     },delay);
//     })
  
// }


// colorChange("red",1000)
// .then(()=> colorChange("green",1000))
// .then(()=> colorChange("bue",1000))
// .then(()=> colorChange("orange",1000))
// .catch((err)=> {
//     console.log(err);
// });

saveToDb("appuYadav")
.then((res)=>{
     console.log("result : ",res);
     console.log("promise1 resolved"); 
     return saveToDb("appu");
})
.then((res)=>{
    console.log("result : ",res);
     console.log("promise2 resolved"); 
})
.catch((err)=>{
    console.log("error : ",err);
    console.log("some promise rejected");
    
});