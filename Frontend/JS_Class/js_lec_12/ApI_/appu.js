// let jsonRes = '{"fact":"When a domestic cat goes after mice, about 1 pounce in 3 results in a catch.","length":76}';


// let validRes = JSON.parse(jsonRes);
// console.log(validRes.fact);

// let student ={
//     name: "appu",
//     marks: 98
// }

// console.log(JSON.stringify(student));

// let url = "https://catfact.ninja/fact";

// fetch(url)
// .then((resp)=>{
//     console.log(resp);
//     return  resp.json()
// })
// .then((data)=>{
//         console.log(data.fact);
//         return fetch(url);
//      })
//      .then((resp2)=>{
//         return  resp2.json();
//      })
//      .then((data2)=>{
//         console.log(data2.fact);
        
//      })
// .catch((err)=>{
//     console.log("ERROR - ",err);
    
let url = "https://catfact.ninja/fact";


async function getFacts(){
    try{
        let res = await fetch(url);
        let data = await res.json();
        console.log(data.fact);
        
         let res2 = await fetch(url);
         let data2 = await res2.json();
         console.log(data2.fact);
         

    }catch(e){
        console.log(e);
        
    }

    console.log("appu yadav");
    
}

getFacts();

