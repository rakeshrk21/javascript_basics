function isometricStrings(s1, s2){
    let forward = {}
    let reverse = {}

    // check if the length of strings are equal
    if(s1.length !== s2.length) return false

    // iterate the both the strings together and check the key value pair should be unique in the forward and reverse object
    for(let i = 0; i < s1.length; i++){

        if(s1[i] in forward){
            if(forward[s1[i]] !== s2[i])
                return false
        } else {
            forward[s1[i]] = s2[i]
        }

        if(s2[i] in reverse){
            if(reverse[s2[i]] !== s1[i])
                return false
        } else {
            reverse[s2[i]] = s1[i]
        }
    }

    return true
}



console.log(isometricStrings('egg', 'foo')) // false
console.log(isometricStrings('paper', 'title'))  // True
console.log(isometricStrings('foo', 'bar')) // False
console.log(isometricStrings('ab', 'aa'))  //False
console.log(isometricStrings('address', 'nniilok'))  // False
console.log(isometricStrings("ab", "cc") ) // False (a and b both map to c)


function iterateString(s1, s2){


    for (let c1 of s1) {
        console.log(c1)
    }
    for (let c2 of s2) {
        console.log(c2)
    }

    for(let i=0; i<s1.length; i++){
        console.log(`${s1[i]} - ${s2[i]}` )
    }
}