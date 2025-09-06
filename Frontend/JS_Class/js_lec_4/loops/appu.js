// let n = parseInt(prompt("Enter a tnumber"));
// for(let i=0; i<=10; i++){
//     console.log(i*n);
    
// }
// for(let i=n; i>0; i--){
//     if(i%2!=0){
//         console.log(i);
        
//     }
// }

//nested loop

// for(let i=1; i<=3; i++){
//     for(let j=1; j<=3; j++){
//       console.log(i);
      

        
//     }
    
// }
// let i=1;
// while(i<=10){
//     if(i==3){
//          i++;
//         continue;
       
//     }
//     console.log(i);
//     i++;    
// }

// for(let i=1; i<=10; i++){
//     if(i==3){
//         continue;
//     }
//     console.log(i);
    
// }

// Loops with Array

let fruits =["nango","apple","banana","litchi","orange"];
// for(let fruit of fruits){
//     console.log(fruit);
    
// }


// for(let i=0; i<fruits.length; i++){
//     console.log(i,fruits[i]);
    
// }



//Nested loops with nested array

 let heroes =[["ironman","spiderman","thor"],["superman","wonder","flash"]];

// for(let i=0; i<heroes.length;i++){
//     console.log(`List #${i}`);
    
//     for(let j=0; j<heroes[i].length; j++){
//         console.log(heroes[i][j]);
        
//     }
// }





//For Of Loop
// for(fruit of fruits){
//     console.log(fruit);
    
// }

// for(ch of "appuyadav"){
//     console.log(ch);
    
// }

//nested for of loop

for(hero of heroes){
    for(list of hero){
 console.log(list);
    }
   
    
}