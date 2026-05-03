function sentenceInDictionary(sentence, words) {

    let newSentence = sentence.replaceAll(' ', '').toLowerCase();
    const lenOfSentence = newSentence.length

    function backtrack(index){

        // base case
        if (index === lenOfSentence) {
            console.log(`base case: entire sentence was parsed and the current index is : ${index} !`);
            return true
        }

        let word = ''

        for (let i = index; i < lenOfSentence; i++) {
            word += newSentence.charAt(i)
            console.log(`looking up the dictionary for word ${word}`)
            if(words.includes(word)) {

                console.log(`The word ${word} was found in dictionary. Now backtracking or continue searching from index ${i}`)
                console.log(`check if new index : ${i+1} > or == the len of sentence: ${newSentence.length}`)

                if(backtrack(i+1)){ // function call is placed on the call stack
                    console.log(`backtracking executed at index ${i+1}`)
                    return true
                }
                // If backtrack(i + 1) fails, continue the loop — try a longer word
            }
        }
        console.log(`The word ${word} was not found in the dictionary!`)
        return false
    }

    return backtrack( 0)
}

const dict = ['love', 'i', 'apple', 'pie', 'is', 'awesome', 'it']
// console.log(sentence_in_dictionary('Apple pie is awesome', dict))
console.log(sentenceInDictionary('It love apple pie', dict))