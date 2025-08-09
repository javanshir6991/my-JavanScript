function deletesamenumbers (arr){
    let sortedArr = arr.sort((a, b) => a - b);
    
    for (let i = 0; i < sortedArr.length - 1; i++) {
        if (sortedArr[i] === sortedArr[i + 1]){

            sortedArr.splice(i + 1, 1);
        }
}
console.log(`The array after deleting same numbers is: ${sortedArr}.`);
    return sortedArr;

}
numbers = [10, 55, 55, 20, 10, 30, 20, 30];
deletesamenumbers(numbers);