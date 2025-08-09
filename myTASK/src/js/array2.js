function biggestNumber(arr) {
    let el = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > el) {
            el = arr[i];
           
        }
        
}
 console.log(
                `The biggest number in the array is ${el}.`
            );
}

let numbers = [1, 2, 3, 4, 5, 69, 77, 8, 9, 10];
console.log(biggestNumber(numbers));

