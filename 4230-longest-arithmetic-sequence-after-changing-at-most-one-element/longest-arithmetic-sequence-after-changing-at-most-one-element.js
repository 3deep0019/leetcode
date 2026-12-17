/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const d = [NaN, ...nums.slice(1).map((x, i) => x - nums[i]), NaN];  // sentinels
    const m = d.length;

    const left = new Array(m).fill(1), right = new Array(m).fill(1);
    for (let j = 1; j < m; j++) {
        if (d[j] === d[j - 1]) {
            left[j] = left[j - 1] + 1;
        }
    }
    for (let j = m - 2; j >= 0; j--) {
        if (d[j] === d[j + 1]) {
            right[j] = right[j + 1] + 1;
        }
    }

    let ans = left.reduce((a, b) => Math.max(a, b)) + 1;  // a run and one free difference
    for (let j = 1; j < m - 2; j++) {
        const s = d[j] + d[j + 1];  // j replaced: both difs become s / 2
        const l = 2 * d[j - 1] === s ? left[j - 1] : 0;
        const r = 2 * d[j + 2] === s ? right[j + 2] : 0;
        ans = Math.max(ans, l + 2 + r);
    }

    return Math.min(ans, nums.length - 1) + 1;
};