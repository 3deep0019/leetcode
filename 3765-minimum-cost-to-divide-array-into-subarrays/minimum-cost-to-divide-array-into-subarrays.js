/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;
    const P = new Array(n + 1).fill(0);
    const C = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        P[i + 1] = P[i] + nums[i];
        C[i + 1] = C[i] + cost[i];
    }

    const dp = new Array(n + 1).fill(Infinity);
    dp[0] = 0;

    for (let l = 0; l < n; l++) {
        const base = dp[l] + k * (C[n] - C[l]);
        for (let r = l + 1; r <= n; r++) {
            const candidate = base + P[r] * (C[r] - C[l]);
            dp[r] = Math.min(dp[r], candidate);
        }
    }

    return dp[n];
};