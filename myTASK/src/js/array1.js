function sumElements (arr) {
  return arr.reduce((a, b) => a + b, 0) + "is the sum of numbers in the array.";
}

let numbers = [1, 2, 3, 4, 5];
console.log(sumElements(numbers)); 