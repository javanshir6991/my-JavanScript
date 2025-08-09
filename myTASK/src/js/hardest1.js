function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

let data1 = {
    name: "Alice",
    age: 25 
};
let data2 = {
    city: "New York",
    country: "USA",
    age: 30 
};

//this is example for my function
console.log(mergeObjects(data1, data2));