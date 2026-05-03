function wordsInDictionary(sent, dictionary){

    const sentence = sent.toLowerCase();
    console.log(sentence);

    function backtrack(index){

        // base
        if(index >= sentence.length){
            return true
        }

        let word = ''
        for(let i=index; i<sentence.length; i++){

            word += sentence.charAt(i)

            if(dictionary.includes(word)){
                if(backtrack(i+1)) {
                    return true
                }
            }
        }
        return false
    }
    return backtrack(0)
}

function isIsometric(s1, s2) {

    // if the strings are unequal they cant be isometric
    if (s1.length !== s2.length) return false
    let map1 = new Map(), map2 = new Map()

    for (let i = 0; i < s1.length; i++) {

        let c = s1.charAt(i)
        let j = s2.charAt(i)

        // if the key exists, then get the value and check the second map to see if returns the key'
        if ( map1.has(c) && map1.get(c) !== j) return false
        if( (map2.has(j) && map2.get(j) !== c)) return false

        map1.set(c, j)
        map2.set(j, c)
    }
    return true
}

function permutations(arr){


}

console.log(wordsInDictionary('Iloveapplepie', ['i', 'love', 'apple', 'pie']))
console.log(wordsInDictionary('Itloveapplepie', ['i', 'it', 'love', 'apple', 'pie']))

/*
console.log(isIsometric('foo', 'bar'))   // false
console.log(isIsometric('egg', 'add'))   // true
console.log(isIsometric('paper', 'title')) // true*/
