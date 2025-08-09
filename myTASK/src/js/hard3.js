function oddevennumbers (arr){
    arr.sort((a, b) => a - b);
    odd= [];
    even = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            even.push(arr[i] + " is even");
            
        } else {
            odd.push(arr[i] + " is odd");
            
        }
    }
    console.log (odd, even)
}


arrayone = [10, 55, 20, 30, 25];
oddevennumbers(arrayone);