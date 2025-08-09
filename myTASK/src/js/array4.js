function evenNumbers(arr) {
  let evenArray = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenArray.push(arr[i]);
    }
  }
  return evenArray;
}

let numbers = [1,2,3,4,5,6,7,8,9,78];
console.log(evenNumbers(numbers));