function sumNumbers(obj) {
  let sum = 0;
  for (let key in obj) {
    if (typeof obj[key] === "number") {
      sum += obj[key];
    }
  }
  return sum;
}

const data = {
    a: 10,
    b: 20,
    c: "Hello",
    d: 30,
    e: "World"
};
console.log(sumNumbers(data));