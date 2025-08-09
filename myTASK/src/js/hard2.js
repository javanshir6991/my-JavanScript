function samearraynumbers (arr1, arr2){
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                console.log(`The number ${arr1[i]} is present in both arrays.`);
                return true;
            }
        }

}
}


firstarray = [10, 20, 30, 40];
secondarray = [50, 60, 10, 70];
samearraynumbers(firstarray, secondarray);