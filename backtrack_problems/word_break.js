/*Problem:
    Given a string s and a dictionary of words, return all possible sentences where s can be segmented into valid dictionary words.

    Example:
s = "catsanddog"
dict = ["cat","cats","and","sand","dog"]
Output:
    ["cats and dog", "cat sand dog"]*/

function wordBreak(sentence, dictionary) {

    function backtrack(index){  

        let result = []
        let word = ""
        // base case - when there is no word left to iterate return [""] (array of empty string)
        if(index === sentence.length ) {
            return [""]
        }

    for(let i = index; i < sentence.length; i++) {
        word = word + sentence.charAt(i)

        if(dictionary.includes(word)) {
            const remainSentence = backtrack(i+1) // array of word

            for ( const subString of remainSentence ) {

                if(subString === ""){
                    result.push(word)
                }
                else {
                    result.push(word + " " + subString)
                }
            }

        }

    }
    return result
    }
    return backtrack(0)
}

const dictionary = ['cat', 'cats', 'dogs', 'sand', 'and']
const sentence = "catsanddogs"
console.log(wordBreak(sentence, dictionary))

// dfs(10) → ""
// dfs(7) → "dog"
// dfs(3) → "sand dog"
// dfs(0) → "cat sand dog"