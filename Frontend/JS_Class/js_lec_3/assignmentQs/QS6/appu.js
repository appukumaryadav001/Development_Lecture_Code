//Write a javaScript program to check if an element exists in an array or not 

let arr = [33,44,55,"yadav"];

let item = Number(prompt("Enter your element : "));

if(arr.indexOf(item)!=-1){
    console.log("iterm is exists");
    
}else{
    console.log("item is not exists");
    
}