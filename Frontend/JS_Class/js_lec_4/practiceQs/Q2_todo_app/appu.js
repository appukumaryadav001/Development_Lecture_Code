let todo =[];
let req = prompt("Enter a request for todo app :");

while(true){
    if(req=="quit"){
        console.log("You are quit the app !");
        break;
        
    }else if(req=="list"){
        console.log("---------------------");
        
        for(let i=0; i<todo.length; i++){
            console.log(i,todo[i]);
            
        }
        console.log("---------------------");
        
    }else if(req=="add"){
        let task = prompt("Enter add iten to todo!");
        todo.push(task);

        console.log("added item!");
    }else if(req=="delete"){
        let idx = prompt("Enter delete index : ");
        todo.splice(idx ,1);
        console.log("task deleted");
        
    }else{
        console.log("Wrong request! Please enter quit and exit the app!");
        
    }

    req=prompt("Enter your request : ");
}