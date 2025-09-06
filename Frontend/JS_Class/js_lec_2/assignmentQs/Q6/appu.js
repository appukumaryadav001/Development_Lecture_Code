//Write a program to check if 2 numbers have the same last digit 
//Eg 32 and 47852 have the same last digit i.e. 2

let num1 =345;
let num2=34678;

let lastDigitNum1 = num1%10;
let lastDigitNum2 = num2%10;

if(lastDigitNum1==lastDigitNum2){
    console.log("The same last digit");
    
}else{
    console.log("Not same last digit");
    
}