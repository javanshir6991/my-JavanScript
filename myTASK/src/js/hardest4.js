//notdouble

function notdouble(arr){

    let sortedArr = arr.sort((a, b) => a - b);
    for (let i = 0; i < sortedArr.length ; i++) {
        if (sortedArr[i] === sortedArr[i + 1]) {
            // console.log(`we have a dublicate of this number: ${sortedArr[i]}`);
            i++; 
            
        }
        else {
            console.log(`we dont have a dublicate of this number: ${sortedArr[i]}`);
    }
}
}


arrayone = [ 1, 2, 2, 3, 3,  4, 77, 77];
notdouble(arrayone);