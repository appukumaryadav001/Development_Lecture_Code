//forEach

// let arr = [1,2,3,4,5];
// function print(el){
//     console.log(el);
    
// }


// arr.forEach(print);

// arr.forEach(function(el){
//     console.log(el);
    
// });
// arr.forEach((el)=>{
//     console.log(el);
    
// });
// let students = [
//     {
//         name: "appu",
//         marks: 76
//     },
//     {
//         name: "shradha",
//         marks: 94.4
//     },
//     {
//         name: "harry",
//         marks:96
//     }

// ];

// // console.log(arr[1].name);

// arr.forEach((el)=>{
//     console.log(`Name = ${el.name} marks is ${el.marks}`);
    
// });




//Map
// let num= [1,2,3,4];
// let double= num.map((el)=>{
//     return el*2;
// })
// console.log(double);
// console.log(num);

// let cgpa = students.map((el)=>{
//     return el.marks/10
// });
// console.log(cgpa[2]);





//Filter

// let nums = [2,4,1,5,6,2,7,8,9];

// let even = nums.filter((num)=>{
//     return num%2==0;
// });

// let odd = nums.filter((odd)=>(odd%2!=0));



//Every
// let arr=[2,3,5,7];
// let allEven=arr.every((el)=>(el%2==0));
// console.log(allEven);

// let allOdd= arr.every((el)=>(el%2!=0));
// console.log(allOdd);



// Reduce
// let arr=[1,2,3,4,5,6,6,7];
// let sum=arr.reduce((res,el)=>(res+el));
// console.log(sum);

//Finding  maximumin an array

// let nums =[2,3,4,5,3,4,7,8,1,2];

// let maximum = nums.reduce((max,el)=>{
//     if(max>el){
//         return max;
//     }else{
//         return el;
//     }
// });
//  let minimum = nums.reduce((min,el)=>{
//     if(min>el){
//         return el;
//     }else{
//         return min;
//     }
//  });
// console.log(maximum);
// console.log(minimum);




//Spread


// let arr = [1,2,3,4,5];
// console.log(Math.min(...arr));
// console.log(...arr);
// console.log(..."appukumaryadav");


//with array literals 

// let arr =[1,2,3,4,5];
// let newArr = [...arr];
// console.log(arr);
// console.log(newArr);

// let char = [..."hello"];
// console.log(char);


// let odd=[1,3,5,7,9];
// let even=[2,4,6,8];
// let num =[...even,...odd];
// console.log(num);

//with object literials
// let data = {
//     email: "ironman@gmail",
//     password: "abcd"
// };

// let dataCopy = {...data,id:123}
// console.log(dataCopy);
// console.log(data);
// let arr=[1,2,3,4,5,6,7];
// let obj = {...arr};
// console.log(obj);




//Rest

// function sum(...args){
//     return args.reduce((add,el)=> add+el);
// }

// console.log(sum(4,6));

// function sum(...args){
//     //arguments
//     for(let i=0; i<args.length; i++){
//         console.log("You gave us: ", args[i]);
        
//     }
// }

// function min(){
//     console.log(arguments);
    
// }

// function min(...args){
//     return args.reduce((min,el)=>{
//         if(min>el){
//             return el;
//         }else{
//             return min;
//         }
//     });
// }






//Destructruring

// let names = ["tony","bruce","steve","Peter"];

// let [winner,runnerup,...others]=names;
// console.log(winner,runnerup,...others);//


// const student = {
//     name: "karanf",
//     age: 14,
//     class : 9,
//     subject: ["Hindi","English","Math","science"],
//     username: "karanf@123",
//     password: "abcd",
//     city:"pune"
// };

// let{username: user,password:secret,city:locations}=student;