/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const counts = new Map();
    for (const c of s) {
        counts.set(c, (counts.get(c) ?? 0) + 1);
    }

    return [...counts.values()]
        .sort((a, b) => b - a)
        .slice(k)
        .reduce((sum, c) => sum + c, 0);
};