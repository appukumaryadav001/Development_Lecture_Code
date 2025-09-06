function largeOfArr(arr,num){

    let result =[];
    for(let i=0; i<arr.length; i++){
        if(num<arr[i]){
           result.push(arr[i]); 
        
        }
    }
    return result;
    
}
let n=4;
let array = [14,5,6,0,9,8,23,11];
let largest = largeOfArr(array,n);
console.log(largest);
