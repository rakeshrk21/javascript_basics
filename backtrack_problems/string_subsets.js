function stringSubsets(word){

    let path = []
    let result = []
    let len = word.length;

    function backtrack(index){
        result.push(path.join(""))
        for(let i=index; i<len; i++){
            path.push(word.charAt(i))
            backtrack(i+1)
            path.pop()
        }
    }
    backtrack(0)
    return result
}

console.log(stringSubsets("rakesh"))