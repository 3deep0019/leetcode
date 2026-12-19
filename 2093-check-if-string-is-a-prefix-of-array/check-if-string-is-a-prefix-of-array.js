/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let i = 0;
    for (const word of words) {
        if (word.length > s.length - i) return false;

        for (let j = 0; j < word.length; j++) {
            if (s[i] !== word[j]) return false;
            i++;
        }

        if (i === s.length) return true;
    }
    return false;
};