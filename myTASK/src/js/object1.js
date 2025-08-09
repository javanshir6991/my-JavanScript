function getkeys(obj) {
    const keys = Object.keys(obj);
    console.log(keys.length);



}

let object1 = {
    name: "John",
    age: 30,
    profession: "Developer"
};

console.log(getkeys(object1));