/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function(s1, s2) {
    const failed = new Uint8Array((s1.length + 1) * (s2.length + 1) * 2000);  // states that lead nowhere
    const isDigit = (c) => c >= '0' && c <= '9';  // false past the end, where c is undefined

    const anyNumber = (s, i, next) => {  // tries every number that starts at i
        for (let v = 0; isDigit(s[i]);) {
            v = v * 10 + Number(s[i++]);
            if (next(i, v)) {
                return true;
            }
        }
        return false;
    };

    const solve = (i, j, d) => {  // d > 0: s1 is ahead by d unknown letters, d < 0: s2 is
        if (i === s1.length && j === s2.length) {
            return d === 0;
        }
        const state = (i * (s2.length + 1) + j) * 2000 + d + 1000;
        if (failed[state]) {
            return false;
        }
        failed[state] = 1;  // a success ends the whole search, so only failures are met again

        if (isDigit(s1[i])) {
            return anyNumber(s1, i, (k, v) => solve(k, j, d + v));
        }
        if (isDigit(s2[j])) {
            return anyNumber(s2, j, (k, v) => solve(i, k, d - v));
        }
        if (d < 0) {
            return i < s1.length && solve(i + 1, j, d + 1);  // a letter of s1 fills an unknown of s2
        }
        if (d > 0) {
            return j < s2.length && solve(i, j + 1, d - 1);
        }
        return i < s1.length && s1[i] === s2[j] && solve(i + 1, j + 1, 0);  // two known letters meet
    };

    return solve(0, 0, 0);
};