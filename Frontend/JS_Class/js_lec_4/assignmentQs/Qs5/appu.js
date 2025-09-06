let arr = [4,5,6,7,8,22,5];
let largest =0;

for(let i=0; i<arr.length; i++){
    if(largest<arr[i]){
        largest=arr[i];
    }
}
console.log(arr);

console.log(largest);
