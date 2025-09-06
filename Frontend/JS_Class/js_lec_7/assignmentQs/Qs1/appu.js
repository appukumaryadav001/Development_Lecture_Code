const arrayAverage  = (arr)=>{
    if(arr.length==0){
        return 0;
    }
     let totSum  =0;
     for(let i =0; i<arr.length; i++){
        totSum+=arr[i];
     }

     let avg = totSum/arr.length;
     return avg;
};

let array = [];
console.log(arrayAverage(array));
