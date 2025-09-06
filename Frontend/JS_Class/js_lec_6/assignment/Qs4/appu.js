function countVowels(str){
    let coutn =0;
    for(let i=0; i<str.length; i++){

        if(str[i]=="a"||str[i]=="e"||str[i]=="i"||str[i]=="o"||str[i]=="u"){
            coutn++;
        }
    }
    return coutn;
}

let string = "appukumaryadav";
console.log(countVowels(string));
