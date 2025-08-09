//move zeros
function moveZeros(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 0) {
            arr.splice(i, 1);
            arr.push(0);
            i--; 
        }
    }
    console.log(arr);
}

let array= [1, 0, 2, 0, 3, 0, 4];
moveZeros(array);