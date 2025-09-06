let num = 287152;
let sum = 0;
while(num!=0){
    let lastDig = num%10;
    sum=sum+lastDig;
    num=Math.floor(num/10);
}

console.log("sum = ",sum);
