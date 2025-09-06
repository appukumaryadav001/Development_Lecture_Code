//Qs5.  Write a function called mergeObjects that accepts two object and returns a new object which contains all the keys and avalues of the first object and second object.

let obj1 ={
    name: "appu",
    age: 19,
    country: "india"
};

let obj2 = {
    roll: 1,
    marks:76
};

let mergeObject = (el1,el2)=>{
    return {...el1, ...el2};
};

console.log(mergeObject(obj1,obj2));
