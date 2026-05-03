/*
Given an array of distinct integers, return all possible permutations.
Input: [1, 2, 3]
Output:
[
  [1, 2, 3],
  [1, 3, 2],
  [2, 1, 3],
  [2, 3, 1],
  [3, 1, 2],
  [3, 2, 1]
]

(Backtracking thinking)
You'll want to build up a sequence step-by-step (like [1], then [1, 2], then [1, 2, 3])

Each time, you'll pick one number that hasn't been used yet

You’ll need to loop through all the numbers every time, and check:
👉 “Have I used this number in the current path already?”
*/

function permute(nums){
    let results = []
    let used = new Array(nums.length).fill(false);
    let path = []

    function backtrack(){
        // base case
        if(path.length === nums.length){
          results.push([...path])
            return
        }

        for(let i = 0; i < nums.length ; i++){
            if(used[i]) continue

            path.push(nums[i])
            used[i] = true
            backtrack() //recurse

            path.pop()
            used[i] = false
        }
    }
    backtrack()
    return results

}


console.log(permute([1,2,3]))
// console.log(checkIfArrayContainsArray([1,2,3]))