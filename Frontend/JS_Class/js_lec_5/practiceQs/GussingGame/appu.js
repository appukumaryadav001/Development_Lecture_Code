let max = prompt("Enter a max number : ");

let random = Math.floor(Math.random()*max)+1;
let guess = prompt("Guess the random number : ");
while(true){
    if(guess == "quit"){
        console.log("You Quit the Game!");
        break;
    }

    if(guess==random){
        console.log("Congratulation! You right guess the number ",random);
        break;
        
    }else if(guess>random){
        guess = prompt("You number is High Please guess the least number!");
        
    }else{
         guess = prompt("Your number is Less please guess High number1");
        
    }

   
}