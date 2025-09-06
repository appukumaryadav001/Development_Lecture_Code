// Create a function that returns the concatenation of all string in an array.


function concat(arr){
    let str="";
    for(let i =0; i<arr.length; i++){
        str+=arr[i];
    }
    return str;
}
let arr2=["appu","yadav","kumar","yadav"];
let str2 = concat(arr2);
console.log(str2);
