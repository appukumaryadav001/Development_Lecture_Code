let MyFavMovie = "pk";

let youGess = prompt("gess my favorite movie : ");

while(MyFavMovie!=youGess){
  if(youGess=="quit"){
    console.log("You are quit Better luck Next Time!");
    break;
    
  }
    youGess=prompt("tyr agian gesss my favorite movie : ");
}

if(MyFavMovie==youGess){
    console.log("Congratulations! You are gess my favorite movie!");
    
}