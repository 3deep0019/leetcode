/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let a = 0, b = 0;  // the largest and the second largest |x|
    for (let x of nums) {
        x = Math.abs(x);
        if (x > a) {
            [a, b] = [x, a];
        } else if (x > b) {
            b = x;
        }
    }
    return a * b * 100_000;
};