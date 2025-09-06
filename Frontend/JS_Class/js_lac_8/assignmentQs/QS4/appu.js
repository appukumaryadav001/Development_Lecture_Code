//Qs4.  Write a function called doubleAndReturnArgs which accepts an array and a variable number of arguments. The function should return a new array with the original array values and all of athe additional arguments doubled .

const dARA = (arr,...args)=>{
 return[...arr,...args.map((el)=>el*2)];
};

console.log(dARA([1,2,3,4,5],6,7,8,));
