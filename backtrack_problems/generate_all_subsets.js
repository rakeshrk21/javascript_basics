/*
Generate All Subsets / Power Set

Problem:
    Given an array of integers nums, return all possible subsets, including empty and full set.

    Example:
Input: [1, 2, 3]
Output includes:
    [], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]

What it tests

✔ subset generation
✔ backtracking template
✔ recursion tree understanding
*/

function generateAllSubsets(arr){
    let result = [];
    let subset = [] // used for tracking paths

    function backtrack(index) {
        result.push([...subset]);
        for(let i = index; i < arr.length; i++){
            subset.push(arr[i])
            backtrack(i+1)
            subset.pop()
        }
    }
    backtrack(0)
    return result
}

console.log(generateAllSubsets([1,2,3]))