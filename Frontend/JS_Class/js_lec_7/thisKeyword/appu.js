// let student = {
//     name: "appu",
//     age: 19,
//     roll: 1,
//     math: 90,
//     phy: 92,
//     eng:95,
//     avgmark(){
//          let avg =(this.math + this.phy + this.eng)/3;
//        //  console.log(this);
         
//          console.log(`${this.name} got  avg marks = ${avg}`);
//     }


// };

// function getavg(){
//     console.log(this);
    
// }

// try and catch 
// let a = 7;
// try{
//     console.log(a);
    
// }catch{
//     console.log("variable a doesn't define!");
    
// }


//arrow functions 

// const sum = (a,b)=>a+b;

// let pow = (a,b)=>{
//     return a**b;
// };

// let cube =a=>{
//     return a*a*a;
// };


// const mul = (a,b)=>(a*b);




//set Timeout
// console.log("hi there!");
// setTimeout(()=>{
//     console.log("appuyadav");
    
// },1000);

// console.log("welcome to ");

// setInterval(function hi(){
//     console.log("appuyadav!");
    
// },2000);

// let id=setInterval(()=>{
//     console.log("Hii Appu Kumar Yadav!");
    
// },1000);
// setTimeout(()=>{
//   clearInterval(id);
//   console.log("setInerval stoped!");
  
// },10000);
// let count =0;
// let id = setInterval(()=>{
//       console.log("count = ",count);
//       count++;
//       if(count>10){
//         clearInterval(id);
//         console.log("stop !");
        
//       };
      
// },1000);




// this with arrow function 

// function func1(){
//   console.log(this);
  
// }
// const func2 = ()=>{
//   console.log(this);
  
// };
// // func1();
// func2();


const student2={
  name:"appu",
  age: 19,
  prop:this,
  getName: function(){
    console.log(this);
    return this.name;
    
  },
  getmarks:()=>{
    console.log(this);
    return this.age;
    
  },
  getInfo1: function(){
    setTimeout( function() {
        console.log(this);
        
    }, 2000);
  },
  getInfo2:function(){
    setTimeout(()=>{
      console.log(this);
      
    },2000)
  }
};

