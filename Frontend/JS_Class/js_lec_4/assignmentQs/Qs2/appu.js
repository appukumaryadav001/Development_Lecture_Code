let num = 287152;
count = 0; 

while(num!=0){
    let lastDig = num%10;
    count++;
    num=Math.floor(num/10);

}
console.log("count = : ",count);
