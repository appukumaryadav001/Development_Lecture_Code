function longestCountry(arr){
   let larCont = "";
   for(let i=0; i<arr.length; i++){
    if(larCont.length<arr[i].length){
        larCont=arr[i];
    }
   }
   return larCont;
}

let country = ["Australia","gremany","United States of America"]

 let logcont = longestCountry(country);
 console.log(logcont);
 