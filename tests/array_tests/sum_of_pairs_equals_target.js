function sumOfPairsEqualsTarget(nums, target) {
  for (let num of nums) {
    if (nums.includes(target - num)) {
      return [num, target - num];
    }
  }
}

console.log(sumOfPairsEqualsTarget([5, 8, 9, 7], 12));
