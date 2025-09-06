function uniqeStr(str){
    let result ="";
    for(let i=0; i<str.length; i++){
        if(!result.includes(str[i])){
              result+=str[i];
        }
    }

    return result;
}

let string = "abcdabcdefgggh";
let newStr=uniqeStr(string);
console.log(newStr);
