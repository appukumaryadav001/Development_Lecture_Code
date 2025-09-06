//Qs1. Square and sum the array elements using the arrow function and then find the average of the array

let nums =[1,2,4,5,6,7,8];
let squre = nums.map((el)=>el*el);

console.log(squre);


let sum = squre.reduce((sum,el)=>sum+el,0);
console.log(sum);


let avg = sum/nums.length;
console.log(avg);
