/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const final = new Map();
    for (let i = operations.length - 1; i >= 0; i--) {
        const [old, to] = operations[i];
        final.set(old, final.get(to) ?? to);
    }
    return nums.map(x => final.get(x) ?? x);
};