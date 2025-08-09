function missingNumber(nums) {
  const n = nums.length;
  const total = (n * (n + 1)) / 2;
  let sumNums = 0;
  
  for (let i = 0; i < n; i++) {
    sumNums += nums[i];
  }
  
  console.log(`The missing number is: ${total - sumNums}`);
  
}

missingNumber([3, 0, 1, 4]);