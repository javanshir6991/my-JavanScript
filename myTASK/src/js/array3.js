function elementsinreverse(arr) {
  let reversedArray = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversedArray.push(arr[i]);
  }
  return reversedArray;
}

let numbers = [11, 12, 13, 14, 15, 99];
console.log(elementsinreverse(numbers));